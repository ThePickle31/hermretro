"""Private capture files on the runtime and destination filesystems."""

from __future__ import annotations

import errno
import fcntl
import os
import re
import secrets
import stat
from contextlib import contextmanager, suppress

from ..system import paths

RUNTIME_STAGE_PREFIX = "capture-"
READ_DIRECTORY = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW


@contextmanager
def runtime_directory():
    directory = os.open(paths.runtime_dir(), READ_DIRECTORY)
    try:
        yield directory
    finally:
        os.close(directory)


def identity(fd: int) -> tuple[int, int]:
    info = os.fstat(fd)
    return info.st_dev, info.st_ino


def unlink(directory: int, name: str) -> None:
    with suppress(FileNotFoundError):
        os.unlink(name, dir_fd=directory)


def _clear(parent: int, name: str, directory: int) -> None:
    unlink(directory, "media")
    unlink(directory, "metadata")
    with suppress(FileNotFoundError):
        entry = os.stat(name, dir_fd=parent, follow_symlinks=False)
        if (entry.st_dev, entry.st_ino) == identity(directory):
            os.rmdir(name, dir_fd=parent)


def _private(directory: int) -> bool:
    info = os.fstat(directory)
    return info.st_uid == os.getuid() and stat.S_IMODE(info.st_mode) == 0o700


def reclaim(parent: int, prefix: str) -> None:
    """Clear abandoned stages. Creation and enumeration both hold the capture lock."""
    pattern = re.compile(re.escape(prefix) + r"[0-9a-f]{32}")
    for name in os.listdir(parent):
        if not pattern.fullmatch(name):
            continue
        try:
            directory = os.open(name, READ_DIRECTORY, dir_fd=parent)
        except OSError as error:
            if error.errno in (errno.ENOENT, errno.ENOTDIR, errno.ELOOP, errno.EACCES):
                continue
            raise
        try:
            if not _private(directory):
                continue
            try:
                fcntl.flock(directory, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError:
                continue
            _clear(parent, name, directory)
        finally:
            os.close(directory)


@contextmanager
def stage_directory(parent: int, prefix: str):
    """Hold the stage's lease until its files are published or removed."""
    reclaim(parent, prefix)
    name = prefix + secrets.token_hex(16)
    os.mkdir(name, mode=0o700, dir_fd=parent)
    directory = os.open(name, READ_DIRECTORY, dir_fd=parent)
    try:
        if not _private(directory):
            raise PermissionError("The capture stage is no longer private.")
        fcntl.flock(directory, fcntl.LOCK_EX | fcntl.LOCK_NB)
        try:
            yield directory
        finally:
            _clear(parent, name, directory)
    finally:
        os.close(directory)


def new_file(directory: int, name: str, mode: str):
    fd = os.open(name, os.O_RDWR | os.O_CREAT | os.O_EXCL, 0o600, dir_fd=directory)
    return os.fdopen(fd, mode)
