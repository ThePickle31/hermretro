"""Deleting ended batches for good (``benchmark_batch_delete``): each batch's folder with everything in it, and its
runs' Hermes chats. Standard library only: Hermes is reached through the ``gateway`` the caller hands in
(``footprints(ids)``, ``delete_chat(id)``).

    begin(ids, asked, gateway)     refuse, or accept every batch asked in one write of the record
    resume(gateway, announce)      finish what was accepted, on a thread of its own
    keeping(batch)                 held by a Keep while it copies a run's game: no delete of that batch meanwhile

**Accepting** (deletions.py's record). Refused, with nothing changed, for a batch that runs (``BATCH_RUNNING``: its
state, or ``active.json``), one a Keep is copying from (``BATCH_BUSY``), and while Hermes is busy with one of its
chats or cannot say (``CHATS_BUSY``). The chats are those its runs' ``run.json`` name and its held chats
(``held-sessions.json``: this store's since its last reset), and the rows Hermes's delete of them reaches are read
then. Under the store's lock, the store asked of and nothing running checked again, every batch asked goes into the
record in one write: from then on no read shows it and no new batch takes its id.

**Finishing** (one thread at a time). For each batch accepted: every row still in Hermes's store is deleted by its
exact id (read just before, so Hermes never matches an id by prefix) and only once Hermes says every one is gone,
under the store's lock, are its chats let go of (``held-sessions.json``), its folder deleted with no link followed
(gone already after a factory reset, which keeps the record), and its id moved to ``gone``. A row Hermes refuses or
cannot speak of leaves the batch for the next round, every ``RETRY_SECONDS`` while any is left, and on the next
``benchmark`` or ``benchmark_runs`` read after a restart. Each batch finished is announced (``{batch, deleted: true}``).
"""

from __future__ import annotations

import contextvars
import logging
import os
import shutil
import threading
from collections.abc import Callable, Iterator
from contextlib import contextmanager

from . import batches, deletions, store
from .store import StoreError

RETRY_SECONDS = 30

logger = logging.getLogger(__name__)
_claims = threading.Lock()  # between accepting a delete and a Keep's claim
_keeping: dict[str, int] = {}
_working = threading.Lock()  # one finishing thread
_wake = threading.Event()


@contextmanager
def keeping(batch: str) -> Iterator[None]:
    """While held, ``begin`` refuses to delete ``batch`` (``BATCH_BUSY``)."""
    with _claims:
        _keeping[batch] = _keeping.get(batch, 0) + 1
    try:
        yield
    finally:
        with _claims:
            _keeping[batch] -= 1
            if not _keeping[batch]:
                del _keeping[batch]


def _ids(value) -> list[str]:
    if (
        not isinstance(value, list)
        or not 1 <= len(value) <= batches.MAX_BATCHES
        or len(set(map(str, value))) != len(value)
        or not all(isinstance(batch, str) and store.BATCH_ID.fullmatch(batch) for batch in value)
    ):
        raise StoreError("INVALID_ARGUMENTS", "Those are not batches the benchmark can delete.")
    return value


def _refuse_running(batch: str, active: dict | None) -> None:
    if batches.record(batch)["state"] == "running" or (active is not None and active.get("batch") == batch):
        raise StoreError("BATCH_RUNNING", "A batch that runs is not deleted. Stop it first.")


def _held_of(batch: str, home: int) -> list[str]:
    """The batch's chats ``held-sessions.json`` keeps (never ``reset-sessions.json``: an earlier store's)."""
    body = store.read_json(home, batches.HELD)
    held = body.get("sessions") if isinstance(body, dict) and store.versioned(body, batches.VERSION) else None
    if not isinstance(held, dict):
        return []
    return [session for session, place in held.items() if isinstance(place, list) and place[:1] == [batch]]


def _chats(batch: str) -> list[str]:
    runs = batches.detail(batch)["runs"]
    named = [run["run"].get("session") for run in runs if isinstance(run.get("run"), dict)]
    with store.locked(change=False) as home:
        held = _held_of(batch, home) if home is not None else []
        returned = deletions.read(home)["returned"].get(batch, []) if home is not None else []
    return [*{session: None for session in [*named, *held, *returned] if isinstance(session, str) and session}]


def begin(ids, asked, gateway) -> list[str]:
    """Accept the deletion of the batches ``ids``, every one or none: the ids accepted."""
    wanted = _ids(ids)
    active = batches.active()
    chats = {}
    for batch in wanted:
        _refuse_running(batch, active)
        chats[batch] = _chats(batch)
    every = [session for batch in wanted for session in chats[batch]]
    found = gateway.footprints(every) if every else {}
    if found is None or any(footprint.get("busy") for footprint in found.values()):
        raise StoreError("CHATS_BUSY", "Hermes is busy with a chat of this batch, or cannot say. Nothing was deleted.")
    with _claims, store.locked(change=True) as home:
        assert home is not None
        store.same_store(asked, home)
        active = batches.active()
        for batch in wanted:  # asked again under the lock: a batch started or kept from since is refused
            if batch in _keeping:
                raise StoreError(
                    "BATCH_BUSY", "A game of this batch is being kept. Try again once it is in your games."
                )
            _refuse_running(batch, active)
        record = deletions.read(home)
        if any(not {*record["returned"].get(batch, [])} <= {*chats[batch]} for batch in wanted):
            raise StoreError("CHATS_BUSY", "A delete of this batch ended meanwhile. Nothing was deleted: ask again.")
        for batch in wanted:
            rows = {*chats[batch], *(row for session in chats[batch] for row in found[session].get("targets", []))}
            record["pending"][batch] = {"chats": chats[batch], "rows": sorted(rows)}
            record["returned"].pop(batch, None)
        deletions.write(home, record)
    return wanted


def _gone(rows: list[str], gateway) -> bool | None:
    """Delete every row still in Hermes's store, each by its exact id read just before: True once Hermes says none is
    left, False when it refuses or cannot say (tried again later), None when deleting them now reaches a row the
    deletion was not accepted for (a chat continued since)."""
    accepted, left, tried = set(rows), set(rows), set()
    while left:
        found = gateway.footprints(sorted(left))
        if found is None:
            return False
        present = {row for row, footprint in found.items() if not footprint.get("absent")}
        if not present:
            return True
        if not {target for row in present for target in found[row]["targets"]} <= accepted:
            return None
        row = min(present)
        if row in tried or found[row].get("busy") or not gateway.delete_chat(row):
            return False
        tried.add(row)
        left = present
    return True


def _let_go(home: int, sessions: set[str]) -> None:
    """Take ``sessions`` out of the held chats, a factory reset's among them. The caller holds the store's lock."""
    for name in (batches.HELD, batches.RESET_HELD):
        body = store.read_json(home, name)
        held = body.get("sessions") if isinstance(body, dict) and store.versioned(body, batches.VERSION) else None
        if isinstance(held, dict) and sessions & held.keys():
            kept = {session: place for session, place in held.items() if session not in sessions}
            store.write_json(home, name, {"version": batches.VERSION, "sessions": kept})


def _finish(batch: str, entry: dict, gateway) -> bool | None:
    """Delete one accepted batch, its chats first: True once it is gone, None when it was given back, False while
    some is left."""
    if not store.BATCH_ID.fullmatch(batch):
        raise store.unavailable()
    gone = _gone(entry["rows"], gateway)
    if gone is None:
        return None if _give_back(batch, entry) else True
    if not gone:
        logger.warning("benchmark: the chats of the deleted batch %s are not all gone yet", batch)
        return False
    with store.locked(change=True) as home:
        assert home is not None
        record = deletions.read(home)
        if batch not in record["pending"]:
            return True  # another worker finished it (the plugin can be loaded more than once)
        _let_go(home, set(entry["rows"]))
        try:
            parent = batches.sub(home, batches.BATCHES)
        except StoreError:
            parent = None  # no batch folder at all: a factory reset emptied the store
        if parent is not None:
            try:
                shutil.rmtree(batch, dir_fd=parent)
            except FileNotFoundError:
                pass
            finally:
                os.close(parent)
        record["pending"].pop(batch)
        record["gone"].append(batch)
        deletions.write(home, record)
    return True


def _give_back(batch: str, entry: dict) -> bool:
    """A chat of ``batch`` was continued after its deletion was accepted: the batch is shown again, for a delete
    asked anew that takes the rows accepted now too, and nothing it still has is deleted. A batch a factory reset
    took meanwhile is not there to show: its id is gone, and its chats left are the user's."""
    logger.warning("benchmark: a chat of the deleted batch %s was continued since; the batch is back", batch)
    with store.locked(change=True) as home:
        assert home is not None
        record = deletions.read(home)
        if record["pending"].pop(batch, None) is None:
            return False  # another worker finished it
        there = _there(home, batch)
        if there:
            record["returned"][batch] = entry["rows"]
        else:
            record["gone"].append(batch)
        deletions.write(home, record)
    return there


def _there(home: int, batch: str) -> bool:
    try:
        parent = batches.sub(home, batches.BATCHES)
    except StoreError:
        return False
    try:
        os.stat(batch, dir_fd=parent, follow_symlinks=False)
    except FileNotFoundError:
        return False
    finally:
        os.close(parent)
    return True


def _pending() -> dict:
    with store.locked(change=False) as home:
        return deletions.read(home)["pending"] if home is not None else {}


def _round(gateway, announce: Callable[[dict], None]) -> bool:
    """Try every accepted batch once: True while any is left."""
    left = False
    for batch, entry in _pending().items():
        try:
            finished = _finish(batch, entry, gateway)
            if finished is False:
                left = True
            else:
                announce({"batch": batch, "deleted": finished is True})
        except (StoreError, OSError):
            logger.exception("benchmark: the deleted batch %s could not be deleted yet", batch)
            left = True
    return left


def _work(gateway, announce: Callable[[dict], None]) -> None:
    try:
        while _round(gateway, announce):
            _wake.wait(RETRY_SECONDS)
            _wake.clear()
    except (StoreError, OSError):
        logger.exception("benchmark: the deleted batches could not be read")
        return  # the next read of the history starts again
    finally:
        _working.release()
    resume(gateway, announce)  # a deletion accepted while this thread was letting go is not left waiting


def resume(gateway, announce: Callable[[dict], None]) -> None:
    """Finish the accepted deletions on a thread in a copy of the caller's context; when one already runs, wake it."""
    try:
        if not _pending():
            return
    except (StoreError, OSError):
        return
    if not _working.acquire(blocking=False):
        _wake.set()
        return
    try:
        context = contextvars.copy_context()
        threading.Thread(
            target=context.run, args=(_work, gateway, announce), name="hermretro-benchmark-delete", daemon=True
        ).start()
    except BaseException:
        _working.release()
        raise
