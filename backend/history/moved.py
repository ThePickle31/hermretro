"""The move is whole or not at all: every new label is written beside its snapshot's metadata first
(``snapshot.json.moved-<new id>``), and only once all are written does the folder move and each label take its
metadata's place (renames, which a full disk does not stop). A label left once the folder moved (a rename that failed,
or a stop) names the folder it is in, so the next move of that folder puts it in place first; a label naming another
folder never moved, and is dropped."""

from __future__ import annotations

import os
from pathlib import Path

from . import snapshots


def follow(base: Path, old: str, new: str, *, was: str | None, now: str | None, on_undo=None) -> bool:
    before, after = snapshots.game_dir(base, old), snapshots.game_dir(base, new)
    if not before.is_dir() or os.path.lexists(after):
        return False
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
        if on_undo:
            on_undo(_undo, base, new, old, now, was)
        _publish(after, new)
    return True


def _undo(base: Path, old: str, new: str, was: str | None, now: str | None) -> None:
    if not follow(base, old, new, was=was, now=now):
        raise OSError("The moved snapshots could not be returned to their original folder.")


def _label(game: str) -> str:
    return f"{snapshots.META}.moved-{game}"


def _publish(folder: Path, game: str) -> None:
    for identifier in snapshots._ids(folder):
        for label in (folder / identifier).glob(f"{snapshots.META}.moved-*"):
            if label.name == _label(game):
                os.replace(label, label.with_name(snapshots.META))
            else:
                label.unlink()
