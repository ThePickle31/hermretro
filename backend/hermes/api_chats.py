"""A profile's chats in its store: what deleting one reaches and whether Hermes's idle rule refuses it, deleting one
exact chat, and what one has spent so far. Part of the one door to Hermes (``api.py``, which re-exports these names
and lists every Hermes name used here in ``USED``): Hermes is imported inside each function, as there."""

from __future__ import annotations

import contextlib
import os
import sqlite3
import stat
import subprocess
import time
from pathlib import Path

from . import api


class ChatDeleteError(Exception):
    """Hermes did not delete a chat (it refused: the chat is busy, or its store is not there)."""


def chat_footprints(profile_home: Path, ids) -> dict[str, dict] | None:
    """For each session id, what deleting it reaches in the profile's store, read with Hermes's own read-only reader:
    ``{id: {"absent": True}}`` for an id not in the store, else ``{"targets": [...], "busy": bool}``: the rows
    Hermes's delete takes (``runtime.delete_footprint``: the id, its conversation's segments, its compression chain
    both ways and its delegates) and whether any of them has what Hermes's idle rule (``require_idle``) refuses: an
    admission or a worker not finished, a live turn lease or compression lock (``_guarded``). None when the store
    cannot be read, or is not a file. A profile with no store has no chats."""
    database = Path(profile_home) / "state.db"
    try:
        if not stat.S_ISREG(database.stat().st_mode):
            return None
    except FileNotFoundError:
        return {identifier: {"absent": True} for identifier in ids}
    except OSError:
        return None
    try:
        from persistence_assembly import open_persistence_reader

        with open_persistence_reader(database) as reader:
            found = {}
            for identifier in ids:
                if reader.sessions.get(identifier) is None:
                    found[identifier] = {"absent": True}
                    continue
                targets = [str(target) for target in reader.runtime.delete_footprint(identifier, None).targets]
                busy = any(reader.runtime.pending_ledger_status(target) is not None for target in targets)
                found[identifier] = {"targets": targets, "busy": busy}
        present = [footprint for footprint in found.values() if not footprint.get("absent")]
        guarded = _guarded(database, {target for footprint in present for target in footprint["targets"]})
        for footprint in present:
            footprint["busy"] = footprint["busy"] or bool(guarded & set(footprint["targets"]))
        return found
    except Exception:  # noqa: BLE001 - a store that cannot be read makes every chat busy for the caller
        return None


TOKENS = (
    ("input", "input_tokens"),
    ("output", "output_tokens"),
    ("cache_read", "cache_read_tokens"),
    ("cache_write", "cache_write_tokens"),
    ("reasoning", "reasoning_tokens"),
)


def chat_usage(profile_home: Path, session_id: str) -> dict | None:
    """What one chat has spent so far, as Hermes keeps it (its totals grow as each model call ends), read with Hermes's
    own read-only reader: ``{tokens: {input, output, cache_read, cache_write, reasoning}, calls, cost: {usd,
    status}}``, summed over the chat and the sessions Hermes continued it in after a compaction (its compression
    chain, as Hermes sums a turn's usage). A cost Hermes could not price (status ``unknown``: it stores 0 for it), or
    has not reported yet (a session before its first model call ends), is None. None when the chat is not in the profile's store or the store cannot be read."""
    database = Path(profile_home) / "state.db"
    if not database.is_file():
        return None
    try:
        from persistence_assembly import open_persistence_reader

        with open_persistence_reader(database) as reader:
            if reader.sessions.get(session_id) is None:
                return None
            segments = [reader.sessions.get(segment) for segment in reader.lineage.chain(session_id) or (session_id,)]
    except Exception:  # noqa: BLE001 - numbers that cannot be read are numbers not known
        return None
    segments = [segment for segment in segments if segment is not None]
    statuses = [segment.cost_status for segment in segments if segment.cost_status]
    amounts = [segment.estimated_cost_usd for segment in segments if segment.estimated_cost_usd is not None]
    unpriced = "unknown" in statuses or not amounts
    return {
        "tokens": {key: sum(getattr(segment, field) or 0 for segment in segments) for key, field in TOKENS},
        "calls": sum(segment.api_call_count or 0 for segment in segments),
        "cost": {
            "usd": None if unpriced else sum(amounts),
            "status": "unknown" if "unknown" in statuses else (statuses[-1] if statuses else None),
        },
    }


def _guarded(database: Path, targets: set[str]) -> set[str]:
    """Which of ``targets`` a live turn lease (keyed by its conversation's lineage root, which a delete's targets hold)
    or compression lock holds: rows not yet expired, as ``require_idle`` reads them. Hermes's reader has no read of a
    lease without its holder, so the two tables are read here, read-only; a row whose holder died counts until it
    expires. Raises ``sqlite3.Error`` when they cannot be read."""
    if not targets:
        return set()
    marks = ",".join("?" * len(targets))
    with contextlib.closing(sqlite3.connect(f"{database.as_uri()}?mode=ro", uri=True)) as connection:
        now = time.time()
        leased = connection.execute(
            f"SELECT conversation_id FROM session_turn_leases WHERE conversation_id IN ({marks}) AND expires_at > ?",
            [*targets, now],
        ).fetchall()
        locked = connection.execute(
            f"SELECT session_id FROM compression_locks WHERE session_id IN ({marks}) AND expires_at >= ?",
            [*targets, now],
        ).fetchall()
    return {row[0] for row in (*leased, *locked)}


def delete_chat(profile_home: Path, session_id: str) -> None:
    """Delete one exact chat with Hermes's own ``hermes sessions delete <id> --yes`` in its profile (as the factory
    reset does): its transcript, its conversation's segments and its delegates, under Hermes's own refusal of a
    busy chat. Raises ``ChatDeleteError`` when Hermes did not."""
    try:
        done = subprocess.run(
            [*api.hermes_command(), "sessions", "delete", session_id, "--yes"],
            env={**os.environ, "HERMES_HOME": str(profile_home)},
            stdin=subprocess.DEVNULL,
            capture_output=True,
            text=True,
            timeout=180,
        )
    except (OSError, subprocess.TimeoutExpired) as error:
        raise ChatDeleteError(f"Hermes could not be run ({type(error).__name__}).") from error
    if done.returncode != 0:
        tail = " ".join((done.stderr or done.stdout or "").strip().splitlines()[-2:])
        raise ChatDeleteError(tail or f"hermes sessions delete answered {done.returncode}.")
