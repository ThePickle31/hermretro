"""Coordinate capture publication and changes to the places it writes across gateway processes."""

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


def epoch() -> bytes:
    """Read the reset epoch before an upload starts, without waiting for a reset in progress."""
    with _lock_file() as fd:
        return os.pread(fd, 16, 0)


def _advance(fd: int) -> None:
    if os.pwrite(fd, secrets.token_bytes(16), 0) != 16:
        raise OSError("Could not update the capture reset marker.")


@contextmanager
def capture_changes(*, reset: bool = False):
    """Serialize publication, reset, and folder changes that move captures. Yields the current reset epoch.

    A reset changes the epoch on both sides of its work. Uploads that started before or during a reset
    cannot publish afterwards, even when the upload and reset are in different gateway processes.
    """
    with _lock_file() as fd:
        fcntl.flock(fd, fcntl.LOCK_EX)
        if reset:
            _advance(fd)
        try:
            yield os.pread(fd, 16, 0)
        finally:
            if reset:
                _advance(fd)
