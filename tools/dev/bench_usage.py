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
cost. A session the logs do not hold whole (``gap``) is not split at all.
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

from bench_sessions import calls, decoded, fuller, identity

READ, WRITE, UNCACHED, OUTPUT = 1, 40, 20, 100
PROMPT_TOKENS = 250  # the benchmark prompt, which the first call carries besides the system prompt and schemas
# An attached emulator frame weighs as this many characters of text: about 350 tokens, what a 160x144 frame costs
# the model.
IMAGE_CHARS = 1200
CHARS_PER_TOKEN = 3.5  # about what Claude's tokenizer makes of this context's JSON and prose
SCREENSHOT = "[screenshot]"  # how Hermes stores a tool result whose frames went to the model as images
MULTIPART = "\x00json:"  # ... or a result stored as its content parts
API_CALL = re.compile(
    r"^(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d),\d+ \w+ \[([^\]\s]+)\] agent\.conversation_loop: API call #(\d+): .*? "
    r"in=(\d+|\?) out=(\d+|\?) "
)
UNLOGGED = -1  # the input or output of a call whose provider returned no usage (Hermes logs `in=? out=?`)
CACHE_READ, CACHE_WRITE = re.compile(r" cache=(\d+)/"), re.compile(r" write=(\d+)")
SYSTEM = "system prompt and tool schemas"
CARRIED = "compaction summary and kept messages"
MODEL = "the model's own text and thinking"
PROMPT = "the prompt"
OPTIONAL = ("reasoning", "display_metadata", "message_uid", "tool_call_uid")  # columns of newer Hermes versions


class Part(NamedTuple):
    """A source's span of a prompt: its size (characters while it waits for a call, then tokens) and how much of
    that is images."""

    name: str
    size: float
    images: float = 0.0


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
                number, tokens = (
                    int(match.group(3)),
                    [UNLOGGED if match.group(n) == "?" else int(match.group(n)) for n in (4, 5)],
                )
                found[match.group(2)].append(ApiCall(at, number, *tokens, *cached))
    return found


def gap(logged: list[ApiCall]) -> str | None:
    """Why the logged calls cannot be split: none logged, the logs begin after the session's first call or miss one
    after it, or a call logged no usage. (A session a new process resumed counts its calls from 1 again.)"""
    if not logged:
        return "agent.log holds none of its calls"
    if logged[0].number != 1:
        return f"agent.log begins at its call #{logged[0].number}"
    numbers = {call.number for call in logged}
    if missing := sorted(set(range(1, max(numbers) + 1)) - numbers):
        return f"agent.log misses its call #{missing[0]}"
    if unlogged := [call.number for call in logged if UNLOGGED in (call.input, call.output)]:
        return f"its call #{unlogged[0]} logged no usage"
    return None


def contexts(db: sqlite3.Connection, session: str) -> list[list[dict]]:
    """The session's messages split into its contexts (a compaction's summary starts the next), each message once
    per context, where it first stood, as its full copy. A prune leaves a stub where the message stood and its full
    copy in a later row; both are one message, by `bench_sessions.unique`'s identities and its rule for the full copy."""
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


def measured(row: dict) -> tuple[int, int]:
    """A tool result's size for splitting a call's growth, and the part of it that is images: its text, and each
    image it attached as IMAGE_CHARS. Hermes stores such a result as its parts (MULTIPART, the images' data inline),
    or as its text with a SCREENSHOT marker after it (an emulator result's `images` naming its frames)."""
    text = row["content"] or ""
    if text.startswith(MULTIPART):
        parts = [part for part in decoded(text.removeprefix(MULTIPART), list) if isinstance(part, dict)]
        images = sum(part.get("type") != "text" for part in parts) * IMAGE_CHARS
        return sum(len(part.get("text") or "") for part in parts if part.get("type") == "text") + images, images
    if SCREENSHOT not in text:
        return len(text), 0
    images = max(len(decoded(text.split(f"\n{SCREENSHOT}")[0], dict).get("images") or []), 1) * IMAGE_CHARS
    return len(text) + images, images


def added(row: dict, carried: bool) -> tuple[list[Part], list[Part]]:
    """What a message adds to the context, and for a new assistant message what it wrote."""
    if carried:
        return [Part(CARRIED, len(row["content"] or "") + len(row["tool_calls"] or ""))], []
    if row["role"] == "assistant":
        written = [Part(MODEL, len(row["content"] or "") + len(row["reasoning"] or ""))]
        written += [Part(tool, len(json.dumps(arguments))) for tool, arguments in calls(row["tool_calls"])]
        return written, written
    if row["role"] == "tool":
        return [Part(row["tool_name"] or "?", *measured(row))], []
    return [Part(PROMPT, len(row["content"] or ""))], []


def usage(db: sqlite3.Connection, session: str, logged: list[ApiCall], main_cost: float) -> Usage | None:
    """``session``'s sources by cost; None when the logs do not hold all its calls (``gap``)."""
    if gap(logged):
        return None
    sources: dict[str, Source] = defaultdict(Source)
    queue = Queue(logged)
    system = max(logged[0].input - PROMPT_TOKENS, 0)
    sources[SYSTEM].entered = system
    earlier: set[str] = set()  # the messages of the contexts before: a compaction keeps copies of some
    for messages in contexts(db, session):
        start = messages[0]["timestamp"] if messages[0]["summary"] else None
        prompt, waiting = [Part(SYSTEM, system)], []
        for row in messages:
            # A kept copy is the same message as before, or (copies without identities) one older than the summary.
            kept = identity(row) in earlier or (start is not None and row["timestamp"] < start)
            carried = kept and not row["summary"]
            if row["summary"]:
                waiting.append(Part(CARRIED, len(row["content"] or "")))
            elif row["role"] == "assistant" and not carried:
                call = queue.take(row["timestamp"])
                if call is None:
                    break
                prompt = grown(prompt, waiting, call.input)
                charge(sources, prompt, call, len(waiting))
                into, written = added(row, carried)
                answer(sources, row, call, written)
                waiting = into
            else:
                waiting += added(row, carried)[0]
        earlier |= {identity(row) for row in messages}
    total = sum(source.weight for source in sources.values()) or 1
    for source in sources.values():
        source.cost = main_cost * source.weight / total
    return Usage(logged, dict(sorted(sources.items(), key=lambda item: -item[1].cost)))


def grown(prompt: list[Part], waiting: list[Part], tokens: int) -> list[Part]:
    """The prompt of a call whose input was ``tokens``: what was there, then what entered since (``waiting``) with
    the growth split by size. When the input shrank, the request left out something the transcript keeps: what
    entered gets its size in tokens, and what was there loses the rest (``evicted``)."""
    arrived = sum(part.size for part in waiting)
    there = sum(part.size for part in prompt)
    growth = tokens - there
    if growth < 0:
        growth = min(arrived / CHARS_PER_TOKEN, tokens)
        prompt = evicted(prompt, there - (tokens - growth))
    share = growth / (arrived or 1)
    prompt = prompt + [Part(part.name, part.size * share, part.images * share) for part in waiting]
    return scaled(prompt, tokens)  # growth with nothing new to take it goes to what is there


def evicted(prompt: list[Part], tokens: float) -> list[Part]:
    """``prompt`` less ``tokens`` the request left out: Hermes leaves out old frames, so the oldest images first;
    a rest nothing tells the source of comes off every span alike."""
    kept = []
    for part in prompt:
        out = min(part.images, tokens)
        tokens -= out
        kept.append(Part(part.name, part.size - out, part.images - out))
    return scaled(kept, sum(part.size for part in kept) - tokens) if tokens > 0 else kept


def scaled(prompt: list[Part], tokens: float) -> list[Part]:
    total = sum(part.size for part in prompt)
    factor = tokens / total if total else 1.0
    return [Part(part.name, part.size * factor, part.images * factor) for part in prompt]


def charge(sources: dict[str, Source], prompt: list[Part], call: ApiCall, fresh: int) -> None:
    """Charge one call's prompt, its spans in order, by the band each token falls in: the first ``call.read``
    tokens were read from the cache, the next ``call.write`` written to it, the rest uncached. The last ``fresh``
    entries entered the context with this call."""
    bands = ((call.read, READ), (call.read + call.write, WRITE), (call.input, UNCACHED))
    position = 0.0
    for index, (name, tokens, _images) in enumerate(prompt):
        start, end = position, position + tokens
        position, floor = end, 0.0
        for ceiling, rate in bands:
            overlap = max(0.0, min(end, ceiling) - max(start, floor))
            sources[name].weight += overlap * rate
            sources[name].reread += overlap if rate == READ else 0.0
            floor = max(floor, ceiling)
        sources[name].entered += end - start if index >= len(prompt) - fresh else 0.0


def answer(sources: dict[str, Source], row: dict, call: ApiCall, written: list[Part]) -> None:
    """Charge a call's output: its thinking (the tokens Hermes records) to the model, the rest by what it wrote, all
    of it to the model when it wrote nothing."""
    tokens = decoded(row["display_metadata"], dict).get("reasoning_tokens")
    thinking = min(tokens if isinstance(tokens, int) else 0, call.output)
    spoken = sum(part.size for part in written)
    shares = [(part.name, (call.output - thinking) * part.size / spoken) for part in written] if spoken else []
    for name, tokens_out in [(MODEL, thinking if spoken else call.output), *shares]:
        sources[name].output += tokens_out
        sources[name].weight += tokens_out * OUTPUT
    for part in written:
        sources[part.name].calls += part.name != MODEL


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
