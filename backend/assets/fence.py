"""The image versions of a deleted game: a fence per game folder, not a walk.

Kept versions are filed flat by a hash of the game's folder and the image's path, with an older key by path alone
(``versions._versions_dir``), so the versions of an image the user renamed or removed cannot be found from the game,
and after a delete its folder is in the trash anyway. So a delete writes a fence, ``<data dir>/asset-versions/
deleted.json`` (``{<real game folder>: <deleted at>}``), and every reader of a fenced folder's versions goes through
``stale``: versions kept (each file's own write time) only before the fence are another game's, one deleted from that
folder. A reinstall, or a new project at the same path, starts with none of them; what is kept after the fence stays.
Versions that move into a fenced folder's place with their game (``moved.py``) are its game's there now: ``claim``
writes them a mark newer than the fence, so a move keeps file times and still never hides them, and moving them out
again (Keep both undone) finds them. The fence is small and per folder; the factory reset clears it with the data
folder.
"""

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
    """The game in ``root`` was deleted at ``at``: its versions kept until then are no longer anyone's."""
    with _locked():
        data = _read()
        data[str(root)] = max(at, data.get(str(root)) or 0)
        write_json_atomic(_place() / FENCE, data)


def fenced_at(root: Path) -> float | None:
    """When the game in ``root`` was last deleted, or None."""
    value = _read().get(str(root))
    return value if isinstance(value, (int, float)) and not isinstance(value, bool) else None


def claim(folder: Path) -> None:
    """The versions in ``folder`` are the game's that moves them, even to a folder fenced since they were kept: the
    mark made or touched now, never through a link, symbolic or hard (``OSError`` on one, before anything moves)."""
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
    """Whether the versions in ``folder`` (filed under ``root``) are all from before ``root``'s fence: a deleted
    game's, never shown for the game there now."""
    at = fenced_at(root)
    if at is None:
        return False
    try:
        newest = max((entry.stat().st_mtime for entry in os.scandir(folder) if entry.is_file()), default=None)
    except FileNotFoundError:
        return False
    return newest is None or newest < at
