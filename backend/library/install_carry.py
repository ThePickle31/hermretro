"""Carrying the user's own files from one version of an installed game's folder into another. Standard library only.

``carry(old, new, moved, kept)`` moves what the user has in ``old`` that the new version does not bring: the local
folders and files (``docs/``, ``captures/``, ``save-states/``, ``scratch/``, anything else), ``build/``'s other files
and the record folder's own files, never the records that belong to the files they were made for (``RECORDS``) nor the
folder lock's file (the change moves that one itself, so the lock follows the game). Folders are merged; where the
new version has a file of the same name (letter case and Unicode spelling aside), the user's is kept beside it as
``<name> (yours)``. Every move is one rename on the same disk, appended to ``moved`` so ``undo`` can reverse it.
"""

from __future__ import annotations

import os
import unicodedata
from pathlib import Path

from ..system.capture_lock import is_copy_stage
from . import game_card, layout, play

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
# build/ entries a change never carries: the game's ROM comes with the new version and web/ is made again from it.
_FRESH_BUILD = frozenset({*(name.rsplit("/", 1)[1] for name in layout.GAME_ROMS), "web"})


def carry(old: Path, new: Path, moved: list, kept: list) -> None:
    """Move the user's files from ``old`` into ``new`` (module docstring). Every move is appended to ``moved`` as
    ``(new path, old path)``; ``kept`` gets each file kept beside the new version's own as ``<name> (yours)``."""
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
            _merge(here, new, moved, kept, captures=name.casefold() == "captures")


def undo(moved: list) -> list:
    """Move everything ``moved`` names back, newest first. Returns the moves that could not be undone (each still at
    its new path)."""
    stuck = []
    for there, here in reversed(moved):
        try:
            os.rename(there, here)
        except OSError:
            stuck.append((there, here))
    return stuck


def _merge(path: Path, into: Path, moved: list, kept: list, *, captures: bool = False) -> None:
    existing = same_name(into, path.name)
    if existing is None:
        _move(path, into / path.name, moved)
    elif _folder(path) and _folder(existing):
        for item in sorted(os.listdir(path)):
            if not (captures and is_copy_stage(item)):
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
    """A name in ``folder`` for the user's ``path`` beside the new version's own: ``<name> (yours)``, ``(yours 2)``, …"""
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
