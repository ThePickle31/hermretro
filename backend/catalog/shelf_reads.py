"""Small, versioned file reads for the shelf. Mutations and strict reads go straight to disk."""

from __future__ import annotations

import os
from contextlib import contextmanager
from contextvars import ContextVar
from functools import lru_cache
from pathlib import Path
from stat import S_ISREG

_active = ContextVar("shelf_reads", default=False)
_MAX_TEXT_BYTES = 16 * 1024


@contextmanager
def reading(enabled: bool = True):
    token = _active.set(enabled)
    try:
        yield
    finally:
        _active.reset(token)


def stamp(info: os.stat_result) -> tuple[int, ...]:
    """Detect replacement, in-place edits, restored mtimes and changes in access permissions."""
    return info.st_dev, info.st_ino, info.st_mode, info.st_mtime_ns, info.st_ctime_ns, info.st_size


class _FileChanged(OSError):
    pass


def _regular_text(path: Path, limit: int, revision: tuple[int, ...], directory: int | None = None) -> str:
    flags = os.O_RDONLY | os.O_NONBLOCK
    if directory is not None:
        flags |= os.O_NOFOLLOW
    fd = os.open(path if directory is None else path.name, flags, dir_fd=directory)
    try:
        info = os.fstat(fd)
        if not S_ISREG(info.st_mode) or info.st_size > limit or stamp(info) != revision:
            raise _FileChanged("The record changed before it could be read")
        with os.fdopen(fd, "rb", closefd=False) as handle:
            value = handle.read(info.st_size + 1)
        if len(value) != info.st_size or stamp(os.fstat(fd)) != revision:
            raise _FileChanged("The record changed while being read")
    finally:
        os.close(fd)
    return value.decode("utf-8").replace("\r\n", "\n").replace("\r", "\n")


_cached_text = lru_cache(maxsize=1024)(_regular_text)


def read_text(path: Path, info: os.stat_result | None = None) -> str:
    if _active.get():
        info = path.stat() if info is None else info
        if S_ISREG(info.st_mode) and info.st_size <= _MAX_TEXT_BYTES:
            try:
                return _cached_text(path, _MAX_TEXT_BYTES, stamp(info))
            except _FileChanged:
                pass
    return path.read_text(encoding="utf-8")


def _open_record_directory(path: Path) -> int:
    flags = getattr(os, "O_SEARCH", getattr(os, "O_PATH", os.O_RDONLY)) | os.O_DIRECTORY | os.O_NOFOLLOW
    return os.open(path, flags)


def _record_info(directory: int | None, name: str | Path) -> os.stat_result | None:
    try:
        return os.stat(name, dir_fd=directory, follow_symlinks=False)
    except FileNotFoundError:
        return None


def _record_text(path: Path, limit: int, directory: int, info: os.stat_result | None, *, cached: bool) -> str | None:
    if info is None:
        return None
    if not S_ISREG(info.st_mode) or info.st_size > limit:
        raise OSError(f"Expected a bounded regular file for {path.name}")
    reader = _cached_text if cached and info.st_size <= _MAX_TEXT_BYTES else _regular_text
    return reader(path, limit, stamp(info), directory)


def record_text(path: Path, limit: int) -> str | None:
    """Read a provenance record relative to the game's own state directory. Only absence returns None."""
    try:
        directory = _open_record_directory(path.parent)
    except FileNotFoundError:
        return None
    try:
        info = _record_info(directory, path.name)
        return _record_text(path, limit, directory, info, cached=_active.get())
    finally:
        os.close(directory)


@contextmanager
def stable_records(folder: Path):
    """Read related records from one directory and provide a verifier that needs only stat calls."""
    directory = _open_record_directory(folder)
    try:
        published = stamp(os.fstat(directory))
        revisions = {}

        def read(name: str, limit: int) -> str | None:
            info = _record_info(directory, name)
            revisions[name] = stamp(info) if info is not None else None
            return _record_text(folder / name, limit, directory, info, cached=False)

        def check_directory():
            if stamp(folder.lstat()) != published:
                raise _FileChanged("The record directory changed while it was in use")

        def verify():
            check_directory()
            for name, revision in revisions.items():
                current = _record_info(None, folder / name)
                if (stamp(current) if current is not None else None) != revision:
                    raise _FileChanged("The record changed while it was in use")
            check_directory()

        yield read, verify
        verify()
    finally:
        os.close(directory)
