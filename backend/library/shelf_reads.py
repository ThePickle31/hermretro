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


def _regular_text(path: Path, limit: int, revision: tuple[int, ...] | None = None) -> str:
    with os.fdopen(os.open(path, os.O_RDONLY | os.O_NONBLOCK), "rb") as handle:
        info = os.fstat(handle.fileno())
        if not S_ISREG(info.st_mode) or info.st_size > limit:
            raise OSError("Expected a bounded regular record")
        before = stamp(info)
        if revision is not None and before != revision:
            raise _FileChanged
        value = handle.read(limit + 1)
        if len(value) > limit or stamp(os.fstat(handle.fileno())) != before:
            raise _FileChanged
    return value.decode("utf-8").replace("\r\n", "\n").replace("\r", "\n")


@lru_cache(maxsize=1024)
def _text(path: Path, revision: tuple[int, ...]) -> str:
    # The path can be replaced between stat and open. Do not cache bytes under the wrong revision.
    return _regular_text(path, _MAX_TEXT_BYTES, revision)


def read_text(path: Path, info: os.stat_result | None = None, *, max_bytes: int | None = None) -> str:
    cached = _active.get()
    if cached or max_bytes is not None:
        info = path.stat() if info is None else info
        regular = S_ISREG(info.st_mode)
        if max_bytes is not None and (not regular or info.st_size > max_bytes):
            raise OSError("Expected a bounded regular record")
        if cached and regular and info.st_size <= _MAX_TEXT_BYTES:
            try:
                return _text(path, stamp(info))
            except _FileChanged:
                pass
    if max_bytes is not None:
        return _regular_text(path, max_bytes)
    return path.read_text(encoding="utf-8")
