from __future__ import annotations

import json

from . import batches, report, store

MAX_PART = 2_000
MAX_CALL_ID = 200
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


def _clipped(value):
    if isinstance(value, dict):
        return {key: _clipped(item) for key, item in value.items()}
    if isinstance(value, list):
        return [_clipped(item) for item in value]
    if not isinstance(value, str) or len(value) <= MAX_PART:
        return value
    try:
        parsed = json.loads(value)
    except ValueError:
        return value[:MAX_PART]
    return json.dumps(_clipped(parsed), ensure_ascii=False) if isinstance(parsed, dict | list) else value[:MAX_PART]


def _part(whole, call_id, side: str, cut: dict):
    part = _clipped(whole)
    if part != whole:
        size = len(whole) if isinstance(whole, str) else len(json.dumps(whole, ensure_ascii=False))
        cut.setdefault(str(call_id), {})[side] = size
    return part


def _shown(message: dict, cut: dict) -> dict:
    shown = {key: message[key] for key in KEPT if key in message}
    if isinstance(shown.get("tool_calls"), list):
        shown["tool_calls"] = [_part(call, call.get("id"), "sent", cut) for call in _calls(shown)]
    if shown.get("role") == "tool" and "content" in shown:
        shown["content"] = _part(shown["content"], shown.get("tool_call_id"), "returned", cut)
    return shown


def _calls(message: dict) -> list[dict]:
    calls = message.get("tool_calls")
    return [call for call in calls if isinstance(call, dict)] if isinstance(calls, list) else []


def _stored(batch: str, folder: str) -> dict | None:
    if report.run_of(batch, folder)["state"] not in batches.ENDED:
        return None
    body = batches.read_run(batch, folder, batches.TRANSCRIPT)
    if (
        not isinstance(body, dict)
        or body.get("version") != batches.VERSION
        or not isinstance(body.get("messages"), list)
    ):
        return None
    return {"partial": body.get("partial") is True, "messages": [m for m in body["messages"] if isinstance(m, dict)]}


def read(batch: str, folder: str) -> dict:
    stored = _stored(batch, folder)
    if stored is None:
        return {"transcript": None}
    cut: dict = {}
    messages = [_shown(message, cut) for message in stored["messages"]]
    seconds = {
        event["id"]: event["seconds"]
        for event in batches.events(batch, folder)
        if isinstance(event.get("id"), str) and event["id"] and isinstance(event.get("seconds"), int | float)
    }
    return {"transcript": {"partial": stored["partial"], "messages": messages, "cut": cut, "seconds": seconds}}


def call(batch: str, folder: str, call_id) -> dict:
    if not isinstance(call_id, str) or not 0 < len(call_id) <= MAX_CALL_ID:
        raise store.StoreError("INVALID_ARGUMENTS", "That is not a tool call of the run.")
    stored = _stored(batch, folder)
    messages = stored["messages"] if stored else []
    sent = next((each for message in messages for each in _calls(message) if each.get("id") == call_id), None)
    result = next(
        (each for each in messages if each.get("role") == "tool" and each.get("tool_call_id") == call_id), None
    )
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
