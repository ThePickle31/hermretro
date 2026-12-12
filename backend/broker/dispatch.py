"""Tool-call classification, argument guarding, and engine dispatch for the Broker."""

from __future__ import annotations

import os
import sys
import time
from pathlib import Path

from .. import catalog, toolchain
from . import leases
from .engine import EngineError
from .lane import DEFAULT_CALL_TIMEOUT, Denied, Lane, confirmed_selection, take_build_meta
from .operations_file import scene_apply_arguments

HARDWARE = frozenset({"device", "setup", "flash", "play", "device_capture"})
PREPARE = frozenset({"toolchain_prepare"})
PROJECT_DIAGNOSTICS = frozenset({"session_status", "toolchain_doctor", "toolchain_prepare"})
SELECTORS = catalog.games.SELECTORS
PARENT_ONLY = frozenset({"emulator_close", "web_preview_close"}) | SELECTORS | PREPARE | HARDWARE
RUNTIME_PREFIXES = ("emulator_", "web_preview")


def selects_project(tool: str, arguments: dict) -> bool:
    """Whether a successful call changed which project the worker has selected. The create tools
    return the new project's root either way, but only select it when asked to."""
    return tool == "project_select" or (tool in SELECTORS and arguments.get("select") is True)


def game_rom_arguments(root: str, arguments: dict) -> dict:
    """A project build writes the game's one ROM (``catalog.project.canonical_rom``) from the game's own project file (its
    ``.gbsproj`` or ``gbdk.json``): its ``outputPath`` is set here, and a build naming another ROM or another project
    file is refused, so ``build/`` never collects ROMs nobody knows to be the game."""
    rom = catalog.project.canonical_rom(Path(root))
    if "sourcePath" in arguments:
        return standalone_rom_arguments(root, arguments)
    descriptor = catalog.game_project_file(Path(root))
    for key, wanted, retry in (
        ("outputPath", Path(root, rom), f"Every build of a hermretro game writes its one ROM, {rom}."),
        ("projectPath", descriptor, "A hermretro game builds only from its own project file."),
    ):
        asked = arguments.get(key)
        if asked is not None and (wanted is None or not _same_path(Path(root), asked, wanted)):
            raise Denied("ROM_PATH", f"{retry} Call chromatic_rom_build again without {key}.")
    return {**arguments, "outputPath": rom}


def standalone_rom_arguments(root: str, arguments: dict) -> dict:
    """A standalone C build (``sourcePath``) may write any ROM but the game's own: its output, as given or the
    engine's default (``build/<source name>.gb``, ``.gbc`` for a colour build), must not be ``build/game.gb[c]``."""
    stem = Path(str(arguments["sourcePath"])).stem
    default = f"build/{stem}.{'gbc' if arguments.get('colorMode') in ('gbc', 'gbc-only') else 'gb'}"
    output = arguments.get("outputPath", default)
    if any(_same_path(Path(root), output, Path(root, catalog.project.ROM_STEM + suffix)) for suffix in (".gb", ".gbc")):
        raise Denied(
            "ROM_PATH",
            f"{catalog.project.ROM_STEM}.gb and .gbc are the game's ROM. Give the standalone C build another outputPath.",
        )
    return arguments


def _same_path(root: Path, asked, wanted: Path) -> bool:
    """Whether ``asked`` (relative to ``root``, or absolute) names ``wanted``; letter case aside on macOS, whose
    volumes ignore it."""
    try:
        first, second = str(Path(root, asked).resolve()), str(wanted.resolve())
    except (TypeError, ValueError, OSError):
        return False
    return first == second or (sys.platform == "darwin" and first.lower() == second.lower())


class CallDispatcher:
    """Admits and executes one tool call through the Broker's lane, selection, hold, and device guards."""

    def __init__(self, broker):
        self.broker = broker

    def call(self, request: dict) -> dict:
        """Run one admitted call (BrokerLifecycle.admit)."""
        broker = self.broker
        owner = broker.owner_of(request)
        tool = request.get("tool")
        arguments = request.get("arguments") or {}
        origin = request.get("origin") or {}
        policy = request.get("policy") or {}
        if not isinstance(tool, str) or tool not in broker.tools:
            raise Denied("UNKNOWN_TOOL", f"'{tool}' is not in the pinned contract inventory.")
        if not isinstance(arguments, dict):
            raise Denied("INVALID_ARGUMENTS", "Tool arguments must be an object.")
        kind = broker.classify(tool)
        delegated = bool(origin.get("delegated"))
        if kind == "prepare" and broker.installer.install_worker_left():
            raise Denied(
                "WORKER_STILL_RUNNING",
                "The page's last toolchain installer did not confirm it stopped. Quit and reopen Hermes, then "
                "check the tools again; do not start another setup until then.",
            )
        if kind == "hardware" and not policy.get("hardware_enabled"):
            raise Denied(
                "HARDWARE_DISABLED",
                "Chromatic hardware tools are turned off. The user can turn them on in "
                "Settings > Plugins > hermretro (hardware_enabled). Do not retry until they do.",
            )
        with broker.lanes.lock:
            lane = broker.lanes.lane_for(owner, create=not delegated)
            if lane is None:
                raise Denied("NO_PARENT_LANE", "A delegated subagent cannot start Chromatic work for a conversation.")
            if delegated:
                task_id = origin.get("task_id") or origin.get("session_id")
                if tool in PARENT_ONLY:
                    raise Denied(
                        "PARENT_ONLY", f"A delegated subagent may not call {tool}. Do this from the main conversation."
                    )
                if kind != "read" and lane.child_leases.get(str(task_id)) != "write":
                    raise Denied(
                        "LEASE_REQUIRED",
                        "Delegated subagents can inspect a Chromatic project but not "
                        "change it or drive its emulator. Do this from the main conversation.",
                    )
            lane.inflight += 1
            lane.diagnostics_inflight += int(tool in PROJECT_DIAGNOSTICS)
            lane.last_used = time.monotonic()
        try:
            if tool == "session_status":
                with lane.start_lock:
                    return self.call_reserved(lane, tool, arguments, kind, delegated, origin, policy, request)
            if tool != "project_select":
                return self.call_reserved(lane, tool, arguments, kind, delegated, origin, policy, request)
            with lane.start_lock:
                previous_engine, confirmed = lane.engine, False
                try:
                    answer = self.call_reserved(lane, tool, arguments, kind, delegated, origin, policy, request)
                    result = answer.get("result") or {}
                    confirmed = (
                        answer["ok"]
                        and not result.get("isError")
                        and (result.get("structuredContent") or {}).get("success") is not False
                    )
                    return answer
                finally:
                    if (
                        not confirmed
                        and lane.engine is not None
                        and lane.engine is not previous_engine
                        and lane.engine.alive()
                    ):
                        broker.lanes.close_lane_engine(lane, "explicit_selection_unconfirmed")
        finally:
            with broker.lanes.lock:
                lane.inflight -= 1
                lane.diagnostics_inflight -= int(tool in PROJECT_DIAGNOSTICS)
                lane.last_used = time.monotonic()
                broker.controller.game_used(lane, request.get("recordingsLock") is True)
                if lane.inflight == 0:
                    lane.current_tool = None

    def call_reserved(
        self,
        lane: Lane,
        tool: str,
        arguments: dict,
        kind: str,
        delegated: bool,
        origin: dict,
        policy: dict,
        request: dict,
    ) -> dict:
        """Keep the worker reserved through selection, the call, and any automatic player refresh."""
        broker = self.broker
        session_id = origin.get("session_id")
        if isinstance(session_id, str) and session_id and not delegated and session_id not in lane.sessions_seen:
            lane.sessions_seen.append(session_id)
            del lane.sessions_seen[:-16]
        # A game without its source: its folder, checked on every call (delegated ones too) against the chat's binding.
        lane.rom_workspace = broker.installed.rom_only_root(lane)
        expected_descriptor = None
        if tool == "project_select" and lane.selected_root:
            requested = arguments.get("projectPath")
            relative = isinstance(requested, str) and not os.path.isabs(requested.strip())
            if relative or lane.selection_pending or lane.engine is None or not lane.engine.alive():
                expected_descriptor = broker.selection.resolve_explicit_descriptor(lane, arguments)
                arguments = {**arguments, "projectPath": expected_descriptor}
        broker.holds.refuse_held(
            lane, broker.selection.selection_target(lane, tool, arguments) if tool in SELECTORS else None
        )
        if tool in SELECTORS:
            broker.selection.guard_selection(lane.owner, lane, tool, arguments)

        broker.installed.guard_installed(lane, tool, kind, arguments)
        select_bound = not delegated and kind in ("read", "project-write", "runtime")
        engine = broker.lanes.ensure_engine(
            lane,
            select_bound=select_bound,
            explicit_selection=tool == "project_select",
            allow_unselected=tool in PROJECT_DIAGNOSTICS,
        )
        broker.controller.wait_for_prune(lane)
        if select_bound:
            broker.holds.refuse_held(lane, None)  # the game it selects for this conversation may be held
        broker.installed.guard_installed(
            lane, tool, kind, arguments
        )  # again: the game may only now be selected (or reselected)
        if kind in ("project-write", "runtime"):
            broker.selection.guard_ownership(lane, arguments)  # only a game's own conversation changes it or runs it
        if tool == "rom_build" and lane.selected_root:
            arguments = game_rom_arguments(lane.selected_root, arguments)
        if tool == "scene_apply":
            scratch = policy.get("scratch_dir")
            arguments = scene_apply_arguments(
                lane.selected_root, arguments, scratch if isinstance(scratch, str) else None
            )
        writes = kind == "project-write"
        if writes:
            broker.lanes.acquire_writer(lane)
        guard = (
            broker.device_flash.hardware_lock
            if kind == "hardware"
            else broker.installer.prepare_lock
            if kind == "prepare"
            else None
        )
        if guard is not None and not guard.acquire(blocking=False):
            raise Denied(
                "OPERATION_IN_PROGRESS",
                "Another hardware or setup operation is already running on this machine. Wait for it "
                "to finish and check its original status; do not start a replacement.",
            )
        base = dict(
            owner_key=lane.key,
            tool=tool,
            kind=kind,
            engine_pid=engine.pid,
            engine_generation=lane.generation,
            delegated=delegated,
            client_pid=request.get("_client_pid"),
        )
        if kind == "prepare":
            # First install: start from another install's verified download cache when there is one.
            try:
                seeded = toolchain.seed_toolchain_cache()
            except Exception as error:  # reuse is an optimisation; never let it block setup
                seeded = {"seeded": False, "reason": f"{type(error).__name__}: {error}"}
            broker.trace(event="toolchain_cache_seed", **seeded)
        started = time.time()
        with broker.lanes.lock:
            lane.inflight_writes += int(writes)
            if writes:
                lane.last_write = time.monotonic()
        broker.trace(event="dispatch", **base)
        lane.current_tool = tool
        # What a build reads, before it starts: the library pairs the ROM with these sources only if they still
        # are when it ends.
        sources_before = (
            catalog.freshness.source_digest(Path(lane.selected_root))
            if tool == "rom_build" and lane.selected_root
            else None
        )
        try:
            try:
                result = engine.call_tool(
                    tool, arguments, timeout=float(request.get("timeout") or DEFAULT_CALL_TIMEOUT)
                )
                if tool in ("flash", "device"):  # the flash receipts the Games page's Install dialog reads
                    broker.device_flash.receipts.note_device_call(lane, tool, arguments, result, started)
                game = lane.selected_root or lane.engine_workspace
                if leases.is_lease_conflict(result) and game:
                    # The engine refused before starting anything. If the lease's owner is provably
                    # gone (killed without releasing it), clear it and run the call once more.
                    reclaimed = leases.reclaim_stale(game, broker.controller.own_process_groups())
                    broker.trace(event="stale_lease_check", **reclaimed, **base)
                    if reclaimed.get("cleared"):
                        result = engine.call_tool(
                            tool, arguments, timeout=float(request.get("timeout") or DEFAULT_CALL_TIMEOUT)
                        )
                        written = time.strftime("%Y-%m-%d %H:%M", time.localtime(reclaimed["written"]))
                        cleared = (
                            f"An emulator lease left on this game by process {reclaimed['pid']} "
                            f"(written {written}), which no longer exists, was cleared automatically."
                        )
                        lane.pending_notice = f"{lane.pending_notice} {cleared}" if lane.pending_notice else cleared
            except EngineError as error:
                broker.trace(event="outcome_unknown", error=str(error)[:300], **base)
                return {
                    "ok": False,
                    "dispatched": True,
                    "outcome": "unknown",
                    "error": str(error),
                    "engine_alive": engine.alive(),
                }
            selection_succeeded = (
                kind == "select"
                and not result.get("isError")
                and (result.get("structuredContent") or {}).get("success") is not False
            )
            if selection_succeeded and expected_descriptor:
                selected = confirmed_selection(result, os.path.dirname(expected_descriptor), expected_descriptor)
                if selected is None:
                    broker.lanes.close_lane_engine(lane, "explicit_selection_unconfirmed")
                    raise Denied("PROJECT_RESELECT_FAILED", "The worker could not verify the selected project.")
                broker.lanes.apply_selection(lane, selected)
                broker.selection.confirm_selection(lane)
            elif selection_succeeded:
                try:
                    broker.lanes.sync_selection(lane)
                except Exception as error:
                    # The selection itself succeeded. Do not report it as failed, and do not leave
                    # this conversation writing without a lease: take the root from the result.
                    broker.trace(event="selection_sync_failed", error=str(error)[:200], **base)
                    selected = result.get("structuredContent")
                    if selects_project(tool, arguments) and isinstance(selected, dict) and selected.get("projectRoot"):
                        broker.lanes.apply_selection(lane, selected)
            if not result.get("isError") and (result.get("structuredContent") or {}).get("closed") is not False:
                lane.note_surface(tool, arguments)
        finally:
            if guard is not None:
                guard.release()
            with broker.lanes.lock:
                lane.inflight_writes -= int(writes)
                if writes:
                    lane.last_write = time.monotonic()
        live_player = (
            tool == "rom_build"
            and policy.get("live_player")
            and not delegated
            and "sourcePath" not in arguments
            and not (lane.selected_root and catalog.play.plays_in_shell(Path(lane.selected_root)))
            and not result.get("isError")
            and (result.get("structuredContent") or {}).get("success") is not False
        )
        direct_receipt, build_sources = take_build_meta(result) if tool == "rom_build" else (None, None)
        try:
            lane.remember(
                tool,
                kind,
                result,
                time.time() - started,
                arguments,
                sources_before,
                direct_receipt if live_player else None,
                build_sources,
            )
        except Exception as error:  # display bookkeeping must never fail a call
            broker.trace(event="activity_record_failed", error=str(error)[:200])
        if selection_succeeded:
            broker.selection.confirm_selection(
                lane
            )  # the root really opened is this chat's own game (or the library's none)
        player = None
        if live_player:
            player = broker.lanes.refresh_build_player(lane, engine, direct_receipt)
        images = sum(1 for block in result.get("content", []) if block.get("type") == "image")
        broker.trace(
            event="completed",
            seconds=round(time.time() - started, 3),
            is_error=bool(result.get("isError")),
            image_blocks=images,
            **base,
        )
        notice, lane.pending_notice = lane.pending_notice, None
        answer = {
            "ok": True,
            "dispatched": True,
            "result": result,
            "notice": notice,
            "lane": broker.lanes.lane_info(lane),
        }
        if player is not None:
            answer["player"] = player
        return answer
