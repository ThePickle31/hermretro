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


@lru_cache(maxsize=1024)
def _text(path: Path, revision: tuple[int, ...]) -> str:
    with path.open(encoding="utf-8") as handle:
        # The path can be replaced between stat and open. Do not cache bytes under the wrong revision.
        before = stamp(os.fstat(handle.fileno()))
        value = handle.read(_MAX_TEXT_BYTES + 1)
        if before != revision or stamp(os.fstat(handle.fileno())) != revision:
            raise _FileChanged
    return value


class _FileChanged(Exception):
    pass


def read_text(path: Path, info: os.stat_result | None = None) -> str:
    if _active.get():
        info = path.stat() if info is None else info
        if S_ISREG(info.st_mode) and info.st_size <= _MAX_TEXT_BYTES:
            try:
                return _text(path, stamp(info))
            except _FileChanged:
                pass
    return path.read_text(encoding="utf-8")
