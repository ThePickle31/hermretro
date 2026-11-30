"""A game's kept image versions follow it to a new folder (an installed game's edited copy that became a game of its own,
``library.game_moved``). Versions are filed by the folder an image is shown from and the image's own path
(``versions._versions_dir``), so each image of the moved game takes its versions from its old path to its new one;
the game that took the old folder starts with none. Versions a fence of the old folder holds (``fence.stale``: a
game deleted from it before) are no one's, and never move into a folder no fence covers; those that move into a fenced
folder's place are claimed for the moved game first (``fence.claim``), so that fence never hides them; a deleted game's
versions of the same image there (all from before that fence) are removed first, as a reader of them would.

Each image's versions move in one rename. One that fails raises, and those moved so far stay at their new place: the
same move the other way (``move_game_versions(new_root, old_root)``, once the game is back in ``old_root``, Keep both
undone) takes them back."""

from __future__ import annotations

import os
import shutil
from pathlib import Path

from ..hermes import host
from . import fence, versions


def move_game_versions(old_root: str, new_root: str) -> int:
    """Move the kept versions of every image in ``new_root`` from where they were filed under ``old_root``; an image
    that already has versions of its own at its new place keeps those. Returns how many images' versions moved."""
    base = host._data_dir() / "asset-versions"
    old, new = Path(os.path.realpath(old_root)), Path(os.path.realpath(new_root))
    if not base.is_dir() or not new.is_dir():
        return 0
    moved = 0
    for directory, folders, names in os.walk(new):
        folders[:] = [name for name in folders if not (Path(directory) / name).is_symlink()]
        for name in names:
            image = Path(directory, name)
            if image.suffix.lower() not in versions.ASSET_SUFFIXES or image.is_symlink():
                continue
            relative = image.relative_to(new)
            before = base / versions._digest(f"{old}\0{old / relative}")
            after = base / versions._digest(f"{new}\0{image}")
            if not before.is_dir():
                continue
            with versions._version_lock(old / relative), versions._version_lock(image):
                if not before.is_dir() or fence.stale(before, old):
                    continue
                if after.is_dir() and not after.is_symlink() and fence.stale(after, new):
                    shutil.rmtree(after)
                if os.path.lexists(after):
                    continue
                if fence.fenced_at(new) is not None:
                    fence.claim(before)
                os.rename(before, after)
                moved += 1
    return moved
