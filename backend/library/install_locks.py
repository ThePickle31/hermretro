"""The locks every install, update, go back and publish of a game takes, and the factory reset's pause of them all.
Standard library only.

    id_lock(games, identifier, wait=)   one install, update, go back or publish of a game id at a time
    root_lock(library_id, shared=)      local readers share a lock that excludes replacements of that library path
    games_lock(games)                    names and folders in the games folder change one at a time
    unique_folder(games, title)          a folder name in the games folder no game has yet (under games_lock)
    changes_open()                       a change of the library's games: the factory reset waits for its end
    changes_paused()                     the factory reset's games part: no change starts while it runs

An install, an update and a go back take ``changes.lock`` (in the run folder, ``paths.runtime_dir()``, which the reset
keeps) shared from their first step (settling the link) to their last, and each id lock takes it too, without waiting;
the reset takes it exclusively, without waiting. So a reset is refused while any install, update, go back, publish or
update check runs, and none of those starts while a reset deletes the games. The id and games locks
are files in the games folder's own record folder (``<games>/.hermretro-installs/``), outside every game folder, so
they hold while a game folder is renamed. All are ``fcntl`` file locks, on Linux and macOS alike.
"""

from __future__ import annotations

import fcntl
import os
import re
import threading
import time
from contextlib import contextmanager
from pathlib import Path

from ..system import paths

# The games folder's own record folder: the install locks, the previous versions kept for Go back and what a change
# left that the user may need (recovered/).
STATE = ".hermretro-installs"
CHANGES_LOCK = "changes.lock"
RESETTING = "hermretro is being reset. Try again when the reset has finished."
BUSY_FOR_RESET = "A game is being installed, updated, published or checked for updates. Try again when it has finished."
_held = threading.local()


class SwapError(Exception):
    """A change of a game's folders that did not happen, or did not finish: ``code``, a sentence for the user, and
    ``details`` (``kept``: where what the user may need is, with ``RECOVERY_NEEDED``)."""

    def __init__(self, code: str, message: str, **details):
        super().__init__(message)
        self.code = code
        self.message = message
        self.details = details

    def to_dict(self) -> dict:
        return {"ok": False, "code": self.code, "error": self.message, **self.details}


@contextmanager
def id_lock(games: Path, identifier: str, *, wait: float | None = None):
    """One install, update, go back or publish of a game id at a time on this machine. Taken again by the same thread,
    it is already held. ``wait``: give up after that many seconds (``SwapError`` ``GAME_BUSY``) instead of waiting for as
    long as it takes. Refused at once while the factory reset runs."""
    held = _held.__dict__.setdefault("ids", set())
    key = (os.path.realpath(games), identifier)
    if key in held:
        yield
        return
    folder = Path(games) / STATE
    with changes_open():
        folder.mkdir(exist_ok=True)
        with open(folder / f"{identifier}.lock", "a+") as handle:
            _take(handle, wait)
            held.add(key)
            try:
                yield
            finally:
                held.discard(key)
                fcntl.flock(handle, fcntl.LOCK_UN)


def _take(handle, wait: float | None, *, kind: int = fcntl.LOCK_EX) -> None:
    if wait is None:
        fcntl.flock(handle, kind)
        return
    deadline = time.monotonic() + wait
    while True:
        try:
            fcntl.flock(handle, kind | fcntl.LOCK_NB)
            return
        except BlockingIOError:
            if time.monotonic() >= deadline:
                raise SwapError("GAME_BUSY", "Another install, update or publish of this game is running.") from None
            time.sleep(0.1)


@contextmanager
def root_lock(library_id: str, *, shared: bool = False, create: bool = True):
    """Guard a library path even while its folder, game identity or registry entry is away. A probe by library id
    can skip creating a lock file: every change that moves the path already has one before the move."""
    path = paths.runtime_dir() / f"game-root-{library_id}.lock"
    try:
        handle = path.open("a+" if create else "r")
    except FileNotFoundError:
        if create:
            raise
        yield
        return
    with handle:
        _take(handle, 0, kind=fcntl.LOCK_SH if shared else fcntl.LOCK_EX)
        try:
            yield
        finally:
            fcntl.flock(handle, fcntl.LOCK_UN)


@contextmanager
def games_lock(games: Path):
    """Choosing a game folder's name and moving folders in and out of the games folder happen one at a time."""
    folder = Path(games) / STATE
    folder.mkdir(exist_ok=True)
    with open(folder / "games.lock", "a+") as handle:
        fcntl.flock(handle, fcntl.LOCK_EX)
        try:
            yield
        finally:
            fcntl.flock(handle, fcntl.LOCK_UN)


@contextmanager
def changes_open():
    """Hold off the factory reset while a change of the library's games runs (``changes.lock`` shared); ``GAME_BUSY``
    at once while a reset runs. Taken again by the same thread, it is already held."""
    if getattr(_held, "changes", False):
        yield
        return
    with _changes(fcntl.LOCK_SH, RESETTING):
        _held.changes = True
        try:
            yield
        finally:
            _held.changes = False


@contextmanager
def changes_paused():
    """The factory reset's games part: no install, update, go back, publish or update check runs meanwhile, or starts
    (``changes.lock`` exclusive); ``GAME_BUSY`` at once while one runs."""
    with _changes(fcntl.LOCK_EX, BUSY_FOR_RESET):
        yield


@contextmanager
def _changes(kind: int, busy: str):
    with open(paths.runtime_dir() / CHANGES_LOCK, "a+") as handle:
        try:
            fcntl.flock(handle, kind | fcntl.LOCK_NB)
        except BlockingIOError:
            raise SwapError("GAME_BUSY", busy) from None
        try:
            yield
        finally:
            fcntl.flock(handle, fcntl.LOCK_UN)


MAX_FOLDER_CHARS = 60


def unique_folder(games: Path, title: str) -> Path:
    """A folder in ``games`` named after the game that does not exist yet (``Name``, ``Name (1)``, ``Name (2)``, …),
    letter case aside (a Mac's disk)."""
    name = (
        re.sub(r"[/\\:\x00-\x1f\x7f]", " ", title or "").strip().strip(".").strip()[:MAX_FOLDER_CHARS].strip() or "Game"
    )
    taken = {entry.casefold() for entry in os.listdir(games)}
    for number in range(1000):
        candidate = name if number == 0 else f"{name} ({number})"
        if candidate.casefold() not in taken:
            return games / candidate
    raise SwapError("NO_FOLDER", f"There are too many games named {name}.")
