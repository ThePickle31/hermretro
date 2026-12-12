"""Nothing changes before the game is reserved and every check passes again there; then the trash moves, then the
records, then the chats, last: no record changes before every move, and no chat is deleted while the game's files are
in place. A full delete keeps the games folder's lock from its first move until its records are gone, so no install
takes the folder name while the old game's records still name it.
"""

from __future__ import annotations

import hashlib
import json
import os
from contextlib import nullcontext
from pathlib import Path

from .. import catalog
from ..hermes import host
from ..system import events, trash
from ..system.locks import history_lock
from ..system.capture_lock import capture_changes
from ..system.capture_staging import cancel_copies, directory_identity
from . import delete_chats, delete_records
from ..catalog import layout, ownership, play, release
from ..catalog import install_previous, install_stage
from .install.install_swap import reserve

PARTS = ("game", "source", "everything")
REASONS = {
    "OUTSIDE_GAMES": "Only a game in hermretro's games folder can be deleted here.",
    "NESTED_GAME": "Another game is inside this game's folder.",
    "NO_ROM_SHA": "Its author published no checksum for its ROM, so the game would have no checked ROM to play.",
    "NO_CHECKED_ROM": "Its checked ROM is missing or changed. Reinstall it first.",
    "NOT_INSTALLED": "Only a game downloaded with its source has a game and a source to delete apart.",
}


class DeleteError(Exception):
    def __init__(self, code: str, message: str, **details):
        super().__init__(message)
        self.code, self.message, self.details = code, message, details

    def to_dict(self) -> dict:
        return {"ok": False, "code": self.code, "error": self.message, **self.details}


def shared(identifier: str, root: Path, data: dict) -> bool:
    identity = layout.game_identity(root)
    return identity is not None and any(
        other != identifier and real != root and layout.game_identity(real) == identity
        for other, _entry, real in ownership.root_index(data["games"]).values()
    )


def own_slot(identifier: str, root: Path, data: dict) -> Path | None:
    identity = layout.game_identity(root)
    if identity is None or release.installed(root) is None or shared(identifier, root, data):
        return None
    return install_previous.slot_folder(root.parent, identity)


def paths_for(root: Path, part: str, slot: Path | None) -> list[Path]:
    root = Path(root)
    if part == "everything":
        moved = [root]
    elif part == "game":
        moved = [root / name for name in (*layout.GAME_ROMS, *layout.DEBUG_FOLDERS, "build/web")]
    else:
        moved = [*catalog.descriptors.project_files(root), *(root / name for name in layout.source_folders(root))]
    return [path for path in (*([slot] if slot else []), *moved) if os.path.lexists(path)]


def choices(root: Path) -> list[dict]:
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


def boundary(root: Path, games: Path, data: dict, identifier: str, slot: Path | None) -> str | None:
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
    """The path itself may be one: a link is moved as the link."""
    for path in paths:
        if path.is_relative_to(base):
            for parent in path.relative_to(base).parents:
                if str(parent) != "." and os.path.islink(base / parent):
                    return True
    return False


def plan(identifier: str, root: Path, data: dict, *, games: Path, home_of) -> dict:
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


DONE = {"everything": "The game is", "game": "Its ROM is", "source": "Its source is"}
REVIEWS = "its cached install reviews"
PENDING_REVIEWS = "Cached install reviews are pending cleanup."


def delete(
    identifier: str, root: Path, part: str, revision: str, *, registry, workers, games: Path, home_of, step
) -> dict:
    """Raises ``DeleteError`` (``SwapError`` ``GAME_BUSY`` from the reservation) and changes nothing when a check
    fails."""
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
        if part != "game" and not events.listeners_ready():
            raise DeleteError("UNAVAILABLE", "The game history could not be loaded. Nothing was deleted.")
        edited = part == "source" and release.local_edits(root) is True  # measured with its source
        facts = {"identity": layout.game_identity(root), "shared": shared(identifier, root, data), "edited": edited}
        moving = paths_for(root, part, own_slot(identifier, root, data))
        step("deleting")
        trashed: list[str] = []
        # A full delete holds the games lock until the old folder's library records are gone.
        with (
            history_lock(host.data_dir()) if part != "game" else nullcontext(),
            capture_changes(),
            catalog.install_locks.games_lock(games) if part == "everything" else nullcontext(),
        ):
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
