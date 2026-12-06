"""What a benchmark game is in a profile's `state.db`, read from a copy of it (`snapshot`): its sessions (its own,
and its subagents'), what they spent, and their messages each once, however many copies Hermes stored. Read-only;
standard library only; development only; Linux and macOS.
"""

from __future__ import annotations

import json
import shutil
import sqlite3
import tempfile
from collections.abc import Iterator
from contextlib import closing, contextmanager
from pathlib import Path

SNAPSHOT_TRIES = 5
SCREENSHOT = "[screenshot]"  # how Hermes stores a tool result whose frames went to the model as images
MULTIPART = "\x00json:"  # ... or a result stored as its content parts


class BenchError(Exception):
    """A run or report that cannot go ahead (no games, no run folder, no state.db)."""


@contextmanager
def snapshot(db: Path) -> Iterator[sqlite3.Connection]:
    """A connection to a copy of ``db`` and its write-ahead log, taken while neither changed, in a temporary folder.
    SQLite writes beside any database it opens in WAL mode, even read-only: the `-shm` index, and a `-wal` and `-shm`
    when there are none; `immutable` would miss what the log holds."""
    if not db.is_file():
        raise BenchError(f"no state.db at {db}")
    sources = (db, db.with_name(f"{db.name}-wal"))
    with tempfile.TemporaryDirectory() as temp:
        copies = [Path(temp) / source.name for source in sources]
        for _ in range(SNAPSHOT_TRIES):
            before = [stamp(source) for source in sources]
            for source, copy in zip(sources, copies, strict=True):
                if source.is_file():
                    shutil.copyfile(source, copy)
                else:
                    copy.unlink(missing_ok=True)
            if [stamp(source) for source in sources] == before:
                break
        else:
            raise BenchError(f"{db} changed each time it was copied: run again when Hermes is quieter")
        with closing(sqlite3.connect(copies[0])) as connection:
            connection.row_factory = sqlite3.Row
            yield connection


def stamp(path: Path) -> tuple[int, int] | None:
    """A file's size and change time, None when there is none."""
    try:
        found = path.stat()
    except FileNotFoundError:
        return None
    return found.st_size, found.st_mtime_ns


FORKS = ("_branched_from", "_delegate_from", "_reset_from")  # what a session that is not a continuation names


def family(db: sqlite3.Connection, session: str) -> tuple[list[str], list[str], int]:
    """The game's own sessions in order (the first of ``session``'s compaction chain and each Hermes continued it in),
    its subagents' (each session a delegation started, and the sessions they continued in or delegated to) and how
    many delegations there were. A branch, a reset or a tool's session under them is neither."""
    first = session
    while (before := continues(db, first)) is not None:
        first = before
    own, theirs, delegations = [first], [], 0
    below = [(first, own)]
    while below:
        parent, kin = below.pop(0)
        for child, config, source, ended in db.execute(
            "SELECT s.id, s.model_config, s.source, p.end_reason FROM sessions s JOIN sessions p"
            " ON p.id = s.parent_session_id WHERE s.parent_session_id = ? ORDER BY s.started_at",
            (parent,),
        ):
            marks = decoded(config, dict)
            if marks.get("_delegate_from") == parent:
                delegations += 1
                theirs.append(child)
                below.append((child, theirs))
            elif continuation(parent, ended, marks, source):
                kin.append(child)
                below.append((child, kin))
    return own, theirs, delegations


def continues(db: sqlite3.Connection, session: str) -> str | None:
    """The session ``session`` continues after a compaction, None when it continues none."""
    found = db.execute(
        "SELECT s.parent_session_id, s.model_config, s.source, p.end_reason FROM sessions s JOIN sessions p"
        " ON p.id = s.parent_session_id WHERE s.id = ?",
        (session,),
    ).fetchone()
    return found[0] if found and continuation(found[0], found[3], decoded(found[1], dict), found[2]) else None


def continuation(parent: str, ended: str | None, marks: dict, source: str | None) -> bool:
    """Hermes's own test for a compaction's continuation of ``parent``: the parent ended in a compaction, and the
    session is no tool's and names no fork from it (`_is_explicit_fork_child_row`); a continuation inherits its
    parent's markers, so only a marker naming the parent itself counts."""
    return ended == "compression" and source != "tool" and parent not in {marks.get(key) for key in FORKS}


def spent(db: sqlite3.Connection, sessions: list[str]) -> tuple[int, int, float]:
    """The model calls of ``sessions``, the auxiliary ones (compaction summaries) of them, and their cost."""
    if not sessions:
        return 0, 0, 0.0
    calls_, auxiliary, cost = db.execute(
        "SELECT SUM(api_call_count), SUM(CASE WHEN task != '' THEN api_call_count ELSE 0 END),"
        f" SUM(estimated_cost_usd) FROM session_model_usage WHERE session_id IN ({', '.join('?' * len(sessions))})",
        sessions,
    ).fetchone()
    return calls_ or 0, auxiliary or 0, cost or 0.0


def unique(db: sqlite3.Connection, sessions: tuple[str, ...], role: str, columns: str, where: str = "1") -> list[tuple]:
    """``columns`` of each of the sessions' ``role`` messages once, in order. Hermes stores more than one copy of a
    message: a compaction copies the messages before it (the same `message_uid`, `compacted` 1), and a prune leaves a
    stub in the original row with the full message in a later one. Each message counts once, as its full copy wherever
    that sits: for a tool result the first that is not one of Hermes's shortened forms (each starts with `[`, its own
    test for a summary stub), for tool calls the longest (Hermes cuts oversized arguments short). A tool result is one
    per call occurrence (`tool_call_uid`; a provider can reuse a `tool_call_id` later), else per `tool_call_id`;
    anything else is one per `message_uid`."""
    stored = {column for _cid, column, *_ in db.execute("PRAGMA table_info(messages)")}
    call = ("tool_call_uid, " if "tool_call_uid" in stored else "") + "tool_call_id, "
    key = f"COALESCE({call if role == 'tool' else ''}message_uid, id)"
    full = "COALESCE(content, '') LIKE '[%', LENGTH(COALESCE(tool_calls, '')) DESC, id"
    return db.execute(
        f"SELECT {columns} FROM (SELECT *, MIN(id) OVER (PARTITION BY {key}) AS slot,"
        f" ROW_NUMBER() OVER (PARTITION BY {key} ORDER BY {full}) AS copy"
        f" FROM messages WHERE session_id IN ({', '.join('?' * len(sessions))}) AND role = ? AND {where})"
        " WHERE copy = 1 ORDER BY slot",
        (*sessions, role),
    ).fetchall()


def identity(row: dict) -> str:
    if row["role"] == "tool":
        return f"tool:{row['tool_call_uid'] or row['tool_call_id'] or row['message_uid'] or row['id']}"
    return f"{row['role']}:{row['message_uid'] or row['id']}"


def fuller(row: dict, kept: dict) -> bool:
    """Whether ``row`` is a fuller copy of the message ``kept`` holds."""
    if row["role"] == "tool":
        return (kept["content"] or "").startswith("[") and not (row["content"] or "").startswith("[")
    return len(row["tool_calls"] or "") > len(kept["tool_calls"] or "")


def calls(tool_calls: str | None) -> list[tuple[str, dict]]:
    """Each call an assistant message made, as (tool, arguments), with a `tool_call` envelope's calls unwrapped.
    Arguments may be stored as objects or as JSON text, at either level; anything else counts as no arguments."""
    found = []
    for item in decoded(tool_calls, list):
        function = item.get("function") if isinstance(item, dict) else None
        function = function if isinstance(function, dict) else {}
        arguments = decoded(function.get("arguments"), dict)
        inner = decoded(arguments.get("calls"), list)
        if function.get("name") == "tool_call" and inner:
            found += [
                (str(call.get("name") or ""), decoded(call.get("arguments"), dict))
                for call in inner
                if isinstance(call, dict)
            ]
        else:
            found.append((str(function.get("name") or ""), arguments))
    return found


def decoded(value, kind: type):
    """``value`` as ``kind`` (dict or list): itself, or the JSON text it holds; an empty one otherwise."""
    if isinstance(value, str):
        try:
            value = json.loads(value)
        except ValueError:
            return kind()
    return value if isinstance(value, kind) else kind()


def tool_result(content: str | None) -> dict:
    """A tool result's JSON as Hermes stored it: its text, its text with a SCREENSHOT line after it for each frame it
    attached, or its parts (MULTIPART) with the text among them."""
    text = content or ""
    if text.startswith(MULTIPART):
        parts = [part for part in decoded(text.removeprefix(MULTIPART), list) if isinstance(part, dict)]
        text = next((part.get("text") or "" for part in parts if part.get("type") == "text"), "")
    return decoded(text.split(f"\n{SCREENSHOT}")[0], dict)
