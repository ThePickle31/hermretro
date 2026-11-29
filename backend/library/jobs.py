"""The long changes to one game, run beside the RPC that starts them: an install, an update, a go back (and a delete).
Standard library only, in this process's memory.

    job = start(request_id, intent, run, check=, broadcast=)   one admission (below), then ``run(job)`` on a thread
    job.step("fetching")                                       what it is doing now, told to the page
    status(ids=None)                                           the records, newest first
    for_games()                                                {game: its running job, else its newest}

Hermes answers a plugin RPC once (``gateway/session_plugin_rpc.py``), so the RPC answers at once with the job, and the
page follows it through ``plugin.hermretro.job`` events and the ``game_jobs`` RPC. The page chooses each job's id
(``requestId``) and keeps it before it asks, so a lost answer, a reload or a reconnect finds the same job.

- **One admission**, under one lock: an id this process knows, with the same intent, is that job (running or ended,
  with its result); with another intent it is ``REQUEST_REUSED``. Only then is ``check`` asked (the game's own
  preconditions: a refusal starts nothing and records nothing).
- **The record**: ``{id, kind, game, title, state, step, result?, error?, choices?, expect?}``; ``state`` is
  ``running``, ``needsChoice`` (the user must choose: ``choices`` and the ``expect`` the choice is bound to),
  ``succeeded`` or ``failed`` (``error``: the failure's ``{ok, code, error, ...}``).
- **The profile**: the thread runs in a copy of the RPC's context (``contextvars``), where Hermes keeps the profile.
- **Nothing on disk**: a gateway that stops ends its jobs, and a restarted one knows none. The newest 100 ended jobs
  are kept.
"""

from __future__ import annotations

import contextvars
import logging
import threading
import time

MAX_ENDED = 100
ENDED = ("needsChoice", "succeeded", "failed")

logger = logging.getLogger(__name__)
_lock = threading.Lock()
_jobs: dict[str, Job] = {}


class JobError(Exception):
    """A job that was not started: ``code`` and a sentence for the user."""

    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code
        self.message = message

    def to_dict(self) -> dict:
        return {"ok": False, "code": self.code, "error": self.message}


class Job:
    def __init__(self, request_id: str, intent: dict, title: str | None, broadcast):
        self.id, self.intent, self.title, self._broadcast = request_id, intent, title, broadcast
        self.state, self.current = "running", "starting"
        self.result = self.error = self.choices = self.expect = None
        self.started = time.time()

    def step(self, name: str) -> None:
        """What the job does now (``fetching``, ``checking``, ``installing``, …), told to the page."""
        with _lock:
            self.current = name
        self._announce()

    def record(self) -> dict:
        with _lock:
            record = {
                "id": self.id,
                "kind": self.intent["kind"],
                "game": self.intent["game"],
                "title": self.title,
                "state": self.state,
                "step": self.current,
            }
            for key in ("result", "error", "choices", "expect"):
                if getattr(self, key) is not None:
                    record[key] = getattr(self, key)
            return record

    def _end(self, state: str, **fields) -> None:
        with _lock:
            self.state, self.current = state, None
            for key, value in fields.items():
                setattr(self, key, value)
            _forget_ended()
        self._announce()

    def _announce(self) -> None:
        if self._broadcast is not None:
            try:
                self._broadcast("job", self.record())
            except Exception:  # noqa: BLE001 - an event only prompts the page to read again
                logger.debug("hermretro: a job event was not sent", exc_info=True)

    def _run(self, run) -> None:
        try:
            result = run(self)
        except Exception as error:  # noqa: BLE001 - every failure ends the job; none reaches the thread
            self._end("failed", error=failure(error))
            return
        if isinstance(result, dict) and result.get("needsChoice"):
            self._end("needsChoice", choices=result.get("choices"), expect=result.get("expect"))
        else:
            self._end("succeeded", result=result)


def failure(error: Exception) -> dict:
    """The ``error`` of a failed job: an expected failure's own ``to_dict()`` (``InstallError``, ``SwapError``), a disk
    or file system failure as ``IO_ERROR`` with what the system said, anything else ``INTERNAL`` (and logged)."""
    if callable(getattr(error, "to_dict", None)):
        return error.to_dict()
    if isinstance(error, OSError):
        return {"ok": False, "code": "IO_ERROR", "error": error.strerror or str(error)}
    logger.exception("hermretro: a game job failed", exc_info=error)
    return {"ok": False, "code": "INTERNAL", "error": f"{type(error).__name__}: {error}"}


def start(request_id: str, intent: dict, run, *, title: str | None = None, check=None, broadcast=None) -> dict:
    """Admit the job ``request_id`` (``intent``: ``{kind, game, ...}``, its normalized params; ``title`` what the page
    shows for it) and start ``run(job)`` on a thread of its own, or answer the job already admitted under that id.
    ``check()`` is asked after admission only for a new job (it raises to refuse). Returns the job's record. Raises
    ``JobError`` (``REQUEST_REUSED``) or what ``check`` raised. ``broadcast(event, payload)`` tells the page of each
    step (``api.broadcast``)."""
    with _lock:
        known = _jobs.get(request_id)
        if known is not None:
            if known.intent != intent:
                raise JobError("REQUEST_REUSED", "This request id belongs to another change. Nothing was started.")
        else:
            if check is not None:
                check()
            known = _jobs[request_id] = Job(request_id, intent, title, broadcast)
            context = contextvars.copy_context()
            thread = threading.Thread(target=context.run, args=(known._run, run), name="hermretro-job", daemon=True)
            thread.start()
    return known.record()


def status(ids=None) -> list[dict]:
    """The records of the jobs named in ``ids`` that this process knows (every job without ``ids``), newest first."""
    with _lock:
        listed = [job for job in _jobs.values() if ids is None or job.id in ids]
    return [job.record() for job in sorted(listed, key=lambda job: job.started, reverse=True)]


def for_games() -> dict:
    """``{game: record}``: for each game a job is about (``intent.game``: a library id, or an install's game id), its
    running job, else its newest."""
    chosen: dict[str, dict] = {}
    for record in reversed(status()):  # oldest first, so a newer job takes the place of an older one
        held = chosen.get(record["game"])
        if held is None or held["state"] != "running" or record["state"] == "running":
            chosen[record["game"]] = record
    return chosen


def running(game: str) -> bool:
    return for_games().get(game, {}).get("state") == "running"


def _forget_ended() -> None:
    """Keep the newest ``MAX_ENDED`` ended jobs (under ``_lock``)."""
    ended = sorted((job for job in _jobs.values() if job.state in ENDED), key=lambda job: job.started)
    for job in ended[: max(0, len(ended) - MAX_ENDED)]:
        del _jobs[job.id]
