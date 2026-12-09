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


def epoch() -> bytes:
    """Without waiting for a reset in progress."""
    with _lock_file() as fd:
        return os.pread(fd, 16, 0)


def _advance(fd: int) -> None:
    if os.pwrite(fd, secrets.token_bytes(16), 0) != 16:
        raise OSError("Could not update the capture reset marker.")


@contextmanager
def capture_changes(*, reset: bool = False):
    """A reset changes the epoch on both sides of its work, so an upload that started before or during it, in any
    gateway process, cannot publish afterwards."""
    with _lock_file() as fd:
        fcntl.flock(fd, fcntl.LOCK_EX)
        if reset:
            _advance(fd)
        try:
            yield os.pread(fd, 16, 0)
        finally:
            if reset:
                _advance(fd)
