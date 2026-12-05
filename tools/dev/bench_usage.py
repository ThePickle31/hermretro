"""Where a benchmark game's context and cost went: which tool, skill page or other source put the tokens there.

Hermes logs each model call's real usage (`agent.log`: `API call #n: ... in= out= ... cache=<read>/<in> ... write=`).
Between two calls the context grows by what the first call wrote and what its tools returned, so that growth is split
across those messages by their size, and each message is charged again for every later call that re-reads it, until
a compaction starts a new context (a summary message, then copies of the messages kept, with their first times).
The system prompt and tool schemas, the first call's input less the prompt, are re-read by every call. Output goes to
what the model wrote: each tool's arguments, and the rest (text and thinking) to the model itself.

Tokens are weighed by Anthropic's list prices with the 1-hour cache, the same for Claude Opus 5.5 and Sonnet 5.5:
a cached read 1, a cache write 40, an output token 100. The main chat's estimated cost is shared out by that weight; auxiliary calls (compaction summaries) keep their own cost. Standard library only;
development only; Linux and macOS.
"""

from __future__ import annotations

import json
import re
import sqlite3
import time
from collections import defaultdict
from dataclasses import dataclass, field
from pathlib import Path
from typing import NamedTuple

READ, WRITE, OUTPUT = 1, 40, 100
PROMPT_TOKENS = 250  # the benchmark prompt, which the first call carries besides the system prompt and schemas
API_CALL = re.compile(
    r"^(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d),\d+ \w+ \[([^\]\s]+)\] agent\.conversation_loop: API call #\d+: .*? "
    r"in=(\d+) out=(\d+) "
)
CACHE_READ, CACHE_WRITE = re.compile(r" cache=(\d+)/"), re.compile(r" write=(\d+)")
SYSTEM = "system prompt and tool schemas"
CARRIED = "compaction summary and kept messages"
MODEL = "the model's own text and thinking"
PROMPT = "the prompt"
OPTIONAL = ("reasoning", "display_metadata")  # newer Hermes columns: the thinking text, and its token count


class ApiCall(NamedTuple):
    at: float
    input: int
    output: int
    read: int
    write: int


@dataclass
class Source:
    """What one source cost: the calls the model made to it, the tokens it put into the context, how often later
    calls read them again, what the model wrote for it, and its share of the main chat's cost."""

    calls: int = 0
    entered: float = 0.0
    reread: float = 0.0
    output: float = 0.0
    cost: float = 0.0

    def weight(self) -> float:
        return self.reread * READ + self.entered * WRITE + self.output * OUTPUT


@dataclass
class Usage:
    """A session's model calls as logged, and its sources by cost."""

    calls: list[ApiCall]
    sources: dict[str, Source] = field(default_factory=dict)

    def mean_context(self) -> float:
        return sum(call.input for call in self.calls) / len(self.calls) if self.calls else 0.0

    def peak_context(self) -> int:
        return max((call.input for call in self.calls), default=0)


def api_calls(logs: Path) -> dict[str, list[ApiCall]]:
    """Every logged model call by session, oldest first, from `agent.log` and the copies it rotated into."""
    calls_of = defaultdict(list)
    rotated = sorted(logs.glob("agent.log.*"), key=lambda log: -int(log.suffix[1:]) if log.suffix[1:].isdigit() else 0)
    for log in [*rotated, logs / "agent.log"]:
        if not log.is_file():
            continue
        for line in log.read_text(encoding="utf-8", errors="replace").splitlines():
            if match := API_CALL.match(line):
                at = time.mktime(time.strptime(match.group(1), "%Y-%m-%d %H:%M:%S"))
                cached = [
                    int(found.group(1)) if (found := part.search(line)) else 0 for part in (CACHE_READ, CACHE_WRITE)
                ]
                calls_of[match.group(2)].append(ApiCall(at, int(match.group(3)), int(match.group(4)), *cached))
    return calls_of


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


def contexts(db: sqlite3.Connection, session: str) -> list[list[dict]]:
    """The session's messages split into its contexts: a compaction's summary starts the next."""
    stored = {column for _cid, column, *_ in db.execute("PRAGMA table_info(messages)")}
    extra = "".join(f", {column}" if column in stored else f", NULL AS {column}" for column in OPTIONAL)
    found, current = [], []
    for row in db.execute(
        "SELECT role, content, tool_calls, tool_name, timestamp, _compressed_summary AS summary"
        f"{extra} FROM messages WHERE session_id = ? ORDER BY id",
        (session,),
    ):
        if row["summary"] and current:
            found.append(current)
            current = []
        current.append(dict(row))
    return [*found, current] if current else found


def added(row: dict, carried: bool) -> tuple[list[tuple[str, int]], list[tuple[str, int]]]:
    """What a message adds to the context, as (source, size) pairs, and for a new assistant message what it wrote."""
    if carried:
        size = len(row["content"] or "") + len(row["tool_calls"] or "")
        return [(CARRIED, size)], []
    if row["role"] == "assistant":
        written = [(MODEL, len(row["content"] or "") + len(row["reasoning"] or ""))]
        written += [(tool, len(json.dumps(arguments))) for tool, arguments in calls(row["tool_calls"])]
        return written, written
    if row["role"] == "tool":
        return [(row["tool_name"] or "?", len(row["content"] or ""))], []
    return [(PROMPT, len(row["content"] or ""))], []


def usage(db: sqlite3.Connection, session: str, logged: list[ApiCall], main_cost: float) -> Usage | None:
    """``session``'s sources by cost; None when the logs hold none of its calls (rotated away)."""
    if not logged:
        return None
    found = Usage(logged)
    sources: dict[str, Source] = defaultdict(Source)
    queue = Queue(logged)
    system = max(logged[0].input - PROMPT_TOKENS, 0)
    for messages in contexts(db, session):
        start = messages[0]["timestamp"] if messages[0]["summary"] else None
        live: list[tuple[str, float]] = []
        waiting: list[tuple[str, int]] = []
        before = system
        for row in messages:
            carried = start is not None and row["timestamp"] < start and not row["summary"]
            if row["summary"]:
                waiting.append((CARRIED, len(row["content"] or "")))
                continue
            if row["role"] == "assistant" and not carried:
                call = queue.take(row["timestamp"])
                if call is None:
                    break
                grown, total = max(call.input - before, 0), sum(size for _, size in waiting) or 1
                for source, size in waiting:
                    live.append((source, grown * size / total))
                    sources[source].entered += grown * size / total
                for source, tokens in live[: len(live) - len(waiting)]:
                    sources[source].reread += tokens
                sources[SYSTEM].reread += system
                before, waiting = call.input, []
                into, written = added(row, carried)
                thinking = min(thought(row), call.output)
                sources[MODEL].output += thinking
                # What the model wrote besides thinking goes by size; with nothing written, all of it is the model's.
                spoken = sum(size for _, size in written)
                for source, size in written if spoken else [(MODEL, 1)]:
                    sources[source].output += (call.output - thinking) * size / (spoken or 1)
                    sources[source].calls += source != MODEL
                waiting += into
            else:
                waiting += added(row, carried)[0]
    sources[SYSTEM].entered += system
    weights = sum(source.weight() for source in sources.values()) or 1
    for source in sources.values():
        source.cost = main_cost * source.weight() / weights
    found.sources = dict(sorted(sources.items(), key=lambda item: -item[1].cost))
    return found


def thought(row: dict) -> int:
    """The thinking tokens of an assistant message, as Hermes records them (0 when it does not)."""
    tokens = decoded(row["display_metadata"], dict).get("reasoning_tokens")
    return tokens if isinstance(tokens, int) else 0


class Queue:
    """The logged calls in order, each taken by the assistant message it answered. The log can hold calls the
    transcript has no message for (a retried request), so each message takes the call nearest its own time, never
    one before the last taken."""

    def __init__(self, calls: list[ApiCall]):
        self.calls, self.next = calls, 0

    def take(self, at: float) -> ApiCall | None:
        if self.next >= len(self.calls):
            return None
        while self.next + 1 < len(self.calls) and abs(self.calls[self.next + 1].at - at) < abs(
            self.calls[self.next].at - at
        ):
            self.next += 1
        self.next += 1
        return self.calls[self.next - 1]


def where_it_went(found: Usage | None, shown: int = 10) -> list[str]:
    """A game's costliest sources: the calls made to each, the tokens it put into the context, and its share of the
    main chat's cost."""
    if found is None:
        return ["  where it went: unknown (agent.log no longer holds its calls)"]
    total = sum(source.cost for source in found.sources.values()) or 1
    lines = [f"  where it went ({len(found.calls)} model calls):"]
    for name, source in list(found.sources.items())[:shown]:
        made = f"{source.calls} calls, " if source.calls else ""
        lines.append(
            f"    {name}: {made}{source.entered / 1000:.0f}k tokens in, ${source.cost:.2f} ({source.cost / total:.0%})"
        )
    return lines
