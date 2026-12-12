"""A conversation's lane in the broker: its engine worker, its project selection and writer lease."""

from __future__ import annotations

import collections
import hashlib
import json
import os
import threading
import time
from collections.abc import Callable
from pathlib import Path

from .. import catalog, toolchain
from ..system import node_discovery, paths
from .engine import EngineError, EngineProcess, sanitized_environment

DEFAULT_CALL_TIMEOUT = 900.0
# A recording started by a call runs for its duration (the engine's default when none is given), then takes up to the
# engine's 30 s to save.
RECORDING_DEFAULT = 180.0
RECORDING_SAVE = 30.0
# Arguments that name a file an engine call writes; checked against the games inside this chat's game (guard_ownership).
WRITE_PATH_KEYS = ("outputPath", "assetPath", "atlasPath", "recipePath", "backgroundPath", "recordingPath")


def canonical_hash(value) -> str:
    return hashlib.sha256(json.dumps(value, sort_keys=True, separators=(",", ":")).encode()).hexdigest()


def canonical_descriptor(root: str | None, descriptor: str) -> str | None:
    """Resolve a descriptor whose real file still belongs to the expected project root."""
    try:
        resolved = os.path.realpath(descriptor, strict=True)
    except (OSError, ValueError):
        return None
    if (
        os.path.dirname(resolved) == root
        and os.path.isfile(resolved)
        and catalog.descriptors.is_project_file(Path(resolved))
    ):
        return resolved
    return None


def take_build_meta(result: dict) -> tuple[dict | None, str | None]:
    """What a ``rom_build`` result carries for the library alone, taken out of its ``_meta``: the direct player's
    receipt and the digest of the sources a C build compiled."""
    meta = result.get("_meta")
    if not isinstance(meta, dict):
        return None, None
    receipt = meta.pop(catalog.DIRECT_PLAYER_RECEIPT, None)
    sources = meta.pop(catalog.BUILD_SOURCES, None)
    if not meta:
        del result["_meta"]
    return receipt, sources if isinstance(sources, str) else None


def confirmed_selection(result: dict | None, root: str | None, descriptor: str | None) -> dict | None:
    selected = result.get("structuredContent") if isinstance(result, dict) and not result.get("isError") else None
    if (
        root
        and descriptor
        and isinstance(selected, dict)
        and selected.get("success") is not False
        and selected.get("projectRoot") == root
        and selected.get("projectPath") == descriptor
    ):
        return selected
    return None


class Denied(Exception):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


class Lane:
    def __init__(self, owner: tuple[str, str]):
        self.owner = owner
        self.key = hashlib.sha256("\0".join(owner).encode()).hexdigest()[:16]
        self.start_lock = threading.RLock()  # explicit project selection holds it through startup and selection
        self.engine: EngineProcess | None = None
        self.generation = 0
        self.selected_root: str | None = None
        self.selected_project_path: str | None = None
        self.selection_pending = False  # an unselected diagnostic worker can coexist with a saved descriptor
        # A game installed without its source: the folder its worker must have as its workspace (set per call), and
        # the one the running worker was started with.
        self.rom_workspace: str | None = None
        self.engine_workspace: str | None = None
        self.sessions_seen: list[str] = []
        self.child_leases: dict[str, str] = {}
        self.inflight = 0
        self.diagnostics_inflight = 0
        self.inflight_writes = 0
        self.last_used = time.monotonic()
        self.last_write = 0.0
        self.recording_until = 0.0  # monotonic: a recording a call started may run and save until then
        self.pending_notice: str | None = None
        # What `activity` reports. Memory only: it describes this worker's life, nothing more.
        self.activity: collections.deque = collections.deque(maxlen=80)
        self.current_tool: str | None = None
        self.last_frame: dict | None = None
        self.last_build: dict | None = None
        self.preview_url: str | None = None
        # Told about every finished call (the broker records the game library through it).
        self.observer: Callable[..., None] | None = None

    def note_surface(self, tool: str, arguments: dict) -> None:
        """Keep a recording started by a preview or capture call protected until it can finish and save."""
        if tool == "web_preview_close":
            self.recording_until = 0.0
            return
        if tool not in ("web_preview", "device_capture"):
            return
        action = arguments.get("action")
        if action == "start_recording":
            asked = arguments.get("recordingDurationMs" if tool == "web_preview" else "durationMs")
            seconds = asked / 1000 if isinstance(asked, (int, float)) and asked > 0 else RECORDING_DEFAULT
            self.recording_until = max(self.recording_until, time.monotonic() + seconds + RECORDING_SAVE)
        elif action in ("stop_recording", "close"):
            self.recording_until = 0.0

    def remember(
        self,
        tool: str,
        kind: str,
        result: dict,
        seconds: float,
        arguments: dict | None = None,
        sources_before: str | None = None,
        direct_receipt: dict | None = None,
        build_sources: str | None = None,
    ) -> None:
        """Keep a short, display-only record of one finished call; the observer also gets ``sources_before`` (a
        build's source digest from before it started) and ``build_sources`` (the digest a C build reported)."""
        structured = result.get("structuredContent")
        structured = structured if isinstance(structured, dict) else {}
        failed = bool(result.get("isError")) or structured.get("success") is False
        now = time.time()
        entry = {"t": now, "tool": tool, "kind": kind, "ok": not failed, "seconds": round(seconds, 2)}
        for key in ("frame", "frames", "name"):
            if isinstance(structured.get(key), (int, str)):
                entry[key] = structured[key]
        if failed:
            message = structured.get("error") or next(
                (b.get("text") for b in result.get("content") or [] if b.get("type") == "text"), ""
            )
            entry["error"] = str(message)[:240]
        self.activity.append(entry)
        images = [b for b in result.get("content") or [] if b.get("type") == "image" and b.get("data")]
        if images:
            # A scaled contact sheet can be too large to keep: the frame moves on without a picture rather than
            # showing the previous one as current.
            image = images[-1]
            self.last_frame = {
                "t": now,
                "tool": tool,
                "frame": structured.get("frame"),
                "mimeType": image.get("mimeType") or "image/png",
                "data": image["data"] if len(image["data"]) < 400_000 else None,
            }
        if tool == "rom_build":
            rom = structured.get("romPath") or structured.get("outputPath")
            self.last_build = {
                "t": now,
                "ok": not failed,
                "seconds": round(seconds, 1),
                "rom": rom if isinstance(rom, str) else None,
                "sha256": structured.get("romSha256") or structured.get("sha256"),
                "error": entry.get("error"),
            }
        if tool == "web_preview" and not failed and isinstance(structured.get("url"), str):
            self.preview_url = structured["url"]
        elif tool == "web_preview_close" and not failed and structured.get("closed") is not False:
            self.preview_url = None
        if self.observer is not None:
            try:
                self.observer(
                    self, tool, arguments or {}, structured, failed, sources_before, direct_receipt, build_sources
                )
            except Exception:  # the library is bookkeeping; it must never fail a call
                pass


def _chosen_engine(node: str) -> tuple[dict, tuple[int, ...]]:
    """Lease the verified runtime and, if present, its CLI until the worker inherits both."""
    for _ in range(2):
        selection = toolchain.select_engine(node if node_discovery.node_usable(node) else None)
        if not selection["check"].get("verified") or not selection["prepared"]:
            raise Denied(
                "ENGINE_NOT_VERIFIED",
                "The bundled engine does not match its recorded manifest: "
                + (selection["check"].get("detail") or "unknown difference")
                + ". Reinstall the plugin.",
            )
        leases = []
        try:
            leases.append(toolchain.hold_copy(selection["root"]))
            if selection.get("cli"):
                leases.append(toolchain.hold_copy(selection["cli"]))
            return selection, tuple(leases)
        except BaseException as error:
            for descriptor in leases:
                os.close(descriptor)
            if not isinstance(error, FileNotFoundError):
                raise
            # Removal won the race. Choose again, including verification.
    raise Denied("ENGINE_COPY_GONE", "hermretro's engine copy was removed while a game was starting. Try again.")


class LaneManager:
    """Manages per-conversation engine workers, selection restoration, and writer leases for the Broker."""

    def __init__(self, broker, *, writer_handoff_idle: float = 45):
        self.broker = broker
        self.lock = threading.RLock()
        self.by_owner: dict[tuple[str, str], Lane] = {}
        self.writer_leases: dict[str, tuple[str, str]] = {}
        self.writer_handoff_idle = writer_handoff_idle

    def lane_for(self, owner: tuple[str, str], create: bool) -> Lane | None:
        with self.lock:
            lane = self.by_owner.get(owner)
            if lane is None and create:
                lane = self.by_owner[owner] = Lane(owner)
                lane.observer = self.broker.record_game
                lane.pending_notice = self.broker.lifecycle.notices.get(lane.key)
            return lane

    def lane_info(self, lane: Lane) -> dict:
        return {
            "owner_key": lane.key,
            "engine_pid": lane.engine.pid if lane.engine else None,
            "engine_generation": lane.generation,
            "selected_root": lane.selected_root,
            "writer": self.holds_writer(lane),
            "sessions_seen": list(lane.sessions_seen),
        }

    def new_engine(self, client_name: str, workspace: str | None = None) -> EngineProcess:
        broker = self.broker
        if not node_discovery.node_usable(broker.node):
            # A client replaces an idle broker in this state; this one stays for the games it still runs.
            raise Denied(
                "NODE_MISSING",
                f"The Node.js hermretro's game tools started with ({broker.node}) is no longer installed. Finish or "
                "close the chats that are running games: the game tools restart with the current Node.js once "
                "no game is running, then try again.",
            )
        selection, leases = _chosen_engine(broker.node)
        try:
            runtime = {toolchain.COPY_LEASE_VARIABLE: str(leases[0])}
            if selection.get("cli"):
                runtime["HERMRETRO_CHROMATIC_CLI_DIR"] = str(selection["cli"] / toolchain.provision.CLI_DIR)
                runtime["HERMRETRO_CLI_LEASE_FD"] = str(leases[1])
            engine = EngineProcess(
                selection["root"],
                node=broker.node,
                client_name=client_name,
                env=sanitized_environment(
                    {
                        "PATH": os.pathsep.join([str(Path(broker.node).parent), os.environ.get("PATH", "")]),
                        "GB_STUDIO_SETUP_ROOT": str(paths.setup_root()),
                        # A game installed without its source: its folder is the worker's whole authorization.
                        **({"GB_STUDIO_WORKSPACE_ROOT": workspace} if workspace else {}),
                        # The launcher passes the lease on to the server it starts (engine/scripts/start-mcp.mjs).
                        **runtime,
                    }
                ),
                keep_fds=leases,
            )
            engine.start()
        finally:
            for descriptor in leases:
                os.close(descriptor)  # the worker holds its own
        return engine

    def view_lane(self, profile, ids) -> tuple[Lane | None, str | None]:
        """The lane a desktop pane should show: the chat's own, or none. Never another chat's: its game, frame and
        build belong to that chat."""
        ids = {value for value in ids or [] if isinstance(value, str) and value}
        with self.lock:
            mine = [lane for lane in self.by_owner.values() if lane.owner[0] == profile]
        lane = next((l for l in mine if l.owner[1] in ids or ids.intersection(l.sessions_seen)), None)
        return (lane, "chat") if lane is not None else (None, None)

    @staticmethod
    def _open_preview(engine: EngineProcess) -> tuple[dict | None, str | None]:
        try:
            preview = engine.call_tool("web_preview", {}, timeout=DEFAULT_CALL_TIMEOUT)
        except EngineError as error:
            return None, str(error)[:240]
        structured = preview.get("structuredContent")
        structured = structured if isinstance(structured, dict) else {}
        if preview.get("isError") or structured.get("success") is False or not isinstance(structured.get("url"), str):
            return None, str(structured.get("error") or "The playable copy could not be built.")[:240]
        return preview, None

    def refresh_build_player(self, lane: Lane, engine: EngineProcess, receipt) -> dict:
        broker = self.broker
        if receipt and lane.selected_root:
            root = Path(lane.selected_root)
            try:
                entry = broker.games.entry_for(str(root)) or {}
                build = entry.get("lastBuild") or {}
                if build.get("directPlayer") == receipt and catalog.direct_play.playable(root, build):
                    broker.trace(event="player_direct", owner_key=lane.key)
                    return {"ready": True, "mode": "direct"}
            except OSError:
                pass  # a missing or unreadable receipt keeps the ordinary web export
        return self.refresh_player(lane, engine)

    def refresh_player(self, lane: Lane, engine: EngineProcess) -> dict:
        """After a successful project build, rebuild the playable browser copy so the player the
        user is watching can show this build.

        The engine replaces a running preview only when every open player tab acknowledges. When
        one does not, the engine keeps the old preview, still bound to the previous build, although
        the files behind it are already new: that player can no longer install to a Chromatic, and
        every later attempt fails the same way. So a failed replacement is followed by one clean
        close and reopen; if that fails too, the result says the player is stale."""
        broker = self.broker
        previous = lane.preview_url
        started = time.time()
        preview, error = self._open_preview(engine)
        if error is not None and previous is not None:
            broker.trace(event="player_refresh_failed", owner_key=lane.key, error=error[:200])
            try:
                closed = engine.call_tool("web_preview_close", {}, timeout=120)
                closed_ok = (
                    not closed.get("isError")
                    and (closed.get("structuredContent") or {}).get("success") is not False
                    and (closed.get("structuredContent") or {}).get("closed") is not False
                )
            except EngineError:
                closed_ok = False
            if closed_ok:
                preview, error = self._open_preview(engine)
        if error is not None:
            broker.trace(event="player_refresh_failed", owner_key=lane.key, error=error[:200], final=True)
            return {"ready": False, "error": error, "stale": previous is not None}
        lane.remember("web_preview", "runtime", preview, time.time() - started)
        url = preview["structuredContent"]["url"]
        moved = previous is not None and url != previous
        broker.trace(
            event="player_refreshed",
            owner_key=lane.key,
            first=previous is None,
            moved=moved,
            seconds=round(time.time() - started, 2),
        )
        if lane.selected_root:
            root = Path(lane.selected_root)
            recorded = None
            if preview["structuredContent"].get("compilerOwnRom") is True:
                try:
                    recorded = (broker.games.entry_for(str(root)) or {}).get("lastWebExport")
                except OSError:
                    pass
            if not catalog.freshness.plays_game_rom(root, recorded):
                broker.trace(event="player_plays_another_rom", owner_key=lane.key)
                return {"ready": False, "error": "The playable copy was made, but it does not play this build's ROM."}
        return {"ready": True, "url": url, "first": previous is None, "moved": moved}

    def ensure_engine(
        self,
        lane: Lane,
        *,
        select_bound: bool = False,
        explicit_selection: bool = False,
        allow_unselected: bool = False,
    ) -> EngineProcess:
        broker = self.broker
        with lane.start_lock:
            with self.lock:
                if self.by_owner.get(lane.owner) is not lane:
                    raise Denied("NO_LANE", "This conversation's worker was closed. Try the call again.")
                diagnostics_inflight = lane.diagnostics_inflight
            if lane.engine is not None and lane.engine.alive() and lane.engine_workspace == lane.rom_workspace:
                if (
                    lane.selection_pending
                    and not allow_unselected
                    and (diagnostics_inflight or lane.engine.unconfirmed())
                ):
                    raise Denied("BUSY", "Wait for the diagnostic call to finish before reopening the project.")
                if not lane.selection_pending or allow_unselected:
                    if select_bound and not lane.selection_pending:
                        broker.selection.select_bound_game(lane, lane.engine)
                    return lane.engine
            restarted = lane.engine is not None and lane.engine_workspace == lane.rom_workspace
            if lane.engine is not None:
                lane.engine.close(grace=1.0)  # reap anything the dead worker left behind, or one with another workspace
            if lane.engine is not None and not restarted:  # the new worker opens nothing the old one had
                self.forget_selection(lane)
            engine = self._start_lane_engine(lane)
            try:
                if (
                    restarted
                    and lane.selected_project_path
                    and not explicit_selection
                    and not (allow_unselected and lane.selection_pending)
                ):
                    try:
                        self._restore_selection(lane, engine, lane.selected_project_path)
                    except Denied:
                        lane.selection_pending = True
                        if not allow_unselected:
                            raise
                        engine.close()
                        engine = self._start_lane_engine(lane)
                if select_bound and not lane.selection_pending:
                    broker.selection.select_bound_game(lane, engine)
            except Exception:
                if engine.alive():
                    engine.close()
                raise
            lane.engine = engine
            return engine

    def _start_lane_engine(self, lane: Lane) -> EngineProcess:
        broker = self.broker
        engine = self.new_engine("chromatic-studio", lane.rom_workspace)
        try:
            live, _pages = engine.list_tools()
            if canonical_hash(live) != broker.pinned_hash:
                raise Denied("ENGINE_PIN_MISMATCH", "Live engine contracts differ from the pinned baseline.")
        except Exception:
            engine.close()
            raise
        lane.engine_workspace = lane.rom_workspace
        lane.generation += 1
        lane.recording_until = 0.0
        lane.preview_url = None
        broker.trace(
            event="worker_started",
            owner_key=lane.key,
            engine_pid=engine.pid,
            engine_generation=lane.generation,
            ready_seconds=round(engine.ready_seconds or 0, 3),
        )
        return engine

    def _restore_selection(self, lane: Lane, engine: EngineProcess, descriptor: str) -> None:
        broker = self.broker
        try:
            owned = broker.selection.ownership_refusal(lane) is None
        except Exception:
            raise Denied(
                "PROJECT_RESELECT_FAILED", "The worker could not verify project ownership. Try again."
            ) from None
        if owned:
            root = lane.selected_root
            if canonical_descriptor(root, descriptor) != descriptor:
                raise Denied(
                    "PROJECT_RESELECT_REQUIRED",
                    "The previous project file is unavailable. Use chromatic_project_select with the exact project file.",
                )
            try:
                result = engine.call_tool("project_select", {"projectPath": descriptor}, timeout=120)
            except (EngineError, OSError):
                result = None
            if confirmed_selection(result, root, descriptor) is None:
                raise Denied(
                    "PROJECT_RESELECT_FAILED",
                    "The worker could not verify the previous project. Try again or use chromatic_project_select.",
                )
        else:
            self.forget_selection(lane)
        lane.selection_pending = False
        notice = (
            "The engine worker for this conversation was restarted. "
            + ("The project selection was restored. " if owned else "The project is no longer selected. ")
            + "Any running emulator, browser preview and held buttons were reset; start them again if needed."
        )
        lane.pending_notice = f"{lane.pending_notice} {notice}" if lane.pending_notice else notice
        broker.trace(event="worker_reselected", owner_key=lane.key, restored=owned)

    def close_lane_engine(self, lane: Lane, reason: str) -> None:
        """Close the worker with start_lock held. Keep its selection for restart unless the caller clears it."""
        engine = lane.engine
        if engine is not None:
            engine.close()
            self.broker.trace(event="worker_closed", owner_key=lane.key, reason=reason)

    def release_root(self, lane: Lane) -> None:
        with self.lock:
            if lane.selected_root and self.writer_leases.get(lane.selected_root) == lane.owner:
                del self.writer_leases[lane.selected_root]

    def forget_selection(self, lane: Lane) -> None:
        self.release_root(lane)
        lane.selected_root = lane.selected_project_path = None
        lane.selection_pending = False

    def sync_selection(self, lane: Lane) -> None:
        status = lane.engine.call_tool("session_status", {}, timeout=60)
        self.apply_selection(lane, status.get("structuredContent") or {})

    def apply_selection(self, lane: Lane, data: dict) -> None:
        root = os.path.realpath(data["projectRoot"]) if data.get("projectRoot") else None
        with self.lock:
            if root != lane.selected_root:
                self.release_root(lane)
                lane.selected_root = root
            lane.selected_project_path = data.get("projectPath") if root else None
            lane.selection_pending = False
            if root:
                self.writer_leases.setdefault(root, lane.owner)

    def holds_writer(self, lane: Lane) -> bool:
        with self.lock:
            return bool(lane.selected_root) and self.writer_leases.get(lane.selected_root) == lane.owner

    def acquire_writer(self, lane: Lane) -> None:
        """Give this lane the writer lease, or refuse while another conversation is actively writing.

        A holder that has no write in flight and has been quiet for the handoff interval yields.
        The engine's own revision checks remain the second guard against stale writes."""
        broker = self.broker
        with self.lock:
            root = lane.selected_root
            if not root:
                return  # the engine reports "no project selected" itself
            holder_owner = self.writer_leases.get(root)
            if holder_owner in (None, lane.owner):
                self.writer_leases[root] = lane.owner
                # Count the write as begun here, under the same lock that decides handoffs: the
                # in-flight counter is only raised later, and a quiet holder must not lose the lease
                # in between.
                lane.last_write = time.monotonic()
                return
            holder = self.by_owner.get(holder_owner)
            quiet = holder is None or (
                holder.inflight_writes == 0 and time.monotonic() - holder.last_write >= self.writer_handoff_idle
            )
            if quiet:
                self.writer_leases[root] = lane.owner
                lane.last_write = time.monotonic()
                broker.trace(
                    event="writer_handoff",
                    root_hash=hashlib.sha256(root.encode()).hexdigest()[:12],
                    to_owner=lane.key,
                    from_owner=holder.key if holder else None,
                )
                return
        raise Denied(
            "PROJECT_WRITER_BUSY",
            "Another conversation is editing or building this project right now. Wait for it to "
            "finish, or continue the work in that conversation. Nothing was changed.",
        )
