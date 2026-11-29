"""Deleting a game, or a downloaded game's ROM or source, to the system trash (``game_delete``, ``delete_rpcs.py``).

    plan(identifier, ...)              what each choice would do and whether it can: read only
    delete(identifier, part, ...)      the delete, a job's work: reserve, check, trash, records, chats

| Game | Choices (``part``) |
|---|---|
| My games, or a downloaded game alone | ``everything`` |
| Downloaded, game + source | ``game`` (its ROM), ``source`` (its project), ``everything`` |

- ``everything``: the game's folder to the trash; its library entry, thumbnail and presentations, the update check's
  entry, its build history and image versions (``library.game_deleted``'s listeners); its chats.
- ``game``: ``build/game.gb``, ``build/game.gbc`` and ``build/web`` to the trash (other ``build/`` entries stay, as an
  update keeps them); the library forgets its builds and ``install.json`` its ``testBuild``: the game is ``unbuilt``
  until Reinstall, Update or a build here. The source, card and chat stay.
- ``source``: the ``.gbsproj`` and the source folders to the trash; ``install.json`` becomes a game installed alone.
  Only with its author's checksum (``rom.published``, else ``NO_ROM_SHA``) and its checked ROM in place (else
  ``NO_CHECKED_ROM``). Its chats and history go.
- every choice: the previous version kept for Go back goes to the trash too, so Go back never brings back what was
  deleted.

**The order**: nothing changes before the game is reserved (``install_swap.reserve``: ``GAME_BUSY`` while another
change, a chat that has it open, or a flash holds it) and every check passes again there (``CHANGED`` when the plan
the user saw is not this game now); then one trash move per path (a failure is ``TRASH_FAILED``: records and chats are
as they were); then the records; then the chats, last. So no record changes before every move, and no chat is deleted
while the game's files are in place. A stop leaves what moved in the trash and the rest in place: Delete runs again.
A full delete keeps the games folder's lock from its first move until its records are gone, so no install takes the
folder name while the old game's records still name it.
"""

from __future__ import annotations

import hashlib
import json
import os
from pathlib import Path

from ..system import trash
from ..system.events import emit
from . import delete_chats, game_card, install_previous, install_updates, layout, ownership, play, release
from .install_locks import games_lock
from .install_swap import reserve

PARTS = ("game", "source", "everything")
REASONS = {
    "OUTSIDE_GAMES": "Only a game in hermretro's games folder can be deleted here.",
    "NESTED_GAME": "Another game is inside this game's folder.",
    "NO_ROM_SHA": "Its author published no checksum for its ROM, so the game would have no checked ROM to play.",
    "NO_CHECKED_ROM": "Its checked ROM is missing or changed. Reinstall it first.",
    "NOT_INSTALLED": "Only a game downloaded with its source has a game and a source to delete apart.",
    "HERMES_TOO_OLD": "Update Hermes to delete a game that has chats.",
}


class DeleteError(Exception):
    """A delete that did not happen, or did not finish: ``code``, a sentence, and what it did (``trashed``,
    ``deleted`` chats, ``left`` chats)."""

    def __init__(self, code: str, message: str, **details):
        super().__init__(message)
        self.code, self.message, self.details = code, message, details

    def to_dict(self) -> dict:
        return {"ok": False, "code": self.code, "error": self.message, **self.details}


# -- what each choice moves -------------------------------------------------------------------------


def _slot(root: Path) -> Path | None:
    identity = layout.game_identity(root)
    return install_previous.slot_folder(root.parent, identity) if identity else None


def paths_for(root: Path, part: str) -> list[Path]:
    """What ``part`` moves to the trash, in order, of what is there now (the previous version kept last)."""
    root = Path(root)
    if part == "everything":
        moved = [root]
    elif part == "game":
        moved = [root / name for name in (*layout.GAME_ROMS, "build/web")]
    else:
        moved = [*sorted(root.glob("*.gbsproj")), *(root / name for name in layout.SOURCE_FOLDERS)]
    slot = _slot(root)
    return [path for path in (*moved, *([slot] if slot else [])) if os.path.lexists(path)]


def choices(root: Path) -> list[dict]:
    """``[{part, ok, code?}]``: what the game offers and whether each can run now."""
    record = release.installed(root)
    if record is None or record["mode"] != "game+source":
        return [{"part": "everything", "ok": True}]
    return [{"part": "game", "ok": True}, _source_choice(root, record), {"part": "everything", "ok": True}]


def _source_choice(root: Path, record: dict) -> dict:
    """Source leaves a game installed alone: it needs its author's checksum and its checked ROM, those very bytes."""
    rom = record.get("rom") or {}
    if rom.get("published") is not True:
        return {"part": "source", "ok": False, "code": "NO_ROM_SHA"}
    data = play.read_rom(root, release.installed_rom_path(root) or "")
    if data is None or hashlib.sha256(data).hexdigest() != rom.get("sha256"):
        return {"part": "source", "ok": False, "code": "NO_CHECKED_ROM"}
    return {"part": "source", "ok": True}


# -- what Delete may touch --------------------------------------------------------------------------


def boundary(root: Path, games: Path, data: dict, identifier: str) -> str | None:
    """Why Delete may not touch ``root`` (``OUTSIDE_GAMES``, ``NESTED_GAME``), or None: a real folder directly in the
    games folder at its real path, reached without a link, holding no other library game."""
    root = Path(root)
    if os.path.islink(root) or not root.is_dir() or Path(os.path.realpath(root)) != root:
        return "OUTSIDE_GAMES"
    if root.parent != Path(os.path.realpath(games)) or os.path.islink(root / layout.STATE_DIR):
        return "OUTSIDE_GAMES"
    for other, _entry, real in ownership.root_index(data["games"]).values():
        if other != identifier and real != root and real.is_relative_to(root):
            return "NESTED_GAME"
    return None


def _linked(root: Path, paths: list[Path]) -> bool:
    """Whether a path to move is reached through a link inside the game (the path itself may be one: a link is
    moved as the link)."""
    for path in paths:
        if path.is_relative_to(root):
            for parent in path.relative_to(root).parents:
                if str(parent) != "." and os.path.islink(root / parent):
                    return True
    return False


# -- the plan ----------------------------------------------------------------------------------------


def plan(identifier: str, root: Path, data: dict, *, games: Path, home_of) -> dict:
    """What deleting the game ``identifier`` (in ``root``; ``data`` the registry snapshot) would do:
    ``{choices, trash, hermes, chats, kept, busy, revision}`` (``hermes`` is ``HERMES_TOO_OLD`` when this Hermes
    cannot read the game's chats). Read only."""
    root = Path(root)
    record = release.installed(root) or {}
    found = choices(root)
    refused = boundary(root, games, data, identifier) or (
        "OUTSIDE_GAMES"
        if _linked(root, [path for choice in found for path in paths_for(root, choice["part"])])
        else None
    )
    if refused is not None:
        found = [{"part": choice["part"], "ok": False, "code": refused} for choice in found]
    no_trash = next(
        (
            answer
            for path in {path for choice in found for path in paths_for(root, choice["part"])}
            if not (answer := trash.destination(path))["ok"]
        ),
        None,
    )
    chats = delete_chats.reviewed(data, identifier, home_of)
    revision = {
        "libraryId": identifier,
        "identity": layout.game_identity(root),
        "root": str(root),
        "commit": record.get("commit"),
        "mode": record.get("mode"),
        "chats": [chat["targets"] for chat in chats["chats"]],
    }
    return {
        "choices": found,
        "trash": {"ok": True} if no_trash is None else {"ok": False, "code": "NO_TRASH", "error": no_trash["error"]},
        "hermes": (
            {"ok": False, "code": "HERMES_TOO_OLD", "error": REASONS["HERMES_TOO_OLD"]} if chats["tooOld"] else {"ok": True}
        ),
        "chats": chats["chats"],
        "kept": chats["kept"],
        "busy": chats["busy"],
        "revision": hashlib.sha256(json.dumps(revision, sort_keys=True).encode()).hexdigest(),
    }


# -- the delete ---------------------------------------------------------------------------------------


def delete(
    identifier: str, root: Path, part: str, revision: str, *, registry, workers, games: Path, home_of, step
) -> dict:
    """Delete ``part`` of the game ``identifier`` (a job's work): ``{part, trashed, deleted, kept}``. Raises
    ``DeleteError`` (``SwapError`` ``GAME_BUSY`` from the reservation) and changes nothing when a check fails."""
    root = Path(root)
    step("checking")
    with reserve(root, workers):
        now = plan(identifier, root, registry.load(), games=games, home_of=home_of)
        if now["revision"] != revision:
            raise DeleteError("CHANGED", "This game changed since you chose. Look again, then delete.")
        if not now["hermes"]["ok"]:
            raise DeleteError("HERMES_TOO_OLD", REASONS["HERMES_TOO_OLD"])
        if now["busy"]:
            raise DeleteError("GAME_BUSY", "A chat of this game is still working. Try again when it has finished.")
        chosen = next((choice for choice in now["choices"] if choice["part"] == part), None)
        if chosen is None:
            raise DeleteError("NOT_INSTALLED", REASONS["NOT_INSTALLED"])
        if not chosen["ok"]:
            raise DeleteError(chosen["code"], REASONS[chosen["code"]])
        if not now["trash"]["ok"]:
            raise DeleteError("NO_TRASH", now["trash"]["error"])
        edited = part == "source" and release.local_edits(root, upgrade=False) is True  # measured with its source
        identity = layout.game_identity(root)
        step("deleting")
        trashed: list[str] = []
        if part == "everything":
            with games_lock(games):  # no install takes the folder's name until its records are gone
                _move(paths_for(root, part), trashed)
                unfinished = _forget_game(identifier, identity, root, registry)
        else:
            _move(paths_for(root, part), trashed)
            unfinished = _forget_part(identifier, root, part, registry, edited=edited)
        deleted, left = delete_chats.delete(now["chats"]) if part != "game" else ([], [])
    result = {"part": part, "trashed": trashed, "deleted": deleted, "kept": [chat["ids"] for chat in now["kept"]]}
    if unfinished:
        raise DeleteError(
            "DELETE_UNFINISHED", f"The game is in the trash, but {unfinished} could not be removed.", **result
        )
    if left:
        raise DeleteError(
            "CHATS_LEFT",
            f"{len(left)} of its chats could not be deleted. Delete them from the sidebar.",
            left=left,
            **result,
        )
    return result


def _move(paths: list[Path], trashed: list[str]) -> None:
    """Each path to the trash, in order; one no longer at its place is skipped. ``TRASH_FAILED`` names what moved."""
    for path in paths:
        if not os.path.lexists(path):
            continue
        try:
            trash.move(path)
        except trash.TrashError as error:
            moved = f" Already in the trash: {', '.join(trashed)}." if trashed else ""
            raise DeleteError(
                "TRASH_FAILED", f"{error.message} Nothing else was changed.{moved}", trashed=trashed
            ) from error
        trashed.append(str(path))


def _forget_game(identifier: str, identity: str | None, root: Path, registry) -> str | None:
    """A full delete's records; each step is safe to repeat. What could not be removed, else None."""
    registry.remove(identifier)
    if identity:
        install_updates.forget(identity)
    failed = emit("library.game_deleted", id=identifier, root=str(root), part="everything")
    return "its history or image versions" if failed else None


def _forget_part(identifier: str, root: Path, part: str, registry, *, edited: bool) -> str | None:
    record = release.installed(root)
    if part == "game":
        registry.forget_builds(str(root))
        if record is not None:
            _rewrite_install(root, {key: value for key, value in record.items() if key != "testBuild"})
        return None
    kept = {key: value for key, value in record.items() if key not in ("buildConsent", "testBuild", "sourceDigest")}
    kept["mode"] = "game"
    kept["fingerprint"] = None if edited else release.installed_digest(root, mode="game")
    _rewrite_install(root, kept)
    registry.forget_game_chats(identifier)
    failed = emit("library.game_deleted", id=identifier, root=str(root), part="source")
    return "its history or image versions" if failed else None


@game_card.locked
def _rewrite_install(root: Path, record: dict) -> None:
    layout.write_state(root, layout.INSTALL_FILE, record)
