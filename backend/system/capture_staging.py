"""Private capture files on the runtime and destination filesystems."""

from __future__ import annotations

import errno
import fcntl
import os
import re
import secrets
import stat
from contextlib import contextmanager, suppress
from pathlib import Path

from . import paths

RUNTIME_STAGE_PREFIX = "capture-"
COPY_STAGE_PREFIX = ".capture-copy-"
READ_DIRECTORY = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
SEARCH_DIRECTORY = getattr(os, "O_PATH", getattr(os, "O_SEARCH", os.O_RDONLY)) | os.O_DIRECTORY | os.O_NOFOLLOW


@contextmanager
def open_directory(path: Path):
    directory = os.open(path, READ_DIRECTORY)
    try:
        yield directory
    finally:
        os.close(directory)


def runtime_directory():
    return open_directory(paths.runtime_dir())


@contextmanager
def open_path(path: Path, *, create: bool = False):
    """Walk an absolute path without following links or needing read access to its ancestors."""
    fd = os.open(path.anchor, SEARCH_DIRECTORY)
    try:
        for name in path.parts[1:]:
            child = open_child(fd, name, create=create)
            os.close(fd)
            fd = child
        yield fd
    finally:
        os.close(fd)


def open_child(fd: int, name: str, *, create: bool = False, flags: int = SEARCH_DIRECTORY) -> int:
    try:
        return os.open(name, flags, dir_fd=fd)
    except FileNotFoundError:
        if not create:
            raise
    with suppress(FileExistsError):
        os.mkdir(name, dir_fd=fd)
    return os.open(name, flags, dir_fd=fd)


def identity(fd: int) -> tuple[int, int]:
    info = os.fstat(fd)
    return info.st_dev, info.st_ino


def directory_identity(path: Path) -> tuple[int, int] | None:
    try:
        info = path.lstat()
    except (FileNotFoundError, NotADirectoryError, PermissionError):
        return None
    return (info.st_dev, info.st_ino) if stat.S_ISDIR(info.st_mode) else None


def _copy_prefix(device: int, inode: int) -> str:
    return f"{COPY_STAGE_PREFIX}{device:x}-{inode:x}-"


def _copy_names(inode: int) -> re.Pattern:
    """A captures folder's copies, whatever its device number when each was made: a reboot can renumber it
    (``file_identity``), so they are found by the folder's inode."""
    return re.compile(re.escape(COPY_STAGE_PREFIX) + rf"[0-9a-f]+-{inode:x}-[0-9a-f]{{32}}")


def unlink(directory: int, name: str) -> None:
    with suppress(FileNotFoundError):
        os.unlink(name, dir_fd=directory)


def _remove_directory(parent: int, name: str, directory: int) -> None:
    with suppress(FileNotFoundError):
        entry = os.stat(name, dir_fd=parent, follow_symlinks=False)
        if (entry.st_dev, entry.st_ino) == identity(directory):
            os.rmdir(name, dir_fd=parent)


def _clear(parent: int, name: str, directory: int, records: int | None) -> None:
    unlink(directory, "media")
    unlink(directory, "metadata")
    if records is not None:
        unlink(records, name)
    try:
        _remove_directory(parent, name, directory)
    except OSError as error:
        if error.errno != errno.ENOTEMPTY:
            raise


def _private(directory: int) -> bool:
    info = os.fstat(directory)
    return info.st_uid == os.getuid() and info.st_mode & 0o777 == 0o700


def _signature(directory: int) -> bytes:
    device, inode = identity(directory)
    return f"{device}:{inode}".encode("ascii")


def _recorded(records: int, name: str, directory: int) -> bool:
    try:
        fd = os.open(name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=records)
    except FileNotFoundError:
        return False
    with os.fdopen(fd, "rb") as stream:
        saved = stream.read(128).partition(b":")[2]
        return stat.S_ISREG(os.fstat(fd).st_mode) and saved == _signature(directory).partition(b":")[2]


def reclaim(parent: int, prefix: str, *, records: int | None = None, cancel: bool = False) -> None:
    """Under the capture lock, clear abandoned stages. Folder replacement also cancels its active copies."""
    if records is None:
        pattern = re.compile(re.escape(prefix) + r"[0-9a-f]{32}")
    else:
        folder = identity(parent)
        pattern, here = _copy_names(folder[1]), _copy_prefix(*folder)
    for name in os.listdir(parent if records is None else records):
        if not pattern.fullmatch(name):
            continue
        try:
            directory = os.open(name, READ_DIRECTORY, dir_fd=parent)
        except FileNotFoundError:
            # A record from another device number may be another filesystem's folder with this inode: kept.
            if records is not None and name.startswith(here):
                unlink(records, name)
            continue
        except OSError as error:
            if error.errno in (errno.ENOTDIR, errno.ELOOP, errno.EACCES):
                continue
            raise
        try:
            if not _private(directory) or (records is not None and not _recorded(records, name, directory)):
                continue
            try:
                fcntl.flock(directory, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError:
                if not cancel:
                    continue
            _clear(parent, name, directory, records)
        finally:
            os.close(directory)


def cancel_copies(path: Path, *, root_identity: tuple[int, int] | None = None) -> None:
    """Discard recorded private copies before this captures folder is moved."""
    path = path.absolute()
    key = directory_identity(path)
    if key is None:
        return
    prefix = _copy_prefix(*key)
    with runtime_directory() as records:
        if any(_copy_names(key[1]).fullmatch(name) for name in os.listdir(records)):
            try:
                with open_path(path.parent) as root:
                    if root_identity is not None and identity(root) != root_identity:
                        return
                    directory = open_child(root, path.name)
                    try:
                        if identity(directory) == key:
                            reclaim(directory, prefix, records=records, cancel=True)
                    finally:
                        os.close(directory)
            except OSError as error:
                if error.errno not in (errno.ENOENT, errno.ENOTDIR, errno.ELOOP, errno.EACCES):
                    raise


@contextmanager
def stage_directory(parent: int, prefix: str, *, records: int | None = None):
    """Hold the stage's lease until its files are published or removed."""
    if records is not None:
        prefix = _copy_prefix(*identity(parent))
    reclaim(parent, prefix, records=records)
    name = prefix + secrets.token_hex(16)
    os.mkdir(name, mode=0o700, dir_fd=parent)
    try:
        directory = os.open(name, READ_DIRECTORY, dir_fd=parent)
    except OSError:
        with suppress(OSError):
            os.rmdir(name, dir_fd=parent)
        raise
    try:
        try:
            if not _private(directory):
                raise PermissionError("The capture stage is no longer private.")
            fcntl.flock(directory, fcntl.LOCK_EX | fcntl.LOCK_NB)
            if records is not None:
                with new_file(records, name, "wb") as record:
                    try:
                        record.write(_signature(directory))
                        record.flush()
                    except OSError:
                        unlink(records, name)
                        raise
        except BaseException:
            _remove_directory(parent, name, directory)
            raise
        try:
            yield directory
        finally:
            _clear(parent, name, directory, records)
    finally:
        os.close(directory)


def new_file(directory: int, name: str, mode: str):
    fd = os.open(name, os.O_RDWR | os.O_CREAT | os.O_EXCL, 0o600, dir_fd=directory)
    return os.fdopen(fd, mode)
