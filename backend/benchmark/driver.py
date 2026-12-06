"""Driving a batch: one prompt run on each chosen model in turn, each as its own finite Hermes chat, with everything
written to the batch's folder as it happens (batches.py). Standard library only: Hermes is reached through the
``gateway`` the caller hands in.

    start(request, prompt, models, effort, turns, gateway, announce)   make the batch and drive it on a thread
    stop(batch, gateway)                                                no more runs, and cancel the one that runs
    recover(gateway)                                                    end a batch whose driver is gone

A ``gateway`` has ``start(model=, provider=, reasoning=, max_turns=, cwd=, text=, submission=, created=)`` answering
``{session, admission}``, ``reconcile(session, submission, text, may_submit)`` answering ``{admission, busy}`` for
a prompt whose submit got no answer (the admission waiting or running under that name; else, while ``may_submit()``
allows, the one Hermes answers when the prompt is submitted again under it; else None, with whether the session
runs a turn), ``receipt(session, admission)`` and
``cancel(session, admission)`` answering Hermes's receipt, ``fallbacks()``, the pairs Hermes turns to when a
model's sign-in fails, and ``provider(name)``, a provider's canonical id. Each raises ``GatewayError`` when Hermes cannot be reached (what it did is then not known)
and ``GatewayRefused`` when it answered no. The driver holds the store's run lock for the whole batch. It keeps
nothing that Stop or recovery need: they work from the files and Hermes's own admission, so a reloaded plugin still
controls a batch an older copy of this code is driving.

A turn Hermes may still be running is never let go of: while its end is not confirmed the batch stays ``running``
with its chat under the benchmark's rules (``active.json``), and no other batch starts.
"""

from __future__ import annotations

import contextvars
import logging
import os
import threading
import time
import uuid
from collections.abc import Callable
from .. import library
from ..hermes.workflow import ON_ITS_OWN
from ..system import paths
from . import batches, store
from .store import StoreError

POLL_SECONDS = 2.0
# A gateway that stops answering is asked again this many times (two seconds apart) before the run is given up.
MAX_SILENT_POLLS = 30
RECOVERY_POLLS = 10
# A prompt Hermes shows neither waiting nor running this many times in a row (two seconds apart) is not there: a
# submit still being written when its answer was lost shows up well within them.
ABSENT_LOOKS = 5
INCOMPLETE = "The chat ended without a game whose last build passed its test plan, the run to the ending among it."
DEFAULT_TURNS = 300
MAX_TURNS = 2000

logger = logging.getLogger(__name__)


def sent(prompt: dict) -> str:
    """What a run's chat is sent: the batch's prompt, then the instruction to make the whole game without asking
    (nobody answers a benchmark run)."""
    return prompt["text"].rstrip() + "\n\n" + ON_ITS_OWN


class GatewayError(Exception):
    """Hermes could not be reached: what it did with the call is not known."""


class GatewayRefused(GatewayError):
    """Hermes answered and refused the call: it did nothing."""


class _Stopped(Exception):
    """Stop was asked for before this run's prompt was submitted."""


class _Unsettled(Exception):
    """Hermes stopped answering while a run's turn may still be going: the batch is left running, for recovery."""


LIVE = ("queued", "started")


def find_request(request: str) -> dict | None:
    """The batch a start with this request id already made, however many were started since."""
    return next((batch for batch in batches.listing(most=None) if batch.get("request") == request), None)


def start(
    request: str, prompt: dict, models: list[dict], effort: str, turns: int, gateway, announce, asked_of=None
) -> dict:
    """Make a batch and drive it on a thread of its own, in a copy of the caller's context (where Hermes keeps the
    profile). ``BATCH_RUNNING`` while another batch is driven in this store. ``asked_of``: the store id the caller
    read; under the run lock a store reset since is refused (``STORE_CHANGED``), so no batch is made in it."""
    again = find_request(request)
    if again is not None:
        return again
    lock = batches.take_run_lock()
    if lock is None:
        raise StoreError("BATCH_RUNNING", "A benchmark batch is already running.")
    try:
        if asked_of is not None:
            store.same_store(asked_of)  # a factory reset holds this lock while it empties the store
        again = find_request(request)  # made by the driver that just let go
        if again is not None:
            os.close(lock)
            return again
        if not recover_locked(gateway):  # an earlier batch's turn is not confirmed ended
            raise StoreError("BATCH_RUNNING", "A benchmark batch is already running.")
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
                break  # Hermes lost the turn: nothing more is started from here
        _end(batch_id, announce)
    except _Unsettled:
        logger.warning("hermretro: the benchmark batch %s is left running: Hermes stopped answering", batch_id)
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
        # The prompt's name at Hermes, on record before it is sent: asked again under it, Hermes answers the
        # admission it already made.
        "submission": uuid.uuid4().hex,
        "admission": None,
        "started": started,
    }
    text = sent(batch["prompt"])
    batches.write_prompt(batch_id, folder, text)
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

    try:
        ids = gateway.start(
            model=run["model"],
            provider=run["provider"],
            reasoning=batch["effort"],
            max_turns=batch["turns"],
            cwd=str(batches.game_path(batch_id, folder).parent),
            text=text,
            submission=record["submission"],
            created=created,
        )
        admission = ids["admission"]
    except _Stopped:
        return _finish(batch_id, run, started, "not_run", None, announce)
    except GatewayError as error:
        if record["session"] is None or isinstance(error, GatewayRefused):  # nothing was submitted
            return _finish(batch_id, run, started, "failed", None, announce, error=str(error))
        # The answer was lost: Hermes may hold the prompt.
        admission = _reconcile(gateway, record, text, pause, lambda: not batches.read(batch_id).get("stop"))
        if admission is None:  # Stop was asked, and Hermes holds nothing of it waiting or running
            # Looked for, not proven gone: should Hermes still run it, its chat stays under this run's rules.
            batches.hold_session(batch_id, record["session"], folder)
            gone = "Stop was asked while the prompt was being submitted; Hermes holds no turn of it."
            return _finish(batch_id, run, started, "stopped", None, announce, error=gone)
    record["admission"] = admission
    batches.write_run(batch_id, folder, batches.RUN, record)
    fallbacks = _fallbacks(gateway)
    silent = 0
    while True:
        pause(POLL_SECONDS)
        try:
            receipt = gateway.receipt(record["session"], admission)
            if receipt.get("status") in LIVE and batches.read(batch_id).get("stop"):
                gateway.cancel(record["session"], admission)  # each time round, until Hermes says it ended
        except GatewayError as error:
            silent += 1
            if silent >= MAX_SILENT_POLLS:
                raise _Unsettled from error
            continue
        silent = 0
        if receipt.get("status") == "terminal":
            state, error = _state(gateway, receipt, batch_id, run, fallbacks)
            return _finish(batch_id, run, started, state, receipt, announce, error=error)
        if receipt.get("status") == "unknown":  # Hermes lost the turn across a restart of its own
            return _finish(batch_id, run, started, "interrupted", receipt, announce)


def _reconcile(gateway, record: dict, text: str, pause, may_submit, patient: bool = True) -> str | None:
    """The admission of a prompt whose submit got no answer. While ``may_submit()`` allows, it is submitted again
    under the same name until Hermes answers its admission. Otherwise Hermes is only asked: None once it has shown
    the prompt neither waiting nor running ``ABSENT_LOOKS`` times in a row. A call Hermes did not answer, or
    refused (a draining gateway refuses before it looks), proves nothing and is asked again; ``_Unsettled`` when
    that never ends. Not ``patient`` (recovery, inside a page's request), such a call is raised at once."""
    absent = 0
    for _ in range(MAX_SILENT_POLLS):
        pause(POLL_SECONDS)
        try:
            seen = gateway.reconcile(record["session"], record["submission"], text, may_submit)
        except GatewayError:
            if not patient:
                raise
            absent = 0
            continue
        if seen.get("admission"):
            return seen["admission"]
        absent = 0 if seen.get("busy") else absent + 1
        if absent >= ABSENT_LOOKS:
            return None
    raise _Unsettled


def _fallbacks(gateway) -> list[dict]:
    try:
        return [pair for pair in gateway.fallbacks() if isinstance(pair, dict)]
    except Exception:  # noqa: BLE001 - an unreadable config names no fallback
        return []


def _route(gateway, pair: dict) -> tuple[str, str] | None:
    """A pair as Hermes names it: the provider under its canonical id, the model without regard to case."""
    provider, model = pair.get("provider"), pair.get("model")
    if not isinstance(provider, str) or not isinstance(model, str):
        return None
    try:
        provider = gateway.provider(provider)
    except Exception:  # noqa: BLE001 - a name Hermes cannot place is compared as written
        pass
    return str(provider).strip().lower(), model.strip().lower()


def _fell_back(gateway, result: dict, run: dict, fallbacks: list[dict]) -> bool:
    """Whether the turn was served by one of Hermes's fallback pairs and not by the pair asked for."""
    served = _route(gateway, result)
    return served is not None and served != _route(gateway, run) and served in {_route(gateway, p) for p in fallbacks}


def _state(gateway, receipt: dict, batch_id: str, run: dict, fallbacks: list[dict]) -> tuple[str, str | None]:
    """A run's state from its terminal receipt, and what to say when the state is this code's own verdict."""
    result = receipt.get("result") if isinstance(receipt.get("result"), dict) else {}
    outcome = receipt.get("outcome")
    if outcome in ("interrupted", "cancelled") or result.get("interrupted"):  # cancelled: withdrawn while queued
        return ("stopped" if batches.read(batch_id).get("stop") else "interrupted"), None
    if outcome == "completed" and result.get("completed", True) and not result.get("failed"):
        if _fell_back(gateway, result, run, fallbacks):
            served = f"{result.get('provider')}: {result.get('model')}"
            return "failed", f"Hermes answered with its fallback model ({served}), not the one asked for."
        return "finished", None
    return "failed", None


def _number(value) -> int | float | None:
    return value if isinstance(value, int | float) and not isinstance(value, bool) else None


def result_of(
    batch_id: str, folder: str, started: float, state: str, receipt: dict | None, error=None, ended=None
) -> dict:
    """A run's ``result.json``. What Hermes did not report is None, never zero; ``recorded`` is whether the receipt
    carried the turn's own result. ``ended`` defaults to now."""
    result = receipt.get("result") if isinstance(receipt, dict) and isinstance(receipt.get("result"), dict) else None
    told = result or {}
    ended = time.time() if ended is None else ended
    tools, mistakes = batches.tool_counts(batch_id, folder)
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
        "tools": tools,
        "tool_errors": mistakes,
        "game": {
            "folder": str(game) if project is not None else None,
            "title": _title(project) if project is not None else None,
            "rom": str(rom) if rom is not None and rom.is_file() else None,
        },
    }


def _title(project) -> str:
    name = library.read_json(project).get("name")
    return name.strip()[:200] if isinstance(name, str) and name.strip() else project.stem


def _complete(batch_id: str, folder: str) -> bool:
    """Whether the run's game passes the pipeline gate ``chromatic_present_game`` and ``chromatic_build_report``
    apply, with F1 in its test plan: its ROM the last successful build of its sources as they stand, and every bound
    check passed on that ROM, F1 (power-on to the ending) among them. The game card and layout, which present also
    asks for, are not judged."""
    game = batches.game_path(batch_id, folder)
    if not batches.unlinked(batch_id, folder) or not game.is_dir():
        return False
    try:
        built = (library.Registry(paths.library_dir()).entry_for(str(game)) or {}).get("lastBuild")
        if not isinstance(built, dict) or not built.get("ok"):
            return False
        where = library.pipeline_state(game, built)
    except Exception:  # noqa: BLE001 - a game that cannot be read is not shown to be complete
        logger.debug("hermretro: a benchmark run's game was not judged", exc_info=True)
        return False
    checks = where["checks"]
    return bool(where["ready"] and checks and checks["finish"])


def _finish(batch_id: str, run: dict, started: float, state: str, receipt, announce, error=None) -> str:
    folder = run["folder"]
    ended = time.time()  # before the game is judged: the run's time is the chat's alone
    if state == "finished" and not _complete(batch_id, folder):
        state, error = "incomplete", error or INCOMPLETE
    result = receipt.get("result") if isinstance(receipt, dict) and isinstance(receipt.get("result"), dict) else None
    if result is not None:
        batches.write_run(
            batch_id,
            folder,
            batches.TRANSCRIPT,
            {
                "version": batches.VERSION,
                # After a compaction (in place, or into a new session) the receipt holds only what followed it.
                "partial": bool(
                    result.get("compacted_in_place")
                    or result.get("_compressed")
                    or result.get("_messages_are_turn_suffix") is False
                ),
                "messages": result.get("messages") if isinstance(result.get("messages"), list) else [],
            },
        )
    batches.write_run(
        batch_id, folder, batches.RESULT, result_of(batch_id, folder, started, state, receipt, error, ended)
    )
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
            # The driver cancels again each time it asks, so a cancel that fails here is not the last.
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


def recover_locked(gateway, pause=time.sleep) -> bool:
    """With the run lock held and no driver: bring the batch ``active.json`` names (or the newest, if it still says
    running) to an end from what Hermes's receipts say. True when no batch is left running; False when a turn's end
    could not be confirmed (Hermes unreachable, or still running it): the batch then stays as it is."""
    active = batches.active()
    # Without active.json (the driver went before writing it), the newest batch that still says it runs.
    running = next((batch["id"] for batch in batches.listing() if batch["state"] == "running"), None)
    batch_id = active["batch"] if active else running
    if not isinstance(batch_id, str):
        return True
    try:
        body = batches.read(batch_id)
    except StoreError:
        batches.clear_active()
        return True
    if body["state"] != "running":
        batches.clear_active()
        return True
    fallbacks = _fallbacks(gateway)
    try:
        for run in body["runs"]:
            folder = run["folder"]
            if run["state"] != "running" or batches.read_run(batch_id, folder, batches.RESULT) is not None:
                continue
            record = batches.read_run(batch_id, folder, batches.RUN)
            record = record if isinstance(record, dict) else {}
            started = record.get("started")
            started = started if isinstance(started, int | float) else time.time()
            session, admission = record.get("session"), record.get("admission")
            if session and not admission and record.get("submission"):
                # The driver went between making the session and hearing of the prompt: Hermes is asked whether
                # it holds it, and nothing is submitted.
                admission = _reconcile(gateway, record, sent(body["prompt"]), pause, lambda: False, patient=False)
                if admission:
                    batches.write_run(batch_id, folder, batches.RUN, {**record, "admission": admission})
                else:  # looked for, not proven gone: its chat stays under this run's rules
                    batches.hold_session(batch_id, session, folder)
            receipt, state, error = None, "interrupted", None
            if session and admission:
                receipt = gateway.receipt(session, admission)
                if receipt.get("status") in LIVE:
                    gateway.cancel(session, admission)
                    for _ in range(RECOVERY_POLLS):
                        pause(POLL_SECONDS)
                        receipt = gateway.receipt(session, admission)
                        if receipt.get("status") not in LIVE:
                            break
                    else:
                        return False  # still running at Hermes
                if receipt.get("status") == "terminal":
                    state, error = _state(gateway, receipt, batch_id, run, fallbacks)
            _finish(batch_id, run, started, state, receipt, lambda _event: None, error=error)
    except (GatewayError, _Unsettled):
        return False
    _end(batch_id, lambda _event: None, state="stopped" if body.get("stop") else "interrupted")
    return True
