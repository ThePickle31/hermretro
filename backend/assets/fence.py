"""A delete fences the game's folder instead of walking its versions: they are filed by a hash of the folder and the
image's path (``versions._versions_dir``), so those of an image the user renamed or removed cannot be found from the
game. Versions kept (each file's own write time) only before the fence are a deleted game's. Versions that move into
a fenced folder's place with their game get a mark newer than the fence (``claim``), since a move keeps file times."""

from __future__ import annotations

import errno
import fcntl
import json
import os
import stat
from contextlib import contextmanager
from pathlib import Path

from ..hermes import host
from ..system.paths import write_json_atomic

FENCE = "deleted.json"
CLAIMED = "claimed"  # a mark in a versions folder; never a kept version (those are named <digits><image suffix>)


def _place() -> Path:
    return host._data_dir() / "asset-versions"


@contextmanager
def _locked():
    place = _place()
    place.mkdir(parents=True, exist_ok=True)
    with open(place / ".deleted.lock", "a+") as handle:
        fcntl.flock(handle, fcntl.LOCK_EX)
        try:
            yield
        finally:
            fcntl.flock(handle, fcntl.LOCK_UN)


def _read() -> dict:
    try:
        data = json.loads((_place() / FENCE).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    return data if isinstance(data, dict) else {}


def fence(root: str, at: float) -> None:
    with _locked():
        data = _read()
        data[str(root)] = max(at, data.get(str(root)) or 0)
        write_json_atomic(_place() / FENCE, data)


def fenced_at(root: Path) -> float | None:
    value = _read().get(str(root))
    return value if isinstance(value, (int, float)) and not isinstance(value, bool) else None


def claim(folder: Path) -> None:
    """Never through a link, symbolic or hard (``OSError`` on one, before anything moves)."""
    directory = os.open(folder, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        mark = os.open(CLAIMED, os.O_WRONLY | os.O_CREAT | os.O_NOFOLLOW, 0o600, dir_fd=directory)
        try:
            found = os.fstat(mark)
            if not stat.S_ISREG(found.st_mode) or found.st_nlink != 1:
                raise OSError(errno.EMLINK, "A versions folder's mark is a link.", CLAIMED)
            os.utime(mark)
        finally:
            os.close(mark)
    finally:
        os.close(directory)


def stale(folder: Path, root: Path) -> bool:
    at = fenced_at(root)
    if at is None:
        return False
    try:
        newest = max((entry.stat().st_mtime for entry in os.scandir(folder) if entry.is_file()), default=None)
    except FileNotFoundError:
        return False
    return newest is None or newest < at
