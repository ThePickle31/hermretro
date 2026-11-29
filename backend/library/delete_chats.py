"""The chats a Delete deletes: every chat the library ever bound to the game, and nothing not proven its own.

    reviewed(data, identifier, home_of)   the game's conversations as Hermes would delete them: {chats, kept, busy}
    delete(chats)                         delete them, one conversation at a time: (deleted ids, ids left)

**Which.** The game's current binding (``storedId`` and its aliases) and its former ones (``formerSessions``), each in
its binding's profile. Left out: an id that is the current or a former binding of another game, or a pending New Game
chat; the chat link (cleared by the caller, never deleted: an unbound game can record a general chat). Forks and other
chats are left alone.

**As Hermes deletes them.** Each id's footprint comes from Hermes's own reader (``api.chat_footprints``: the rows its
delete takes, segments, compression chain both ways and delegates); ids whose footprints overlap are one
conversation. A conversation whose footprint reaches an id left out above is kept whole (``kept``): deleting it would
delete another game's chat. A conversation is busy while any of its rows has what Hermes's idle rule refuses; a store
that cannot be read makes all of them busy, and a Hermes too old to read it (``api.ChatReaderMissing``) makes them
``tooOld``: whether they work cannot be known there, so Delete waits for an update of Hermes.

**Deleting.** One conversation at a time, each row by its exact id (``api.delete_chat``, Hermes's own CLI): just
before, the footprint of its ids is read again, and only when it is still within what was reviewed. A row already
gone counts as deleted, so Hermes never matches an id by prefix. What Hermes refuses (a turn started since) is left,
and the others go on.

Gateway side: reads Hermes only through ``backend.hermes.api``.
"""

from __future__ import annotations

from pathlib import Path

from ..hermes import api
from . import bindings


def _ids(binding) -> set[str]:
    if not isinstance(binding, dict) or not isinstance(binding.get("storedId"), str):
        return set()
    return {binding["storedId"], *bindings.session_aliases(binding)}


def _bindings(entry) -> list[dict]:
    if not isinstance(entry, dict):
        return []
    session = entry.get("session")
    return [*([session] if isinstance(session, dict) else []), *bindings.former_sessions(entry)]


def _others(data: dict, identifier: str) -> set[str]:
    """Every id another game is or was bound to, and every pending New Game chat's."""
    found: set[str] = set()
    for other, entry in data["games"].items():
        if other != identifier:
            for binding in _bindings(entry):
                found |= _ids(binding)
    for record in (data.get("pending") or {}).values():
        found |= _ids(record)
    return found


def _wanted(data: dict, identifier: str, home_of) -> dict[Path, set[str]]:
    """``{profile home: ids}`` of the game's own bindings, those of other games and pending chats left out."""
    others = _others(data, identifier)
    wanted: dict[Path, set[str]] = {}
    for binding in _bindings(data["games"].get(identifier)):
        ids = _ids(binding) - others
        if ids:
            wanted.setdefault(home_of(binding.get("profile")), set()).update(ids)
    return wanted


def reviewed(data: dict, identifier: str, home_of) -> dict:
    """The game ``identifier``'s conversations in the registry snapshot ``data``: ``{chats, kept, busy, tooOld}``.
    ``chats`` and ``kept`` are lists of ``{profile, ids, targets}`` (``ids`` the bound ids it holds, ``targets`` every
    row Hermes deletes with them, sorted), ``busy`` whether any of ``chats`` has unfinished work or could not be read,
    ``tooOld`` whether this Hermes cannot read them. ``home_of(profile)`` is the profile home of a binding's profile
    identity."""
    others = _others(data, identifier)
    chats, kept, busy, too_old = [], [], False, False
    for home, ids in sorted(_wanted(data, identifier, home_of).items()):
        try:
            found = api.chat_footprints(home, sorted(ids))
        except api.ChatReaderMissing:
            chats.append({"profile": str(home), "ids": sorted(ids), "targets": sorted(ids)})
            too_old = True
            continue
        if found is None:
            chats.append({"profile": str(home), "ids": sorted(ids), "targets": sorted(ids)})
            busy = True
            continue
        for conversation in _conversations(found):
            shown = {"profile": str(home), "ids": conversation["ids"], "targets": conversation["targets"]}
            if set(conversation["targets"]) & others:
                kept.append(shown)
            else:
                chats.append(shown)
                busy = busy or conversation["busy"]
    return {"chats": chats, "kept": kept, "busy": busy, "tooOld": too_old}


def _conversations(found: dict) -> list[dict]:
    """The ids of ``found`` (``api.chat_footprints``) joined into conversations: ids whose targets overlap are one.
    An absent id is a conversation of nothing (it counts as deleted)."""
    groups: list[dict] = []
    for identifier, footprint in sorted(found.items()):
        targets = set(footprint.get("targets") or [])
        joined = [group for group in groups if group["targets"] & targets]
        group = {"ids": {identifier}, "targets": targets, "busy": bool(footprint.get("busy"))}
        for other in joined:
            groups.remove(other)
            group["ids"] |= other["ids"]
            group["targets"] |= other["targets"]
            group["busy"] = group["busy"] or other["busy"]
        groups.append(group)
    return [
        {"ids": sorted(group["ids"]), "targets": sorted(group["targets"]), "busy": group["busy"]} for group in groups
    ]


def delete(chats: list[dict]) -> tuple[list[str], list[str]]:
    """Delete each conversation of ``chats`` (``reviewed``'s) by its exact rows: ``(the ids now gone, the ids
    left)``."""
    deleted, left = [], []
    for chat in chats:
        gone, stayed = _delete_one(Path(chat["profile"]), set(chat["ids"]), set(chat["targets"]))
        deleted += gone
        left += stayed
    return sorted(deleted), sorted(left)


def _present(home: Path, reviewed_rows: set[str], rows: set[str]) -> set[str] | None:
    """Which of ``rows`` are in the store now, when what deleting them takes is still within ``reviewed_rows``; None
    when it grew (or the store cannot be read): nothing of it is deleted then."""
    try:
        found = api.chat_footprints(home, sorted(rows))
    except api.ChatReaderMissing:
        return None
    if found is None:
        return None
    present = {identifier for identifier, footprint in found.items() if not footprint.get("absent")}
    reached = set().union(*(set(found[identifier]["targets"]) for identifier in present)) if present else set()
    return present if reached <= reviewed_rows else None


def _delete_one(home: Path, ids: set[str], targets: set[str]) -> tuple[list[str], list[str]]:
    rows = targets | ids
    present = _present(home, rows, rows)
    if present is None:
        return [], sorted(rows)
    before = set(present)
    while present:
        row = min(present)
        try:
            api.delete_chat(home, row)
        except api.ChatDeleteError:
            break  # Hermes refused (a turn started since): what is left stays, the next conversation goes on
        after = _present(home, rows, present)
        if after is None or row in after:
            present = after if after is not None else present
            break
        present = after
    left = present or set()
    return sorted(before - left), sorted(left)
