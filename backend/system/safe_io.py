"""Shared stdlib-only filesystem helpers: no-follow reads, atomic writes, hashing, and path checks."""

from __future__ import annotations

import hashlib
import os
import shutil
import stat
import sys
import tempfile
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


def atomic_write_bytes(path: Path, data: bytes, *, replace: bool = True) -> None:
    """Publish complete bytes from a private sibling file. With replace=False the first writer wins."""
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(dir=path.parent, prefix=f".{path.name}.", suffix=".tmp")
    try:
        with os.fdopen(fd, "wb") as stream:
            stream.write(data)
        if replace:
            os.replace(temporary, path)
        else:
            try:
                os.link(temporary, path)
            except FileExistsError:
                pass
    finally:
        Path(temporary).unlink(missing_ok=True)


class FileTooLarge(OSError):
    """A bounded read would exceed its caller's limit."""


def read_nofollow(path: Path, *, max_bytes: int) -> tuple[bytes, os.stat_result]:
    """Read a regular file and its metadata from the same descriptor. Never wait on a pipe."""
    with os.fdopen(os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK), "rb") as stream:
        info = os.fstat(stream.fileno())
        if not stat.S_ISREG(info.st_mode):
            raise OSError(f"Not a regular file: {path}")
        if info.st_size <= max_bytes:
            data = stream.read(max_bytes + 1)
            if len(data) <= max_bytes:
                return data, info
    raise FileTooLarge(f"File exceeds {max_bytes} bytes: {path}")


def remove_tree(path: Path) -> None:
    """Delete a tree, making read-only folders (from extracted archives) writable when a delete is refused."""

    def retry(function, failed, _info):
        try:
            parent = os.path.dirname(failed)
            # Only inside the tree being deleted: the folder that holds it is never made writable.
            if Path(parent).is_relative_to(path):
                os.chmod(parent, 0o700)
            if os.path.isdir(failed) and not os.path.islink(failed):
                os.chmod(failed, 0o700)
            function(failed)
        except OSError:
            pass

    if sys.version_info >= (3, 12):
        shutil.rmtree(path, onexc=retry)
    else:
        shutil.rmtree(path, onerror=retry)


def folder_bytes(path: Path) -> int:
    """Count bytes in a file or folder tree without following symlinks."""
    if path.is_symlink() or path.is_file():
        return path.lstat().st_size
    return sum(child.lstat().st_size for child in path.rglob("*") if not child.is_dir() or child.is_symlink())
