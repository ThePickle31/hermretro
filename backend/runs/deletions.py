"""A record this version cannot read answers ``STATE_UNAVAILABLE``: nothing is shown, given or deleted on a guess."""

from __future__ import annotations

from . import store

RECORD = "deletions.json"
VERSION = 1
MAX_GONE = 10_000


def _ids(value) -> bool:
    return isinstance(value, list) and all(isinstance(item, str) and item for item in value)


def _batches(value) -> bool:
    return all(isinstance(item, str) and store.BATCH_ID.fullmatch(item) for item in value)


def read(home: int) -> dict:
    body = store.read_json(home, RECORD)
    if body is store.ABSENT:
        return {"version": VERSION, "pending": {}, "returned": {}, "gone": []}
    pending = body.get("pending") if isinstance(body, dict) else None
    returned = body.setdefault("returned", {}) if isinstance(body, dict) else None
    if (
        not store.versioned(body, VERSION)
        or not isinstance(pending, dict)
        or not _batches(pending)
        or not all(
            isinstance(entry, dict) and _ids(entry.get("chats")) and _ids(entry.get("rows"))
            for entry in pending.values()
        )
        or not isinstance(returned, dict)
        or not _batches(returned)
        or not all(_ids(rows) for rows in returned.values())
        or not _ids(body.get("gone"))
        or not _batches(body["gone"])
    ):
        raise store.unavailable()
    return body


def write(home: int, body: dict) -> None:
    store.write_json(home, RECORD, {**body, "version": VERSION, "gone": body["gone"][-MAX_GONE:]}, readable=True)


def hidden(home: int) -> set[str]:
    return set(read(home)["pending"])


def taken(home: int) -> set[str]:
    body = read(home)
    return {*body["pending"], *body["returned"], *body["gone"]}
