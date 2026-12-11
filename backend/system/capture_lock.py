"""Capture publication and changes to the places it writes, serialized across gateway processes."""

from __future__ import annotations

import fcntl
import os
import secrets
import stat
from contextlib import contextmanager

from . import paths


@contextmanager
def _lock_file():
    path = paths.runtime_dir() / "captures.lock"
    fd = os.open(path, os.O_RDWR | os.O_CREAT | os.O_NOFOLLOW | os.O_NONBLOCK, 0o600)
    try:
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            raise OSError(f"{path} is not a regular file.")
        yield fd
    finally:
        os.close(fd)


# Where each epoch is kept in the lock file, 16 bytes each: the captures', then the battery saves'.
CAPTURES = 0
SAVES = 16


def epoch(part: int = CAPTURES) -> bytes:
    """Without waiting for a reset in progress."""
    with _lock_file() as fd:
        return os.pread(fd, 16, part)


def _advance(fd: int, parts: tuple[int, ...]) -> None:
    for part in parts:
        if os.pwrite(fd, secrets.token_bytes(16), part) != 16:
            raise OSError("Could not update the capture reset marker.")


@contextmanager
def capture_changes(*, reset: tuple[int, ...] = (), part: int = CAPTURES):
    """A reset changes the epochs of what it removes on both sides of its work, so an upload that started before or
    during it, in any gateway process, cannot publish afterwards. Yields ``part``'s epoch."""
    with _lock_file() as fd:
        fcntl.flock(fd, fcntl.LOCK_EX)
        _advance(fd, reset)
        try:
            yield os.pread(fd, 16, part)
        finally:
            _advance(fd, reset)
