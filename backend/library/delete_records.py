"""Delete's records (``deletion.py``): what each choice removes once its files are in the trash.

    forget(identifier, root, part, registry, *, identity, shared, edited)   the names of the steps that failed

| Choice | Steps, in order |
|---|---|
| ``everything`` | the library entry (``Registry.remove``: presentations and thumbnail too); unless another copy of the game is in the library (``shared``), the update check's entry and the flash records (``device_records.forget``); then ``library.game_deleted`` |
| ``game`` | the recorded builds (``forget_builds``); ``install.json`` without its ``testBuild`` |
| ``source`` | ``install.json`` as a game installed alone; the game's chats (``forget_game_chats``); then ``library.game_deleted`` |

``library.game_deleted``'s listeners remove the build history and fence the image versions. Each step is safe to
repeat, and a failed one (a disk error, a listener that failed) does not stop the next: the delete names it in
``DELETE_UNFINISHED``, after the chats.
"""

from __future__ import annotations

import logging
from pathlib import Path

from ..system import paths
from ..system.events import emit
from . import device_records, game_card, install_updates, layout, release

logger = logging.getLogger(__name__)


def forget(identifier: str, root: Path, part: str, registry, *, identity: str | None, shared: bool, edited: bool):
    """Run ``part``'s record steps for the game ``identifier`` (in ``root``, ``identity`` its game id read before its
    files moved); ``shared`` when another library game has that id. The names of the steps that failed."""
    failed = []
    for name, step in _steps(identifier, Path(root), part, registry, identity=identity, shared=shared, edited=edited):
        try:
            step()
        except Exception:  # noqa: BLE001 - a failed record step does not stop the rest; the delete names it
            logger.exception("hermretro: Delete could not remove %s of %s", name, identifier)
            failed.append(name)
    return failed


class ListenerFailed(Exception):
    """A listener of ``library.game_deleted`` failed (``events.emit`` logged it)."""


def _game_deleted(identifier: str, root: Path, part: str) -> None:
    if emit("library.game_deleted", id=identifier, root=str(root), part=part):
        raise ListenerFailed(f"a listener of library.game_deleted failed for {identifier}")


def _steps(identifier: str, root: Path, part: str, registry, *, identity, shared: bool, edited: bool) -> list:
    """``[(what it removes, the step)]``; a step that raises failed."""
    deleted = ("its history or image versions", lambda: _game_deleted(identifier, root, part))
    if part == "everything":
        kept_by_id = [] if shared or not identity else [
            ("its update check", lambda: install_updates.forget(identity)),
            ("its Chromatic records", lambda: device_records.forget(paths.device_dir(), identity)),
        ]  # fmt: skip
        return [("its library entry", lambda: registry.remove(identifier)), *kept_by_id, deleted]
    if part == "game":
        return [
            ("its builds", lambda: registry.forget_builds(str(root))),
            ("its install record", lambda: _drop_test_build(root)),
        ]
    return [
        ("its install record", lambda: _game_alone(root, edited=edited)),
        ("its chats' links", lambda: registry.forget_game_chats(identifier)),
        deleted,
    ]


def _drop_test_build(root: Path) -> None:
    record = release.installed(root)
    if record is not None:
        _rewrite_install(root, {key: value for key, value in record.items() if key != "testBuild"})


def _game_alone(root: Path, *, edited: bool) -> None:
    """``install.json`` of a game installed alone: no consent, test build or source digest, and the game-mode
    fingerprint of what remains (None for an edited copy, which no digest equals, so its next update still asks)."""
    record = release.installed(root)
    if record is None:
        return
    kept = {key: value for key, value in record.items() if key not in ("buildConsent", "testBuild", "sourceDigest")}
    kept["mode"] = "game"
    kept["fingerprint"] = None if edited else release.installed_digest(root, mode="game")
    _rewrite_install(root, kept)


@game_card.locked
def _rewrite_install(root: Path, record: dict) -> None:
    layout.write_state(root, layout.INSTALL_FILE, record)
