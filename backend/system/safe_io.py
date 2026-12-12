"""Shared stdlib-only filesystem helpers: no-follow reads, atomic writes, hashing, and path checks."""

from __future__ import annotations

import hashlib
import os
import stat
import threading
from pathlib import Path


def same_folder(left: Path | str | None, right: Path | str | None) -> bool:
    """Whether ``left`` and ``right`` refer to the same directory (by inode when both exist, else realpath)."""
    if not left or not right:
        return False
    try:
        return os.path.samefile(left, right)
    except (OSError, TypeError, ValueError):
        try:
            return os.path.realpath(left) == os.path.realpath(right)
        except (OSError, TypeError, ValueError):
            return False


def file_sha256(path: Path | str, *, chunk_size: int = 1 << 20) -> str:
    digest = hashlib.sha256()
    with Path(path).open("rb") as handle:
        for block in iter(lambda: handle.read(chunk_size), b""):
            digest.update(block)
    return digest.hexdigest()


def atomic_write_bytes(path: Path | str, data: bytes, *, mode: int | None = None) -> None:
    """Write ``data`` to a sibling temp file and atomically replace ``path``."""
    target = Path(path)
    temporary = target.with_name(f".{target.name}.{os.getpid()}.{threading.get_ident()}.tmp")
    try:
        temporary.write_bytes(data)
        if mode is not None:
            os.chmod(temporary, mode)
        os.replace(temporary, target)
    finally:
        temporary.unlink(missing_ok=True)


def atomic_write_text(path: Path | str, text: str, *, encoding: str = "utf-8", mode: int | None = None) -> None:
    atomic_write_bytes(path, text.encode(encoding), mode=mode)


def read_nofollow(path: Path | str, *, max_bytes: int | None = None) -> bytes:
    """Read a regular file without following symlinks, refusing files larger than ``max_bytes``."""
    flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0)
    fd = os.open(Path(path), flags)
    try:
        info = os.fstat(fd)
        if not stat.S_ISREG(info.st_mode):
            raise OSError(f"not a regular file: {path}")
        if max_bytes is not None and info.st_size > max_bytes:
            raise ValueError(f"file exceeds {max_bytes} bytes: {path}")
        with os.fdopen(fd, "rb", closefd=False) as handle:
            data = handle.read(max_bytes + 1) if max_bytes is not None else handle.read()
        if max_bytes is not None and len(data) > max_bytes:
            raise ValueError(f"file exceeds {max_bytes} bytes: {path}")
        return data
    finally:
        os.close(fd)
