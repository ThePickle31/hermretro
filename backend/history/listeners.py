"""What history does when other features act (backend/system/events.py)."""

from __future__ import annotations

import shutil
from pathlib import Path

from .. import library
from ..system.events import on
from . import moved
from .rpcs import _snapshots_dir
from .snapshots import game_dir


@on("library.game_moved")
def follow_moved_game(old=None, new=None, new_root=None, identity=None, **_payload):
    """An installed game's edited copy moved to a folder of its own keeps its build history (``moved.py``): the
    snapshots kept under its old library id move to its new one, as the remix's."""
    if not (isinstance(old, str) and isinstance(new, str)) or old == new:
        return
    now = library.game_identity(Path(new_root)) if isinstance(new_root, str) else None
    moved.follow(_snapshots_dir(), old, new, was=identity if isinstance(identity, str) else None, now=now)


@on("library.game_deleted")
def forget_deleted_game(id=None, **_payload):
    """A deleted game (or its source) leaves no build history: its snapshots are versions of its project."""
    if not isinstance(id, str) or not id:
        return
    folder = game_dir(_snapshots_dir(), id)
    if folder.is_dir() and not folder.is_symlink():
        shutil.rmtree(folder)
