"""Shared stdlib-only POSIX file locking for backend features and the broker."""

from __future__ import annotations

import contextlib
import fcntl
import os
from collections.abc import Iterator
from pathlib import Path


@contextlib.contextmanager
def file_lock(path: Path, *, shared: bool = False, create: bool = True, blocking: bool = True) -> Iterator[int]:
    """Acquire an advisory ``fcntl.flock`` lock on ``path`` and release it on exit."""
    target = Path(path)
    if create:
        target.parent.mkdir(parents=True, exist_ok=True)
    flags = (os.O_RDONLY if shared else os.O_RDWR) | (os.O_CREAT if create else 0) | getattr(os, "O_NOFOLLOW", 0)
    fd = os.open(target, flags, 0o600)
    try:
        op = (fcntl.LOCK_SH if shared else fcntl.LOCK_EX) | (0 if blocking else fcntl.LOCK_NB)
        fcntl.flock(fd, op)
        try:
            yield fd
        finally:
            fcntl.flock(fd, fcntl.LOCK_UN)
    finally:
        os.close(fd)
