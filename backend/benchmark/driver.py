"""Driving a batch: one prompt run on each chosen model in turn, each as its own finite Hermes chat, with everything
written to the batch's folder as it happens (batches.py). Standard library only: Hermes is reached through the
``gateway`` the caller hands in.

    start(request, prompt, models, effort, turns, gateway, announce)   make the batch and drive it on a thread
    stop(batch, gateway)                                                no more runs, and cancel the one that runs
    recover(gateway)                                                    end a batch whose driver is gone

A ``gateway`` has ``start(model=, provider=, reasoning=, max_turns=, cwd=, text=, created=)`` answering
``{session, admission}``, and ``receipt(session, admission)`` and ``cancel(session, admission)`` answering Hermes's
receipt; each raises ``GatewayError`` when Hermes cannot be reached. The driver holds the store's run lock for the
whole batch. It keeps nothing that Stop or recovery need: they work from the files and Hermes's own admission, so a
reloaded plugin still controls a batch an older copy of this code is driving.
"""

from __future__ import annotations

import contextvars
import logging
import os
import threading
import time
from collections import Counter
from collections.abc import Callable
from .. import library
from . import batches
from .store import StoreError

POLL_SECONDS = 2.0
# A gateway that stops answering is asked again this many times (two seconds apart) before the run is given up.
MAX_SILENT_POLLS = 30
RECOVERY_POLLS = 10
DEFAULT_TURNS = 300
MAX_TURNS = 2000

logger = logging.getLogger(__name__)


class GatewayError(Exception):
    """Hermes could not be reached, or refused the call."""


class _Stopped(Exception):
    """Stop was asked for before this run's prompt was submitted."""


def find_request(request: str) -> dict | None:
    """The batch a start with this request id already made: the newest one, when it carries the id."""
    newest = batches.listing()[:1]
    return newest[0] if newest and newest[0].get("request") == request else None


def start(request: str, prompt: dict, models: list[dict], effort: str, turns: int, gateway, announce) -> dict:
    """Make a batch and drive it on a thread of its own, in a copy of the caller's context (where Hermes keeps the
    profile). ``BATCH_RUNNING`` while another batch is driven in this store."""
    again = find_request(request)
    if again is not None:
        return again
    lock = batches.take_run_lock()
    if lock is None:
        raise StoreError("BATCH_RUNNING", "A benchmark batch is already running.")
    try:
        again = find_request(request)  # made by the driver that just let go
        if again is not None:
            os.close(lock)
            return again
        recover_locked(gateway)
        batch = batches.create(request, prompt, models, effort, turns)
        batches.set_active(batch["id"])
        context = contextvars.copy_context()
        thread = threading.Thread(
            target=context.run,
            args=(drive, batch["id"], lock, gateway, announce),
            name="hermretro-benchmark",
            daemon=True,
        )
        thread.start()
    except BaseException:
        os.close(lock)
        raise
    return batch


def drive(batch_id: str, lock: int, gateway, announce: Callable[[dict], None], pause=time.sleep) -> None:
    """Run every waiting run of the batch in order, then end the batch. Never raises: what goes wrong is written."""
    try:
        batch = batches.read(batch_id)
        for run in batch["runs"]:
            if run["state"] != "waiting":
                continue
            if batches.read(batch_id).get("stop"):
                break
            state = _one_run(batch, run, gateway, announce, pause)
            if state == "interrupted":
                break  # Hermes went away: nothing more can be started or confirmed from here
        _end(batch_id, announce)
    except Exception:
        logger.exception("hermretro: the benchmark batch %s stopped being driven", batch_id)
    finally:
        os.close(lock)


def _set_run(batch_id: str, place: int, state: str) -> None:
    def change(body: dict) -> None:
        for run in body["runs"]:
            if run["place"] == place:
                run["state"] = state

    batches.update(batch_id, change)


def _one_run(batch: dict, run: dict, gateway, announce, pause) -> str:
    batch_id, folder, place = batch["id"], run["folder"], run["place"]
    started = time.time()
    record = {
        "version": batches.VERSION,
        "provider": run["provider"],
        "model": run["model"],
        "effort": batch["effort"],
        "turns": batch["turns"],
        "session": None,
        "admission": None,
        "started": started,
    }
    batches.write_prompt(batch_id, folder, batch["prompt"]["text"])
    batches.write_run(batch_id, folder, batches.RUN, record)
    _set_run(batch_id, place, "running")
    announce({"batch": batch_id, "place": place, "state": "running"})

    def created(session: str) -> None:
        # Before the prompt is submitted: the session is on record and under the benchmark's rules.
        record["session"] = session
        batches.write_run(batch_id, folder, batches.RUN, record)
        batches.set_active(batch_id, session, folder)
        if batches.read(batch_id).get("stop"):
            raise _Stopped

    receipt: dict | None = None
    try:
        ids = gateway.start(
            model=run["model"],
            provider=run["provider"],
            reasoning=batch["effort"],
            max_turns=batch["turns"],
            cwd=str(batches.game_path(batch_id, folder).parent),
            text=batch["prompt"]["text"],
            created=created,
        )
    except _Stopped:
        return _finish(batch_id, run, started, "not_run", None, announce)
    except GatewayError as error:
        return _finish(batch_id, run, started, "failed", None, announce, error=str(error))
    record["admission"] = ids["admission"]
    batches.write_run(batch_id, folder, batches.RUN, record)
    silent = 0
    while True:
        pause(POLL_SECONDS)
        try:
            receipt = gateway.receipt(record["session"], record["admission"])
        except GatewayError as error:
            silent += 1
            if silent >= MAX_SILENT_POLLS:
                return _finish(batch_id, run, started, "interrupted", None, announce, error=str(error))
            continue
        silent = 0
        if receipt.get("status") == "terminal":
            return _finish(batch_id, run, started, _state(receipt, batch_id), receipt, announce)
        if receipt.get("status") == "unknown":  # Hermes lost the turn across a restart of its own
            return _finish(batch_id, run, started, "interrupted", receipt, announce)


def _state(receipt: dict, batch_id: str) -> str:
    """A run's state from its terminal receipt."""
    result = receipt.get("result") if isinstance(receipt.get("result"), dict) else {}
    outcome = receipt.get("outcome")
    if outcome == "interrupted" or result.get("interrupted"):
        return "stopped" if batches.read(batch_id).get("stop") else "interrupted"
    if outcome == "completed" and result.get("completed", True) and not result.get("failed"):
        return "finished"
    return "failed"


def _number(value) -> int | float | None:
    return value if isinstance(value, int | float) and not isinstance(value, bool) else None


def result_of(batch_id: str, folder: str, started: float, state: str, receipt: dict | None, error=None) -> dict:
    """A run's ``result.json``. What Hermes did not report is None, never zero; ``recorded`` is whether the receipt
    carried the turn's own result."""
    result = receipt.get("result") if isinstance(receipt, dict) and isinstance(receipt.get("result"), dict) else None
    told = result or {}
    ended = time.time()
    seen = batches.events(batch_id, folder)
    game = batches.game_path(batch_id, folder)
    project = library.project_file(game) if game.is_dir() else None
    rom = game / library.canonical_rom(game) if project is not None else None
    return {
        "version": batches.VERSION,
        "state": state,
        "ended": ended,
        "seconds": round(ended - started, 1),
        "recorded": result is not None,
        "outcome": receipt.get("outcome") if isinstance(receipt, dict) else None,
        "ending": told.get("turn_exit_reason"),
        "error": error or told.get("error") or told.get("failure_reason"),
        "model": told.get("model"),
        "provider": told.get("provider"),
        "tokens": {
            "input": _number(told.get("input_tokens")),
            "output": _number(told.get("output_tokens")),
            "cache_read": _number(told.get("cache_read_tokens")),
            "cache_write": _number(told.get("cache_write_tokens")),
            "reasoning": _number(told.get("reasoning_tokens")),
        },
        "calls": _number(told.get("api_calls")),
        "cost": {"usd": _number(told.get("estimated_cost_usd")), "status": told.get("cost_status")},
        "tools": dict(Counter(event["tool"] for event in seen if isinstance(event.get("tool"), str))),
        "tool_errors": sum(1 for event in seen if event.get("status") not in (None, "", "ok")),
        "game": {
            "folder": str(game) if project is not None else None,
            "title": _title(project) if project is not None else None,
            "rom": str(rom) if rom is not None and rom.is_file() else None,
        },
    }


def _title(project) -> str:
    name = library.read_json(project).get("name")
    return name.strip()[:200] if isinstance(name, str) and name.strip() else project.stem


def _finish(batch_id: str, run: dict, started: float, state: str, receipt, announce, error=None) -> str:
    folder = run["folder"]
    result = receipt.get("result") if isinstance(receipt, dict) and isinstance(receipt.get("result"), dict) else None
    if result is not None:
        batches.write_run(
            batch_id,
            folder,
            batches.TRANSCRIPT,
            {
                "version": batches.VERSION,
                # After a compaction the receipt holds only what followed it.
                "partial": bool(result.get("compacted_in_place") or result.get("_messages_are_turn_suffix") is False),
                "messages": result.get("messages") if isinstance(result.get("messages"), list) else [],
            },
        )
    batches.write_run(batch_id, folder, batches.RESULT, result_of(batch_id, folder, started, state, receipt, error))
    _set_run(batch_id, run["place"], state)
    announce({"batch": batch_id, "place": run["place"], "state": state})
    return state


def _end(batch_id: str, announce, state: str | None = None) -> None:
    """Close the batch: runs that never started are ``not_run``, and the batch is what its runs and Stop say."""

    def change(body: dict) -> None:
        for run in body["runs"]:
            if run["state"] == "waiting":
                run["state"] = "not_run"
            elif run["state"] == "running":
                run["state"] = "interrupted"
        states = {run["state"] for run in body["runs"]}
        body["state"] = state or (
            "interrupted" if "interrupted" in states else "stopped" if body.get("stop") else "finished"
        )
        body["ended"] = time.time()

    body = batches.update(batch_id, change)
    batches.clear_active()
    announce({"batch": batch_id, "place": None, "state": body["state"]})


def stop(batch_id: str, gateway) -> dict:
    """No further run of the batch is submitted, and the one that runs is cancelled at Hermes. The driver (or
    recovery) writes what it became; a cancel Hermes did not confirm leaves the run running, to be stopped again."""

    def change(body: dict) -> None:
        if body["state"] == "running":
            body["stop"] = True

    body = batches.update(batch_id, change)
    if body["state"] != "running":
        return body
    for run in body["runs"]:
        record = batches.read_run(batch_id, run["folder"], batches.RUN)
        done = batches.read_run(batch_id, run["folder"], batches.RESULT)
        if isinstance(record, dict) and record.get("session") and record.get("admission") and done is None:
            gateway.cancel(record["session"], record["admission"])
    recover(gateway)
    return batches.read(batch_id)


def recover(gateway) -> None:
    """End a batch whose driver is gone (the gateway restarted): only when the run lock is free."""
    lock = batches.take_run_lock()
    if lock is None:
        return
    try:
        recover_locked(gateway)
    finally:
        os.close(lock)


def recover_locked(gateway, pause=time.sleep) -> None:
    """With the run lock held and no driver: bring the batch ``active.json`` names (or the newest, if it still says
    running) to an end from what Hermes's receipts say. Left as it is when Hermes cannot be reached."""
    active = batches.active()
    newest = batches.listing()[:1]
    batch_id = active["batch"] if active else newest[0]["id"] if newest and newest[0]["state"] == "running" else None
    if not isinstance(batch_id, str):
        return
    try:
        body = batches.read(batch_id)
    except StoreError:
        batches.clear_active()
        return
    if body["state"] != "running":
        batches.clear_active()
        return
    try:
        for run in body["runs"]:
            folder = run["folder"]
            if run["state"] != "running" or batches.read_run(batch_id, folder, batches.RESULT) is not None:
                continue
            record = batches.read_run(batch_id, folder, batches.RUN)
            started = record.get("started") if isinstance(record, dict) else None
            started = started if isinstance(started, int | float) else time.time()
            receipt = None
            if isinstance(record, dict) and record.get("session") and record.get("admission"):
                receipt = gateway.receipt(record["session"], record["admission"])
                if receipt.get("status") in ("queued", "started"):
                    gateway.cancel(record["session"], record["admission"])
                    for _ in range(RECOVERY_POLLS):
                        pause(POLL_SECONDS)
                        receipt = gateway.receipt(record["session"], record["admission"])
                        if receipt.get("status") not in ("queued", "started"):
                            break
                    else:
                        return  # still running at Hermes: stays as it is, for the next read
            finished = isinstance(receipt, dict) and receipt.get("outcome") == "completed"
            state = "finished" if finished and _state(receipt, batch_id) == "finished" else "interrupted"
            _finish(batch_id, run, started, state, receipt, lambda _event: None)
    except GatewayError:
        return
    _end(batch_id, lambda _event: None, state="stopped" if body.get("stop") else "interrupted")
