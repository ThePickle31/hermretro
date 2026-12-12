"""Never the records that belong to the files they were made for (``RECORDS``) nor the folder lock's file (the change
moves that one itself, so the lock follows the game). Where the new version has a file of the same name (letter case
and Unicode spelling aside), the user's is kept beside it as ``<name> (yours)``. Every move is one rename on the same
disk, so ``undo`` can reverse it.
"""

from __future__ import annotations

import os
import unicodedata
from pathlib import Path

from ...system import capture_staging
from ...catalog import game_card, layout, play

# Records a change never carries: each belongs to the files it was made for (the LICENSE hermretro wrote, too).
RECORDS = (
    layout.IDENTITY_FILE,
    layout.INSTALL_FILE,
    layout.IMPORTED_FILE,
    layout.PUBLISH_FILE,
    layout.PENDING_FILE,
    layout.LICENCE_FILE,
    layout.SLOT_FILE,
    play.KEPT_ROM_FILE,
)
# build/ entries a change never carries: the game's ROM comes with the new version, with its symbols when it has
# them, and web/ is made again from it.
_FRESH_BUILD = frozenset({*(name.rsplit("/", 1)[1] for name in (*layout.GAME_ROMS, *layout.DEBUG_FOLDERS)), "web"})


def carry(old: Path, new: Path, moved: list, kept: list) -> None:
    """Every move is appended to ``moved`` as ``(new path, old path)``; ``kept`` gets each file kept beside the new
    version's own as ``<name> (yours)``."""
    for name in sorted(os.listdir(old)):
        here = old / name
        if name == layout.STATE_DIR and _folder(here):
            (new / name).mkdir(exist_ok=True)
            for record in sorted(os.listdir(here)):
                if record != game_card.LOCK_FILE and record not in RECORDS:
                    _merge(here / record, new / name, moved, kept)
        elif name == "build" and _folder(here):
            (new / name).mkdir(exist_ok=True)
            for item in sorted(os.listdir(here)):
                if item not in _FRESH_BUILD:
                    _merge(here / item, new / name, moved, kept)
        elif layout.kind_of(old, name) == "local":
            if name.casefold() == "captures" and _folder(here):
                capture_staging.cancel_copies(here)
            _merge(here, new, moved, kept)


def undo(moved: list) -> list:
    """Newest first. Returns the moves that could not be undone (each still at its new path)."""
    stuck = []
    for there, here in reversed(moved):
        try:
            os.rename(there, here)
        except OSError:
            stuck.append((there, here))
    return stuck


def _merge(path: Path, into: Path, moved: list, kept: list) -> None:
    existing = same_name(into, path.name)
    if existing is None:
        _move(path, into / path.name, moved)
    elif _folder(path) and _folder(existing):
        for item in sorted(os.listdir(path)):
            _merge(path / item, existing, moved, kept)
    else:
        target = _free(into, path)
        _move(path, target, moved)
        kept.append(str(target))


def same_name(folder: Path, name: str) -> Path | None:
    """The entry of ``folder`` that is ``name`` on a Mac's disk (letter case and Unicode spelling aside)."""
    key = unicodedata.normalize("NFC", name).casefold()
    for other in os.listdir(folder):
        if unicodedata.normalize("NFC", other).casefold() == key:
            return folder / other
    return None


def _free(folder: Path, path: Path) -> Path:
    stem, suffix = (path.stem, path.suffix) if path.is_file() else (path.name, "")
    for number in range(1, 1000):
        candidate = f"{stem} ({'yours' if number == 1 else f'yours {number}'}){suffix}"
        if same_name(folder, candidate) is None:
            return folder / candidate
    raise OSError(f"No free name for {path.name} in {folder}.")


def _move(source: Path, target: Path, moved: list) -> None:
    os.rename(source, target)
    moved.append((target, source))


def _folder(path: Path) -> bool:
    return path.is_dir() and not path.is_symlink()
