"""What assets does when other features act (backend/system/events.py)."""

from __future__ import annotations

import time

from ..system.events import on
from . import fence, moved, versions


@on("library.build_reported")
def keep_reported_images(assets=(), **_payload):
    """The build card shows each image as it is now, even after a later turn rewrites it."""
    versions._keep_paths(assets)


@on("library.game_moved")
def follow_moved_game(old_root=None, new_root=None, **_payload):
    """An installed game's edited copy that became a game of its own keeps its images' kept versions."""
    if isinstance(old_root, str) and isinstance(new_root, str):
        moved.move_game_versions(old_root, new_root)


@on("library.game_deleted")
def fence_deleted_game(root=None, **_payload):
    """A deleted game's (or its source's) image versions are no longer anyone's: the next game in its folder starts
    with none (``fence.py``)."""
    if isinstance(root, str):
        fence.fence(root, time.time())
