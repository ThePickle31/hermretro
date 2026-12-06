"""Deleting ended batches for good (``benchmark_batch_delete``): each batch's folder with everything in it, and its
runs' Hermes chats. Standard library only: Hermes is reached through the ``gateway`` the caller hands in.

    begin(ids, gateway)                      refuse, or take each batch out of the history at once
    resume(gateway, announce)                delete what was taken out, on a thread of its own

**Taking out.** Under the store's lock each batch's folder is renamed ``batch/.deleting-<id>-<random>``, a name no
read of a batch accepts, so it leaves the history and every RPC at once. Refused, with nothing changed, for a batch
that runs (``BATCH_RUNNING``: its state, or ``active.json``) and while Hermes is busy with one of its chats or cannot
say (``CHATS_BUSY``).

**Deleting** (a thread, one at a time): for each folder taken out, every chat its runs' ``run.json`` name and every
held chat of the batch, with Hermes's own delete (a chat already gone counts as deleted); only when all are gone are
the held chats let go (``held-sessions.json``; ``reset-sessions.json`` is never shortened) and the folder deleted,
under the store's lock, with no link followed. A chat Hermes refuses leaves the folder and its holds for the next
``benchmark_runs``, which resumes the deleting: until then the chat stays under its run's rules, which reach no game
once the folder has gone. Each batch deleted is announced (``{ batch, deleted: true }``).
"""

from __future__ import annotations

import contextvars
import logging
import os
import re
import secrets
import shutil
import threading
from collections.abc import Callable
from contextlib import suppress

from . import batches, store
from .store import StoreError

PENDING = re.compile(r"\.deleting-(" + batches.BATCH_ID.pattern + r")-[0-9a-f]{8}")

logger = logging.getLogger(__name__)
_working = threading.Lock()


def _ids(value) -> list[str]:
    if (
        not isinstance(value, list)
        or not 1 <= len(value) <= batches.MAX_BATCHES
        or len(set(map(str, value))) != len(value)
        or not all(isinstance(batch, str) and batches.BATCH_ID.fullmatch(batch) for batch in value)
    ):
        raise StoreError("INVALID_ARGUMENTS", "Those are not batches the benchmark can delete.")
    return value


def _refuse_running(batch: str, active: dict | None) -> dict:
    record = batches.record(batch)
    if record["state"] == "running" or (active is not None and active.get("batch") == batch):
        raise StoreError("BATCH_RUNNING", "A batch that runs is not deleted. Stop it first.")
    return record


def _held_of(batch: str) -> list[str]:
    return [session for session, place in batches.held().items() if isinstance(place, list) and place[:1] == [batch]]


def _sessions(batch: str) -> list[str]:
    runs = batches.detail(batch)["runs"]
    named = [run["run"].get("session") for run in runs if isinstance(run.get("run"), dict)]
    return [*{session: None for session in [*named, *_held_of(batch)] if isinstance(session, str) and session}]


def begin(ids, gateway) -> list[str]:
    """Take the batches ``ids`` out of the history, every one or none: the ids taken out."""
    wanted = _ids(ids)
    active = batches.active()
    for batch in wanted:
        _refuse_running(batch, active)
    sessions = [session for batch in wanted for session in _sessions(batch)]
    if sessions and gateway.chats_busy(sessions):
        raise StoreError("CHATS_BUSY", "Hermes is still busy with a chat of this batch. Nothing was deleted.")
    with store.locked(change=True) as home:
        assert home is not None
        active = batches.active()
        for batch in wanted:  # asked again under the lock: a batch started since is refused
            _refuse_running(batch, active)
        parent = batches.sub(home, batches.BATCHES)
        try:
            for batch in wanted:
                pending = f".deleting-{batch}-{secrets.token_hex(4)}"
                try:
                    os.rename(batch, pending, src_dir_fd=parent, dst_dir_fd=parent)
                except OSError as error:
                    raise store.unavailable() from error
        finally:
            os.close(parent)
    return wanted


def _pending() -> list[str]:
    home = store.open_folder(create=False)
    if home is None:
        return []
    try:
        try:
            parent = batches.sub(home, batches.BATCHES)
        except StoreError:
            return []
    finally:
        os.close(home)
    try:
        return sorted(name for name in os.listdir(parent) if PENDING.fullmatch(name))
    finally:
        os.close(parent)


def _named_chats(home: int, pending: str) -> list[str]:
    """The chats the runs of a folder taken out name in their ``run.json``."""
    parent = batches.sub(home, batches.BATCHES)
    try:
        fd = batches.sub(parent, pending)
    finally:
        os.close(parent)
    try:
        found = []
        for name in sorted(os.listdir(fd)):
            if not batches.RUN_FOLDER.fullmatch(name):
                continue
            with suppress(StoreError):
                run = batches.sub(fd, name)
                try:
                    body = store.read_json(run, batches.RUN)
                finally:
                    os.close(run)
                if isinstance(body, dict) and isinstance(body.get("session"), str) and body["session"]:
                    found.append(body["session"])
        return found
    finally:
        os.close(fd)


def _let_go(home: int, sessions: set[str]) -> None:
    """Take ``sessions`` out of ``held-sessions.json``. The caller holds the store's lock."""
    body = store.read_json(home, batches.HELD)
    if not isinstance(body, dict) or not store.versioned(body, batches.VERSION):
        return
    held = body.get("sessions")
    if isinstance(held, dict) and sessions & held.keys():
        kept = {session: place for session, place in held.items() if session not in sessions}
        store.write_json(home, batches.HELD, {"version": batches.VERSION, "sessions": kept})


def _delete(pending: str, gateway) -> bool:
    """Delete one folder taken out, its chats first: True when it is gone."""
    batch = PENDING.fullmatch(pending).group(1)
    home = store.open_folder(create=False)
    if home is None:
        return True
    try:
        chats = [*{session: None for session in [*_named_chats(home, pending), *_held_of(batch)]}]
    finally:
        os.close(home)
    left = [session for session in chats if not gateway.delete_chat(session)]
    if left:
        logger.warning("benchmark: %d chat(s) of the deleted batch %s are left for now", len(left), batch)
        return False
    with store.locked(change=True) as home:
        assert home is not None
        _let_go(home, set(chats))
        parent = batches.sub(home, batches.BATCHES)
        try:
            shutil.rmtree(pending, dir_fd=parent)
        except FileNotFoundError:
            pass
        finally:
            os.close(parent)
    return True


def _work(gateway, announce: Callable[[dict], None]) -> None:
    tried: set[str] = set()
    try:
        while todo := [pending for pending in _pending() if pending not in tried]:  # and those taken out meanwhile
            for pending in todo:
                tried.add(pending)
                try:
                    if _delete(pending, gateway):
                        announce({"batch": PENDING.fullmatch(pending).group(1), "deleted": True})
                except (StoreError, OSError):
                    logger.exception("benchmark: the deleted batch %s could not be deleted yet", pending)
    finally:
        _working.release()


def resume(gateway, announce: Callable[[dict], None]) -> None:
    """Delete the folders taken out, on a thread in a copy of the caller's context; nothing when there are none or
    a thread already deletes them."""
    if not _pending() or not _working.acquire(blocking=False):
        return
    try:
        context = contextvars.copy_context()
        threading.Thread(
            target=context.run, args=(_work, gateway, announce), name="hermretro-benchmark-delete", daemon=True
        ).start()
    except BaseException:
        _working.release()
        raise
