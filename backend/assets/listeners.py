from __future__ import annotations

import time

from ..system.events import on
from . import fence, moved, versions


@on("library.build_reported")
def keep_reported_images(assets=(), **_payload):
    versions._keep_paths(assets)


@on("library.game_moved")
def follow_moved_game(old_root=None, new_root=None, on_undo=None, **_payload):
    if isinstance(old_root, str) and isinstance(new_root, str):
        moved.move_game_versions(old_root, new_root, on_undo=on_undo)


@on("library.game_deleted")
def fence_deleted_game(root=None, **_payload):
    if isinstance(root, str):
        fence.fence(root, time.time())
