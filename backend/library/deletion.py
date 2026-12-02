"""Deleting a game, or a downloaded game's ROM or source, to the system trash (``game_delete``, ``delete_rpcs.py``).

    plan(identifier, ...)              what each choice would do and whether it can: read only
    delete(identifier, part, ...)      the delete, a job's work: reserve, check, trash, records, chats

| Game | Choices (``part``) |
|---|---|
| My games, or a downloaded game alone | ``everything`` |
| Downloaded, game + source | ``game`` (its ROM), ``source`` (its project), ``everything`` |

- ``everything``: the game's folder to the trash; its library entry, thumbnail and presentations, the update check's
  entry, its Chromatic records (page flash and receipts), its build history and image versions
  (``library.game_deleted``'s listeners); its chats.
- ``game``: ``build/game.gb``, ``build/game.gbc`` and ``build/web`` to the trash (other ``build/`` entries stay, as an
  update keeps them); the library forgets its builds and ``install.json`` its ``testBuild``: the game is ``unbuilt``
  until Reinstall, Update or a build here. The source, card and chat stay.
- ``source``: the ``.gbsproj`` and the source folders to the trash; ``install.json`` becomes a game installed alone.
  Only with its author's checksum (``rom.published``, else ``NO_ROM_SHA``) and its checked ROM in place (else
  ``NO_CHECKED_ROM``). Its chats and history go.
- every choice: the previous version kept for Go back goes to the trash first, so Go back never brings back what was
  deleted, and a failed move leaves the game's own files in place for Delete to run again. Only an installed game's
  own: while another library game is a copy of it (the same game id, ``shelf.mark_duplicates``), its previous version,
  update check entry and Chromatic records are that copy's too, and stay. Its cached install reviews are removed
  after the moves, with any incomplete cleanup reported and retried from the cache.

**What it may touch** (``boundary``, ``_linked``): a real folder directly in the games folder at its real path, every
path to move reached without a link (the previous version's from the games folder), and no other library game in any
of them (``OUTSIDE_GAMES``, ``NESTED_GAME``). A game refused so is not probed for a trash; the probe makes no folder.

**The order**: nothing changes before the game is reserved (``install_swap.reserve``: ``GAME_BUSY`` while another
change, a chat that has it open, or a flash holds it) and every check passes again there (``CHANGED`` when the plan
the user saw is not this game now); then one trash move per path (a failure is ``TRASH_FAILED``: records and chats are
as they were); then the records (``delete_records.py``; a failed step does not stop the others); then the chats, last.
So no record changes before every move, and no chat is deleted while the game's files are in place. A stop leaves what
moved in the trash and the rest in place: Delete runs again. A full delete keeps the games folder's lock from its
first move until its records are gone, so no install takes the folder name while the old game's records still name it.
"""

from __future__ import annotations

import hashlib
import json
import os
from contextlib import nullcontext
from pathlib import Path

from ..system import trash
from ..system.capture_lock import capture_changes
from ..system.capture_staging import cancel_copies, directory_identity
from . import delete_chats, delete_records, install_previous, install_stage, layout, ownership, play, release
from .install_locks import games_lock
from .install_swap import reserve

PARTS = ("game", "source", "everything")
REASONS = {
    "OUTSIDE_GAMES": "Only a game in hermretro's games folder can be deleted here.",
    "NESTED_GAME": "Another game is inside this game's folder.",
    "NO_ROM_SHA": "Its author published no checksum for its ROM, so the game would have no checked ROM to play.",
    "NO_CHECKED_ROM": "Its checked ROM is missing or changed. Reinstall it first.",
    "NOT_INSTALLED": "Only a game downloaded with its source has a game and a source to delete apart.",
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


def shared(identifier: str, root: Path, data: dict) -> bool:
    """Whether another game of the library (``data``) is a copy of this one: another folder with its game id."""
    identity = layout.game_identity(root)
    return identity is not None and any(
        other != identifier and real != root and layout.game_identity(real) == identity
        for other, _entry, real in ownership.root_index(data["games"]).values()
    )


def own_slot(identifier: str, root: Path, data: dict) -> Path | None:
    """The previous version an installed game keeps for Go back, while it is this game's alone; else None."""
    identity = layout.game_identity(root)
    if identity is None or release.installed(root) is None or shared(identifier, root, data):
        return None
    return install_previous.slot_folder(root.parent, identity)


def paths_for(root: Path, part: str, slot: Path | None) -> list[Path]:
    """What ``part`` moves to the trash, in order, of what is there now: the previous version ``slot`` first."""
    root = Path(root)
    if part == "everything":
        moved = [root]
    elif part == "game":
        moved = [root / name for name in (*layout.GAME_ROMS, "build/web")]
    else:
        moved = [*sorted(root.glob("*.gbsproj")), *(root / name for name in layout.SOURCE_FOLDERS)]
    return [path for path in (*([slot] if slot else []), *moved) if os.path.lexists(path)]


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


def boundary(root: Path, games: Path, data: dict, identifier: str, slot: Path | None) -> str | None:
    """Why Delete may not touch ``root`` (``OUTSIDE_GAMES``, ``NESTED_GAME``), or None: a real folder directly in the
    games folder at its real path, reached without a link, holding no other library game; and so is the previous
    version ``slot``, reached from the games folder without a link."""
    root = Path(root)
    if os.path.islink(root) or not root.is_dir() or Path(os.path.realpath(root)) != root:
        return "OUTSIDE_GAMES"
    if root.parent != Path(os.path.realpath(games)) or os.path.islink(root / layout.STATE_DIR):
        return "OUTSIDE_GAMES"
    if slot is not None and _linked(root.parent, [slot]):
        return "OUTSIDE_GAMES"
    for other, _entry, real in ownership.root_index(data["games"]).values():
        if other != identifier and real != root and real.is_relative_to(root):
            return "NESTED_GAME"
        if slot is not None and real.is_relative_to(slot):
            return "NESTED_GAME"
    return None


def _linked(base: Path, paths: list[Path]) -> bool:
    """Whether a path to move is reached through a link under ``base`` (the path itself may be one: a link is
    moved as the link)."""
    for path in paths:
        if path.is_relative_to(base):
            for parent in path.relative_to(base).parents:
                if str(parent) != "." and os.path.islink(base / parent):
                    return True
    return False


# -- the plan ----------------------------------------------------------------------------------------


def plan(identifier: str, root: Path, data: dict, *, games: Path, home_of) -> dict:
    """What deleting the game ``identifier`` (in ``root``; ``data`` the registry snapshot) would do:
    ``{choices, trash, chats, kept, busy, revision}``. Read only."""
    root = Path(root)
    record = release.installed(root) or {}
    found, slot = choices(root), own_slot(identifier, root, data)
    moved = {path for choice in found for path in paths_for(root, choice["part"], slot)}
    refused = boundary(root, games, data, identifier, slot) or ("OUTSIDE_GAMES" if _linked(root, list(moved)) else None)
    if refused is not None:
        found, moved = [{"part": choice["part"], "ok": False, "code": refused} for choice in found], set()
    no_trash = next((answer for path in moved if not (answer := trash.destination(path))["ok"]), None)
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
        "chats": chats["chats"],
        "kept": chats["kept"],
        "busy": chats["busy"],
        "revision": hashlib.sha256(json.dumps(revision, sort_keys=True).encode()).hexdigest(),
    }


# -- the delete ---------------------------------------------------------------------------------------


DONE = {"everything": "The game is", "game": "Its ROM is", "source": "Its source is"}
REVIEWS = "its cached install reviews"
PENDING_REVIEWS = "Cached install reviews are pending cleanup."


def delete(
    identifier: str, root: Path, part: str, revision: str, *, registry, workers, games: Path, home_of, step
) -> dict:
    """Delete ``part`` of the game ``identifier`` (a job's work): ``{part, trashed, deleted, kept}``. Raises
    ``DeleteError`` (``SwapError`` ``GAME_BUSY`` from the reservation) and changes nothing when a check fails."""
    root = Path(root)
    step("checking")
    with reserve(root, workers):
        capture_owner = directory_identity(root) if part == "everything" else None
        data = registry.load()
        now = plan(identifier, root, data, games=games, home_of=home_of)
        if now["revision"] != revision:
            raise DeleteError("CHANGED", "This game changed since you chose. Look again, then delete.")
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
        facts = {"identity": layout.game_identity(root), "shared": shared(identifier, root, data), "edited": edited}
        moving = paths_for(root, part, own_slot(identifier, root, data))
        step("deleting")
        trashed: list[str] = []
        # A full delete holds the games lock until the old folder's library records are gone.
        with capture_changes(), games_lock(games) if part == "everything" else nullcontext():
            reviews_left = _move_and_forget(
                moving, trashed, part, facts["identity"], root=root, capture_owner=capture_owner
            )
            unfinished = delete_records.forget(identifier, root, part, registry, **facts)
        if reviews_left:
            unfinished.append(REVIEWS)
        deleted, left = delete_chats.delete(now["chats"]) if part != "game" else ([], [])
    result = {"part": part, "trashed": trashed, "deleted": deleted, "kept": [chat["ids"] for chat in now["kept"]]}
    chats_left = f"{len(left)} of its chats could not be deleted. Delete them from the sidebar."
    if unfinished:
        raise DeleteError(
            "DELETE_UNFINISHED",
            f"{DONE[part]} in the trash, but {', '.join(unfinished)} could not be removed."
            + (f" {chats_left}" if left else ""),
            unfinished=unfinished,
            left=left,
            **result,
        )
    if left:
        raise DeleteError("CHATS_LEFT", chats_left, left=left, **result)
    return result


def _move_and_forget(
    paths: list[Path],
    trashed: list[str],
    part: str,
    identity: str | None,
    *,
    root: Path,
    capture_owner: tuple[int, int] | None,
) -> set[str]:
    left: set[str] | None = None
    try:
        with install_stage.forget_after_move(identity) as left:
            if capture_owner is not None:
                cancel_copies(root / "captures", root_identity=capture_owner)
            _move(paths, trashed, part)
    except DeleteError as error:
        moved = f" Already in the trash: {', '.join(trashed)}." if trashed else ""
        other = PENDING_REVIEWS if left else "Nothing else was changed."
        raise DeleteError(error.code, f"{error.message} {other}{moved}", **error.details) from error
    except OSError as error:
        reason = error.strerror or str(error)
        if left is None:
            raise DeleteError(
                "IO_ERROR", f"Cached install reviews could not be marked for removal. {reason}"
            ) from error
        if left:
            raise DeleteError("IO_ERROR", f"{reason.rstrip('.')}. {PENDING_REVIEWS}") from error
        raise
    return left


def _move(paths: list[Path], trashed: list[str], part: str) -> None:
    """Each path to the trash, in order; one no longer at its place is skipped. ``TRASH_FAILED`` names what moved (and
    the ``part`` it was for, so the page reads the game again)."""
    for path in paths:
        if not os.path.lexists(path):
            continue
        try:
            trash.move(path)
        except (trash.TrashError, OSError) as error:  # a disk error too: what moved before it is named all the same
            why = error.message if isinstance(error, trash.TrashError) else f"{path} could not be moved to the trash."
            raise DeleteError("TRASH_FAILED", why, part=part, trashed=trashed) from error
        trashed.append(str(path))
