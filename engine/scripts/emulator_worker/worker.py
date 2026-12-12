"""Core EmulatorWorker runtime, session lifecycle, stepping, checkpoints, replay, and stdio JSON loop."""

from __future__ import annotations

import argparse
import base64
import importlib.metadata
import importlib.resources
import io
import json
import logging
import queue
import signal
import sys
import threading
import time
import uuid
from pathlib import Path
from typing import Any

from . import inspect_hw, media
from .protocol import (
    BUTTONS,
    FRAME_DOTS,
    GB_HZ,
    MAX_CHECKPOINT_LABEL_LENGTH,
    MAX_FRAMES,
    MAX_OUTCOME_REASON_LENGTH,
    MAX_RECORDING_BRANCHES,
    MAX_STATE_BYTES,
    MAX_STEP_INPUTS,
    MAX_STEP_SAMPLES,
    PROTOCOL_VERSION,
    WORKER_SHA256,
    NativeFrameAccountingError,
    RecordingLimitError,
    RequestValidationError,
    SessionCancelled,
    bounded_integer,
    bounded_recording_metadata,
    digest,
    encoded,
    host_clock_rtc,
    native_accounting_error,
    recording_limits,
    rgba_digest,
    unstamped_rom_digest,
    utf16_length,
    utf16_prefix,
)
from .recording import (
    Recording,
    check_recording_quota,
    read_recording,
)
from .watch import (
    ReplayComparison,
    StepWatch,
    TimelineExecutionError,
    cartridge_cgb,
    create_pyboy,
    png_sample,
)

class EmulatorWorker:
    def __init__(self, project_root: Path, cancel_event: threading.Event | None = None) -> None:
        self.project_root = project_root.resolve(strict=True)
        if not self.project_root.is_dir():
            raise ValueError("The emulator project root must be a directory")

        self.emulator: Any | None = None
        self.rom_path: Path | None = None
        self.cgb = False
        self.frame = 0
        self.active_buttons: set[str] = set()
        self.sampled_buttons: set[str] = set()
        self.controller_dirty = False
        self.rom_bytes: bytes | None = None
        self.rom_sha256: str | None = None
        self.rom_unstamped_sha256: str | None = None
        self.runtime: dict[str, Any] | None = None
        self.recording: Recording | None = None
        self.last_recording_path: Path | None = None
        self.restored_image: Any | None = None
        self.cancel_event = cancel_event or threading.Event()
        self.execution_ns = 0
        self.total_frames = 0

    def require_mutable(self) -> None:
        self.require_emulator()
        if self.recording is not None and self.recording.status != "recording":
            raise RuntimeError("This recording is finalized; restart the ROM before advancing or changing inputs")

    def require_recording(self) -> Recording:
        if self.recording is None:
            raise RuntimeError("No recorded playtest is active; run the ROM with recording: {} first")
        return self.recording

    def clock_snapshot(self) -> dict[str, Any]:
        # No host clock is sampled: this is time spent executing native frames, never a paced-play rate.
        return {"mode": "paused", "clockHz": GB_HZ,
                "dotsPerFrame": FRAME_DOTS, "executionWallTimeMs": self.execution_ns / 1_000_000,
                "gameTimeMs": self.frame * FRAME_DOTS * 1000 / GB_HZ}

    def current_image(self) -> Any:
        return self.restored_image if self.restored_image is not None else self.require_emulator().screen.image

    def record_current(self, reason: str) -> dict[str, Any] | None:
        if self.recording is not None and self.recording.status == "recording":
            return self.recording.record_frame(self.current_image(), reason=reason)
        return None

    def resolve_project_path(self, value: object, *, existing: bool) -> Path:
        if not isinstance(value, str) or not value.strip():
            raise ValueError("A non-empty project-relative or absolute path is required")

        candidate = Path(value).expanduser()
        if not candidate.is_absolute():
            candidate = self.project_root / candidate

        resolved = candidate.resolve(strict=existing)
        if not resolved.is_relative_to(self.project_root):
            raise ValueError("Emulator paths must remain inside the project root")
        return resolved

    def require_emulator(self) -> Any:
        if self.emulator is None:
            raise RuntimeError("No ROM is running; open a ROM before using the emulator")
        return self.emulator

    @staticmethod
    def validate_frames(value: object, *, minimum: int = 1) -> int:
        if isinstance(value, bool) or not isinstance(value, int):
            raise ValueError("Frame counts must be integers")
        if value < minimum or value > MAX_FRAMES:
            raise ValueError(f"Frame counts must be between {minimum} and {MAX_FRAMES}")
        return value

    def advance(self, frames: int, *, initial: bool = False, on_frame: Any = None, until: Any = None) -> None:
        """`on_frame(frame, pixels)` sees each frame with its RGBA SHA-256; True stops after it."""
        if frames == 0:
            return
        self.require_mutable()
        emulator = self.require_emulator()
        recording = self.recording
        if until is None and recording is not None and recording.total_frames + frames > recording.limits["maxFrames"]:
            raise RecordingLimitError("Recording frame limit reached; the attempt was retained")
        start_frame = self.frame
        execution_started_ns = time.monotonic_ns()
        try:
            for _ in range(frames):
                if self.cancel_event.is_set():
                    raise SessionCancelled("The emulator operation was cancelled")
                if recording is not None and self.execution_ns + time.monotonic_ns() - execution_started_ns >= recording.limits["maxWallTimeMs"] * 1_000_000:
                    raise RecordingLimitError("Recording execution wall-time limit reached; the attempt was retained")
                if recording is not None and recording.total_frames >= recording.limits["maxFrames"]:
                    raise RecordingLimitError("Recording frame limit reached; the attempt was retained")
                if recording is not None:
                    # Journal room is reserved before a tick; a full store keeps the timeline, marking gaps.
                    recording.check_budget(2048)
                try:
                    before = getattr(emulator, "frame_count", None)
                    if isinstance(before, bool) or not isinstance(before, int):
                        raise RuntimeError("The native starting frame counter is unavailable")
                    alive = emulator.tick(1, True, False)
                    after = getattr(emulator, "frame_count", None)
                except Exception as error:
                    raise NativeFrameAccountingError(
                        f"The native tick failed without authenticated frame accounting: {error}",
                        start_frame=start_frame, confirmed_frame=self.frame, sampled_buttons=self.sampled_buttons,
                    ) from error
                if isinstance(after, bool) or not isinstance(after, int) or after - before != 1:
                    raise NativeFrameAccountingError(
                        "PyBoy did not authenticate exactly one native frame tick",
                        start_frame=start_frame, confirmed_frame=self.frame, sampled_buttons=self.sampled_buttons,
                    )
                self.frame += after - before
                self.total_frames += after - before
                self.sampled_buttons = set(self.active_buttons)
                self.controller_dirty = False
                self.restored_image = None
                pixels = rgba_digest(self.current_image()) if recording is not None or on_frame is not None else None
                if recording is not None:
                    recording.advanced(self.frame, initial=initial, pixels=pixels)
                    if recording.total_frames % recording.limits["sampleEveryFrames"] == 0:
                        recording.record_frame(self.current_image(), reason="boot-periodic" if initial else "periodic")
                if not alive:
                    raise RuntimeError("The emulator stopped while advancing frames")
                if on_frame is not None and on_frame(self.frame, pixels):
                    break
                if until is not None and until():
                    break
            if recording is not None and not initial:
                recording.record_frame(self.current_image(), reason="step-end")
        finally:
            # Paused time is not execution; it accumulates on success and partial failure, never reset.
            self.execution_ns += time.monotonic_ns() - execution_started_ns

    def state(self) -> dict[str, Any]:
        self.require_emulator()
        image = self.current_image()
        return {
            "romPath": str(self.rom_path),
            "frame": self.frame,
            "width": image.width,
            "height": image.height,
            "activeButtons": sorted(self.active_buttons),
            "sampledButtons": sorted(self.sampled_buttons),
            "cgb": self.cgb,
            "romSha256": self.rom_sha256,
            "runtime": self.runtime,
            "paused": True,
            "clock": self.clock_snapshot(),
            **({"recording": self.recording.snapshot()} if self.recording is not None else {}),
        }

    def open(self, params: dict[str, Any]) -> dict[str, Any]:
        self.boot(self.load(self.session_plan(params)))
        return self.state()

    def session_plan(self, params: dict[str, Any], *, frames: int = 0) -> dict[str, Any]:
        """Check a new session's ROM, boot, hardware and recording without touching the current session."""
        rom_path = self.resolve_project_path(params.get("romPath"), existing=True)
        if not rom_path.is_file() or rom_path.suffix.lower() not in {".gb", ".gbc"}:
            raise ValueError("The ROM must be an existing .gb or .gbc file")

        initial_frames = self.validate_frames(params.get("initialFrames", 120), minimum=0)
        cgb = params.get("cgb")
        if cgb is not None and not isinstance(cgb, bool):
            raise ValueError("The cgb option must be a boolean")

        recording_option = params.get("recording", False)
        limits = recording_limits(recording_option) if recording_option is not False else None
        if limits is not None and initial_frames > limits["maxFrames"]:
            raise ValueError("Initial frames exceed the recording frame limit")
        if limits is not None and initial_frames + frames > limits["maxFrames"]:
            raise ValueError(f"The replay plays {initial_frames + frames} frames, more than the recording's maxFrames "
                             f"({limits['maxFrames']}); raise recording.maxFrames or pass recording:false")
        recording_path = None
        if limits is not None:
            recording_path = self.resolve_project_path(recording_option.get("outputPath", f"artifacts/playtests/session-{uuid.uuid4().hex}"), existing=False)
            if recording_path.exists():
                raise ValueError("A recording output directory must be new; existing attempts are never overwritten")
            check_recording_quota(recording_path.parent, limits["maxBytes"])
        return {"romPath": rom_path, "rom": rom_path.read_bytes(), "initialFrames": initial_frames, "cgb": cgb,
                "soundEmulated": True, "limits": limits, "recordingPath": recording_path, "symbols": params.get("symbols")}

    def build_symbols(self, receipt: object, rom_sha256: str) -> bytes | None:
        """The linker symbols the official build captured with this exact ROM, or None.

        The engine passes the ROM and symbol SHA-256s its build recorded together. A ROM built another way, symbols
        left from an earlier build, or a changed or unreadable file gives none, and the ROM matches only itself."""
        if not isinstance(receipt, dict) or receipt.get("romSha256") != rom_sha256:
            return None
        try:
            symbols = bounded_recording_metadata(self.resolve_project_path(receipt.get("path"), existing=True), 1024 * 1024)
        except (OSError, ValueError, RuntimeError):
            # Before Python 3.13 a strict resolve raises RuntimeError on a symbolic link loop.
            return None
        return symbols if digest(symbols) == receipt.get("sha256") else None

    def load(self, plan: dict[str, Any]) -> int:
        raw, cgb, limits, initial_frames = plan["rom"], plan["cgb"], plan["limits"], plan["initialFrames"]
        rom_sha256 = digest(raw)
        self.stop()
        if self.cancel_event.is_set():
            raise SessionCancelled("The emulator open request was cancelled")

        # Every session is an isolated clean boot: a file-like cartridge never finds adjacent battery RAM or RTC files.
        self.emulator = create_pyboy(raw, cgb, plan["soundEmulated"])
        self.emulator.set_emulation_speed(0)
        self.rom_path = plan["romPath"]
        self.rom_bytes = raw
        self.rom_sha256 = rom_sha256
        symbols = self.build_symbols(plan["symbols"], rom_sha256)
        self.rom_unstamped_sha256 = unstamped_rom_digest(raw, symbols) if symbols is not None else None
        self.runtime = {"name": "PyBoy", "version": importlib.metadata.version("pyboy"),
                        "protocolVersion": PROTOCOL_VERSION, "workerSha256": WORKER_SHA256,
                        "soundEmulated": plan["soundEmulated"]}
        self.cgb = cgb if cgb is not None else cartridge_cgb(raw)
        self.frame = 0
        self.total_frames = 0
        self.active_buttons.clear()
        self.sampled_buttons.clear()
        self.controller_dirty = False
        self.restored_image = None
        self.execution_ns = 0
        self.recording = None
        if limits is not None:
            rtc = host_clock_rtc(raw)
            self.recording = Recording(plan["recordingPath"], limits=limits,
                                       rom={"sha256": rom_sha256, "cgb": self.cgb, "cartridgeType": raw[0x147] if len(raw) > 0x147 else None,
                                            **({"unstampedSha256": self.rom_unstamped_sha256} if self.rom_unstamped_sha256 else {}),
                                            "deterministicReplaySupported": not rtc,
                                            "knownNondeterminism": ["host-clock-rtc"] if rtc else []}, runtime=self.runtime,
                                       initial_frames=initial_frames, resolve_path=self.resolve_project_path)
            self.last_recording_path = plan["recordingPath"]
            self.record_current("boot")
        return initial_frames

    def boot(self, frames: int) -> None:
        self.advance(frames - self.frame, initial=self.recording is not None)
        if self.recording is not None:
            self.recording.boot_complete()
            self.record_current("boot-complete")

    def replay(self, params: dict[str, Any]) -> dict[str, Any]:
        if not isinstance(params, dict) or not {"romPath", "recordingPath"} <= set(params) or set(params) - {
                "romPath", "recordingPath", "sessionId", "branchId", "toActionIndex", "onDivergence", "recording",
                "symbols"}:
            raise RequestValidationError("Replay requires romPath and recordingPath, with optional sessionId, "
                                         "branchId, toActionIndex, onDivergence, recording and symbols")
        on_divergence = params.get("onDivergence", "stop")
        if on_divergence not in {"stop", "continue"}:
            raise RequestValidationError("onDivergence must be stop or continue")
        recording = params.get("recording", False)
        if recording is not False and not isinstance(recording, dict):
            raise RequestValidationError("The recording option must be an object or false")
        try:
            # Checked before the current session ends, so a refusal leaves it running.
            source = self.recording_data({"recordingPath": params["recordingPath"]})
            expected = params.get("sessionId")
            if expected is not None and expected != source["sessionId"]:
                raise ValueError(f"recordingPath holds the attempt {source['sessionId']}, not {expected}: that attempt "
                                 "is gone and another was recorded in its folder")
            branch_id = params.get("branchId", source["branchId"])
            branch = source["branchesById"].get(branch_id)
            if branch is None:
                raise ValueError("The requested recording branch does not exist")
            condition = branch["startingCondition"]
            if condition.get("type") != "clean-boot":
                raise ValueError("Only an attempt recorded from a clean boot can be replayed")
            count = len(branch["actions"])
            end = bounded_integer(params.get("toActionIndex", count), "toActionIndex", 0, count)
            restored = branch.get("crossBuildRestore")
            if restored is not None and end > restored["actionIndex"]:
                raise ValueError(
                    f"This attempt goes on from a checkpoint of another build (ROM {restored['romSha256'][:16]}) "
                    f"restored after action {restored['actionIndex']}: its battery RAM holds that build's save "
                    f"signature, which a clean boot of a ROM cannot reproduce. Replay with toActionIndex up to "
                    f"{restored['actionIndex']}, or restore the checkpoint")
            # Copies: loading the ROM finishes an active source recording, which appends to its live branch.
            actions = [dict(action) for action in branch["actions"][:end]]
            comparison = ReplayComparison(branch, end)
            rom = self.resolve_project_path(params["romPath"], existing=True).read_bytes()
            plan = self.session_plan({
                "romPath": params["romPath"], "initialFrames": condition["initialFrames"], "symbols": params.get("symbols"),
                "recording": False if recording is False else {**source["limits"], **recording},
                # The cartridge default unless the attempt chose other hardware, as its own boot did.
                **({} if condition["cgb"] == cartridge_cgb(rom) else {"cgb": condition["cgb"]}),
            }, frames=sum(action["frames"] for action in actions if action["type"] == "step"))
            # The APU as the attempt ran it: recordings without soundEmulated predate it and ran with it off.
            plan["soundEmulated"] = source["runtime"].get("soundEmulated") is True
        except (OSError, ValueError, RuntimeError) as error:
            raise RequestValidationError(str(error)) from error
        # The session this replay ends, so the caller can say so: an attempt still recording is finished by it.
        ended = None
        if self.emulator is not None:
            ended = {"romSha256": self.rom_sha256, "frame": self.frame}
            if self.recording is not None:
                ended["recording"] = {key: value for key, value in self.recording.snapshot().items()
                                      if key in ("recordingPath", "sessionId", "branchId", "status")}
        self.load(plan)
        stop = on_divergence == "stop"

        def compare(index: int) -> Any:
            return lambda frame, pixels: comparison.compare(index, frame, self.current_image(), pixels) and stop

        stopped = comparison.compare(0, 0, self.current_image()) and stop
        if not stopped:
            self.advance(condition["initialFrames"], initial=self.recording is not None, on_frame=compare(0))
            stopped = stop and comparison.divergence is not None
        self.boot(self.frame)
        replayed = 0
        for index, action in enumerate(actions, 1):
            if stopped:
                break
            if action["type"] == "step":
                target = self.frame + action["frames"]
                self.advance(action["frames"], on_frame=compare(index))
                if self.frame == target:
                    replayed = index
            else:
                self.set_buttons(set(action["buttons"]))
                replayed = index
                comparison.compare(index, self.frame, self.current_image())
            stopped = stop and comparison.divergence is not None
        nondeterminism = sorted(set(source["rom"].get("knownNondeterminism", []))
                                | ({"host-clock-rtc"} if host_clock_rtc(rom) else set()))
        report: dict[str, Any] = {
            "status": "diverged" if comparison.divergence else "matched",
            "source": {"recordingPath": source["recordingPath"], "sessionId": source["sessionId"],
                       "branchId": branch_id, "romSha256": source["rom"]["sha256"],
                       "actionCount": len(branch["actions"]), "sameRuntime": source["runtime"] == self.runtime},
            "toActionIndex": end, "replayedActions": replayed, "comparedFrames": comparison.compared,
            "coverage": comparison.coverage, "deterministic": not nondeterminism,
            **({"knownNondeterminism": nondeterminism} if nondeterminism else {}),
            **({"endedSession": ended} if ended is not None else {}),
        }
        if self.recording is not None and self.recording.status == "recording":
            self.recording.replayed({"source": {key: report["source"][key] for key in ("recordingPath", "sessionId", "branchId", "romSha256")},
                                     "toActionIndex": end, "replayedActions": replayed, "status": report["status"]})
        samples = []
        if comparison.divergence is not None:
            report["divergence"] = {**comparison.divergence, "differingFrames": comparison.differing}
            expected = comparison.expected
            if expected is not None:
                report["divergence"]["expectedSha256"] = expected["sha256"]
                try:
                    data = self.verified_evidence_bytes(expected)[1]
                    samples.append({"role": "expected", "frame": expected["frame"], "width": expected["width"],
                                    "height": expected["height"], "sha256": expected["sha256"],
                                    "rgbaSha256": expected["rgbaSha256"], "pngBase64": base64.b64encode(data).decode("ascii")})
                except (OSError, ValueError):
                    # The source's retained file is supporting evidence; the comparison used its recorded hash.
                    pass
            samples.append({**png_sample(comparison.actual), "role": "actual", "frame": comparison.divergence["frame"]})
            report["divergence"]["actualSha256"] = samples[-1]["sha256"]
        if comparison.divergence is None or self.frame != comparison.divergence["frame"]:
            samples.append({**png_sample(self.current_image()), "role": "end", "frame": self.frame})
        return {**self.state(), "replay": report, "samples": samples}

    def frame_sample(self) -> dict[str, Any]:
        """Encode the current real framebuffer without capture or journal writes."""
        result = {"frame": self.frame, **png_sample(self.current_image()), "sampledButtons": sorted(self.sampled_buttons)}
        if self.recording is not None:
            evidence = self.recording.branches[self.recording.branch_id]["evidence"]
            if evidence:
                current = evidence[-1]
                if (current["frame"] == self.frame and current["sha256"] == result["sha256"]
                        and current["rgbaSha256"] == result["rgbaSha256"]):
                    try:
                        result["path"] = str(self.verified_evidence_bytes(current)[0])
                    except (OSError, ValueError, RuntimeError):
                        # Optional evidence: a missing or corrupt archive never blocks this verified frame.
                        pass
        return result

    @staticmethod
    def step_inputs(params: object) -> list[dict[str, Any]]:
        if not isinstance(params, dict) or "inputs" not in params or set(params) - {"inputs", "watch"}:
            raise RequestValidationError("A play step accepts only an ordered inputs list and a watch")
        inputs = params["inputs"]
        if not isinstance(inputs, list) or not 1 <= len(inputs) <= MAX_STEP_INPUTS:
            raise RequestValidationError(f"A play step requires 1 to {MAX_STEP_INPUTS} inputs")
        validated = []
        for index, item in enumerate(inputs):
            if not isinstance(item, dict) or set(item) != {"buttons", "frames", "samples"}:
                raise RequestValidationError(f"Play step input {index} requires buttons, frames, and samples")
            buttons = item["buttons"]
            if (not isinstance(buttons, list) or len(buttons) > len(BUTTONS)
                    or any(not isinstance(button, str) or button not in BUTTONS for button in buttons)
                    or len(set(buttons)) != len(buttons)):
                raise RequestValidationError(f"Play step input {index} requires a full unique set of Game Boy buttons")
            try:
                frames = bounded_integer(item["frames"], f"play step input {index} frames", 1, MAX_FRAMES)
                samples = bounded_integer(item["samples"], f"play step input {index} samples", 0, MAX_STEP_SAMPLES)
            except ValueError as error:
                raise RequestValidationError(str(error)) from error
            validated.append({"buttons": set(buttons), "frames": frames, "samples": min(samples, frames)})
        if sum(item["frames"] for item in validated) > MAX_FRAMES:
            raise RequestValidationError(f"A play step may advance at most {MAX_FRAMES} frames in all")
        if validated[-1]["samples"] < 1 or sum(item["samples"] for item in validated) > MAX_STEP_SAMPLES:
            raise RequestValidationError(f"A play step samples its last frame and at most {MAX_STEP_SAMPLES} frames in all")
        return validated

    def play_step(self, params: dict[str, Any]) -> dict[str, Any]:
        # The whole request is checked before any event, tick, encoding or journal write; unknown fields never play.
        inputs = self.step_inputs(params)
        watch = StepWatch(params["watch"], cgb=self.cgb) if "watch" in params else None
        frames = sum(item["frames"] for item in inputs)
        try:
            self.require_mutable()
        except RuntimeError as error:
            raise RequestValidationError(str(error)) from error
        watched = None
        if watch is not None:
            memory = self.require_emulator().memory
            watch.start(memory)

            def watched() -> bool:
                return watch.frame(memory, self.frame, input_index)
        start_frame = self.frame
        original_buttons = set(self.active_buttons)
        applied_buttons: set[str] | None = None
        input_index = 0
        samples = []
        try:
            stoppable = watch is not None and bool(watch.stops)
            if (not stoppable and self.recording is not None
                    and self.recording.total_frames + frames > self.recording.limits["maxFrames"]):
                raise RecordingLimitError("Recording frame limit reached; the attempt was retained")
            for input_index, item in enumerate(inputs):
                self.set_buttons(item["buttons"])
                applied_buttons = set(self.active_buttons)
                input_start = self.frame
                count = item["samples"]
                # Strictly increasing offsets include the exact endpoint; no sample is borrowed from another call.
                targets = [input_start + index * item["frames"] // count for index in range(1, count + 1)]
                for target in targets or [input_start + item["frames"]]:
                    self.advance(target - self.frame, until=watched)
                    if count or (watch is not None and watch.stopped is not None):
                        samples.append({**self.frame_sample(), "inputIndex": input_index})
                    if watch is not None and watch.stopped is not None:
                        break
                if watch is not None and watch.stopped is not None:
                    break
        except Exception as error:
            unknown = native_accounting_error(error)
            if unknown is not None:
                unknown.start_frame = start_frame
                unknown.requested_frames = frames
                # An untrusted native clock cannot establish a final frame: the worker closes without extra ticks.
                raise
            failed_frame = self.frame
            sampled_buttons = set(self.sampled_buttons)
            try:
                self.restore_buttons(original_buttons)
            except Exception as restoration_error:
                try:
                    self.stop()
                except Exception:
                    pass
                raise TimelineExecutionError(
                    f"Play step failed and the emulator session was reset: {error}; "
                    f"held-button restoration failed: {restoration_error}",
                    failed_action_index=input_index, start_frame=start_frame,
                    frame=failed_frame, active_buttons=set(),
                    requested_frames=frames, applied_buttons=applied_buttons, sampled_buttons=sampled_buttons,
                ) from error
            raise TimelineExecutionError(
                f"Play step failed after {failed_frame - start_frame} advanced frames: {error}",
                failed_action_index=input_index, start_frame=start_frame,
                frame=failed_frame, active_buttons=self.active_buttons,
                requested_frames=frames, applied_buttons=applied_buttons, sampled_buttons=sampled_buttons,
            ) from error
        return {**self.state(), "startFrame": start_frame,
                "advancedFrames": self.frame - start_frame,
                "appliedButtons": sorted(inputs[input_index]["buttons"]), "samples": samples,
                **({"watch": watch.result()} if watch is not None else {})}

    def observe(self, params: dict[str, Any]) -> dict[str, Any]:
        if not isinstance(params, dict) or params:
            raise RequestValidationError("Observation accepts an empty object and never applies input")
        state = self.state()
        return {**state, "startFrame": self.frame, "advancedFrames": 0,
                "appliedButtons": sorted(self.active_buttons), "samples": [self.frame_sample()]}

    def set_buttons(self, buttons: set[str], *, emergency: bool = False) -> None:
        emulator = self.require_emulator()
        if buttons == self.active_buttons:
            return
        recording = self.recording
        if recording is not None and recording.status == "recording":
            recording.flush_steps(emergency=emergency)
            recording.check_budget(2048, emergency=emergency)
        releases = sorted(self.active_buttons - buttons)
        presses = sorted(buttons - self.active_buttons)
        for button in releases:
            emulator.button_release(button)
            self.active_buttons.discard(button)
        for button in presses:
            emulator.button_press(button)
            self.active_buttons.add(button)
        self.controller_dirty = True
        if recording is not None and recording.status == "recording":
            recording.action({"type": "set_buttons", "buttons": sorted(self.active_buttons)}, emergency=emergency)
            recording.append("controller", releases=releases, presses=presses,
                             activeButtons=sorted(self.active_buttons), appliesBeforeFrame=self.frame + 1, emergency=emergency)

    def restore_buttons(self, original_buttons: set[str]) -> None:
        self.set_buttons(original_buttons, emergency=True)

    def control(self, params: dict[str, Any]) -> dict[str, Any]:
        if not isinstance(params, dict) or set(params) != {"action"}:
            raise RequestValidationError("Emulator control requires an action")
        action = params.get("action")
        if action != "cancel":
            raise RequestValidationError("The emulator is stepped-only; internal control accepts cancel")
        self.require_emulator()
        self.cancel_event.clear()
        if self.recording is None or self.recording.status == "recording":
            self.set_buttons(set(), emergency=True)
        self.record_current("cancel")
        if self.recording is not None:
            self.recording.finish("cancelled", outcome="cancelled", reason="Playback cancelled")
        return {**self.state(), "cancelled": True}

    def recording_path(self, params: dict[str, Any]) -> Path:
        value = params.get("recordingPath")
        if value is None:
            if self.recording is not None:
                return self.recording.root
            if self.last_recording_path is not None:
                return self.last_recording_path
            raise RuntimeError("A recordingPath is required when no retained recording is selected")
        path = self.resolve_project_path(value, existing=True)
        if not path.is_dir():
            raise ValueError("recordingPath must name a recording directory")
        return path

    def recording_data(self, params: dict[str, Any]) -> dict[str, Any]:
        path = self.recording_path(params)
        recording = self.recording
        if recording is not None and recording.root == path and recording.status == "recording":
            recording.flush_steps()
            return {**recording.header, **recording.snapshot(), "branchesById": recording.branches,
                    "checkpointsById": recording.checkpoints,
                    **({"replayOf": recording.replay_of} if recording.replay_of is not None else {})}
        return read_recording(path, self.resolve_project_path)

    def recording_status(self, params: dict[str, Any]) -> dict[str, Any]:
        data = self.recording_data(params)
        return {key: data[key] for key in ("recordingPath", "sessionId", "status", "branchId", "frame", "totalFrames", "bytesUsed", "limits", "branches", "eventCount", "eventDigest", "failure", "outcome", "reason", "truncatedTail", "replayOf") if key in data}

    def committed_recording_cursor(self) -> dict[str, Any] | None:
        recording = self.recording
        if self.emulator is None or recording is None or self.frame != recording.frame:
            return None
        return recording.committed_cursor()

    def recording_span(self, before: dict[str, Any] | None) -> dict[str, Any] | None:
        after = self.committed_recording_cursor()
        if (before is None or after is None
                or any(before[key] != after[key] for key in ("recordingPath", "sessionId", "branchId"))
                or before["actionIndex"] > after["actionIndex"] or before["frame"] > after["frame"]):
            return None
        return {
            **{key: before[key] for key in ("recordingPath", "sessionId", "branchId")},
            "fromActionIndex": before["actionIndex"], "toActionIndex": after["actionIndex"],
            "fromFrame": before["frame"], "toFrame": after["frame"],
            "fromPrefixPin": before["prefixPin"], "prefixPin": after["prefixPin"],
            "emptyInterval": before["actionIndex"] == after["actionIndex"],
        }

    def recording_review(self, params: dict[str, Any]) -> dict[str, Any]:
        return media.recording_review(self, params)

    def verified_evidence_bytes(self, root: Path, relative: str, expected_sha256: str) -> bytes:
        return media.verified_evidence_bytes(self, root, relative, expected_sha256)

    def verified_evidence(self, root: Path, relative: str, expected_sha256: str) -> Path:
        return media.verified_evidence(self, root, relative, expected_sha256)

    def recording_export(self, params: dict[str, Any]) -> dict[str, Any]:
        return media.recording_export(self, params)

    def recording_stop(self, params: dict[str, Any]) -> dict[str, Any]:
        recording = self.require_recording()
        outcome = params.get("outcome")
        reason = params.get("reason")
        if outcome is not None and outcome not in {"passed", "failed", "needs-review", "cancelled"}:
            raise ValueError("Recording outcome must be passed, failed, needs-review, or cancelled")
        if reason is not None and (not isinstance(reason, str) or utf16_length(reason) > MAX_OUTCOME_REASON_LENGTH):
            raise ValueError(f"Recording outcome reason must be a string of at most {MAX_OUTCOME_REASON_LENGTH} characters")
        if recording.status == "recording":
            recording.append("pause", clock=self.clock_snapshot())
            self.record_current("recording-stop")
            status = "failed" if outcome == "failed" else "cancelled" if outcome == "cancelled" else "stopped"
            recording.finish(status, failure=reason if status == "failed" else None, outcome=outcome, reason=reason)
        return recording.snapshot()

    def checkpoint_save(self, params: dict[str, Any]) -> dict[str, Any]:
        self.require_mutable()
        recording = self.require_recording()
        label = params.get("label")
        if label is not None and (not isinstance(label, str) or utf16_length(label) > MAX_CHECKPOINT_LABEL_LENGTH):
            raise ValueError(f"Checkpoint labels must contain at most {MAX_CHECKPOINT_LABEL_LENGTH} characters")
        if self.active_buttons or self.sampled_buttons or self.controller_dirty:
            raise RuntimeError("Checkpoint save requires a sampled neutral controller; release all buttons and step one neutral frame first")
        if len(list((recording.root / "checkpoints").iterdir())) >= 64:
            raise RecordingLimitError("The recording checkpoint limit was reached")
        entry = self.record_current("checkpoint")
        if entry is None:
            raise RuntimeError("Checkpoint save requires an active recording")
        state_buffer = io.BytesIO()
        self.require_emulator().save_state(state_buffer)
        state_bytes = state_buffer.getvalue()
        if len(state_bytes) > MAX_STATE_BYTES:
            raise RecordingLimitError("The opaque emulator checkpoint exceeds its byte limit")
        checkpoint_id = f"checkpoint-{uuid.uuid4().hex}"
        checkpoint_root = recording.root / "checkpoints" / checkpoint_id
        state_hash = digest(state_bytes)
        branch = recording.branches[recording.branch_id]
        metadata = {"schemaVersion": 1, "kind": "gb-studio-checkpoint", "checkpointId": checkpoint_id,
                    "sessionId": recording.session_id, "romSha256": self.rom_sha256, "cgb": self.cgb,
                    **({"romUnstampedSha256": self.rom_unstamped_sha256} if self.rom_unstamped_sha256 else {}),
                    "runtime": self.runtime, "frame": self.frame, "branchId": recording.branch_id,
                    "actionCount": len(branch["actions"]), "evidenceCount": len(branch["evidence"]),
                    "stateSha256": state_hash, "stateFile": "state.bin",
                    "entryFile": str(Path(entry["path"]).relative_to(recording.root)), "entrySha256": entry["sha256"],
                    "activeButtons": [], "sampledButtons": [], "automaticAdvance": 0,
                    **({"label": label} if label is not None else {})}
        data = encoded(metadata) + b"\n"
        recording.check_budget(len(state_bytes) + len(data) + 2048)
        checkpoint_root.mkdir(mode=0o700)
        recording.write_new(checkpoint_root / "state.bin", state_bytes)
        recording.write_new(checkpoint_root / "checkpoint.json", data)
        saved = recording.append("checkpoint_saved", checkpointId=checkpoint_id,
                                 metadataSha256=digest(data), stateSha256=state_hash, automaticAdvance=0)
        recording.checkpoints[checkpoint_id] = saved
        return {"checkpointId": checkpoint_id, "recordingPath": str(recording.root),
                "path": str(checkpoint_root / "checkpoint.json"), "frame": self.frame,
                "branchId": recording.branch_id, "romSha256": self.rom_sha256,
                "stateSha256": state_hash, "automaticAdvance": 0}

    def same_build(self, rom_sha256: object, unstamped_sha256: object) -> bool:
        return rom_sha256 == self.rom_sha256 or (self.rom_unstamped_sha256 is not None and unstamped_sha256 == self.rom_unstamped_sha256)

    def checkpoint_restore(self, params: dict[str, Any]) -> dict[str, Any]:
        self.require_mutable()
        recording = self.require_recording()
        checkpoint_id = params.get("checkpointId")
        if not isinstance(checkpoint_id, str) or not checkpoint_id.startswith("checkpoint-") or len(checkpoint_id) != len("checkpoint-") + 32 or any(character not in "0123456789abcdef" for character in checkpoint_id[len("checkpoint-"):]):
            raise ValueError("Invalid opaque checkpoint ID")
        source_root = self.recording_path(params)
        metadata_path = self.resolve_project_path(str(source_root / "checkpoints" / checkpoint_id / "checkpoint.json"), existing=True)
        if not metadata_path.is_relative_to(source_root) or metadata_path.stat().st_size > 64 * 1024:
            raise ValueError("Checkpoint metadata is invalid")
        metadata_bytes = metadata_path.read_bytes()
        metadata = json.loads(metadata_bytes)
        if metadata.get("kind") != "gb-studio-checkpoint" or metadata.get("schemaVersion") != 1 or metadata.get("checkpointId") != checkpoint_id:
            raise ValueError("Unsupported checkpoint format or identity")
        if not self.same_build(metadata.get("romSha256"), metadata.get("romUnstampedSha256")) or metadata.get("cgb") != self.cgb:
            if metadata.get("romUnstampedSha256") and self.rom_unstamped_sha256 is None:
                raise ValueError("Checkpoint ROM identity is incompatible with the loaded ROM bytes, and the loaded ROM "
                                 "has no symbols its build captured in this session to compare the two builds; run the "
                                 "ROM rom_build returns (debug artifacts on) to restore onto a rebuild")
            raise ValueError("Checkpoint ROM identity is incompatible with the loaded ROM bytes")
        if metadata.get("runtime") != self.runtime:
            raise ValueError("Checkpoint runtime identity is incompatible with this PyBoy worker")
        if self.rom_path is None or digest(self.rom_path.read_bytes()) != self.rom_sha256:
            raise ValueError("The ROM file changed after loading; restart before restoring a checkpoint")
        if metadata.get("activeButtons") != [] or metadata.get("sampledButtons") != [] or metadata.get("automaticAdvance") != 0:
            raise ValueError("Checkpoint controller state is not safely restorable")
        state_path = self.resolve_project_path(str(metadata_path.parent / metadata.get("stateFile", "")), existing=True)
        if not state_path.is_relative_to(metadata_path.parent) or state_path.stat().st_size > MAX_STATE_BYTES:
            raise ValueError("Checkpoint state file is invalid")
        state_bytes = state_path.read_bytes()
        if digest(state_bytes) != metadata.get("stateSha256"):
            raise ValueError("Checkpoint state SHA-256 differs")
        source = self.recording_data({"recordingPath": str(source_root)})
        source_rom = source.get("rom", {})
        if not self.same_build(source_rom.get("sha256"), source_rom.get("unstampedSha256")) or source_rom.get("cgb") != self.cgb or source.get("runtime") != self.runtime:
            raise ValueError("Checkpoint source recording ROM or runtime identity is incompatible")
        if source["sessionId"] != metadata.get("sessionId"):
            raise ValueError("Checkpoint recording identity differs")
        saved = source["checkpointsById"].get(checkpoint_id)
        if saved is None or saved.get("metadataSha256") != digest(metadata_bytes) or saved.get("stateSha256") != metadata.get("stateSha256"):
            raise ValueError("Checkpoint metadata failed its immutable recording integrity check")
        parent = source["branchesById"].get(metadata.get("branchId"))
        if parent is None:
            raise ValueError("Checkpoint source branch is unavailable")
        action_count = bounded_integer(metadata.get("actionCount"), "checkpoint action count", 0, len(parent["actions"]))
        evidence_count = bounded_integer(metadata.get("evidenceCount"), "checkpoint evidence count", 1, len(parent["evidence"]))
        prefix_actions = [dict(action) for action in parent["actions"][:action_count]]
        prefix_hashes = parent["frameHashes"][:action_count]
        prefix_evidence = [self.verified_evidence(item) for item in parent["evidence"][:evidence_count]]
        if prefix_evidence[-1]["frame"] != metadata.get("frame") or prefix_evidence[-1]["actionIndex"] != action_count or prefix_evidence[-1]["sha256"] != metadata.get("entrySha256"):
            raise ValueError("Checkpoint entry evidence differs from its source timeline")
        from PIL import Image
        entry_image = Image.open(io.BytesIO(Path(prefix_evidence[-1]["path"]).read_bytes())).convert("RGBA")
        # A fresh instance discards queued inputs that PyBoy's opaque state omits.
        candidate = create_pyboy(self.rom_bytes, self.cgb, self.runtime["soundEmulated"])
        candidate.set_emulation_speed(0)
        try:
            candidate.load_state(io.BytesIO(state_bytes))
            verification = io.BytesIO()
            candidate.save_state(verification)
            if digest(verification.getvalue()) != metadata["stateSha256"]:
                raise RuntimeError("PyBoy did not restore the opaque checkpoint exactly")
            self.record_current("branch-end")
            if len(recording.branches) >= MAX_RECORDING_BRANCHES:
                raise RecordingLimitError("The recording branch limit was reached")
            branch_id = f"branch-{len(recording.branches) + 1:04d}"
            imported = []
            files: dict[str, bytes] = {}
            for item in prefix_evidence:
                file = f"frames/{item['sha256']}.png"
                target = recording.root / file
                if target.exists():
                    if target.is_symlink() or not target.is_file() or digest(target.read_bytes()) != item["sha256"]:
                        raise ValueError("An imported retained framebuffer failed its integrity check")
                else:
                    files[file] = Path(item["path"]).read_bytes()
                copy = {**item, "sourceBranchId": item["branchId"], "branchId": branch_id, "file": file}
                copy.pop("path", None)
                imported.append(copy)
            # From a state of another build the branch's battery RAM holds that build's save signature: a clean boot
            # replays the prefix, not what follows it. The first such restore stays with every later branch.
            restored = parent.get("crossBuildRestore") or (
                {"actionIndex": action_count, "romSha256": metadata["romSha256"]} if metadata["romSha256"] != self.rom_sha256 else None)
            payload = {"parentBranchId": metadata["branchId"], "checkpointId": checkpoint_id,
                       "sourceSessionId": metadata["sessionId"], "prefixActions": prefix_actions,
                       "prefixEvidence": imported, "startingCondition": parent["startingCondition"],
                       "frame": metadata["frame"], "bootHashes": parent["bootHashes"],
                       # A button change keeps no hashes: null, as in its own action event.
                       "prefixFrameHashes": [hashes or None for hashes in prefix_hashes],
                       **({"crossBuildRestore": restored} if restored is not None else {})}
            if len(encoded(payload)) > 16 * 1024 * 1024:
                raise RecordingLimitError("The checkpoint branch prefix exceeds its supported metadata limit")
            recording.check_budget(sum(len(value) for value in files.values()) + len(encoded(payload)) + 2048)
            for file, value in files.items():
                recording.write_new(recording.root / file, value)
            old_emulator = self.emulator
            recording.branch_id = branch_id
            recording.frame = metadata["frame"]
            recording.append("branch", **payload)
            copied_evidence = [{**item, "path": str(recording.root / item["file"])} for item in imported]
            for item in copied_evidence:
                item.pop("file", None)
            recording.branches[branch_id] = {"actions": prefix_actions, "evidence": copied_evidence,
                                             "bootHashes": parent["bootHashes"], "frameHashes": prefix_hashes,
                                             "frame": metadata["frame"], "parentBranchId": metadata["branchId"],
                                             "sourceSessionId": metadata["sessionId"],
                                             "checkpointId": checkpoint_id, "startingCondition": parent["startingCondition"],
                                             **({"crossBuildRestore": restored} if restored is not None else {})}
            self.emulator = candidate
            candidate = None
            self.frame = metadata["frame"]
            self.active_buttons.clear()
            self.sampled_buttons.clear()
            self.controller_dirty = False
            self.restored_image = entry_image
            if old_emulator is not None:
                old_emulator.stop(save=False)
            return self.state()
        finally:
            if candidate is not None:
                candidate.stop(save=False)

    def validate_clip_destination(self, raw_path: object, *, overwrite: bool) -> Path:
        return media.validate_clip_destination(self, raw_path, overwrite=overwrite)

    def clip(self, params: dict[str, Any]) -> dict[str, Any]:
        return media.clip(self, params)

    def handle_failure(self, error: BaseException, *, method: str) -> None:
        recording = self.recording
        if recording is None or recording.status != "recording":
            return
        message = str(error)
        cause: BaseException | None = error
        terminal = method in {"shutdown", "open"}
        cancelled = False
        while cause is not None:
            terminal = terminal or isinstance(cause, RecordingLimitError)
            cancelled = cancelled or isinstance(cause, SessionCancelled)
            cause = cause.__cause__
        if cancelled and method != "shutdown":
            terminal = False
        try:
            recording.flush_steps(emergency=True)
            if not recording.boot_finished:
                recording.boot_complete()
            recording.failure_event(message, method=method)
            if terminal:
                try:
                    recording.record_frame(self.current_image(), reason="failure", emergency=True)
                except Exception as evidence_error:
                    recording.append("failure", message=f"Final framebuffer unavailable: {evidence_error}"[:2000],
                                     method=method, evidenceUnavailable=True,
                                     rgbaSha256=digest(self.current_image().convert("RGBA").tobytes()), emergency=True)
                recording.finish("failed", failure=message, outcome="failed", reason=utf16_prefix(message, MAX_OUTCOME_REASON_LENGTH))
        except Exception as persistence_error:
            logging.error("Could not finalize playtest failure: %s", persistence_error)

    def unknown_execution(self, error: BaseException, *, method: str) -> dict[str, Any] | None:
        cause = native_accounting_error(error)
        if cause is None:
            return None
        start = error.start_frame if isinstance(error, TimelineExecutionError) else cause.start_frame
        result = {"message": str(error), "executionStatus": "unknown",
                  "confirmedPrefix": {"startFrame": start, "frame": cause.confirmed_frame,
                                      "advancedFrames": cause.confirmed_frame - start,
                                      "sampledButtons": cause.sampled_buttons},
                  **({"requestedFrames": cause.requested_frames} if cause.requested_frames is not None else {})}
        recording = self.recording
        if recording is not None and recording.status == "recording":
            try:
                # Only authenticated ticks are flushed: the framebuffer after the failed tick has no known frame number.
                recording.flush_steps(emergency=True)
                if not recording.boot_finished:
                    recording.boot_complete()
                recording.append("failure", message=str(error)[:2000], method=method,
                                 executionStatus="unknown", evidenceUnavailable=True,
                                 confirmedFrame=cause.confirmed_frame, emergency=True)
                recording.finish("failed", failure=str(error), outcome="failed", reason="Native frame accounting is unavailable")
            except Exception as persistence_error:
                logging.error("Could not finalize unverified native execution: %s", persistence_error)
        # Detached first so a failed write cannot make stop() capture the unverified framebuffer; no saves written.
        self.recording = None
        try:
            self.stop()
        except Exception as stop_error:
            logging.error("Could not stop an inconsistent native emulator cleanly: %s", stop_error)
        return result

    def inspect_oam(self, params: dict[str, Any]) -> dict[str, Any]:
        return inspect_hw.inspect_oam(self, params)

    def inspect_memory(self, params: dict[str, Any]) -> dict[str, Any]:
        return inspect_hw.inspect_memory(self, params)

    def cartridge_ram(self, emulator: Any) -> dict[str, Any]:
        return inspect_hw.cartridge_ram(self, emulator)

    def inspect(self, params: dict[str, Any]) -> dict[str, Any]:
        return inspect_hw.inspect(self, params)

    def audio(self, params: dict[str, Any]) -> dict[str, Any]:
        return inspect_hw.audio(self, params)

    def stop(self) -> None:
        recording = self.recording
        if recording is not None and recording.status == "recording":
            try:
                if self.emulator is not None:
                    self.record_current("close")
                recording.finish("stopped")
            except Exception as error:
                self.handle_failure(error, method="shutdown")
        try:
            if self.emulator is not None:
                self.emulator.stop(save=False)
        finally:
            self.emulator = None
        self.emulator = None
        self.rom_path = None
        self.cgb = False
        self.frame = 0
        self.active_buttons.clear()
        self.sampled_buttons.clear()
        self.controller_dirty = False
        self.rom_bytes = None
        self.rom_sha256 = None
        self.rom_unstamped_sha256 = None
        self.runtime = None
        self.restored_image = None
        self.recording = None

    def dispatch(self, method: str, params: dict[str, Any]) -> dict[str, Any]:
        if method == "play_step":
            before = self.committed_recording_cursor()
            try:
                result = self.play_step(params)
            except TimelineExecutionError as error:
                # Execution facts survive a later image failure: attach only committed boundaries, no extra evidence.
                error.recording_span = self.recording_span(before)
                raise
            span = self.recording_span(before)
            if span is not None:
                result["recordingSpan"] = span
            return result
        if method == "open":
            return self.open(params)
        if method == "replay":
            return self.replay(params)
        if method == "observe":
            return self.observe(params)
        if method == "inspect":
            return self.inspect(params)
        if method == "audio":
            return self.audio(params)
        if method == "control":
            return self.control(params)
        if method == "checkpoint_save":
            return self.checkpoint_save(params)
        if method == "checkpoint_restore":
            return self.checkpoint_restore(params)
        if method == "recording_status":
            return self.recording_status(params)
        if method == "recording_export":
            return self.recording_export(params)
        if method == "recording_review":
            return self.recording_review(params)
        if method == "recording_stop":
            return self.recording_stop(params)
        if method == "clip":
            return self.clip(params)
        if method == "state":
            return self.state()
        if method == "close":
            self.stop()
            return {"closed": True}
        raise ValueError(f"Unknown emulator method: {method!r}")


def respond(record: dict[str, Any]) -> None:
    sys.stdout.write(json.dumps(record, separators=(",", ":")) + "\n")
    sys.stdout.flush()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", required=True, help="Allowed ROM and screenshot root")
    arguments = parser.parse_args()

    logging.basicConfig(level=logging.ERROR, stream=sys.stderr)
    cancellation = threading.Event()
    shutdown = threading.Event()
    requests: queue.Queue[str | None] = queue.Queue(maxsize=64)
    worker = EmulatorWorker(Path(arguments.root), cancellation)

    def read_requests() -> None:
        try:
            for line in sys.stdin:
                # Cancellation must interrupt a bounded operation already in progress.
                try:
                    pending = json.loads(line)
                    if isinstance(pending, dict) and pending.get("method") == "control" and isinstance(pending.get("params"), dict) and pending["params"].get("action") == "cancel":
                        cancellation.set()
                except (ValueError, TypeError):
                    pass
                requests.put(line)
        finally:
            requests.put(None)

    def terminate(_signum: int, _frame: Any) -> None:
        cancellation.set()
        shutdown.set()

    signal.signal(signal.SIGTERM, terminate)
    if hasattr(signal, "SIGINT"):
        signal.signal(signal.SIGINT, terminate)
    threading.Thread(target=read_requests, name="emulator-stdin", daemon=True).start()

    try:
        while not shutdown.is_set():
            try:
                # No autonomous emulation loop: wake only for an explicit request or a termination signal.
                line = requests.get(timeout=0.1)
            except queue.Empty:
                continue
            if line is None:
                break
            request_id: Any = None
            method = "request"
            try:
                request = json.loads(line)
                if not isinstance(request, dict):
                    raise ValueError("An emulator request must be a JSON object")
                request_id = request.get("id")
                method = request.get("method")
                params = request.get("params", {})
                if not isinstance(method, str) or not isinstance(params, dict):
                    raise RequestValidationError("Requests require a string method and object params")

                result = worker.dispatch(method, params)
                respond({"id": request_id, "result": result})
                if method == "close":
                    break
            except TimelineExecutionError as error:
                unknown = worker.unknown_execution(error, method=method)
                if unknown is not None:
                    respond({"id": request_id, "error": unknown})
                    break
                worker.handle_failure(error, method=method)
                respond({"id": request_id, "error": error.record()})
            except Exception as error:
                unknown = worker.unknown_execution(error, method=method)
                if unknown is not None:
                    respond({"id": request_id, "error": unknown})
                    break
                # Invalid steps and read-only reads never change the recording; real cancellation cleans up fail-closed.
                if not isinstance(error, RequestValidationError) and (method not in {"recording_review", "observe", "clip"} or isinstance(error, SessionCancelled)):
                    worker.handle_failure(error, method=method)
                if method == "open":
                    worker.stop()
                respond({"id": request_id, "error": {"message": str(error),
                         **({"executionStatus": "pre-execution-rejected"} if isinstance(error, RequestValidationError) else {})}})
    finally:
        if shutdown.is_set():
            worker.handle_failure(RuntimeError("The emulator worker was terminated"), method="shutdown")
        worker.stop()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
