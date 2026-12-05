"""Where a benchmark game's context and cost went: which tool, skill page or other source put the tokens there.

Hermes logs each model call's real usage (`agent.log`: `API call #n: ... in= out= ... cache=<read>/<in> ... write=`).
A call's prompt is the system prompt and tool schemas, then every message of its context in order; the provider reads
the first `cache` tokens from its cache, writes the next `write` tokens to it and takes the rest uncached. So each
message's tokens are placed at their position in the prompt and charged at the band they fall in, on every call that
sends them, until a compaction starts a new context (a summary message, then copies of the messages it kept, with
their first times). How many tokens a message is: the context's growth from one call to the next, split across the
messages that entered by their size, an attached frame counted as IMAGE_CHARS. Output goes to what the model wrote:
each tool's arguments by their size, the rest (text and thinking) to the model itself.

Tokens are weighed by Anthropic's list prices with the 1-hour cache, the same for Claude Opus 5.5 and Sonnet 5.5:
a cached read 1, a cache write 40, an uncached input token 20, an output token 100. The main chat's estimated cost
is shared out by that weight, so every figure is an estimate; auxiliary calls (compaction summaries) keep their own
cost. A session whose first call the logs no longer hold is not split at all.

The report reads a session's messages through here too: each once, however many copies Hermes stored (``unique``).
Standard library only; development only; Linux and macOS.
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

READ, WRITE, UNCACHED, OUTPUT = 1, 40, 20, 100
PROMPT_TOKENS = 250  # the benchmark prompt, which the first call carries besides the system prompt and schemas
# An attached emulator frame weighs as this many characters of text: about 350 tokens, what a 160x144 frame costs
# the model.
IMAGE_CHARS = 1200
SCREENSHOT = "[screenshot]"  # how Hermes stores a tool result whose frames went to the model as images
MULTIPART = "\x00json:"  # ... or a result stored as its content parts
API_CALL = re.compile(
    r"^(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d),\d+ \w+ \[([^\]\s]+)\] agent\.conversation_loop: API call #(\d+): .*? "
    r"in=(\d+) out=(\d+) "
)
CACHE_READ, CACHE_WRITE = re.compile(r" cache=(\d+)/"), re.compile(r" write=(\d+)")
SYSTEM = "system prompt and tool schemas"
CARRIED = "compaction summary and kept messages"
MODEL = "the model's own text and thinking"
PROMPT = "the prompt"
OPTIONAL = ("reasoning", "display_metadata", "message_uid", "tool_call_uid")  # columns of newer Hermes versions


class ApiCall(NamedTuple):
    at: float
    number: int  # Hermes's count of the session's calls, from 1
    input: int
    output: int
    read: int
    write: int


@dataclass
class Source:
    """What one source cost: the calls the model made to it, the tokens it put into the context, the tokens later
    calls read again from the cache, what the model wrote for it, its weight and its share of the main chat's cost."""

    calls: int = 0
    entered: float = 0.0
    reread: float = 0.0
    output: float = 0.0
    weight: float = 0.0
    cost: float = 0.0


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
    found = defaultdict(list)
    rotated = sorted(logs.glob("agent.log.*"), key=lambda log: -int(log.suffix[1:]) if log.suffix[1:].isdigit() else 0)
    for log in [*rotated, logs / "agent.log"]:
        if not log.is_file():
            continue
        for line in log.read_text(encoding="utf-8", errors="replace").splitlines():
            if match := API_CALL.match(line):
                at = time.mktime(time.strptime(match.group(1), "%Y-%m-%d %H:%M:%S"))
                cached = [int(hit.group(1)) if (hit := band.search(line)) else 0 for band in (CACHE_READ, CACHE_WRITE)]
                found[match.group(2)].append(ApiCall(at, *(int(match.group(n)) for n in (3, 4, 5)), *cached))
    return found


def gap(logged: list[ApiCall]) -> str | None:
    """Why the logged calls cannot be split: none logged, or the logs begin after the session's first call."""
    if not logged:
        return "agent.log holds none of its calls"
    if logged[0].number != 1:
        return f"agent.log begins at its call #{logged[0].number}"
    return None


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


def contexts(db: sqlite3.Connection, session: str) -> list[list[dict]]:
    """The session's messages split into its contexts (a compaction's summary starts the next), each message once
    per context, where it first stood, as its full copy. A prune leaves a stub where the message stood and its full
    copy in a later row; both are one message, by ``unique``'s identities and its rule for the full copy."""
    stored = {column for _cid, column, *_ in db.execute("PRAGMA table_info(messages)")}
    extra = "".join(f", {column}" if column in stored else f", NULL AS {column}" for column in OPTIONAL)
    rows = db.execute(
        "SELECT id, role, content, tool_call_id, tool_calls, tool_name, timestamp, _compressed_summary AS summary"
        f"{extra} FROM messages WHERE session_id = ? ORDER BY id",
        (session,),
    ).fetchall()
    found: list[dict[str, dict]] = []
    for row in map(dict, rows):
        if row["summary"] or not found:
            found.append({})
        key = identity(row)
        kept = found[-1].get(key)
        if kept is None:
            found[-1][key] = row
        elif fuller(row, kept):
            found[-1][key] = {**row, "timestamp": kept["timestamp"]}
    return [list(context.values()) for context in found]


def identity(row: dict) -> str:
    if row["role"] == "tool":
        return f"tool:{row['tool_call_uid'] or row['tool_call_id'] or row['message_uid'] or row['id']}"
    return f"{row['role']}:{row['message_uid'] or row['id']}"


def fuller(row: dict, kept: dict) -> bool:
    """Whether ``row`` is a fuller copy of the message ``kept`` holds."""
    if row["role"] == "tool":
        return (kept["content"] or "").startswith("[") and not (row["content"] or "").startswith("[")
    return len(row["tool_calls"] or "") > len(kept["tool_calls"] or "")


def size(row: dict) -> int:
    """A tool result's size for splitting a call's growth: its text, and each image it attached as IMAGE_CHARS.
    Hermes stores such a result as its parts (MULTIPART, the images' data inline), or as its text with a SCREENSHOT
    marker after it (an emulator result's `images` naming its frames)."""
    text = row["content"] or ""
    if text.startswith(MULTIPART):
        parts = [part for part in decoded(text.removeprefix(MULTIPART), list) if isinstance(part, dict)]
        return sum(len(part.get("text") or "") if part.get("type") == "text" else IMAGE_CHARS for part in parts)
    if SCREENSHOT not in text:
        return len(text)
    frames = len(decoded(text.split(f"\n{SCREENSHOT}")[0], dict).get("images") or [])
    return len(text) + max(frames, 1) * IMAGE_CHARS


def added(row: dict, carried: bool) -> tuple[list[tuple[str, int]], list[tuple[str, int]]]:
    """What a message adds to the context, as (source, size) pairs, and for a new assistant message what it wrote."""
    if carried:
        return [(CARRIED, len(row["content"] or "") + len(row["tool_calls"] or ""))], []
    if row["role"] == "assistant":
        written = [(MODEL, len(row["content"] or "") + len(row["reasoning"] or ""))]
        written += [(tool, len(json.dumps(arguments))) for tool, arguments in calls(row["tool_calls"])]
        return written, written
    if row["role"] == "tool":
        return [(row["tool_name"] or "?", size(row))], []
    return [(PROMPT, len(row["content"] or ""))], []


def usage(db: sqlite3.Connection, session: str, logged: list[ApiCall], main_cost: float) -> Usage | None:
    """``session``'s sources by cost; None when the logs do not hold all its calls (``gap``)."""
    if gap(logged):
        return None
    sources: dict[str, Source] = defaultdict(Source)
    queue = Queue(logged)
    system = max(logged[0].input - PROMPT_TOKENS, 0)
    sources[SYSTEM].entered = system
    for messages in contexts(db, session):
        start = messages[0]["timestamp"] if messages[0]["summary"] else None
        prompt: list[tuple[str, float]] = [(SYSTEM, system)]
        waiting: list[tuple[str, int]] = []
        for row in messages:
            carried = start is not None and row["timestamp"] < start and not row["summary"]
            if row["summary"]:
                waiting.append((CARRIED, len(row["content"] or "")))
            elif row["role"] == "assistant" and not carried:
                call = queue.take(row["timestamp"])
                if call is None:
                    break
                grown = max(call.input - sum(tokens for _, tokens in prompt), 0)
                total = sum(part for _, part in waiting) or 1
                prompt += [(name, grown * part / total) for name, part in waiting]
                charge(sources, prompt, call, len(waiting))
                into, written = added(row, carried)
                answer(sources, row, call, written)
                waiting = into
            else:
                waiting += added(row, carried)[0]
    total = sum(source.weight for source in sources.values()) or 1
    for source in sources.values():
        source.cost = main_cost * source.weight / total
    return Usage(logged, dict(sorted(sources.items(), key=lambda item: -item[1].cost)))


def charge(sources: dict[str, Source], prompt: list[tuple[str, float]], call: ApiCall, fresh: int) -> None:
    """Charge one call's prompt, (source, tokens) in order, by the band each token falls in: the first ``call.read``
    tokens were read from the cache, the next ``call.write`` written to it, the rest uncached. The last ``fresh``
    entries entered the context with this call."""
    scale = call.input / (sum(tokens for _, tokens in prompt) or 1)  # the split by size made exact to the logged input
    bands = ((call.read, READ), (call.read + call.write, WRITE), (call.input, UNCACHED))
    position = 0.0
    for index, (name, tokens) in enumerate(prompt):
        start, end = position, position + tokens * scale
        position, floor = end, 0.0
        for ceiling, rate in bands:
            overlap = max(0.0, min(end, ceiling) - max(start, floor))
            sources[name].weight += overlap * rate
            sources[name].reread += overlap if rate == READ else 0.0
            floor = max(floor, ceiling)
        sources[name].entered += end - start if index >= len(prompt) - fresh else 0.0


def answer(sources: dict[str, Source], row: dict, call: ApiCall, written: list[tuple[str, int]]) -> None:
    """Charge a call's output: its thinking (the tokens Hermes records) to the model, the rest by what it wrote, all
    of it to the model when it wrote nothing."""
    tokens = decoded(row["display_metadata"], dict).get("reasoning_tokens")
    thinking = min(tokens if isinstance(tokens, int) else 0, call.output)
    spoken = sum(part for _, part in written)
    shares = [(name, (call.output - thinking) * part / spoken) for name, part in written] if spoken else []
    for name, tokens_out in [(MODEL, thinking if spoken else call.output), *shares]:
        sources[name].output += tokens_out
        sources[name].weight += tokens_out * OUTPUT
    for name, _part in written:
        sources[name].calls += name != MODEL


class Queue:
    """The logged calls in order, each taken by the assistant message it answered. The log can hold calls the
    transcript has no message for (a retried request), so each message takes the call nearest its own time, never
    one before the last taken."""

    def __init__(self, logged: list[ApiCall]):
        self.logged, self.next = logged, 0

    def take(self, at: float) -> ApiCall | None:
        if self.next >= len(self.logged):
            return None
        while self.next + 1 < len(self.logged) and abs(self.logged[self.next + 1].at - at) < abs(
            self.logged[self.next].at - at
        ):
            self.next += 1
        self.next += 1
        return self.logged[self.next - 1]


def where_it_went(found: Usage | None, why: str | None = None, shown: int = 10) -> list[str]:
    """A game's costliest sources: the calls made to each, the tokens it put into the context, and its estimated
    share of the main chat's cost; ``why`` it is unknown when it is."""
    if found is None:
        return [f"  where it went: unknown ({why or 'not split'})"]
    total = sum(source.cost for source in found.sources.values()) or 1
    lines = [f"  where it went, estimated ({len(found.calls)} model calls):"]
    for name, source in list(found.sources.items())[:shown]:
        made = f"{source.calls} calls, " if source.calls else ""
        lines.append(
            f"    {name}: {made}{source.entered / 1000:.0f}k tokens in, ${source.cost:.2f} ({source.cost / total:.0%})"
        )
    return lines
