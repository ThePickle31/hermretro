"""The previous version of a downloaded game, kept for Go back. Standard library only (the shelf reads it).

Each downloaded game keeps at most one old version, in ``<games>/.hermretro-installs/previous/<game id>/``
(``slot_folder``): the old version's folder itself, once the update carried the user's files out of it,
with its own ``install.json`` (commit, mode, fingerprint, consent and test build) and its ``.hermretro/slot.json``
(``slot_record``: what it held of the library, written into the game before the update made the library forget it).
After Take theirs it is the user's edited copy. An update retires the one kept before; Go back consumes it.

``previous(root)`` is the slot Go back may use: this game's id, source and mode, and a ROM the shell can play.
"""

from __future__ import annotations

from pathlib import Path

from . import freshness, game_card, layout, play, release
from .install_locks import STATE

PREVIOUS = "previous"


def slot_folder(games: Path, identity: str) -> Path:
    """Where the previous version of the game ``identity`` is kept for Go back."""
    return Path(games) / STATE / PREVIOUS / identity


def slot_record(root: Path, last_build: dict | None) -> dict:
    """What the installed game ``root`` holds of the library, for its ``slot.json`` once it is the previous version:
    ``{identity, canonical, mode, version, commit, lastBuild}`` (``last_build``: its library entry's ``lastBuild``)."""
    record = release.installed(Path(root))
    version = game_card.load(Path(root)).get("gameVersion")
    return {
        "identity": layout.game_identity(Path(root)),
        "canonical": record["source"].get("canonical"),
        "mode": record["mode"],
        "version": version if isinstance(version, str) and layout.VERSION_PATTERN.match(version) else None,
        "commit": record.get("commit"),
        "lastBuild": last_build if isinstance(last_build, dict) else None,
    }


def previous(root: Path) -> dict | None:
    """The previous version Go back may restore for the installed game ``root``: ``{folder, version, commit,
    lastBuild}``, only when the slot is this game's (its id), from its source in its mode, and has a ROM the shell can
    play. None otherwise."""
    root = Path(root)
    record, identity = release.installed(root), layout.game_identity(root)
    if record is None or identity is None:
        return None
    folder = slot_folder(root.parent, identity)
    kept, kept_install = layout.state(folder, layout.SLOT_FILE), release.installed(folder)
    if (
        kept_install is None
        or kept.get("identity") != identity
        or kept.get("canonical") != record["source"].get("canonical")
        or kept.get("canonical") != kept_install["source"].get("canonical")
        or kept.get("mode") != record["mode"]
        or kept_install["mode"] != record["mode"]
        or play.verified(folder) is None
    ):
        return None
    return {
        "folder": str(folder),
        "version": kept.get("version"),
        "commit": kept_install.get("commit"),
        "lastBuild": kept.get("lastBuild"),
    }


def shown(root: Path) -> dict | None:
    """The shelf's ``install.previous``: ``{version, commit}`` of the version Go back restores, or None."""
    found = previous(root)
    return {"version": found["version"], "commit": found["commit"]} if found else None


def restored_build(root: Path, last_build) -> dict | None:
    """The build record a restored version gets back: its slot's ``lastBuild``, only while that build's ROM is the
    restored ROM (``sha256``) and its sources are the restored sources (``sources``, ``freshness.source_digest`` after
    the user's files came back). None otherwise: it then has no build record until it is built again."""
    if not isinstance(last_build, dict):
        return None
    found = play.verified(Path(root))
    if found is None or last_build.get("sha256") != found["sha256"]:
        return None
    return last_build if last_build.get("sources") == freshness.source_digest(Path(root)) else None
