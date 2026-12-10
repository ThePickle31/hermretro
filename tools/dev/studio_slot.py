"""Where a checkout's sandbox lives: a numbered slot in a pool outside every checkout.

A slot's paths never name a checkout, so the next checkout to take it finds the Hermes home, the installs and the
seeded snapshots already there. `slot.json` names the checkout that holds a slot; a slot is free without one, or once
that checkout is gone (a removed worktree).
"""

from __future__ import annotations

import contextlib
import fcntl
import json
import os
import sys
from pathlib import Path

import local_hermes as hermes

POOL = Path.home() / ".cache" / "hermretro-sandbox"
RECORD = "slot.json"


def slots() -> list[Path]:
    if not POOL.is_dir():
        return []
    return sorted((entry for entry in POOL.iterdir() if entry.name.isdigit() and entry.is_dir()), key=number)


def number(slot: Path) -> int:
    return int(slot.name)


def holder(slot: Path) -> Path | None:
    try:
        checkout = Path(json.loads((slot / RECORD).read_text(encoding="utf-8"))["checkout"])
    except (OSError, ValueError, KeyError, TypeError):
        return None
    return checkout if hermes.is_checkout(checkout) else None


def holds(slot: Path, top: Path) -> bool:
    return holder(slot) == top


def path(top: Path) -> Path:
    """Read-only: the slot ``top`` holds, else the lowest free one, else the next number."""
    found = slots()
    mine = next((slot for slot in found if holder(slot) == top), None)
    free = next((slot for slot in found if holder(slot) is None), None)
    return mine or free or POOL / str(number(found[-1]) + 1 if found else 1)


def record(slot: Path, top: Path) -> None:
    slot.mkdir(parents=True, exist_ok=True)
    temporary = slot / f".{RECORD}.{os.getpid()}"
    temporary.write_text(json.dumps({"checkout": str(top)}), encoding="utf-8")
    os.replace(temporary, slot / RECORD)


def locked(slot: Path):
    """For the life of a command: the lock file is beside the slot's folder, which a reset removes."""
    return flock(slot.with_name(f"{slot.name}.lock"), f"waiting for another command in sandbox {slot.name}")


def claiming():
    """One checkout at a time takes a slot, from its check of the pool to its record."""
    return flock(POOL / "claim.lock", "waiting for another checkout to take its sandbox")


@contextlib.contextmanager
def flock(file: Path, waiting: str):
    file.parent.mkdir(parents=True, exist_ok=True)
    with file.open("w") as handle:
        try:
            fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            print(waiting, file=sys.stderr, flush=True)
            fcntl.flock(handle, fcntl.LOCK_EX)
        yield
