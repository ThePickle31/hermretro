"""Step watch conditions, replay frame comparison, and PyBoy session creation."""

from __future__ import annotations

import base64
from collections import deque
import importlib
import io
from typing import Any

from .protocol import (
    FRAME_HASH_CHARS,
    MAX_WATCH_EVENTS,
    MAX_WATCH_PROBES,
    MAX_WATCH_STOPS,
    MAX_WATCH_TERMS,
    UNKNOWN_FRAME_HASH,
    RequestValidationError,
    bounded_integer,
    digest,
    rgba_digest,
)

class StepWatch:
    OPERATIONS = {
        "eq": lambda value, number: value == number,
        "ne": lambda value, number: value != number,
        "lt": lambda value, number: value < number,
        "gt": lambda value, number: value > number,
    }

    def __init__(self, value: object, *, cgb: bool) -> None:
        if not isinstance(value, dict) or "probes" not in value or set(value) - {"probes", "stops", "logs"}:
            raise RequestValidationError("A play step's watch has probes, and stops or logs")
        probes = value["probes"]
        if not isinstance(probes, list) or not 1 <= len(probes) <= MAX_WATCH_PROBES:
            raise RequestValidationError(f"A play step watches 1 to {MAX_WATCH_PROBES} probes")
        self.probes = [self.probe(item, index) for index, item in enumerate(probes)]
        stops = value.get("stops", [])
        if not isinstance(stops, list) or len(stops) > MAX_WATCH_STOPS:
            raise RequestValidationError(f"A play step has at most {MAX_WATCH_STOPS} stops")
        self.stops = [self.stop(item, index) for index, item in enumerate(stops)]
        logs = value.get("logs", [])
        if (not isinstance(logs, list) or len(set(logs)) != len(logs)
                or any(isinstance(index, bool) or not isinstance(index, int) or not 0 <= index < len(self.probes)
                       for index in logs)):
            raise RequestValidationError("A play step logs distinct probes by their index")
        if not self.stops and not logs:
            raise RequestValidationError("A play step's watch needs a stop or a logged probe")
        self.logs = logs
        self.cgb = cgb
        self.values: list[int] = []
        self.holding: list[bool | None] = []
        self.events: list[dict[str, int]] = []
        self.truncated = False
        self.stopped: dict[str, int] | None = None

    @staticmethod
    def probe(item: object, index: int) -> dict[str, Any]:
        if not isinstance(item, dict) or set(item) != {"address", "length", "signed"}:
            raise RequestValidationError(f"Watch probe {index} requires address, length and signed")
        try:
            length = bounded_integer(item["length"], f"watch probe {index} length", 1, 3)
            address = bounded_integer(item["address"], f"watch probe {index} address", 0xC000, 0xE000 - length)
        except ValueError as error:
            raise RequestValidationError(str(error)) from error
        if not isinstance(item["signed"], bool):
            raise RequestValidationError(f"Watch probe {index} signed must be true or false")
        return {"address": address, "length": length, "signed": item["signed"]}

    def stop(self, item: object, index: int) -> dict[str, list[dict[str, Any]]]:
        if not isinstance(item, dict) or "terms" not in item or set(item) - {"terms", "unless"}:
            raise RequestValidationError(f"Watch stop {index} has terms, and may have unless terms")
        return {key: self.terms(item[key], index) for key in item}

    def terms(self, value: object, index: int) -> list[dict[str, Any]]:
        if not isinstance(value, list) or not 1 <= len(value) <= MAX_WATCH_TERMS:
            raise RequestValidationError(f"Watch stop {index} requires 1 to {MAX_WATCH_TERMS} terms in each list")
        fields = {"changed": {"probe", "op"}, "same": {"probe", "op", "other"}}
        for term in value:
            op = term.get("op") if isinstance(term, dict) else None
            if (not isinstance(term, dict) or (op not in fields and op not in self.OPERATIONS)
                    or set(term) != fields.get(op, {"probe", "op", "value"})
                    or any(not self.probe_index(term[key]) for key in ("probe", "other") if key in term)
                    or ("value" in term and (isinstance(term["value"], bool) or not isinstance(term["value"], int)))):
                raise RequestValidationError(f"Watch stop {index} has a term that is not a probe compared or changed")
        return value

    def probe_index(self, value: object) -> bool:
        return not isinstance(value, bool) and isinstance(value, int) and 0 <= value < len(self.probes)

    def read(self, memory: Any) -> list[int]:
        values = []
        for probe in self.probes:
            raw = bytes(
                int(memory[(1 if address >= 0xD000 else 0, address) if self.cgb else address])
                for address in range(probe["address"], probe["address"] + probe["length"])
            )
            values.append(int.from_bytes(raw, "little", signed=probe["signed"]))
        return values

    def holds(self, terms: list[dict[str, Any]], values: list[int], before: list[int]) -> bool:
        return all(
            values[term["probe"]] != before[term["probe"]] if term["op"] == "changed"
            else values[term["probe"]] == values[term["other"]] if term["op"] == "same"
            else self.OPERATIONS[term["op"]](values[term["probe"]], term["value"])
            for term in terms
        )

    def stop_holds(self, stop: dict[str, list[dict[str, Any]]], values: list[int], before: list[int],
                   held: bool | None) -> bool | None:
        if "unless" in stop and self.holds(stop["unless"], values, before):
            return held
        return self.holds(stop["terms"], values, before)

    def start(self, memory: Any) -> None:
        self.values = self.read(memory)
        self.holding = [self.stop_holds(stop, self.values, self.values, None) for stop in self.stops]

    def frame(self, memory: Any, frame: int, input_index: int) -> bool:
        values = self.read(memory)
        for index in self.logs:
            if values[index] != self.values[index]:
                if len(self.events) < MAX_WATCH_EVENTS:
                    self.events.append({"frame": frame, "probe": index, "value": values[index]})
                else:
                    self.truncated = True
        holding = [self.stop_holds(stop, values, self.values, held)
                   for stop, held in zip(self.stops, self.holding, strict=True)]
        for index, (now, before) in enumerate(zip(holding, self.holding, strict=True)):
            if now and before is False:
                self.stopped = {"stop": index, "frame": frame, "inputIndex": input_index}
                break
        self.values, self.holding = values, holding
        return self.stopped is not None

    def result(self) -> dict[str, Any]:
        return {
            **({"stopped": self.stopped} if self.stopped is not None else {}),
            "events": self.events,
            **({"eventsTruncated": True} if self.truncated else {}),
        }


class ReplayComparison:
    """A recorded attempt's frames, compared in order with the same moments of a replay of its inputs.

    Every frame is compared by the compact hash the attempt kept of it. An older recording kept none, so there only
    the frames it retained as images (every few frames and each step's end) are compared: `coverage` says which."""

    def __init__(self, branch: dict[str, Any], end: int) -> None:
        initial_frames = branch["startingCondition"]["initialFrames"]
        actions = branch["actions"][:end]
        evidence = [dict(item) for item in branch["evidence"] if item["actionIndex"] <= end]
        # Every retained frame lies on an action boundary (recording flushes steps before it keeps a frame),
        # except the boot's, which lie within the initial frames before the first action.
        boundaries = [initial_frames]
        for action in actions:
            boundaries.append(boundaries[-1] + (action["frames"] if action["type"] == "step" else 0))
        previous = (0, 0)
        for item in evidence:
            moment = (item["actionIndex"], item["frame"])
            if (moment < previous or item["actionIndex"] >= len(boundaries)
                    or (item["frame"] > initial_frames if item["actionIndex"] == 0
                        else item["frame"] != boundaries[item["actionIndex"]])):
                raise ValueError("The recording's retained frames do not line up with its inputs")
            previous = moment
        # The hash of frame n (1 onward) is at (n - 1) * FRAME_HASH_CHARS; a frame the attempt kept none of is unknown.
        self.hashes = "".join([branch["bootHashes"] or UNKNOWN_FRAME_HASH * initial_frames] + [
            hashes or UNKNOWN_FRAME_HASH * action["frames"]
            for action, hashes in zip(actions, branch["frameHashes"], strict=False) if action["type"] == "step"])
        frames = len(self.hashes) // FRAME_HASH_CHARS
        unknown = self.hashes.count(UNKNOWN_FRAME_HASH)
        self.coverage = "every-frame" if unknown == 0 else "retained-frames" if unknown == frames else "partial"
        self.pending = deque(evidence)
        self.compared = 0
        self.differing = 0
        self.last_frame: int | None = None
        self.last_matched_frame: int | None = None
        self.divergence: dict[str, Any] | None = None
        self.expected: dict[str, Any] | None = None
        self.actual: Any | None = None

    def compare(self, action_index: int, frame: int, image: Any, pixels: str | None = None) -> bool:
        kept = self.hashes[(frame - 1) * FRAME_HASH_CHARS:frame * FRAME_HASH_CHARS] if frame else UNKNOWN_FRAME_HASH
        retained = []
        while self.pending and (self.pending[0]["actionIndex"], self.pending[0]["frame"]) == (action_index, frame):
            retained.append(self.pending.popleft())
        if kept == UNKNOWN_FRAME_HASH and not retained:
            return False
        pixels = pixels or rgba_digest(image)
        differs = (kept != UNKNOWN_FRAME_HASH and kept != pixels[:FRAME_HASH_CHARS]) or any(
            item["rgbaSha256"] != pixels for item in retained)
        if frame != self.last_frame:
            # A button change compares the frame a step before it already played: count each frame once.
            self.last_frame = frame
            self.compared += 1
            if differs:
                self.differing += 1
        if not differs:
            if self.divergence is None:
                self.last_matched_frame = frame
            return False
        if self.divergence is not None:
            return False
        self.divergence = {"frame": frame, "actionIndex": action_index, "lastMatchedFrame": self.last_matched_frame}
        self.expected = retained[0] if retained else None
        self.actual = image.convert("RGBA")
        return True


class TimelineExecutionError(RuntimeError):
    def __init__(
        self,
        message: str,
        *,
        failed_action_index: int,
        start_frame: int,
        frame: int,
        active_buttons: set[str],
        requested_frames: int | None = None,
        applied_buttons: set[str] | None = None,
        sampled_buttons: set[str] | None = None,
    ) -> None:
        super().__init__(message)
        self.failed_action_index = failed_action_index
        self.start_frame = start_frame
        self.frame = frame
        self.active_buttons = sorted(active_buttons)
        self.requested_frames = requested_frames
        self.applied_buttons = None if applied_buttons is None else sorted(applied_buttons)
        self.sampled_buttons = None if sampled_buttons is None else sorted(sampled_buttons)
        self.recording_span: dict[str, Any] | None = None

    def record(self) -> dict[str, Any]:
        return {
            "message": str(self),
            "failedActionIndex": self.failed_action_index,
            "advancedFrames": self.frame - self.start_frame,
            "startFrame": self.start_frame,
            "frame": self.frame,
            "activeButtons": self.active_buttons,
            **({"requestedFrames": self.requested_frames} if self.requested_frames is not None else {}),
            **({"appliedButtons": self.applied_buttons} if self.applied_buttons is not None else {}),
            **({"sampledButtons": self.sampled_buttons} if self.sampled_buttons is not None else {}),
            **({"recordingSpan": self.recording_span} if self.recording_span is not None else {}),
        }


def png_sample(image: Any) -> dict[str, Any]:
    rgba = image.convert("RGBA")
    if rgba.size != (160, 144):
        raise RuntimeError("The emulator framebuffer must have native 160 x 144 dimensions")
    buffer = io.BytesIO()
    rgba.save(buffer, format="PNG")
    data = buffer.getvalue()
    return {"width": rgba.width, "height": rgba.height, "sha256": digest(data), "rgbaSha256": digest(rgba.tobytes()),
            "pngBase64": base64.b64encode(data).decode("ascii")}


def cartridge_cgb(rom: bytes) -> bool:
    return rom[0x143:0x144] in {b"\x80", b"\xc0"}


def create_pyboy(rom: bytes, cgb: bool | None, sound_emulated: bool) -> Any:
    from pyboy import PyBoy

    # With the APU's registers emulated a game's sound can be checked; no audio is sampled (tick(..., False)).
    # Sessions before audio checks ran without them, and a game that reads them plays differently.
    options: dict[str, Any] = {"window": "null", "sound_emulated": sound_emulated}
    if cgb is not None:
        options["cgb"] = cgb
    if cgb is False:
        # PyBoy's default boot ROM follows the header, not its hardware override: dual-mode ROMs need the DMG one.
        bootrom = importlib.resources.files("pyboy").joinpath("core", "bootrom_dmg.bin")
        if not bootrom.is_file():
            raise RuntimeError("The installed PyBoy runtime is missing its bundled DMG boot ROM; "
                               "repair the emulator runtime before requesting monochrome mode")
        # PyBoy reads the boot ROM during construction: keep the extracted resource alive until then.
        with importlib.resources.as_file(bootrom) as bootrom_path:
            return PyBoy(io.BytesIO(rom), bootrom=str(bootrom_path), **options)
    return PyBoy(io.BytesIO(rom), **options)

