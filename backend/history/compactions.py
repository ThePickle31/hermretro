"""What a Build chat's compactions put in the earlier messages' place, read from Hermes's store.

A compaction's summary row is written for the model: a gateway may leave it out of the chat it hands the page, and
an open chat only hears that a compaction happened. The Build page shows each one from here.
"""

from __future__ import annotations

import sqlite3
from contextlib import closing
from pathlib import Path

# The most text of one compaction the page is given (hermretro's own carrier stays far under it).
TEXT_CHARS = 400_000


def compactions(database: Path, stored: str) -> list[dict]:
    """The summary rows of a chat and the sessions compacted from it, oldest first: ``{at, text}`` with ``at`` in
    Unix milliseconds. A row Hermes carried into a later copy of the chat counts once. Empty when the store cannot
    be read."""
    if not database.is_file():
        return []
    try:
        with closing(sqlite3.connect(database.as_uri() + "?mode=ro", uri=True, timeout=1.0)) as db:
            rows = db.execute(
                """
                WITH RECURSIVE lineage(id) AS (
                    SELECT ?
                    UNION
                    SELECT s.id FROM sessions AS s JOIN lineage AS l ON s.parent_session_id = l.id
                )
                SELECT m.message_uid, m.timestamp, substr(m.content, 1, ?)
                FROM lineage AS l JOIN messages AS m ON m.session_id = l.id
                WHERE m._compressed_summary = 1
                ORDER BY m.id
                """,
                (stored, TEXT_CHARS),
            ).fetchall()
    except sqlite3.Error:
        return []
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
