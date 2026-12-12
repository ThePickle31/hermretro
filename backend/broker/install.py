"""The desktop page's toolchain install, run by the broker with no chat: the engine's own toolchain_prepare in a
throwaway worker, cancelled through MCP's own cancellation, given up only when nothing changes, and recorded in a
journal that a reload or a new broker reads."""

from __future__ import annotations

import math
import secrets
import threading
import time
from contextlib import contextmanager
from pathlib import Path

from .. import toolchain
from ..system import paths
from .engine import EngineCancelled, EngineError
from .lane import Denied


def _prepare_failure(result: dict, structured: dict) -> str:
    run = structured.get("result")
    for component in (run.get("components") or []) if isinstance(run, dict) else []:
        if isinstance(component, dict) and component.get("status") in ("failed", "blocked"):
            error = component.get("error")
            message = error.get("message") if isinstance(error, dict) else error or component.get("reason")
            if message:
                return f"{component.get('id')}: {message}"
    plan = structured.get("plan")
    if isinstance(plan, dict) and isinstance(plan.get("rootIssue"), str) and plan["rootIssue"]:
        return plan["rootIssue"]
    for name in ("message", "error"):
        if isinstance(structured.get(name), str) and structured[name]:
            return structured[name]
    text = " ".join(
        str(block.get("text", ""))
        for block in result.get("content") or []
        if isinstance(block, dict) and block.get("type") == "text"
    )
    return text or "The game tools could not be prepared."


# How long a cancelled install gets to let go of the engine's setup lock before its worker is closed.
CANCEL_SETTLE = 120.0
# The install gives up only after this long with no visible change in the toolchain folder or the engine's log
# (compiling GB Studio writes little for minutes at a time), and in any case after INSTALL_CAP.
STALL_AFTER = 30 * 60.0
INSTALL_CAP = 4 * 3600.0
SETTLE_QUIET = 3.0  # seconds without the lock before a cancel counts as settled (past a plan that had not locked yet)
WATCH_EVERY = 5.0  # seconds between looks at the toolchain folder while the install runs


def _alive(engine) -> bool:
    alive = getattr(engine, "alive", None)
    return bool(alive()) if callable(alive) else False


def _still_running(engine) -> bool:
    """The worker, or anything it started in its own session, has not exited."""
    if _alive(engine):
        return True
    group = getattr(engine, "_group_exists", None)
    try:
        return bool(group()) if callable(group) and getattr(engine, "_proc", None) is not None else False
    except OSError:
        return True


class _Cancel(threading.Event):
    reason = "Cancelled by the user."


class ToolchainInstaller:
    """Manages page-initiated toolchain installs, cancellation, and install journal recovery for the Broker."""

    def __init__(self, broker):
        self.broker = broker

    def install_running(self) -> bool:
        with self.broker.install_lock:
            return self.broker.install.get("state") == "running"

    def install_worker_left(self) -> bool:
        """An installer worker whose exit is not confirmed: the one this broker kept after closing it failed, or
        one an earlier broker recorded in the journal. Shutdown, idle retirement, a new install and a chat's
        toolchain_prepare all wait for it. Takes no lock (callers may hold install_lock)."""
        broker = self.broker
        engine = getattr(broker, "install_engine", None)
        if engine is not None:
            if _still_running(engine):
                return True
            broker.install_engine = None  # its exit is confirmed now: the journal stops naming it
            toolchain.write_journal({key: value for key, value in broker.install.items() if key != "worker_pgid"})
            return False
        return toolchain.worker_left(toolchain.read_journal())

    def install_busy(self) -> bool:
        return self.broker.prepare_lock.locked() or self.install_running() or self.install_worker_left()

    def close_install_worker(self) -> None:
        broker = self.broker
        engine = broker.install_engine
        if engine is None:
            return
        try:
            engine.close()
        except Exception as error:
            broker.trace(event="install_worker_close_failed", error=f"{type(error).__name__}: {error}"[:200])
        if _still_running(engine):
            with broker.install_lock:
                self._record_left_worker(engine)

    def _check_install_admission(self, admit_until: float | None) -> None:
        if admit_until is not None and (
            type(admit_until) not in (int, float) or not time.monotonic() < admit_until < math.inf
        ):
            raise Denied("START_EXPIRED", "The install start expired. Check the install status and try again.")
        if self.broker.stopping.is_set():
            raise Denied("BROKER_STOPPING", "The background process is stopping. Try again.")

    @contextmanager
    def verification_guard(self):
        """Reserve the same toolchain as installs from Desktop and chats for the whole probe."""
        broker = self.broker
        with broker.install_lock:
            if (
                broker.install.get("state") == "running"
                or self.install_worker_left()
                or not broker.prepare_lock.acquire(blocking=False)
            ):
                raise Denied("INSTALL_IN_PROGRESS", "Wait for the current install to finish.")
        try:
            yield
        finally:
            broker.prepare_lock.release()

    def first_run_install(self, request: dict) -> dict:
        broker = self.broker
        try:
            with toolchain.first_run_admission(request.get("session"), request.get("operation")) as record:
                if request.get("automatic") and record.get("repair_paused"):
                    raise Denied("SETUP_CHANGED", "Review the previous repair before retrying.")
                if request.get("retry"):
                    # A failed repair requires a new explicit retry, including after gateway restart.
                    record["repair_paused"] = True
                if record["admitted"]:
                    status = broker.install_status()
                    if status.get("run_id") != record["operation"]:
                        stored = toolchain.recovered_install(paths.setup_root(), broker.generation) or {}
                        status = stored if stored.get("run_id") == record["operation"] else {"state": "interrupted"}
                    if not request.get("retry"):
                        return {"ok": True, "install": status}
                    repair = status["state"] == "done" and toolchain.first_run_needs_repair(record)
                    if not repair and status["state"] not in ("failed", "cancelled", "interrupted"):
                        raise Denied("INSTALL_UNCONFIRMED", "Check the current install before retrying.")
                    record.update(operation=secrets.token_hex(8), admitted=False)
                    toolchain.save_first_run(record)
                result = broker.start_install(first_run=record)
                return {"ok": True, "operation": record["operation"], "install": result}
        except toolchain.FirstRunError as error:
            raise Denied(error.code, str(error)) from error

    def start_install(self, *, admit_until: float | None = None, first_run: dict | None = None) -> dict:
        broker = self.broker
        with broker.install_lock:
            self._check_install_admission(admit_until)
            if broker.install.get("state") == "running":
                if first_run is not None:
                    raise Denied("OPERATION_IN_PROGRESS", "Another install is running. Wait for it to finish.")
                return dict(broker.install)
            if self.install_worker_left():
                raise Denied(
                    "WORKER_STILL_RUNNING",
                    "The previous installer did not stop. Quit and reopen Hermes before trying again.",
                )
            space = toolchain.free_space(paths.setup_root())
            if not space["enough"]:
                raise Denied(
                    "NO_SPACE",
                    f"Not enough free disk space: the game tools need about {space['needed_bytes'] // 1_000_000:,} MB "
                    f"and {space['free_bytes'] // 1_000_000:,} MB is free where they go ({paths.setup_root()}). "
                    "Free some space, then try again.",
                )
            baseline_bytes = toolchain.download_bytes(paths.setup_root())
            # Check again after filesystem work, under the same lock that protects the status snapshot.
            self._check_install_admission(admit_until)
            if not broker.prepare_lock.acquire(blocking=False):
                raise Denied(
                    "OPERATION_IN_PROGRESS",
                    "Another setup operation is already running on this machine (probably in a chat). "
                    "Wait for it to finish; this page moves on when the tools are verified.",
                )
            try:
                if first_run is not None:
                    # A new worker consumes the previous check. Its result needs a fresh probe.
                    first_run.update(admitted=True, verified=None, repair_needed=False)
                    toolchain.save_first_run(first_run)
                cancel = broker.install_cancel = _Cancel()
                broker.install = {
                    "state": "running",
                    # Names this run: a cancel meant for an earlier run never stops a retry started since.
                    "run_id": first_run["operation"] if first_run is not None else secrets.token_hex(8),
                    "started_at": time.time(),
                    "finished_at": None,
                    "error": None,
                    "code": None,
                    "hint": None,
                    "seeded": None,
                    "baseline_bytes": baseline_bytes,
                    "broker": getattr(broker, "generation", None),
                }
                snapshot = dict(broker.install)
                toolchain.write_journal(snapshot)
                threading.Thread(
                    target=self._run_install, args=(cancel,), name="hermretro-install", daemon=True
                ).start()
            except BaseException as error:
                # Never leave the setup lock held, or a "running" install nobody runs.
                broker.prepare_lock.release()
                broker.install = {
                    "state": "failed",
                    "started_at": None,
                    "finished_at": time.time(),
                    "code": "INSTALL_ERROR",
                    "error": f"{type(error).__name__}: {error}"[:800],
                }
                toolchain.write_journal(broker.install)
                raise
        broker.trace(event="install_started")
        return snapshot

    def cancel_install(self, run_id: str | None) -> dict:
        """The install thread then waits (bounded) for the engine to release its setup lock before it closes the worker.
        A cancel for another run (one that finished, while a retry runs now) changes nothing."""
        broker = self.broker
        with broker.install_lock:
            current = (
                broker.install.get("state") == "running" and bool(run_id) and run_id == broker.install.get("run_id")
            )
            cancel = getattr(broker, "install_cancel", None) if current else None
            if current and not broker.install.get("cancel_requested_at"):
                broker.install["cancel_requested_at"] = time.time()
                toolchain.write_journal(broker.install)
            if cancel is not None:
                cancel.set()
        broker.trace(event="install_cancel_requested" if current else "install_cancel_stale")
        return broker.install_status()

    def _call_prepare(self, engine, root: Path, cancel: threading.Event) -> dict:
        """toolchain_prepare, cancellable, given up only when nothing has changed for STALL_AFTER."""
        broker = self.broker
        outcome: dict = {}
        done = threading.Event()

        def call():
            try:
                outcome["result"] = engine.call_tool(
                    "toolchain_prepare", {"components": ["build", "emulator"]}, timeout=INSTALL_CAP, cancel=cancel
                )
            except BaseException as error:  # handed to the waiting thread below
                outcome["error"] = error
            finally:
                done.set()

        threading.Thread(target=call, name="hermretro-install-call", daemon=True).start()
        mark, changed = None, time.monotonic()
        while not done.wait(WATCH_EVERY):
            now_mark = (
                toolchain.download_bytes(root),
                toolchain.activity_mark(root),
                getattr(engine, "output_lines", 0),
            )
            if now_mark != mark:
                mark, changed = now_mark, time.monotonic()
                with broker.install_lock:
                    broker.install["quiet_since"] = time.time()
            elif time.monotonic() - changed >= STALL_AFTER and not cancel.is_set():
                cancel.reason = f"Nothing changed for {round(STALL_AFTER / 60)} minutes; hermretro stopped the install."
                with broker.install_lock:
                    broker.install["stalled"] = True
                cancel.set()
        if "error" in outcome:
            raise outcome["error"]
        return outcome["result"]

    def _settle_after_cancel(self, engine, root: Path, started: float) -> bool:
        """Wait (bounded) for the engine's setup run to let go of the toolchain folder after a cancel."""
        deadline = time.monotonic() + CANCEL_SETTLE
        quiet_since = None
        while time.monotonic() < deadline and _alive(engine):
            if toolchain.settled(root, started):
                quiet_since = quiet_since or time.monotonic()
                if time.monotonic() - quiet_since >= SETTLE_QUIET:
                    return True
            else:
                quiet_since = None
            time.sleep(0.25)
        return toolchain.settled(root, started)

    def _record_left_worker(self, engine) -> None:
        """Journal the worker whose exit is unconfirmed, so a new broker and Remove downloaded tools wait for it.
        Called with install_lock held."""
        pgid = getattr(engine, "pid", None)
        toolchain.write_journal({**self.broker.install, **({"worker_pgid": pgid} if isinstance(pgid, int) else {})})

    def _run_install(self, cancel: threading.Event | None = None) -> None:
        broker = self.broker
        engine = None
        root = paths.setup_root()
        cancel = cancel or _Cancel()
        # A lock already there was never this run's: another installer's, or one an earlier run left.
        lock_before = toolchain.lock_path(root).exists()
        started = None
        outcome: dict = {"state": "failed", "error": None, "code": None, "hint": None}
        try:
            try:
                seeded = toolchain.seed_toolchain_cache()
            except Exception as error:  # reuse is an optimisation; never let it block setup
                seeded = {"seeded": False, "reason": f"{type(error).__name__}: {error}"}
            broker.trace(event="toolchain_cache_seed", **seeded)
            with broker.install_lock:
                broker.install["seeded"] = bool(seeded.get("seeded"))
                if seeded.get("seeded"):
                    # The copied cache is not a download: count only what arrives after it.
                    broker.install["baseline_bytes"] = toolchain.download_bytes(root)
                started = broker.install.get("started_at")
            if cancel.is_set():
                raise EngineCancelled(cancel.reason)
            engine = broker.new_engine("chromatic-studio-install")
            broker.install_engine = engine  # close_all stops it if the broker stops mid-install
            result = self._call_prepare(engine, root, cancel)
            structured = result.get("structuredContent")
            structured = structured if isinstance(structured, dict) else {}
            if result.get("isError") or structured.get("success") is not True:
                # Classified from the engine's structured fields before the message is shortened for display.
                found = toolchain.classify(result, root)
                outcome.update(
                    code=found["code"]
                    or str(structured.get("stage") or structured.get("code") or "PREPARE_FAILED").upper(),
                    error=_prepare_failure(result, structured)[:800],
                    hint=found["hint"],
                    foreign_lock=found["foreign_lock"],
                )
            else:
                outcome = {"state": "done", "error": None, "code": None, "hint": None}
        except EngineCancelled as stopped:
            released = engine is None or self._settle_after_cancel(engine, root, started)
            if broker.install.get("stalled"):
                outcome.update(code="STALLED", error=str(stopped)[:800])
                outcome["hint"] = "Finished parts are kept. Try again; if it stops at the same place, ask Hermes."
            else:
                outcome.update(state="cancelled", code="CANCELLED", error="The install was cancelled.")
                outcome["hint"] = "Finished parts are kept. Install again whenever you like."
            if not released:
                outcome["release_unconfirmed"] = True
        except Denied as denial:
            outcome.update(code=denial.code, error=str(denial))
        except EngineError as error:
            outcome.update(code="ENGINE_ERROR", error=str(error)[:800])
        except Exception as error:  # surface, never hide
            outcome.update(code="INSTALL_ERROR", error=f"{type(error).__name__}: {error}"[:800])
        finally:
            if engine is not None:
                try:
                    engine.close()
                except Exception as error:
                    outcome.update(
                        state="failed", code="WORKER_CLOSE_ERROR", error=f"Could not close the installer: {error}"[:800]
                    )
            still_running = engine is not None and _still_running(engine)
            foreign = bool(outcome.pop("foreign_lock", False))
            if outcome["state"] != "done":
                if not outcome.get("hint"):
                    outcome["code"], outcome["hint"] = toolchain.explain(
                        outcome.get("code"), outcome.get("error"), root
                    )
                if still_running:
                    outcome.update(code="WORKER_STILL_RUNNING", state="failed")
                    outcome["hint"] = "The engine worker did not exit. Quit and reopen Hermes before trying again."
                elif toolchain.lock_path(root).exists():
                    taken = toolchain.lock_started(root)
                    # Never this run's: the engine's plan or apply said another setup owns it, it was there before
                    # this run started, or its recorded owner took it before this run did.
                    foreign = (
                        foreign
                        or outcome["code"] == "SETUP_LOCKED"
                        or lock_before
                        or (taken is not None and started is not None and taken < started - 2)
                    )
                    if foreign:
                        outcome.update(code="SETUP_LOCKED", state="failed", hint=toolchain.foreign_lock_hint(root))
                    else:
                        # This run's engine kept its lock (it cannot prove its own processes ended): never removed.
                        outcome.update(code="SETUP_LOCK_KEPT", state="failed")
                        outcome["hint"] = (
                            f"The engine kept its setup lock at {toolchain.lock_path(root)} because it could not "
                            "confirm its processes ended. Quit and reopen Hermes; if the folder is still there and "
                            "nothing is installing, move it aside, then try again."
                        )
            outcome.pop("release_unconfirmed", None)
            with broker.install_lock:
                broker.install_engine = engine if still_running else None
                broker.install.update(outcome, finished_at=time.time())
                if still_running:
                    self._record_left_worker(engine)
                else:
                    toolchain.write_journal(broker.install)
                broker.prepare_lock.release()
            broker.last_activity = time.monotonic()
            broker.trace(event="install_finished", state=outcome["state"], code=outcome.get("code"))

    def install_status(self) -> dict:
        broker = self.broker
        root = paths.setup_root()
        with broker.install_lock:
            state = dict(broker.install)
            running = state.get("state") == "running"
            elsewhere = not running and broker.prepare_lock.locked()
            worker_left = not running and self.install_worker_left()
        if state.get("state") == "idle":
            state = toolchain.recovered_install(root, getattr(broker, "generation", None)) or state
        answer = toolchain.install_progress(state, root)
        answer["elsewhere"] = elsewhere
        answer["worker_left"] = worker_left
        now = time.time()
        if state.get("state") == "running" and state.get("started_at"):
            answer["elapsed_seconds"] = round(now - state["started_at"], 1)
            answer["quiet_seconds"] = round(now - (state.get("quiet_since") or state["started_at"]), 1)
        answer["cancelling"] = state.get("state") == "running" and bool(state.get("cancel_requested_at"))
        return answer
