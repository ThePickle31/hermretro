from __future__ import annotations

import shutil
from pathlib import Path

from .. import catalog
from ..system.events import on
from ..system.locks import history_lock
from . import moved
from .rpcs import _snapshots_dir
from .snapshots import game_dir


@on("library.game_moved")
def follow_moved_game(old=None, new=None, new_root=None, identity=None, on_undo=None, **_payload):
    if not (isinstance(old, str) and isinstance(new, str)) or old == new:
        return
    now = catalog.layout.game_identity(Path(new_root)) if isinstance(new_root, str) else None
    moved.follow(
        _snapshots_dir(), old, new, was=identity if isinstance(identity, str) else None, now=now, on_undo=on_undo
    )


@on("library.game_deleted")
def forget_deleted_game(id=None, **_payload):
    if not isinstance(id, str) or not id:
        return
    folder = game_dir(_snapshots_dir(), id)
    with history_lock(folder.parent.parent):
        if folder.is_dir() and not folder.is_symlink():
            shutil.rmtree(folder)
