from __future__ import annotations

import shutil
from pathlib import Path

from ..system.events import on
from ..system.locks import history_lock
from . import moved, rpcs
from .snapshots import game_dir


def _game_identity(root: Path) -> str | None:
    # A gateway registered before the catalog split still has the released library and paths loaded.
    # Importing the new catalog there can fail before either history listener registers.
    if hasattr(rpcs, "library"):
        return rpcs.library.game_identity(root)
    from .. import catalog

    return catalog.layout.game_identity(root)


@on("library.game_moved")
def follow_moved_game(old=None, new=None, new_root=None, identity=None, on_undo=None, **_payload):
    if not (isinstance(old, str) and isinstance(new, str)) or old == new:
        return
    now = _game_identity(Path(new_root)) if isinstance(new_root, str) else None
    moved.follow(
        rpcs._snapshots_dir(), old, new, was=identity if isinstance(identity, str) else None, now=now, on_undo=on_undo
    )


@on("library.game_deleted")
def forget_deleted_game(id=None, **_payload):
    if not isinstance(id, str) or not id:
        return
    folder = game_dir(rpcs._snapshots_dir(), id)
    with history_lock(folder.parent.parent):
        if folder.is_dir() and not folder.is_symlink():
            shutil.rmtree(folder)
