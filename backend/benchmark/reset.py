"""The factory reset's part of the benchmark (``backend/setup/reset.py``, through the front door): whether it may
empty the store now, what it deletes, and holding everything still while it does. Standard library only."""

from __future__ import annotations

import fcntl
import os
from collections.abc import Iterator
from contextlib import contextmanager
from pathlib import Path

from . import batches, deletions, store
from .store import StoreError

# What a reset leaves in the store: the lock every batch and reset takes, the chats still held to their run's rules,
# which store this is since its last reset, and the deletions not finished (their chats still go) and the ids
# deleted batches had (never given again).
RESET_KEEPS = frozenset({batches.RUN_LOCK, batches.RESET_HELD, store.GENERATION, deletions.RECORD})


def _driven() -> StoreError:
    return StoreError("BATCH_RUNNING", "A benchmark batch is running. Stop it, then reset.")


def reset_refusal() -> StoreError | None:
    """Why the factory reset cannot delete the store now (a batch is driven), None when it can. Asking makes no
    folder."""
    try:
        home = store.open_folder(create=False)
    except StoreError:
        return None
    if home is None:
        return None
    os.close(home)
    lock = batches.take_run_lock()
    if lock is None:
        return _driven()
    os.close(lock)
    return None


def reset_places() -> list[Path]:
    """What the factory reset deletes: everything in the store but ``RESET_KEEPS``; a link in the store's place is
    the link itself, never what it leads to. None where there is no store, or the folder is not this user's own."""
    place = store.folder()
    if place.is_symlink():
        return [place]
    try:
        home = store.open_folder(create=False)
    except StoreError:
        return []
    if home is None:
        return []
    try:
        return [place / name for name in sorted(os.listdir(home)) if name not in RESET_KEEPS]
    finally:
        os.close(home)


def _hold_for_good(home: int) -> None:
    """Before the reset deletes what says whose chat is whose: every chat held, and every chat of a batch left
    behind (its driver is gone, the chat may not be), goes into ``RESET_HELD``, which no later hold shortens. The
    caller holds the store's exclusive lock."""
    sessions = dict(batches.held())
    left = batches.active()
    if left is not None and isinstance(left.get("batch"), str):
        sessions.update({session: [left["batch"], folder] for session, folder in left["sessions"].items()})
    if sessions:
        store.write_json(home, batches.RESET_HELD, {"version": batches.VERSION, "sessions": sessions})


@contextmanager
def paused() -> Iterator[list[Path]]:
    """For the factory reset: the places to delete (``reset_places``, read here), and while they go no batch is driven and none starts (the run lock
    is held, and stays in the store), nothing reads or changes the store (its folder lock is held), every chat of a
    batch left behind is held to its run's rules, and the store answers to a new id, so a page that read the old one
    reads again. Raises ``StoreError``: ``BATCH_RUNNING`` while a batch is driven, ``NOT_OURS`` for a file or
    another user's folder in the store's place. Nothing is made where there is no store."""
    if store.folder().is_symlink():
        yield [store.folder()]
        return
    try:
        home = store.open_folder(create=False)
    except StoreError as error:
        raise StoreError("NOT_OURS", "The benchmark folder is not one hermretro made, so it was left.") from error
    if home is None:
        yield []  # a store made from here on is not this reset's
        return
    try:
        lock = batches.take_run_lock()
        if lock is None:
            raise _driven()
        try:
            fcntl.flock(home, fcntl.LOCK_EX)
            _hold_for_good(home)
            store.renew(home)
            yield reset_places()
        finally:
            os.close(lock)
    finally:
        os.close(home)
