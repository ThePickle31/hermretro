"""The broker's control operations (everything but `call`): the desktop page's toolchain install,
stats, shutdown (lifecycle.py), doctor, the page's activity and lane lookups, leases and lanes, and housekeeping.

Stdlib only and no Hermes imports: the broker runs as `python -m backend.broker`.
"""

from __future__ import annotations

import hashlib
import os
import time
from contextlib import nullcontext
from pathlib import Path

from .engine import EngineError, EngineProcess
from .install import InstallMixin
from .lane import Denied, Lane

PREVIEW_IDLE_SECONDS = 2 * 60 * 60
LANE_RESUME_SECONDS = 30 * 60  # preserve the previous ordinary worker's window to resume a conversation
WORKER_SOFT_CAP = 4  # roughly 420 MiB total proportional memory for four warm, ordinary workers
PRESSURE_IDLE_SECONDS = 60  # leave recently used workers available while switching conversations
IDLE_PROBE_SECONDS = 1
IDLE_PREVIEW_CLOSE_SECONDS = 5


class ControlMixin(InstallMixin):
    """The Broker's control op and housekeeping methods (the install's are in install.py)."""

    # -- control operations ---------------------------------------------------------
    def control(self, request: dict) -> dict:
        op = request.get("op")
        if op == "first_run_install":
            return self.first_run_install(request)
        if op == "install_start":
            if "admit_until" in request:
                install = self.start_install(admit_until=request.get("admit_until") or 0)
            else:
                install = self.start_install(admit_before=request.get("admit_before") or 0)
            return {"ok": True, "install": install}
        if op == "page_flash":
            return self.page_flash(request)
        if op in ("hold_game", "release_game"):
            return self.game_hold(request)
        if op == "test_build":
            return self.test_build(request)
        if op == "install_status":
            return {"ok": True, "install": self.install_status()}
        if op == "install_cancel":
            return {"ok": True, "install": self.cancel_install(request.get("run_id"))}
        if op == "stats":
            with self.table_lock:
                lanes = [
                    {
                        **self.lane_info(l),
                        "alive": bool(l.engine and l.engine.alive()),
                        "inflight": l.inflight,
                        "child_leases": dict(l.child_leases),
                    }
                    for l in self.lanes.values()
                ]
                leases = {
                    root: hashlib.sha256("\0".join(o).encode()).hexdigest()[:16]
                    for root, o in self.writer_leases.items()
                }
            return {
                "ok": True,
                "pid": os.getpid(),
                "broker_generation": self.generation,
                "retiring": self.retiring,
                "lanes": lanes,
                "writer_leases": leases,
            }
        if op == "shutdown":
            # A client of newer code asks with `replace` (retire); Remove downloaded tools and other copies do not.
            return self.retire() if request.get("replace") else self.shutdown(bool(request.get("force")))
        if op in ("doctor", "first_run_doctor"):
            arguments = {"tasks": ["authoring", "projectBuild", "cBuild", "play", "desktop"]}
            if request.get("probe"):
                arguments["probes"] = ["cli-version", "gbdk-version", "emulator-import"]
            with self.verification_guard() if op == "first_run_doctor" else nullcontext():
                engine = self.new_engine("chromatic-studio-doctor")
                try:
                    result = engine.call_tool("toolchain_doctor", arguments, timeout=180)
                finally:
                    engine.close()
            return {"ok": True, "result": result}
        if op == "activity":
            # One chat's lane, for the player and for diagnostics. Memory only: no engine call, no worker start.
            lane, matched = self.view_lane(request.get("profile"), request.get("ids"))
            if lane is None:
                return {"ok": True, "lane": None, "matched": None}
            return {
                "ok": True,
                "matched": matched,
                "lane": {
                    "project_root": lane.selected_root,
                    "project_name": Path(lane.selected_root).name if lane.selected_root else None,
                    "alive": bool(lane.engine and lane.engine.alive()),
                    "busy": lane.inflight > 0,
                    "current_tool": lane.current_tool,
                    "preview_url": lane.preview_url,
                },
                "events": list(lane.activity)[-int(request.get("limit") or 40) :],
                "frame": lane.last_frame,
                "build": lane.last_build,
            }
        if op == "lane_status":
            # Read-only lookup for the desktop page: by conversation id, or by any runtime
            # session id that conversation has used. Never starts a worker.
            profile, session_id = request.get("profile"), request.get("session_id")
            lane = None
            with self.table_lock:
                for candidate in self.lanes.values():
                    if (
                        candidate.owner[0] == profile
                        and session_id
                        and (candidate.owner[1] == session_id or session_id in candidate.sessions_seen)
                    ):
                        lane = candidate
                        break
            if lane is None:
                return {"ok": True, "lane": None}
            info = self.lane_info(lane)
            info["alive"] = bool(lane.engine and lane.engine.alive())
            info["emulator_active"] = None
            if info["alive"] and lane.start_lock.acquire(blocking=False):
                try:
                    if lane.inflight == 0 and lane.engine and lane.engine.alive():
                        status = self._worker_status(lane.engine, timeout=15)
                        info["emulator_active"] = status.get("emulatorActive")
                finally:
                    lane.start_lock.release()
            return {"ok": True, "lane": info}
        owner = self.owner_of(request)
        lane = self.lane_for(owner, create=False)
        if lane is None:
            raise Denied("NO_LANE", "This conversation has no Chromatic worker.")
        if (request.get("origin") or {}).get("delegated"):
            raise Denied("PARENT_ONLY", "Only the owning conversation may change leases or lanes.")
        if op == "grant_lease":
            lane.child_leases[str(request["task_id"])] = request.get("mode", "write")
        elif op == "revoke_lease":
            lane.child_leases.pop(str(request["task_id"]), None)
        elif op == "release_project":
            self._release_root(lane)
        elif op == "close_lane":
            with lane.start_lock:
                with self.table_lock:
                    if self.lanes.get(owner) is not lane:
                        raise Denied("NO_LANE", "This conversation has no Chromatic worker.")
                    if not request.get("force") and (lane.inflight or (lane.engine and lane.engine.unconfirmed())):
                        raise Denied("BUSY", "Operations are in flight for this conversation.")
                self.close_lane_engine(lane, "closed by owner")
                with self.table_lock:
                    self._release_root(lane)
                    del self.lanes[owner]
        else:
            raise Denied("UNKNOWN_OP", str(op))
        self.trace(event=op, owner_key=lane.key)
        return {"ok": True, "writer": self.holds_writer(lane)}

    # -- housekeeping -------------------------------------------------------------------
    @staticmethod
    def _worker_status(engine: EngineProcess, *, timeout: float) -> dict:
        try:
            result = engine.call_tool("session_status", {}, timeout=timeout)
        except (EngineError, OSError):
            return {}
        status = result.get("structuredContent") if isinstance(result, dict) and not result.get("isError") else None
        return status if isinstance(status, dict) and status.get("success") is not False else {}

    def _worker_can_be_probed(self, lane: Lane, engine: EngineProcess | None, now: float) -> bool:
        """Decide under table_lock, with start_lock keeping the worker in place."""
        return (
            not self.retiring
            and not self.stopping.is_set()
            and self.lanes.get(lane.owner) is lane
            and not lane.inflight
            and lane.recording_until <= now
            and engine is not None
            and lane.engine is engine
            and engine.alive()
            and not engine.unconfirmed()
        )

    def close_lane_if_idle(self, lane: Lane, *, pressure: bool = False) -> bool:
        """Probe one worker, then commit to close only while its identity and last use still match.

        New calls can reserve the lane during the probe. Once close is committed, they wait for start_lock and
        get a freshly selected worker. Browser requests enter the engine independently and are guarded there.
        """
        if not lane.start_lock.acquire(blocking=False):
            return False
        try:
            with self.table_lock:
                now = time.monotonic()
                engine, last_used = lane.engine, lane.last_used
                age = now - last_used
                threshold = min(self.lane_idle, self.pressure_idle) if pressure else self.lane_idle
                if age < threshold or not self._worker_can_be_probed(lane, engine, now):
                    return False
            status = self._worker_status(engine, timeout=IDLE_PROBE_SECONDS)
            if any(
                status.get(key) is not False
                for key in ("emulatorActive", "deviceCaptureActive", "deviceOperationActive")
            ):
                return False
            preview = status.get("webPreviewActive")
            if preview is not False and (preview is not True or age < max(self.lane_idle, self.preview_idle)):
                return False
            with self.table_lock:
                if lane.last_used != last_used or not self._worker_can_be_probed(lane, engine, time.monotonic()):
                    return False
            if preview:
                try:
                    closed = engine.call_tool(
                        "web_preview_close", {}, timeout=IDLE_PREVIEW_CLOSE_SECONDS, meta={"hermretro/idle-only": True}
                    )
                except (EngineError, OSError):
                    return False
                receipt = (
                    closed.get("structuredContent") if isinstance(closed, dict) and not closed.get("isError") else None
                )
                if not isinstance(receipt, dict) or receipt.get("idleClosed") is not True:
                    return False
            self.close_lane_engine(lane, "idle" if age >= self.lane_idle else "idle cap")
            with self.table_lock:
                self._release_root(lane)
                lane.preview_url = None
            return True
        finally:
            lane.start_lock.release()

    def housekeeping(self) -> None:
        """Evict old workers first. Live or unconfirmed activity can keep the count above the soft cap."""
        now = time.monotonic()
        with self.table_lock:
            candidates = sorted(
                (lane for lane in self.lanes.values() if lane.engine and lane.engine.alive()), key=lambda l: l.last_used
            )
        self.page_housekeeping()
        live = len(candidates)
        for lane in candidates:
            if self.close_lane_if_idle(lane, pressure=live > WORKER_SOFT_CAP):
                live -= 1
        with self.table_lock:
            retention = max(self.lane_idle * 4, self.preview_idle, LANE_RESUME_SECONDS * 4)
            dead = [
                o
                for o, l in self.lanes.items()
                if (l.engine is None or not l.engine.alive()) and l.inflight == 0 and now - l.last_used >= retention
            ]
            for owner in dead:
                lane = self.lanes[owner]
                if lane.start_lock.acquire(blocking=False):
                    try:
                        self._release_root(lane)
                        del self.lanes[owner]
                    finally:
                        lane.start_lock.release()
            if (
                self.connections == 0
                and not self.running
                and now - self.last_activity >= self.broker_idle
                and not any(
                    lane.engine and (lane.engine.alive() or now - lane.last_used < LANE_RESUME_SECONDS)
                    for lane in self.lanes.values()
                )
                and not self._live_holds()
                and not self.install_busy()
                and not self.page_flash_busy()
                and self.page_session is None
            ):
                self.trace(event="broker_idle_exit")
                self.stopping.set()

    def own_process_groups(self) -> set[int]:
        """Process groups of this broker's live engine workers (each worker is its own session)."""
        with self.table_lock:
            engines = [lane.engine for lane in self.lanes.values() if lane.engine is not None]
        engines += [engine for engine in (self.install_engine, self.page_engine) if engine is not None]
        return {engine.pid for engine in engines if engine.pid and engine.alive()}

    def close_all(self) -> None:
        with self.table_lock:
            lanes = list(self.lanes.values())
        for lane in lanes:
            if lane.engine:
                lane.engine.close()
        self.close_install_worker()  # an install cut short by a stopping broker
        self.close_page_worker()  # a page flash's worker (a stopping broker waited for its flash)
