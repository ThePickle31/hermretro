"""Rows of a profile's Hermes store that Hermes's own reader has no read for, read here and never written.

``api.py`` picks the sessions with Hermes's reader and reads these rows of them.
"""

from __future__ import annotations

import contextlib
import sqlite3
import time
from pathlib import Path

# The most text of one compaction that is handed on (hermretro's own carrier stays far under it).
SUMMARY_CHARS = 400_000


def _read_only(database: Path):
    return contextlib.closing(sqlite3.connect(f"{database.as_uri()}?mode=ro", uri=True))


def guarded(database: Path, targets: set[str]) -> set[str]:
    """Which of ``targets`` a live turn lease (keyed by its conversation's lineage root, which a delete's targets hold)
    or compression lock holds: rows not yet expired, as ``require_idle`` reads them. Hermes's reader has no read of a
    lease without its holder; a row whose holder died counts until it expires. Raises ``sqlite3.Error`` when they
    cannot be read."""
    if not targets:
        return set()
    marks = ",".join("?" * len(targets))
    with _read_only(database) as connection:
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


def summaries(database: Path, sessions: list[str]) -> list[dict]:
    """The compaction summary rows of ``sessions``, oldest first: ``{at, text}`` with ``at`` in Unix milliseconds.
    A row Hermes carried into a later copy of the chat counts once. Raises ``sqlite3.Error`` when they cannot be
    read."""
    if not sessions:
        return []
    marks = ",".join("?" * len(sessions))
    with _read_only(database) as connection:
        rows = connection.execute(
            f"SELECT message_uid, timestamp, substr(content, 1, ?) FROM messages"
            f" WHERE session_id IN ({marks}) AND _compressed_summary = 1 ORDER BY id",
            [SUMMARY_CHARS, *sessions],
        ).fetchall()
    seen = set()
    found = []
    for uid, timestamp, text in rows:
        if not isinstance(text, str) or not isinstance(timestamp, (float, int)) or not 0 < timestamp < float("inf"):
            continue
        key = uid or (timestamp, text)
        if key not in seen:
            seen.add(key)
            found.append({"at": int(timestamp * 1000), "text": text})
    return sorted(found, key=lambda entry: entry["at"])
