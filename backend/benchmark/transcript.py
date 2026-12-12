from __future__ import annotations

import json
import re
from collections import Counter

from ..runs import batches, store

MAX_PART = 2_000
MAX_SHOWN = 8_000
MIN_MEMBER = 1_000
MAX_WORDS = 20_000
MAX_ANSWER = 256_000
CALL = re.compile(r"(-?\d{1,6}):(.{1,200})", re.DOTALL)
WORDS = ("reasoning", "reasoning_content", "reasoning_details", "content")
KEPT = (
    "role",
    "content",
    "tool_calls",
    "tool_call_id",
    "name",
    "tool_name",
    "reasoning",
    "reasoning_content",
    "reasoning_details",
    "timestamp",
)


def _size(value) -> int:
    return len(json.dumps(value, ensure_ascii=False))


def _text(text: str, room: int) -> str:
    return text if len(text) <= room else text[:room] + "…"


def _preview(value, room: int, longest: int = MAX_PART):
    if isinstance(value, str):
        parsed = None
        if len(value) > longest:
            try:
                parsed = json.loads(value)
            except ValueError:
                pass
        if isinstance(parsed, dict | list):
            shown = _preview(parsed, room, longest)
            return value if shown == parsed else json.dumps(shown, ensure_ascii=False)
        return _text(value, min(longest, room))
    if not isinstance(value, dict | list):
        return value
    shown, used = {} if isinstance(value, dict) else [], 0
    for key, item in value.items() if isinstance(value, dict) else enumerate(value):
        if used >= room:
            break
        part = _preview(item, room - used, longest)
        used += _size(part) + _size(key) + 1
        if isinstance(shown, dict):
            shown[key] = part
        else:
            shown.append(part)
    return shown


def _calls(message: dict) -> list[dict]:
    calls = message.get("tool_calls") if message.get("role") == "assistant" else None
    return [call for call in calls if isinstance(call, dict)] if isinstance(calls, list) else []


def _walk(messages: list[dict]) -> list[tuple[dict, list[tuple[str, dict]], str | None]]:
    seen: Counter = Counter()
    walked = []
    for message in messages:
        calls = []
        for call in _calls(message):
            calls.append((f"{seen[call.get('id')]}:{call.get('id')}", call))
            seen[call.get("id")] += 1
        answered = message.get("tool_call_id") if message.get("role") == "tool" else None
        walked.append((message, calls, None if answered is None else f"{seen[answered] - 1}:{answered}"))
    return walked


def _json(value):
    if not isinstance(value, str):
        return value
    try:
        return json.loads(value)
    except ValueError:
        return None


def _members(calls: list) -> tuple[list, list[int]]:
    shown, cut, room = [], [], MAX_SHOWN
    for place, call in enumerate(calls):
        if isinstance(call, dict) and "arguments" in call:
            whole = _json(call["arguments"])
            whole = whole if isinstance(whole, dict | list) else call["arguments"]
            part = _preview(whole, max(room, MIN_MEMBER))
            room -= _size(part)
            if part != whole:
                cut.append(place)
            call = {**call, "arguments": part}
        shown.append(call)
    return shown, cut


def _arguments(function: dict) -> tuple[object, list[int]]:
    whole = function["arguments"]
    wrapper = _json(whole) if function.get("name") == "tool_call" else None
    calls = _json(wrapper.get("calls")) if isinstance(wrapper, dict) else None
    if isinstance(calls, list):
        members = calls
    elif isinstance(calls, dict):
        members = [calls]
    elif isinstance(wrapper, dict) and wrapper.get("name"):
        members = [wrapper]
    else:
        return _preview(whole, MAX_SHOWN), []
    shown, cut = _members(members)
    if not cut:
        return whole, cut
    if isinstance(calls, list):
        return {**wrapper, "calls": shown}, cut
    return ({**wrapper, "calls": shown[0]} if isinstance(calls, dict) else shown[0]), cut


def _sent(call: dict, name: str, cut: dict) -> dict:
    function = call.get("function")
    if not isinstance(function, dict) or "arguments" not in function:
        return call
    shown, members = _arguments(function)
    if shown != function["arguments"]:
        cut.setdefault(name, {})["sent"] = _size(function["arguments"])
    if members:
        cut[name]["members"] = members
    return {**call, "function": {**function, "arguments": shown}}


def _shown(message: dict, calls: list[tuple[str, dict]], answered: str | None, cut: dict) -> dict:
    shown = {key: message[key] for key in KEPT if key in message}
    for key in WORDS if answered is None else WORDS[:-1]:
        if key in shown:
            shown[key] = _preview(shown[key], MAX_WORDS, MAX_WORDS)
    if calls:
        shown["tool_calls"] = [_sent(call, name, cut) for name, call in calls]
    if answered is not None and "content" in shown:
        shown["content"] = _preview(message["content"], MAX_SHOWN)
        if shown["content"] != message["content"]:
            whole = message["content"]
            cut.setdefault(answered, {})["returned"] = len(whole) if isinstance(whole, str) else _size(whole)
    return shown


def _seconds(batch: str, folder: str, walked: list) -> dict:
    made: dict[str, list[str]] = {}
    for _message, calls, _answered in walked:
        for name, call in calls:
            made.setdefault(str(call.get("id")), []).append(name)
    timed: dict[str, list] = {}
    for event in batches.events(batch, folder):
        timed.setdefault(str(event.get("id")), []).append(event.get("seconds"))
    return {
        name: took
        for call_id, names in made.items()
        if len(timed.get(call_id, ())) == len(names)
        for name, took in zip(names, timed[call_id], strict=True)
        if isinstance(took, int | float)
    }


def _stored(batch: str, folder: str) -> dict | None:
    run = next((run for run in batches.read(batch)["runs"] if run["folder"] == folder), None)
    if run is None:
        raise store.StoreError("BATCH_UNKNOWN", "That benchmark run is not here.")
    if run["state"] not in batches.ENDED:
        return None
    body = batches.read_run(batch, folder, batches.TRANSCRIPT)
    if (
        not isinstance(body, dict)
        or body.get("version") != batches.VERSION
        or not isinstance(body.get("messages"), list)
    ):
        return None
    messages = [message for message in body["messages"] if isinstance(message, dict)]
    return {"partial": body.get("partial") is True, "messages": messages} if messages else None


def read(batch: str, folder: str, start=0) -> dict:
    if type(start) is not int or start < 0:
        raise store.StoreError("INVALID_ARGUMENTS", "That is not a place in the run's messages.")
    stored = _stored(batch, folder)
    if stored is None:
        return {"transcript": None}
    walked = _walk(stored["messages"])
    messages: list[dict] = []
    cut: dict = {}
    names: set[str] = set()
    used = 0
    for message, calls, answered in walked[start:]:
        its_cut: dict = {}
        shown = _shown(message, calls, answered, its_cut)
        size = _size(shown)
        if messages and used + size > MAX_ANSWER:
            break
        messages.append(shown)
        for name, parts in its_cut.items():
            cut.setdefault(name, {}).update(parts)
        names.update([name for name, _call in calls] + ([answered] if answered else []))
        used += size
    end = start + len(messages)
    seconds = {name: took for name, took in _seconds(batch, folder, walked).items() if name in names}
    return {
        "transcript": {
            "partial": stored["partial"],
            "messages": messages,
            "cut": cut,
            "seconds": seconds,
            "next": end if end < len(walked) else None,
        }
    }


def call(batch: str, folder: str, name) -> dict:
    if not isinstance(name, str) or not CALL.fullmatch(name):
        raise store.StoreError("INVALID_ARGUMENTS", "That is not a tool call of the run.")
    stored = _stored(batch, folder)
    walked = _walk(stored["messages"]) if stored else []
    sent = next((call for _message, calls, _answered in walked for each, call in calls if each == name), None)
    result = next((message for message, _calls, answered in walked if answered == name), None)
    if sent is None and result is None:
        return {"call": None}
    function = sent.get("function") if sent and isinstance(sent.get("function"), dict) else {}
    return {
        "call": {
            "name": function.get("name"),
            "sent": function.get("arguments"),
            "returned": result.get("content") if result else None,
        }
    }
