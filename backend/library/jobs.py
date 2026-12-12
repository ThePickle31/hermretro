"""Hermes answers a plugin RPC once (``gateway/session_plugin_rpc.py``), so the RPC answers at once with the job, and the
page follows it through ``plugin.hermretro.job`` events and the ``game_jobs`` RPC. The page chooses each job's id
(``requestId``) and keeps it before it asks, so a lost answer, a reload or a reconnect finds the same job.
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
        self.cancelled = self.committed = False

    def commit(self, name):
        with _lock:
            if self.cancelled:
                raise JobError("CANCELLED", "Sharing cancelled.")
            self.committed = True
            self.current = name
        self._announce()

    def step(self, name: str) -> None:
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
            except Exception:  # an event only prompts the page to read again
                logger.debug("hermretro: a job event was not sent", exc_info=True)

    def _run(self, run) -> None:
        try:
            result = run(self)
        except Exception as error:  # every failure ends the job; none reaches the thread
            self._end("failed", error=failure(error))
            return
        if isinstance(result, dict) and result.get("needsChoice"):
            self._end("needsChoice", choices=result.get("choices"), expect=result.get("expect"))
        else:
            self._end("succeeded", result=result)


def failure(error: Exception) -> dict:
    if callable(getattr(error, "to_dict", None)):
        return error.to_dict()
    if isinstance(error, OSError):
        return {"ok": False, "code": "IO_ERROR", "error": error.strerror or str(error)}
    logger.exception("hermretro: a game job failed", exc_info=error)
    return {"ok": False, "code": "INTERNAL", "error": f"{type(error).__name__}: {error}"}


def start(request_id: str, intent: dict, run, *, title: str | None = None, check=None, broadcast=None) -> dict:
    """``check()`` runs before a new job is admitted (it raises to refuse); a request already known skips it."""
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


def _forget_ended() -> None:
    """Keep the newest ``MAX_ENDED`` ended jobs (under ``_lock``)."""
    ended = sorted((job for job in _jobs.values() if job.state in ENDED), key=lambda job: job.started)
    for job in ended[: max(0, len(ended) - MAX_ENDED)]:
        del _jobs[job.id]


def cancel_share(request_id, game):
    with _lock:
        job = _jobs.get(request_id)
        if (
            not job
            or job.intent["game"] != game
            or job.intent["kind"] not in ("publish", "export")
            or job.state != "running"
            or job.committed
        ):
            raise JobError("TOO_LATE", "This operation can no longer be cancelled.")
        job.cancelled = True
    return {"ok": True}
