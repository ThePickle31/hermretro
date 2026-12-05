"""Keeping a project that was made outside the library (a benchmark run's game) as one of the user's own games: a
copy of its folder in the games folder, registered like a game the user made, with its source.

The folder copied was written by a model, so nothing in it is trusted to say where a read goes: every folder and
file is opened from its parent's descriptor without following a link, only plain files with one name are copied,
and the whole is held to an installed game's limits. The copy is made in a staging folder of the games folder and
moved into place whole; a keep that fails leaves nothing behind. Standard library only: the library's front door
exports it, and the broker imports that.
"""

from __future__ import annotations

import os
import shutil
import stat
import tempfile
from pathlib import Path

from ..system import paths
from . import install_check, layout
from .games import Registry
from .install_locks import changes_open, games_lock, unique_folder

MAX_DEPTH = 24
STAGING = ".keep-"
CHUNK = 1024 * 1024
# What says a game came from somewhere else or was published: a kept game is the user's own, new to the library.
FOREIGN_RECORDS = (
    layout.INSTALL_FILE,
    layout.PUBLISH_FILE,
    layout.PENDING_FILE,
    layout.IMPORTED_FILE,
    layout.SLOT_FILE,
)
# Where a kept game came from, as its keeper named it (``origin``): kept with the copy, never taken from the source.
ORIGIN_FILE = "kept-from.json"
_FOLDER = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
_FILE = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK


class KeepError(Exception):
    """A keep that was refused: ``code`` and a sentence for the user."""

    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


class _Budget:
    def __init__(self):
        self.bytes = install_check.MAX_TOTAL_BYTES
        self.files = install_check.MAX_FILES

    def entry(self) -> None:
        """One more file or folder: folders count too, so a tree of empty ones is not walked without end."""
        self.files -= 1
        if self.files < 0:
            raise KeepError("TOO_MANY", f"The game has more than {install_check.MAX_FILES} files and folders.")

    def take(self, count: int) -> None:
        self.bytes -= count
        if self.bytes < 0:
            raise KeepError("TOO_BIG", "The game is larger than 50 MB.")


def _copy_file(folder: int, name: str, target: Path, shown: str, budget: _Budget) -> None:
    try:
        handle = os.open(name, _FILE, dir_fd=folder)
    except OSError as error:
        raise KeepError("NOT_PLAIN", f"{shown} is a link or cannot be read; a game holds only plain files.") from error
    with os.fdopen(handle, "rb") as reader:
        info = os.fstat(reader.fileno())
        if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1:
            raise KeepError("NOT_PLAIN", f"{shown} is not a plain file of this game's own.")
        with open(target, "xb") as writer:
            while chunk := reader.read(CHUNK):
                budget.take(len(chunk))
                writer.write(chunk)
    os.chmod(target, 0o600 | (info.st_mode & 0o100))
    # The build record says what the game was built from and when: a copy keeps each file's time.
    os.utime(target, ns=(info.st_atime_ns, info.st_mtime_ns))


def _copy_folder(folder: int, target: Path, shown: str, budget: _Budget, depth: int = 0) -> None:
    if depth > MAX_DEPTH:
        raise KeepError("TOO_DEEP", "The game's folders are nested too deep.")
    names = []
    with os.scandir(folder) as entries:  # counted as they are read: a folder past the limit is not listed whole
        for entry in entries:
            budget.entry()
            names.append(entry.name)
    for name in sorted(names):
        below = f"{shown}{name}"
        info = os.stat(name, dir_fd=folder, follow_symlinks=False)
        if stat.S_ISDIR(info.st_mode):
            try:
                inner = os.open(name, _FOLDER, dir_fd=folder)
            except OSError as error:
                raise KeepError("NOT_PLAIN", f"{below} cannot be read.") from error
            try:
                os.mkdir(target / name, 0o700)
                _copy_folder(inner, target / name, below + "/", budget, depth + 1)
            finally:
                os.close(inner)
            os.utime(target / name, ns=(info.st_atime_ns, info.st_mtime_ns))
        else:
            _copy_file(folder, name, target / name, below, budget)


def _rehomed(value, old: str, new: str):
    """``value`` with every path inside ``old`` put inside ``new``: a build record names its ROM by its whole path."""
    if isinstance(value, str):
        return new + value[len(old) :] if value == old or value.startswith(old + os.sep) else value
    if isinstance(value, dict):
        return {key: _rehomed(item, old, new) for key, item in value.items()}
    if isinstance(value, list):
        return [_rehomed(item, old, new) for item in value]
    return value


def _held(registry: Registry, identity: str | None) -> bool:
    """Whether a game of the library already has this game id: one id is one game."""
    if identity is None:
        return False
    for entry in registry.load()["games"].values():
        root = entry.get("projectRoot") if isinstance(entry, dict) else None
        if isinstance(root, str) and os.path.isdir(root) and layout.game_identity(Path(root)) == identity:
            return True
    return False


def kept_from(root: Path) -> dict:
    """The origin a kept game's keeper named (``keep_project``'s ``origin``), empty for any other game."""
    return layout.state(root, ORIGIN_FILE)


def _kept_before(registry: Registry, origin: dict | None) -> dict | None:
    """The library's game an earlier keep of this origin made, whatever game id it has."""
    if not origin:
        return None
    for game, entry in registry.load()["games"].items():
        root = entry.get("projectRoot") if isinstance(entry, dict) else None
        if isinstance(root, str) and os.path.isdir(root) and kept_from(Path(root)) == origin:
            return registry.get(game)
    return None


def keep_project(
    source: int, where: str, title: str | None, build: dict | None = None, origin: dict | None = None
) -> dict:
    """Copy the project whose folder is open as ``source`` (a descriptor the caller reached through no link; ``where``
    is that folder's real path) into the games folder and register it as the user's own game. ``build`` is the
    record of its last build, kept with its paths moved to the copy, so a game whose files are unchanged plays at
    once. ``origin`` names where the project came from, in the caller's own words (a benchmark run): it is kept with
    the copy, and a keep asked again with the same origin answers the copy already made (found by its origin, whatever
    game id it was given) instead of making another. Answers the library's entry. Raises ``KeepError``:
    ``ALREADY_KEPT`` when a game of another origin has this game id."""
    games = paths.games_dir(create=True)
    registry = Registry(paths.library_dir())
    with changes_open():
        before = _kept_before(registry, origin)
        if before is not None:
            return before  # this very keep, made before: its asker did not get to hear of it
        stage = Path(tempfile.mkdtemp(prefix=STAGING, dir=games))  # the same disk as the games: moved in whole
        try:
            copy = stage / "game"
            copy.mkdir(mode=0o700)
            _copy_folder(source, copy, "", _Budget())
            if layout.project_file(copy) is None:
                raise KeepError("NO_PROJECT", "This run made no game project to keep.")
            for name in (*FOREIGN_RECORDS, ORIGIN_FILE):
                (copy / layout.STATE_DIR / name).unlink(missing_ok=True)
            layout.ensure(copy)
            if origin is not None:
                layout.write_state(copy, ORIGIN_FILE, origin)
            if _held(registry, layout.game_identity(copy)):
                raise KeepError("ALREADY_KEPT", "This game is already in your games.")
            with games_lock(games):
                root = unique_folder(games, title or layout.project_title(copy))
                os.rename(copy, root)
        finally:
            shutil.rmtree(stage, ignore_errors=True)
        real = os.path.realpath(root)
        try:
            entry = registry.upsert(real, build=_rehomed(build, where, real) if isinstance(build, dict) else None)
        except OSError:
            entry = None
        if entry is None:
            shutil.rmtree(root, ignore_errors=True)  # the copy just made, which no game of the library is
            raise KeepError("NOT_KEPT", "The game could not be added to your games.")
        return entry
