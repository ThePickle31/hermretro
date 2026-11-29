"""A game's build history follows it to a new folder (an installed game's edited copy that became a game of its own,
``library.game_moved``): its snapshots move from its old library id to its new one, and each of them is labelled with
the remix's library id and game id, so its history lists and restores them (``list_snapshots`` leaves out another
game's, ``_read_snapshot`` checks the library id). A snapshot of another game kept at the old id (one whose folder that
game took before) keeps its own game id, and stays left out. Moving it back (Keep both undone) is the same move the
other way.

The move is whole or not at all: every new label is written beside its snapshot's metadata first
(``snapshot.json.moved-<new id>``), and only once all are written does the folder move and each label take its
metadata's place (renames, which a full disk does not stop). A label that cannot be written leaves the history as it
was, under the old id, and raises. A label left once the folder moved (a rename that failed, or a stop) names the folder
it is in, so the next move of that folder puts it in place first; a label naming another folder never moved, and is
dropped."""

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
        _publish(before, old)  # an earlier move into this folder that did not finish
        identifiers = snapshots._ids(before)
        try:
            for identifier in identifiers:
                meta = snapshots._read_meta(before / identifier)
                if meta is None or snapshots.other_game(meta, was):
                    continue
                label = {"game": new, **({"identity": now} if now else {})}
                snapshots._write_json(before / identifier / _label(new), {**meta, **label})
            os.rename(before, after)
        except Exception:
            for identifier in identifiers:
                for name in (_label(new), _label(new) + ".part"):
                    (before / identifier / name).unlink(missing_ok=True)
            raise
        _publish(after, new)


def _label(game: str) -> str:
    return f"{snapshots.META}.moved-{game}"


def _publish(folder: Path, game: str) -> None:
    """Each label in the snapshots of ``folder`` (the library id ``game``'s) that names it takes its metadata's place;
    any other was staged for a move that never happened, and goes."""
    for identifier in snapshots._ids(folder):
        for label in (folder / identifier).glob(f"{snapshots.META}.moved-*"):
            if label.name == _label(game):
                os.replace(label, label.with_name(snapshots.META))
            else:
                label.unlink()
