"""The one authority for hermretro on this machine: a single elected process per user, so there is exactly one place
that owns engine workers, project writer coordination and hardware admission.

Each trusted owner (Hermes profile + durable conversation) gets a private, lazily started engine worker. The engine
binds a worker to one project root, so a lane is "conversation -> its project worker".

``Broker`` composes focused collaborator objects (lanes, selection, dispatch, control, installer, lifecycle, holds,
installed-game guards, and page-flash coordination) rather than inheriting a stack of mixins.
"""

from __future__ import annotations

import json
import os
import secrets
import threading
import time
from functools import cached_property
from pathlib import Path

from .. import library, toolchain  # noqa: F401 - toolchain exposed for broker tests that patch broker_module.toolchain
from ..system import engine_check, fingerprint, paths
from .control import PREVIEW_IDLE_SECONDS, PRESSURE_IDLE_SECONDS, BrokerControl
from .dispatch import (
    HARDWARE,
    PARENT_ONLY,
    PREPARE,
    PROJECT_DIAGNOSTICS,
    RUNTIME_PREFIXES,
    SELECTORS,
    CallDispatcher,
    game_rom_arguments,
    selects_project,
    standalone_rom_arguments,
)
from .holds import GameHolds
from .install import ToolchainInstaller
from .installed import InstalledGameGuard
from .lane import Denied, Lane, LaneManager, canonical_hash
from .lifecycle import BrokerLifecycle, Notices
from .page_flash import PageFlashCoordinator
from .selection import SelectionGuard

__all__ = [
    "HARDWARE",
    "PARENT_ONLY",
    "PREPARE",
    "PROJECT_DIAGNOSTICS",
    "RUNTIME_PREFIXES",
    "SELECTORS",
    "Broker",
    "Denied",
    "Lane",
    "game_rom_arguments",
    "selects_project",
    "standalone_rom_arguments",
]


def _env_seconds(name: str, default: float) -> float:
    try:
        return float(os.environ.get(name, default))
    except ValueError:
        return default


class Broker:
    def __init__(self, state_dir: Path, node: str):
        self.state_dir = state_dir
        self.node = node
        pinned = json.loads(paths.PINNED_TOOLS.read_text())["tools"]
        self.pinned_hash = canonical_hash(pinned)
        self.tools = {t["name"]: t for t in pinned}
        self.read_only = {n for n, t in self.tools.items() if t.get("annotations", {}).get("readOnlyHint")}
        self.generation = secrets.token_hex(8)
        self.token = secrets.token_hex(32)
        # Read once at start: the handshake must name the code loaded here, not the files on disk now. Read at each
        # hello, a broker that `hermes plugins update` rewrote underneath would claim the new build's fingerprint, and
        # the new client would keep it instead of replacing it.
        try:
            self.code_fingerprint, self.release_fingerprint = fingerprint.loaded_fingerprints()
        except OSError:  # files already moving under it: any client replaces it
            self.code_fingerprint = self.release_fingerprint = None
        # Read after the fingerprints, which cover the engine's package.json and manifest: an engine changed since paths
        # named the one this process loaded (ENGINE_IDENTITY) would otherwise be named current with that old identity.
        if paths.engine_identity() != paths.ENGINE_IDENTITY:
            self.code_fingerprint = self.release_fingerprint = None
        self.engine_check = engine_check.verify_engine()
        # Set once a client of newer code asks this broker to make way (BrokerLifecycle.retire): from then on it admits
        # no work, and it stops once the work it must finish has ended.
        self.retiring = False
        self.retire_started = 0.0
        self.running = 0  # admitted requests whose answer is not written yet (BrokerLifecycle.admit)
        self.notices = Notices(state_dir)  # for conversations whose worker a stopped broker closed
        self.games = library.Registry(paths.library_dir_for(state_dir))
        self.lanes: dict[tuple[str, str], Lane] = {}
        self.writer_leases: dict[str, tuple[str, str]] = {}
        self.table_lock = threading.RLock()
        # A game's last call from any chat (monotonic), None once a client that takes no recordings lock touched it.
        self.idle_games: dict[str, float | None] = {}
        self.pruning: set[str] = set()  # games whose recordings are being pruned (BrokerControl.prune_idle_games)
        self.pruned = threading.Condition(self.table_lock)
        self.settled = threading.Condition(self.table_lock)  # notified as each admitted request is answered
        self.hardware_lock = threading.Lock()
        self.prepare_lock = threading.Lock()
        self.install: dict = {"state": "idle"}
        self.install_lock = threading.Lock()
        self.install_engine = None
        self.trace_path = state_dir / "trace.jsonl"
        self.trace_lock = threading.Lock()
        self.stopping = threading.Event()
        self.connections = 0
        self.connections_lock = threading.Lock()
        self.last_activity = time.monotonic()
        self.writer_handoff_idle = _env_seconds("HERMRETRO_WRITER_HANDOFF_SECONDS", 45)
        self.lane_idle = _env_seconds("HERMRETRO_LANE_IDLE_SECONDS", 5 * 60)
        self.pressure_idle = _env_seconds("HERMRETRO_LANE_PRESSURE_SECONDS", PRESSURE_IDLE_SECONDS)
        self.preview_idle = _env_seconds("HERMRETRO_PREVIEW_IDLE_SECONDS", PREVIEW_IDLE_SECONDS)
        self.broker_idle = _env_seconds("HERMRETRO_BROKER_IDLE_SECONDS", 10 * 60)
        self.page_flash_init(paths.device_dir_for(state_dir))

    # --- Composed collaborators (lazy so tests using Broker.__new__ work without running __init__) ---

    @cached_property
    def lane_manager(self) -> LaneManager:
        return LaneManager(self)

    @cached_property
    def selection(self) -> SelectionGuard:
        return SelectionGuard(self)

    @cached_property
    def dispatcher(self) -> CallDispatcher:
        return CallDispatcher(self)

    @cached_property
    def controller(self) -> BrokerControl:
        return BrokerControl(self)

    @cached_property
    def installer(self) -> ToolchainInstaller:
        return ToolchainInstaller(self)

    @cached_property
    def lifecycle(self) -> BrokerLifecycle:
        return BrokerLifecycle(self)

    @cached_property
    def holds(self) -> GameHolds:
        return GameHolds(self)

    @cached_property
    def installed(self) -> InstalledGameGuard:
        return InstalledGameGuard(self)

    @cached_property
    def device_flash(self) -> PageFlashCoordinator:
        return PageFlashCoordinator(self)

    # --- Core broker methods ---

    # Names and outcomes only; never tool arguments or results.
    def trace(self, **record) -> None:
        record["t"] = round(time.time(), 3)
        record["broker_generation"] = self.generation
        try:
            with self.trace_lock:
                if self.trace_path.exists() and self.trace_path.stat().st_size > 5 * 1024 * 1024:
                    self.trace_path.replace(self.trace_path.with_suffix(".jsonl.1"))
                with self.trace_path.open("a") as handle:
                    handle.write(json.dumps(record, separators=(",", ":")) + "\n")
        except OSError:
            pass

    @staticmethod
    def owner_of(request: dict) -> tuple[str, str]:
        owner = request.get("owner")
        if not isinstance(owner, dict):
            raise Denied(
                "IDENTITY_REQUIRED",
                "No trusted conversation identity came with this call. Call Chromatic tools "
                "directly from the conversation, not from inside execute_code.",
            )
        values = []
        for label in ("profile", "conversation_id"):
            value = owner.get(label)
            if not isinstance(value, str) or not value.strip() or len(value) > 256:
                raise Denied(
                    "IDENTITY_REQUIRED",
                    f"Trusted owner field '{label}' is missing. Call Chromatic tools directly "
                    "from the conversation, not from inside execute_code.",
                )
            values.append(value)
        return values[0], values[1]

    def lane_for(self, owner: tuple[str, str], create: bool) -> Lane | None:
        with self.table_lock:
            lane = self.lanes.get(owner)
            if lane is None and create:
                lane = self.lanes[owner] = Lane(owner)
                lane.observer = self.record_game
                lane.pending_notice = self.notices.get(lane.key)
            return lane

    def record_game(
        self,
        lane: Lane,
        tool: str,
        arguments: dict,
        structured: dict,
        failed: bool,
        sources_before=None,
        direct_receipt=None,
        build_sources=None,
    ) -> None:
        if tool not in library.SELECTORS and tool not in ("rom_build", "web_preview"):
            return
        try:
            self.games.observe(
                tool,
                arguments,
                structured,
                failed,
                lane_root=lane.selected_root,
                conversation_id=lane.owner[1],
                sessions_seen=lane.sessions_seen,
                profile=lane.owner[0],
                sources_before=sources_before,
                direct_receipt=direct_receipt,
                build_sources=build_sources,
            )
        except Exception as error:
            self.trace(event="library_record_failed", tool=tool, error=f"{type(error).__name__}: {error}"[:200])

    def classify(self, tool: str) -> str:
        if tool in HARDWARE:
            return "hardware"
        if tool in PREPARE:
            return "prepare"
        if tool in SELECTORS:
            return "select"
        if tool in self.read_only:
            return "read"
        if tool.startswith(RUNTIME_PREFIXES):
            return "runtime"
        return "project-write"

    def lane_info(self, lane: Lane) -> dict:
        return {
            "owner_key": lane.key,
            "engine_pid": lane.engine.pid if lane.engine else None,
            "engine_generation": lane.generation,
            "selected_root": lane.selected_root,
            "writer": self.holds_writer(lane),
            "sessions_seen": list(lane.sessions_seen),
        }

    # --- Delegated collaborator surface ---

    def call(self, request: dict) -> dict:
        return self.dispatcher.call(request)

    def _call_reserved(self, lane, tool, arguments, kind, delegated, origin, policy, request) -> dict:
        return self.dispatcher.call_reserved(lane, tool, arguments, kind, delegated, origin, policy, request)

    def control(self, request: dict) -> dict:
        return self.controller.control(request)

    def _worker_status(self, engine, *, timeout: float) -> dict:
        return self.controller.worker_status(engine, timeout=timeout)

    def close_lane_if_idle(self, lane: Lane, *, pressure: bool = False) -> bool:
        return self.controller.close_lane_if_idle(lane, pressure=pressure)

    def housekeeping(self) -> None:
        return self.controller.housekeeping()

    def game_used(self, lane: Lane, takes_lock: bool) -> None:
        return self.controller.game_used(lane, takes_lock)

    def prune_idle_games(self) -> None:
        return self.controller.prune_idle_games()

    def wait_for_prune(self, lane: Lane) -> None:
        return self.controller.wait_for_prune(lane)

    def own_process_groups(self) -> set[int]:
        return self.controller.own_process_groups()

    def close_all(self) -> None:
        return self.controller.close_all()

    def new_engine(self, client_name: str, workspace: str | None = None):
        return self.lane_manager.new_engine(client_name, workspace)

    def view_lane(self, profile, ids):
        return self.lane_manager.view_lane(profile, ids)

    def refresh_build_player(self, lane: Lane, engine, receipt) -> dict:
        return self.lane_manager.refresh_build_player(lane, engine, receipt)

    def refresh_player(self, lane: Lane, engine) -> dict:
        return self.lane_manager.refresh_player(lane, engine)

    def ensure_engine(self, lane: Lane, **kwargs):
        return self.lane_manager.ensure_engine(lane, **kwargs)

    def close_lane_engine(self, lane: Lane, reason: str) -> None:
        return self.lane_manager.close_lane_engine(lane, reason)

    def _release_root(self, lane: Lane) -> None:
        return self.lane_manager.release_root(lane)

    def _forget_selection(self, lane: Lane) -> None:
        return self.lane_manager.forget_selection(lane)

    def _sync_selection(self, lane: Lane) -> None:
        return self.lane_manager.sync_selection(lane)

    def _apply_selection(self, lane: Lane, data: dict) -> None:
        return self.lane_manager.apply_selection(lane, data)

    def holds_writer(self, lane: Lane) -> bool:
        return self.lane_manager.holds_writer(lane)

    def acquire_writer(self, lane: Lane) -> None:
        return self.lane_manager.acquire_writer(lane)

    def _selection_target(self, lane: Lane, tool: str, arguments: dict) -> str | None:
        return self.selection.selection_target(lane, tool, arguments)

    def resolve_explicit_descriptor(self, lane: Lane, arguments: dict) -> str:
        return self.selection.resolve_explicit_descriptor(lane, arguments)

    def guard_selection(self, owner: tuple[str, str], lane: Lane, tool: str, arguments: dict) -> None:
        return self.selection.guard_selection(owner, lane, tool, arguments)

    def ownership_refusal(self, lane: Lane, snapshot: dict | None = None):
        return self.selection.ownership_refusal(lane, snapshot)

    def guard_ownership(self, lane: Lane, arguments: dict) -> None:
        return self.selection.guard_ownership(lane, arguments)

    def confirm_selection(self, lane: Lane) -> None:
        return self.selection.confirm_selection(lane)

    def select_bound_game(self, lane: Lane, engine) -> None:
        return self.selection.select_bound_game(lane, engine)

    def install_running(self) -> bool:
        return self.installer.install_running()

    def install_worker_left(self) -> bool:
        return self.installer.install_worker_left()

    def install_busy(self) -> bool:
        return self.installer.install_busy()

    def close_install_worker(self) -> None:
        return self.installer.close_install_worker()

    def verification_guard(self):
        return self.installer.verification_guard()

    def first_run_install(self, request: dict) -> dict:
        return self.installer.first_run_install(request)

    def start_install(self, *, admit_until: float | None = None, first_run: dict | None = None) -> dict:
        return self.installer.start_install(admit_until=admit_until, first_run=first_run)

    def cancel_install(self, run_id: str | None) -> dict:
        return self.installer.cancel_install(run_id)

    def install_status(self) -> dict:
        return self.installer.install_status()

    def admit(self, request: dict) -> bool:
        return self.lifecycle.admit(request)

    def answered(self, response: dict, delivered: bool) -> None:
        return self.lifecycle.answered(response, delivered)

    def shutdown(self, force: bool) -> dict:
        return self.lifecycle.shutdown(force)

    def retire(self) -> dict:
        return self.lifecycle.retire()

    def _retirement_waits(self):
        return self.lifecycle.retirement_waits()

    def restart_message(self) -> str:
        return self.lifecycle.restart_message()

    def game_hold(self, request: dict) -> dict:
        return self.holds.game_hold(request)

    def _take_hold(self, root: str, *, seconds: float = 600) -> None:
        return self.holds.take_hold(root, seconds=seconds)

    def _release_hold(self, root: str) -> None:
        return self.holds.release_hold(root)

    def refuse_held(self, lane: Lane, target: str | None) -> None:
        return self.holds.refuse_held(lane, target)

    def _live_holds(self) -> dict:
        return self.holds.live_holds()

    def rom_only_root(self, lane: Lane) -> str | None:
        return self.installed.rom_only_root(lane)

    def rom_only_allows(self, tool: str) -> bool:
        return self.installed.rom_only_allows(tool)

    def guard_installed(self, lane: Lane, tool: str, kind: str, arguments: dict) -> None:
        return self.installed.guard_installed(lane, tool, kind, arguments)

    def test_build(self, request: dict) -> dict:
        return self.installed.test_build(request)

    def page_flash_init(self, device_dir: Path) -> None:
        return self.device_flash.init(device_dir)

    def page_flash_busy(self) -> bool:
        return self.device_flash.busy()

    def flashing(self, root: str) -> bool:
        return self.device_flash.flashing(root)

    def page_housekeeping(self) -> None:
        return self.device_flash.housekeeping()

    def close_page_worker(self) -> None:
        return self.device_flash.close_worker()

    def page_flash(self, request: dict) -> dict:
        return self.device_flash.handle(request)

    def _flash(self, request: dict) -> dict:
        return self.device_flash.flash(request)

    def _end_session(self, session: dict) -> None:
        return self.device_flash.end_session(session)

    def note_device_call(self, lane: Lane, tool: str, arguments: dict, result: dict, dispatched: float) -> None:
        return self.device_flash.receipts.note_device_call(lane, tool, arguments, result, dispatched)
