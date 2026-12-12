"""The one authority for hermretro on this machine: a single elected process per user, so there is exactly one place
that owns engine workers, project writer coordination and hardware admission.

Each trusted owner (Hermes profile + durable conversation) gets a private, lazily started engine worker. The engine
binds a worker to one project root, so a lane is "conversation -> its project worker".

``Broker`` creates one set of collaborators before accepting connections. Each owns the state and locks it uses.
The lane table lock also coordinates request admission, holds and idle pruning.
"""

from __future__ import annotations

import json
import os
import secrets
import threading
import time
from pathlib import Path

from .. import catalog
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
from .lifecycle import BrokerLifecycle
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
        self.games = catalog.Registry(paths.library_dir_for(state_dir))
        self.trace_path = state_dir / "trace.jsonl"
        self.trace_lock = threading.Lock()
        self._compose(paths.device_dir_for(state_dir))
        self.device_flash.recover()

    def _compose(self, device_dir: Path) -> None:
        # The lifecycle and pruning conditions both wait on the lane table lock.
        self.lanes = LaneManager(self, writer_handoff_idle=_env_seconds("HERMRETRO_WRITER_HANDOFF_SECONDS", 45))
        self.lifecycle = BrokerLifecycle(self)
        self.controller = BrokerControl(
            self,
            lane_idle=_env_seconds("HERMRETRO_LANE_IDLE_SECONDS", 5 * 60),
            pressure_idle=_env_seconds("HERMRETRO_LANE_PRESSURE_SECONDS", PRESSURE_IDLE_SECONDS),
            preview_idle=_env_seconds("HERMRETRO_PREVIEW_IDLE_SECONDS", PREVIEW_IDLE_SECONDS),
            broker_idle=_env_seconds("HERMRETRO_BROKER_IDLE_SECONDS", 10 * 60),
        )
        self.installer = ToolchainInstaller(self)
        self.device_flash = PageFlashCoordinator(self, device_dir)
        self.holds = GameHolds(self)
        self.installed = InstalledGameGuard(self)
        self.selection = SelectionGuard(self)
        self.dispatcher = CallDispatcher(self)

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
        if tool not in catalog.games.SELECTORS and tool not in ("rom_build", "web_preview"):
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

    def call(self, request: dict) -> dict:
        return self.dispatcher.call(request)

    def control(self, request: dict) -> dict:
        return self.controller.control(request)
