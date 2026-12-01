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
            value = handle.read(limit + 1)
        if len(value) > limit or stamp(os.fstat(fd)) != revision:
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


def record_text(path: Path, limit: int) -> str | None:
    """Read a provenance record relative to the game's own state directory. Only absence returns None."""
    flags = getattr(os, "O_SEARCH", getattr(os, "O_PATH", os.O_RDONLY)) | os.O_DIRECTORY | os.O_NOFOLLOW
    try:
        directory = os.open(path.parent, flags)
    except FileNotFoundError:
        return None
    try:
        try:
            info = os.stat(path.name, dir_fd=directory, follow_symlinks=False)
        except FileNotFoundError:
            return None
        if not S_ISREG(info.st_mode) or info.st_size > limit:
            raise OSError(f"Expected a bounded regular file for {path.name}")
        reader = _cached_text if _active.get() and info.st_size <= _MAX_TEXT_BYTES else _regular_text
        return reader(path, limit, stamp(info), directory)
    finally:
        os.close(directory)
