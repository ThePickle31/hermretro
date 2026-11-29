"""A game's build history follows it to a new folder (an installed game's edited copy that became a game of its own,
``library.game_moved``): its snapshots move from its old library id to its new one, and each of them is labelled with
the remix's library id and game id, so its history lists and restores them (``list_snapshots`` leaves out another
game's, ``_read_snapshot`` checks the library id). A snapshot of another game kept at the old id (one whose folder that
game took before) keeps its own game id, and stays left out."""

from __future__ import annotations

import os
from pathlib import Path

from . import snapshots


def follow(base: Path, old: str, new: str, *, was: str | None, now: str | None) -> None:
    """Move the snapshots kept under the library id ``old`` to ``new`` (unless ``new`` has some already); those of the
    moved game (game id ``was``, or none recorded) become the game ``now``'s."""
    before, after = snapshots.game_dir(base, old), snapshots.game_dir(base, new)
    if not before.is_dir() or os.path.lexists(after):
        return
    with snapshots._locked(before):
        os.rename(before, after)
        for identifier in snapshots._ids(after):
            meta = snapshots._read_meta(after / identifier)
            if meta is None or snapshots.other_game(meta, was):
                continue
            label = {"game": new, **({"identity": now} if now else {})}
            snapshots._write_json(after / identifier / snapshots.META, {**meta, **label})
