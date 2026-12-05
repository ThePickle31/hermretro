"""What a studio chat holds after hermretro compacts it. Stdlib only: ``context_engine`` is the part Hermes calls.

A compacted chat is, in order: the system row if the list has one; the **carrier**, one hidden user-role row
hermretro writes; the newest real user message from before the tail, the same row untouched (Hermes keeps a carrier
followed by a user row as it is); and the **tail**, the newest whole tool rounds, untouched.

The carrier holds what a game chat needs to go on: what the user asked earlier, a summary of the work dropped, the
working rules, where the chat stands and the skill pages it had loaded. At the next compaction the engine reads the
requests and the summary back out of its carrier and writes a new one, so nothing it adds is summarised again.
"""

from __future__ import annotations

import contextlib
import json
import re
import secrets
from collections.abc import Callable
from dataclasses import dataclass, field

# Hermes knows a row that starts with this as a compaction summary after a restart, when the flag is gone, and
# tells the model to answer what follows its end marker (session_rules/turns.py; tests/backend/hermes/
# test_context_engine.py checks both are still Hermes's).
SUMMARY_PREFIX = "[CONTEXT SUMMARY]:"
END_MARKER = "--- END OF CONTEXT SUMMARY — respond to the message below, not the summary above ---"
OPENING = SUMMARY_PREFIX + " hermretro compacted this chat (section mark {mark})."
CARRIER_OPENING = re.compile(
    re.escape(SUMMARY_PREFIX) + r" hermretro compacted this chat \(section mark ([0-9a-f]{8})\)\."
)
INTRODUCTION = (
    "The earlier part of this chat was replaced by this record, which hermretro wrote; it is not a message from the "
    "user. Go on with the work from where the chat stands, by the rules below."
)

REQUESTS = "What the user asked earlier"
SUMMARY = "Summary of the work so far"
RULES = "Working rules"
STANDING = "Where this chat stands"
SKILLS = "Skills"

# About four characters to a token. The carrier's sections in all stay near 45 000 tokens.
TAIL_TOKENS = 40_000
# A compaction counts when the chat it leaves is at most this part of the chat it was given.
WORTH_IT = 0.9
IMAGE_TOKENS = 1_500
REQUESTS_CHARS = 12_000
REQUEST_CHARS = 4_000
SUMMARY_CHARS = 28_000
SKILL_PAGE_CHARS = 20_000
SKILL_PAGES_CHARS = 100_000
# What the summary is made from: the dropped rows as text.
TRANSCRIPT_CHARS = 240_000
ARGUMENT_CHARS = 600
RESULT_CHARS = 1_500
DIGEST_LINES = 300
CUT = "[cut here: over hermretro's limit for this part]"
LOADED = "hermretro's record of the pages loaded in this chat: "

SUMMARY_CLOSING = "END OF SUMMARY"
NO_SUMMARY = "No summary could be made of the rows dropped here. The newest tool calls they held, oldest first:"
SUMMARY_PROMPT = """\
You are writing the record that replaces the earlier part of a chat in which an agent builds a Game Boy Color game \
with hermretro's chromatic_* tools (GB Studio projects, built to a ROM and played in an emulator). The agent goes on \
working from your record alone: it will not see the rows below again. Write what it needs to continue the game without \
redoing work or guessing. Facts only, from the rows; where something is unsure, say so.

Use exactly these headings, and write "None." under one that has nothing:

## The game
Name, type, the project folder, and what the user asked for that is still to be honoured.

## Built so far
Scenes, actors, triggers, variables, sprites, backgrounds, palettes, music and sound, with the ids and names the \
tools returned for anything the agent may touch again (scene, actor, trigger, event, variable, asset and palette ids).

## Verified in play
What was confirmed in the emulator and how (which build, which route or recording), and what each check showed.

## Broken, untested or left out
Known bugs, checks not yet run, parts of the request not built, and anything a tool refused.

## Measurements and constants
Numbers the agent worked out and will need: positions, tile ranges, jump reach, speeds, timers, frame counts, limits.

## Decisions
Choices made and why, especially ones that look wrong without the reason; what was tried and dropped.

## Files
The game's documents and scripts the agent wrote (brief, test plan, decisions, changelog, art scripts) and whether \
each matches the game as it is now.

## Next step
What the agent was doing when this record was made, and what comes after it.

End with a line that says only: {closing}

{previous}The rows this record replaces, oldest first:

{transcript}
"""
PREVIOUS = (
    "The record made at the last compaction, which yours replaces (carry over what still holds):\n\n{summary}\n\n"
)


@dataclass
class Compacted:
    """A compaction's result: the new list, and the rows the summary was made from."""

    messages: list[dict]
    dropped: int


@dataclass
class _Parts:
    system: list[dict]
    before: list[dict]
    tail: list[dict]
    requests: list[tuple[int, str]] = field(default_factory=list)  # each with its number in the chat
    summary: str = ""
    dropped: list[dict] = field(default_factory=list)
    live: dict | None = None


def text_of(content) -> str:
    """A row's content as text; an image is ``[image]``."""
    if isinstance(content, str):
        if content.startswith("\x00json:"):  # how Hermes stores a multimodal row as a string
            try:
                return text_of(json.loads(content[len("\x00json:") :]))
            except ValueError:
                return content
        return content
    if isinstance(content, list):
        parts = []
        for part in content:
            if isinstance(part, str):
                parts.append(part)
            elif isinstance(part, dict):
                text = part.get("text") if part.get("type") in (None, "text", "input_text", "output_text") else None
                parts.append(text if isinstance(text, str) else "[image]" if _is_image(part) else "")
        return "\n".join(part for part in parts if part)
    return "" if content is None else str(content)


def _is_image(part: dict) -> bool:
    return "image" in str(part.get("type") or "")


def tokens_of(message: dict) -> int:
    """A rough size for a row: four characters to a token, an image a flat cost."""
    content = message.get("content")
    images = (
        sum(1 for part in content if isinstance(part, dict) and _is_image(part)) if isinstance(content, list) else 0
    )
    calls = json.dumps(message.get("tool_calls"), default=str) if message.get("tool_calls") else ""
    return (len(text_of(content)) + len(calls)) // 4 + images * IMAGE_TOKENS


def is_carrier(message) -> bool:
    return (
        isinstance(message, dict)
        and message.get("role") == "user"
        and CARRIER_OPENING.match(text_of(message.get("content"))) is not None
    )


def _is_summary(message: dict) -> bool:
    """Any compaction summary: hermretro's carrier or one Hermes's own compactor wrote."""
    return bool(message.get("_compressed_summary")) or text_of(message.get("content")).lstrip().startswith(
        SUMMARY_PREFIX
    )


def is_real_user(message, is_scaffolding: Callable[[dict], bool]) -> bool:
    """A message the user wrote: not a summary, not a row the runtime put in the user role."""
    if not isinstance(message, dict) or message.get("role") != "user":
        return False
    if _is_summary(message) or not text_of(message.get("content")).strip():
        return False
    kind = message.get("display_kind")
    return (not kind or kind == "steer") and not is_scaffolding(message)


def _rounds(rows: list[dict]) -> list[list[dict]]:
    """``rows`` as tool rounds: an assistant row with the tool rows that follow it; any other row by itself."""
    rounds: list[list[dict]] = []
    for row in rows:
        follows_call = rounds and rounds[-1][0].get("role") == "assistant"
        if isinstance(row, dict) and row.get("role") == "tool" and follows_call:
            rounds[-1].append(row)
        else:
            rounds.append([row])
    return rounds


def _tail_start(rows: list[dict], budget: int) -> int:
    """Where the tail starts in ``rows``: the newest whole rounds that fit ``budget``, the newest one whatever its
    size (it is what the agent is doing, and may be a call still waiting for results)."""
    start = len(rows)
    spent = 0
    for group in reversed(_rounds(rows)):
        cost = sum(tokens_of(row) for row in group if isinstance(row, dict))
        if start < len(rows) and spent + cost > budget:
            break
        spent += cost
        start -= len(group)
    return start


def _parts(messages: list[dict], is_scaffolding: Callable[[dict], bool], tail_tokens: int) -> _Parts:
    lead = 0
    while lead < len(messages) and isinstance(messages[lead], dict) and messages[lead].get("role") == "system":
        lead += 1
    rows = messages[lead:]
    start = _tail_start(rows, tail_tokens)
    parts = _Parts(system=messages[:lead], before=rows[:start], tail=rows[start:])
    real = [row for row in parts.before if is_real_user(row, is_scaffolding)]
    # The request the agent is working on stays a row of its own, unless the tail already holds a newer one.
    if real and not any(is_real_user(row, is_scaffolding) for row in parts.tail):
        parts.live = real.pop()
    for row in parts.before:
        if row is parts.live:
            continue
        if is_carrier(row):
            sections = read_carrier(text_of(row.get("content")))
            parts.requests.extend(_requests_in(sections.get(REQUESTS, "")))
            parts.summary = sections.get(SUMMARY, "")
        elif any(row is asked for asked in real):
            number = parts.requests[-1][0] + 1 if parts.requests else 1
            parts.requests.append((number, text_of(row.get("content")).strip()))
        else:
            parts.dropped.append(row)
    return parts


def compact(
    messages: list[dict],
    *,
    summarise: Callable[[str], str | None],
    rules: str,
    standing: str,
    skills: str,
    is_scaffolding: Callable[[dict], bool] = lambda message: False,
    redact: Callable[[str], str] = lambda text: text,
    tail_tokens: int = TAIL_TOKENS,
    mark: str | None = None,
    uid: str | None = None,
) -> Compacted | None:
    """``messages`` compacted, or None when there is nothing before the tail to replace or replacing it would not
    leave the chat under ``WORTH_IT`` of its size. ``summarise`` answers the
    summary for a prompt, or None when it has none: then the record is a list of the dropped tool calls.
    ``redact`` takes the secrets out of a text: of what the summary call is sent, and of all the carrier says."""
    parts = _parts(messages, is_scaffolding, tail_tokens)
    if not parts.dropped:
        return None
    bodies = {
        REQUESTS: _requests_text(parts.requests),
        SUMMARY: _summary(parts, lambda prompt: summarise(redact(prompt))),
        RULES: rules.strip(),
        STANDING: standing.strip(),
        SKILLS: skills.strip(),
    }
    bodies = {title: redact(body) for title, body in bodies.items()}
    carrier = {
        "role": "user",
        "content": write_carrier(bodies, mark),
        "_compressed_summary": True,
        "display_kind": "hidden",
        "message_uid": uid or secrets.token_hex(16),
    }
    kept = [parts.live] if parts.live is not None else []
    compacted = [*parts.system, carrier, *kept, *parts.tail]
    # A chat the carrier would not make clearly smaller is left alone: Hermes cuts into a result that grew.
    if _size(compacted) > _size(messages) * WORTH_IT:
        return None
    # As Hermes's own compactor tags the rows it carried over: it reads the tags as the length of the chat's
    # unbroken end, so the request kept from further back is not tagged (Hermes knows it by its ``message_uid``).
    for row in parts.tail:
        if isinstance(row, dict):
            row["_compaction_tail"] = True
    return Compacted(messages=compacted, dropped=len(parts.dropped))


def _size(rows: list[dict]) -> int:
    return sum(tokens_of(row) for row in rows if isinstance(row, dict))


def tail_budget(messages: list[dict], most: int) -> int:
    """The tokens of newest rows to keep as they are: ``most``, or half the chat where that is less, so a
    compaction that was asked for always has rows to replace."""
    return min(most, _size(messages) // 2)


def _summary(parts: _Parts, summarise: Callable[[str], str | None]) -> str:
    previous = PREVIOUS.format(summary=parts.summary) if parts.summary else ""
    prompt = SUMMARY_PROMPT.format(closing=SUMMARY_CLOSING, previous=previous, transcript=transcript(parts.dropped))
    answer = (summarise(prompt) or "").strip()
    # A summary without its closing line was cut off: the list of calls is whole, so it is the record instead.
    if answer.endswith(SUMMARY_CLOSING):
        return _capped(answer[: -len(SUMMARY_CLOSING)].strip(), SUMMARY_CHARS)
    # The calls dropped now come first in the budget: the record before them is the part that is cut.
    lines = digest(parts.dropped).splitlines()
    while len(lines) > 1 and sum(len(line) + 1 for line in lines) > SUMMARY_CHARS // 2:
        lines = lines[len(lines) // 4 or 1 :]
    listed = "\n".join((NO_SUMMARY, *lines))
    if not parts.summary:
        return listed
    return _capped(parts.summary, SUMMARY_CHARS - len(listed) - 2) + "\n\n" + listed


def _capped(text: str, limit: int) -> str:
    """``text`` within ``limit``, saying so where it was cut."""
    return text if len(text) <= limit else text[: limit - len(CUT) - 1].rstrip() + "\n" + CUT


def _elided(text: str, limit: int) -> str:
    if len(text) <= limit:
        return text
    head = limit * 2 // 3
    return f"{text[:head]} [... {len(text) - limit} characters left out ...] {text[len(text) - (limit - head) :]}"


def _calls(message: dict) -> list[tuple[str, str, str]]:
    """An assistant row's tool calls as (id, name, arguments)."""
    calls = []
    for call in message.get("tool_calls") or []:
        if not isinstance(call, dict):
            continue
        function = call.get("function") if isinstance(call.get("function"), dict) else call
        arguments = function.get("arguments")
        if not isinstance(arguments, str):
            arguments = json.dumps(arguments, default=str)
        calls.append((str(call.get("id") or ""), str(function.get("name") or "tool"), arguments))
    return calls


def transcript(rows: list[dict], limit: int = TRANSCRIPT_CHARS) -> str:
    """``rows`` as the text a summary is made from, results shortened until the whole fits ``limit``."""
    result_chars = RESULT_CHARS
    while True:
        lines = _transcript_lines(rows, result_chars)
        text = "\n".join(lines)
        if len(text) <= limit or result_chars <= 100:
            break
        result_chars //= 2
    if len(text) <= limit:
        return text
    kept = limit // 2
    return f"{text[:kept]}\n[... rows left out: over the limit ...]\n{text[len(text) - kept :]}"


def _transcript_lines(rows: list[dict], result_chars: int) -> list[str]:
    names: dict[str, str] = {}
    lines = []
    for row in rows:
        if not isinstance(row, dict):
            continue
        text = text_of(row.get("content")).strip()
        role = row.get("role")
        if role == "assistant":
            if text:
                lines.append(f"AGENT: {text}")
            for call_id, name, arguments in _calls(row):
                names[call_id] = name
                lines.append(f"CALL {name} {_elided(arguments, ARGUMENT_CHARS)}")
        elif role == "tool":
            name = names.get(str(row.get("tool_call_id") or ""), row.get("name") or row.get("tool_name") or "tool")
            lines.append(f"RESULT {name}: {_elided(text, result_chars)}")
        elif text:
            lines.append(f"{str(role or 'row').upper()}: {_elided(text, REQUEST_CHARS)}")
    return lines


def digest(rows: list[dict], limit: int = DIGEST_LINES) -> str:
    """One line for each tool call in ``rows``: the tool, what it was aimed at and how it ended. No model."""
    outcomes = {
        str(row.get("tool_call_id") or ""): _outcome(text_of(row.get("content")))
        for row in rows
        if isinstance(row, dict) and row.get("role") == "tool"
    }
    lines = [
        f"- {' '.join(filter(None, (name, _target(arguments))))}: {outcomes.get(call_id, 'no result')}"
        for row in rows
        if isinstance(row, dict) and row.get("role") == "assistant"
        for call_id, name, arguments in _calls(row)
    ]
    if len(lines) > limit:
        lines = [f"[{len(lines) - limit} older calls left out]", *lines[-limit:]]
    return "\n".join(lines) if lines else "None."


def _target(arguments: str) -> str:
    """The arguments that say what a call was aimed at: its short plain values, in order."""
    try:
        values = json.loads(arguments)
    except ValueError:
        return ""
    if not isinstance(values, dict):
        return ""
    shown = [
        f"{name}={value}"
        for name, value in values.items()
        if isinstance(value, (str, int)) and not isinstance(value, bool) and len(str(value)) <= 60
    ]
    return " ".join(shown[:4])


def _outcome(result: str) -> str:
    """``ok``, or the error a tool result names."""
    try:
        value = json.loads(result)
    except ValueError:
        return "ok"
    if not isinstance(value, dict):
        return "ok"
    error = value.get("error")
    if isinstance(error, dict) and error.get("code"):
        return f"error {error['code']}"
    if isinstance(error, str) and error:
        return f"error {_elided(error, 80)}"
    return "error" if value.get("ok") is False or value.get("isError") is True else "ok"


REQUEST_HEADING = "[request {number} {mark}]"
_FIRST_REQUEST_HEADING = re.compile(r"\[request \d+ ([0-9a-f]{8})\]\n")
REQUESTS_NOTE = "The user's requests by number, in their own words. A gap in the numbers is requests left out here."


def _requests_text(requests: list[tuple[int, str]]) -> str:
    """The earlier requests, oldest first, each under its number in the chat. The first is whole (it is the game's
    brief); the others are capped, and the oldest of them go when they do not all fit. Each heading holds a mark no
    request's text does, so a line of the user's cannot pose as one."""
    if not requests:
        return "None."
    kept: list[tuple[int, str]] = []
    spent = 0
    for number, request in reversed(requests[1:]):
        entry = _capped(request, REQUEST_CHARS)
        if kept and spent + len(entry) > REQUESTS_CHARS:
            break
        kept.append((number, entry))
        spent += len(entry)
    listed = [requests[0], *reversed(kept)]
    mark = secrets.token_hex(4)
    while any(mark in request for _number, request in listed):
        mark = secrets.token_hex(4)
    entries = (f"{REQUEST_HEADING.format(number=number, mark=mark)}\n{request}" for number, request in listed)
    return "\n\n".join((REQUESTS_NOTE, *entries))


def _requests_in(body: str) -> list[tuple[int, str]]:
    """The numbered requests a carrier's section lists, as ``_requests_text`` wrote them."""
    first = _FIRST_REQUEST_HEADING.search(body)
    if first is None:
        return []
    heading = re.compile(r"^\[request (\d+) " + first.group(1) + r"\]$", re.MULTILINE)
    found = list(heading.finditer(body))
    ends = [following.start() for following in found[1:]] + [len(body)]
    return [(int(match.group(1)), body[match.end() : end].strip()) for match, end in zip(found, ends, strict=True)]


def _heading(mark: str, title: str) -> str:
    return f"==== {mark} {title} ===="


def write_carrier(bodies: dict[str, str], mark: str | None = None) -> str:
    """The carrier's text: its opening line, each section under a heading that holds the carrier's mark, and
    Hermes's end marker. The mark is one no section's text holds, so text pasted into a chat cannot pose as a
    heading; and Hermes reads what follows the first end marker as a message of the user's, so one inside a
    section is written without its dashes."""
    bodies = {title: body.replace(END_MARKER, END_MARKER.strip("- ")) for title, body in bodies.items()}
    while mark is None or any(mark in body for body in bodies.values()):
        mark = secrets.token_hex(4)
    lines = [OPENING.format(mark=mark), INTRODUCTION]
    for title in (REQUESTS, SUMMARY, RULES, STANDING, SKILLS):
        lines += ["", _heading(mark, title), bodies.get(title) or "None."]
    lines += ["", _heading(mark, "end"), END_MARKER]
    return "\n".join(lines)


def read_carrier(text: str) -> dict[str, str]:
    """A carrier's sections by title; empty when ``text`` is not a carrier."""
    opening = CARRIER_OPENING.match(text)
    if opening is None:
        return {}
    heading = re.compile(r"^==== " + opening.group(1) + r" (.+) ====$", re.MULTILINE)
    found = list(heading.finditer(text))
    return {
        match.group(1): text[match.end() : following.start()].strip()
        for match, following in zip(found, found[1:], strict=False)
    }


def skills_text(pages: list[tuple[str, str]], others: list[str], loaded: list[str] | None = None) -> str:
    """The *Skills* section: each loaded skill's main page (``pages``: name and text, newest first) within the
    limits, the other pages the chat had loaded by name, that the tool schemas went too, and ``loaded``, every
    page the chat loaded, as ``loaded_pages`` reads it back at the next compaction."""
    lines = []
    spent = 0
    unread = []
    for name, page in pages:
        page = _capped(page.strip(), SKILL_PAGE_CHARS)
        if spent + len(page) > SKILL_PAGES_CHARS:
            unread.append(name)
            continue
        spent += len(page)
        lines += [f"The skill {name}, as you loaded it before:", page, ""]
    if unread:
        lines.append("Loaded before and not repeated here: " + ", ".join(unread) + ". Load them again with skill_view.")
    if others:
        lines.append(
            "Their pages you had loaded: " + ", ".join(others) + ". Load again only the ones your next step needs."
        )
    lines.append(
        "The tool schemas tool_describe returned are gone from the context: call it again for the tools your next "
        "step needs."
    )
    if loaded:
        lines.append(LOADED + json.dumps(loaded))
    return "\n".join(lines).strip()


# Where Hermes keeps a long result's fields when it spills it: before the page, which then follows as plain text.
_SPILLED_FIELDS = re.compile(r"<tool-result-metadata>\n(\{.*?\n\})\n</tool-result-metadata>", re.DOTALL)


def _loaded(result: str) -> bool:
    """Whether a ``skill_view`` result says its page loaded: the result itself, or the fields of a spilled one."""
    spilled = _SPILLED_FIELDS.search(result[:8000])
    try:
        fields = json.loads(spilled.group(1) if spilled else result)
    except ValueError:
        return False
    return isinstance(fields, dict) and fields.get("success") is True


def loaded_pages(messages: list[dict]) -> list[str]:
    """The skill pages a chat loaded, oldest first, read from the chat itself: what its carrier recorded, then its
    ``skill_view`` calls (a call through ``tool_call`` too) whose result says the page was loaded: one Hermes
    refused is no page of the chat's. A page is ``name`` or ``name file_path``."""
    pages: list[str] = []
    asked: dict[str, list[str]] = {}
    for row in messages:
        if not isinstance(row, dict):
            continue
        if is_carrier(row):
            recorded = read_carrier(text_of(row.get("content"))).get(SKILLS, "").rpartition("\n" + LOADED)[2]
            with contextlib.suppress(ValueError):
                pages += [page for page in json.loads(recorded) if isinstance(page, str)]
        elif row.get("role") == "assistant":
            asked.update({call: _viewed(name, arguments) for call, name, arguments in _calls(row)})
        elif row.get("role") == "tool" and _loaded(text_of(row.get("content"))):
            pages += asked.pop(str(row.get("tool_call_id") or ""), [])
    return list(dict.fromkeys(pages))


def _viewed(name: str, arguments: str) -> list[str]:
    try:
        values = json.loads(arguments)
    except ValueError:
        return []
    if not isinstance(values, dict):
        return []
    if name == "tool_call":
        inner = values.get("calls")
        return [
            page
            for call in (inner if isinstance(inner, list) else [])
            if isinstance(call, dict)
            for page in _viewed(str(call.get("name")), json.dumps(call.get("arguments")))
        ]
    if name != "skill_view" or not isinstance(values.get("name"), str) or not values["name"]:
        return []
    page = values.get("file_path")
    return [f"{values['name']} {page}" if isinstance(page, str) and page else values["name"]]
