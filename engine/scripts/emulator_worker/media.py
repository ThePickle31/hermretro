"""Recording review, evidence verification, export, and clip rendering for EmulatorWorker."""

from __future__ import annotations

import hashlib
import io
import os
import stat
from pathlib import Path
from typing import Any

from .protocol import (
    FRAME_DOTS,
    GB_HZ,
    MAX_CLIP_FRAMES,
    MAX_MONTAGE_SECONDS,
    MAX_RECORDING_FRAMES,
    MAX_REVIEW_METADATA_BYTES,
    PROTOCOL_VERSION,
    RECORDING_RESERVE_BYTES,
    WORKER_SHA256,
    RecordingLimitError,
    RequestValidationError,
    SessionCancelled,
    bounded_integer,
    bounded_recording_metadata,
    digest,
    encoded,
    review_options,
    sha256_string,
)
from .recording import RecordingReviewSelection, artifact_usage, read_recording

def recording_review(self, params: dict[str, Any]) -> dict[str, Any]:
    # Do not flush, take a capture, or consult recording_data here.
    options = review_options(params)
    root = self.recording_path(params)

    def check_cancel() -> None:
        if self.cancel_event.is_set():
            raise SessionCancelled("The recording review was cancelled")

    check_cancel()
    selected = RecordingReviewSelection(options)
    data = read_recording(root, self.resolve_project_path, prefix_pin=options.get("prefixPin"),
                          review=selected, check_cancel=check_cancel)
    bounds = selected.prefix_state
    if bounds is None:
        raise ValueError("The recording review has no authenticated interval")
    start_frame, end_frame = bounds["fromFrame"], bounds["toFrame"]
    candidates = [item for item in selected.frames if start_frame <= item["frame"] <= end_frame]
    image_count = min(len(candidates), options["maxImages"])
    if image_count == 1:
        indices = [len(candidates) - 1]
    elif image_count > 1:
        indices = [index * (len(candidates) - 1) // (image_count - 1) for index in range(image_count)]
    else:
        indices = []
    frames = []
    for index in indices:
        check_cancel()
        evidence = candidates[index]
        expected_path = root / "frames" / f"{evidence['sha256']}.png"
        if Path(evidence["path"]) != expected_path:
            raise ValueError("Review images must name their existing content-addressed recording PNG")
        verified_path, image_bytes = self.verified_evidence_bytes(evidence)
        if (len(image_bytes) < 24 or image_bytes[:8] != b"\x89PNG\r\n\x1a\n"
                or int.from_bytes(image_bytes[16:20], "big") != 160
                or int.from_bytes(image_bytes[20:24], "big") != 144
                or digest(image_bytes) != evidence["sha256"]):
            raise ValueError("Recorded review image failed PNG/dimension/digest verification")
        frames.append({**evidence, "path": str(verified_path)})

    returned_ids = {item["evidenceId"] for item in frames}

    def endpoint(action_index: int, frame_number: int) -> dict[str, Any]:
        exact = [item for item in candidates if item["actionIndex"] == action_index and item["frame"] == frame_number]
        returned = next((item for item in exact if item["evidenceId"] in returned_ids), None)
        item = returned or (exact[-1] if exact else None)
        return {"actionIndex": action_index, "frame": frame_number, "available": bool(exact),
                "returned": returned is not None, "pngSha256Verified": returned is not None,
                "evidenceId": item["evidenceId"] if item is not None else None}

    def maximum_gap(items: list[dict[str, Any]]) -> int | None:
        if not items:
            return None
        points = sorted({start_frame, end_frame, *(item["frame"] for item in items)})
        return max((right - left for left, right in zip(points, points[1:], strict=False)), default=0)

    imported_inputs = [item for item in selected.inputs if item["origin"]["kind"] == "imported-prefix"]
    unavailable = [item["actionIndex"] for item in selected.inputs
                   if item["action"]["type"] == "set_buttons" and item["actionIndex"] not in selected.matched_controllers]
    uncertainties = ([selected.prior_failure] if selected.prior_failure is not None else []) + selected.uncertainties
    incomplete_physical = bool(imported_inputs or unavailable or uncertainties)
    runtime = data.get("runtime")
    rom = data.get("rom")
    if (not isinstance(runtime, dict) or runtime.get("name") != "PyBoy" or runtime.get("protocolVersion") != PROTOCOL_VERSION
            or not isinstance(runtime.get("version"), str) or not 1 <= len(runtime["version"]) <= 100
            or not isinstance(rom, dict) or not isinstance(rom.get("cgb"), bool)):
        raise ValueError("The recorded source identity is unsupported")
    source_runtime = {"name": "PyBoy", "version": runtime["version"], "protocolVersion": PROTOCOL_VERSION,
                      "workerSha256": sha256_string(runtime.get("workerSha256"), "recorded worker SHA-256"),
                      "soundEmulated": runtime.get("soundEmulated") is True}
    elapsed_frames = end_frame - start_frame
    result = {
        "schemaVersion": 1, "kind": "gb-studio-recording-review",
        "recordingPath": str(root), "sessionId": options["sessionId"], "branchId": options["branchId"],
        "status": data["sourcePins"]["manifestStatus"],
        "interval": {"semantics": "(fromActionIndex,toActionIndex]", "fromActionIndex": selected.start,
                     "toActionIndex": selected.end, "fromFrame": start_frame, "toFrame": end_frame,
                     "elapsedFrames": elapsed_frames, "normalizedActionCount": len(selected.inputs),
                     "emptyInterval": selected.start == selected.end},
        "prefixPin": data["prefixPin"], "sourcePins": data["sourcePins"],
        "source": {"romSha256": sha256_string(rom.get("sha256"), "recorded ROM SHA-256"),
                   "cgb": rom["cgb"], "runtime": source_runtime,
                   "reader": {"protocolVersion": PROTOCOL_VERSION, "workerSha256": WORKER_SHA256}},
        "initialButtons": {"buttons": selected.initial_buttons, "basis": "normalized-input-history", "physicalDeliveryInferred": False},
        "inputs": selected.inputs, "physicalEvents": selected.physical_events,
        "physicalCoverage": {"status": ("partial" if selected.physical_events else "unavailable") if incomplete_physical else "complete",
                             "basis": "recorded-controller-delivery-events", "importedInputCount": len(imported_inputs),
                             "unavailableActionIndices": unavailable, "uncertaintyBoundaries": uncertainties,
                             "missingEdgesReconstructed": False},
        "frames": frames,
        "coverage": {"fromEndpoint": endpoint(selected.start, start_frame), "toEndpoint": endpoint(selected.end, end_frame),
                     "sampleEveryFrames": data["limits"]["sampleEveryFrames"],
                     "retainedImageCount": len(candidates), "returnedImageCount": len(frames),
                     "imagesDownsampled": len(candidates) > len(frames),
                     "retainedCoverageBasis": "authenticated-frame-records", "returnedImagesVerified": "png-sha256-and-dimensions",
                     "rgbaSha256Verification": "recorded-not-recomputed",
                     "maxRetainedImageGapFrames": maximum_gap(candidates), "maxImageGapFrames": maximum_gap(frames),
                     "samplingCoverage": {"intervalNativeFrameCount": elapsed_frames + 1,
                                          "retainedNativeFrameCount": len({item["frame"] for item in candidates}),
                                          "returnedNativeFrameCount": len({item["frame"] for item in frames}),
                                          "allNativeFramesRetained": len({item["frame"] for item in candidates}) == elapsed_frames + 1}},
        "semanticValidity": "not-adjudicated",
    }
    if len(encoded(result)) > MAX_REVIEW_METADATA_BYTES:
        raise ValueError("Review metadata exceeds 2 MiB; narrow the interval")
    # Recheck the bytes this read authenticated: unfinished sources may grow, never rewrite the selected prefix.
    manifest_path = self.resolve_project_path(str(root / "recording.json"), existing=True)
    manifest_pin = data["sourcePins"]["manifest"]
    if manifest_path.stat().st_size != manifest_pin["byteLength"] or digest(bounded_recording_metadata(manifest_path, 1024 * 1024)) != manifest_pin["sha256"]:
        raise ValueError("The recording manifest changed during review")
    event_path = self.resolve_project_path(str(root / "events.jsonl"), existing=True)
    events_pin = data["sourcePins"]["events"]
    if event_path != root / "events.jsonl" or (data["sourcePins"]["finalized"] and event_path.stat().st_size != events_pin["byteLength"]):
        raise ValueError("The recording event source changed during review")
    remaining = events_pin["byteLength"]
    hasher = hashlib.sha256()
    with event_path.open("rb") as events:
        while remaining:
            check_cancel()
            chunk = events.read(min(64 * 1024, remaining))
            if not chunk:
                raise ValueError("The recording event prefix changed during review")
            remaining -= len(chunk)
            hasher.update(chunk)
    if hasher.hexdigest() != events_pin["sha256"]:
        raise ValueError("The recording event prefix changed during review")
    check_cancel()
    return result

def verified_evidence_bytes(self, evidence: dict[str, Any]) -> tuple[Path, bytes]:
    path = self.resolve_project_path(evidence.get("path"), existing=True)
    flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0)
    with os.fdopen(os.open(path, flags), "rb") as source:
        before = os.fstat(source.fileno())
        if not stat.S_ISREG(before.st_mode) or before.st_size > 1024 * 1024:
            raise ValueError("A retained framebuffer exceeds its regular-file byte limit")
        data = source.read(1024 * 1024 + 1)
        after = os.fstat(source.fileno())
        current = path.lstat()
        if (len(data) != before.st_size or after.st_size != before.st_size or after.st_mtime_ns != before.st_mtime_ns
                or current.st_ino != before.st_ino or current.st_dev != before.st_dev or stat.S_ISLNK(current.st_mode)
                or self.resolve_project_path(str(path), existing=True) != path
                or digest(data) != evidence.get("sha256")):
            raise ValueError("A retained framebuffer failed its SHA-256 integrity check")
    return path, data

def verified_evidence(self, evidence: dict[str, Any]) -> dict[str, Any]:
    path, _ = self.verified_evidence_bytes(evidence)
    return {**evidence, "path": str(path)}

def recording_export(self, params: dict[str, Any]) -> dict[str, Any]:
    path = self.recording_path(params)
    if self.recording is not None and self.recording.root == path and self.recording.status == "recording":
        self.record_current("export")
    data = self.recording_data({"recordingPath": str(path)})
    branch_id = params.get("branchId", data["branchId"])
    branch = data["branchesById"].get(branch_id)
    if branch is None:
        raise ValueError("The requested recording branch does not exist")
    evidence = [self.verified_evidence(item) for item in branch["evidence"]]
    if not evidence:
        raise ValueError("This attempt did not retain a genuine framebuffer")
    if evidence[-1]["frame"] != branch["frame"] or evidence[-1]["actionIndex"] != len(branch["actions"]):
        raise ValueError("The retained attempt has no complete final-frame evidence")
    return {"schemaVersion": 1, "sessionId": data["sessionId"], "recordingPath": str(path),
            "branchId": branch_id, "rom": data["rom"], "runtime": data["runtime"],
            "startingCondition": branch["startingCondition"], "actions": branch["actions"],
            "evidence": evidence, "finalFrame": branch["frame"], "finalEvidence": evidence[-1],
            "status": data["status"]}


def validate_clip_destination(self, output: Path, recording_root: Path) -> None:
    canonical = self.resolve_project_path(str(output), existing=False)
    if canonical != output or recording_root.resolve(strict=True) != recording_root:
        raise ValueError("The clip destination changed or was redirected")
    if output.is_relative_to(recording_root):
        for name in (".gitignore", ".npmignore"):
            marker = recording_root / name
            if marker.is_symlink() or not marker.is_file() or marker.stat().st_size != 2 or marker.read_bytes() != b"*\n":
                raise ValueError("The recording directory's package-protection markers are missing or changed")
        return
    # A lexical root: trusting a resolved artifacts link or junction could bless examples/ as a clip destination.
    generated_root = self.project_root / "artifacts"
    is_junction = getattr(generated_root, "is_junction", lambda: False)
    if generated_root.is_symlink() or is_junction() or (
        generated_root.exists() and not generated_root.is_dir()
    ) or generated_root.resolve(strict=False) != generated_root:
        raise ValueError("The top-level artifacts directory must not be a symbolic link, junction, or redirected path")
    if not output.is_relative_to(generated_root):
        raise ValueError("Clips must be written inside their recording directory or the authorized artifacts directory")

def clip(self, params: dict[str, Any]) -> dict[str, Any]:
    def check_cancel() -> None:
        if self.cancel_event.is_set():
            raise SessionCancelled("The clip export was cancelled")

    check_cancel()
    cuts = None
    if "cuts" in params:
        if "startFrame" in params or "endFrame" in params:
            raise RequestValidationError("Provide cuts or a legacy startFrame/endFrame range, not both")
        requested_cuts = params["cuts"]
        if not isinstance(requested_cuts, list) or not 1 <= len(requested_cuts) <= 16:
            raise RequestValidationError("A montage requires between 1 and 16 ordered cuts")
        cuts = []
        try:
            for cut in requested_cuts:
                if not isinstance(cut, dict) or set(cut) != {"startFrame", "endFrame"}:
                    raise ValueError("Each cut requires only startFrame and endFrame")
                start = bounded_integer(cut["startFrame"], "cut start frame", 0, MAX_RECORDING_FRAMES)
                end = bounded_integer(cut["endFrame"], "cut end frame", start, MAX_RECORDING_FRAMES)
                cuts.append({"startFrame": start, "endFrame": end})
        except ValueError as error:
            raise RequestValidationError(str(error)) from error
        if sum(cut["endFrame"] - cut["startFrame"] + 1 for cut in cuts) * FRAME_DOTS > MAX_MONTAGE_SECONDS * GB_HZ:
            raise RequestValidationError(f"A montage may contain at most {MAX_MONTAGE_SECONDS} seconds of native game time")

    # A clip may use an earlier interval of a failed attempt: committed files only, never flush-on-read helpers.
    root = self.recording_path(params)
    recording = read_recording(root, self.resolve_project_path, check_cancel=check_cancel)
    branch_id = params.get("branchId", recording["branchId"])
    branch = recording["branchesById"].get(branch_id)
    if branch is None:
        raise ValueError("The requested recording branch does not exist")
    evidence = branch["evidence"]
    if not evidence:
        raise ValueError("This attempt did not retain a genuine framebuffer")
    last_evidence_frame = evidence[-1]["frame"]
    partial_recording = last_evidence_frame != branch["frame"] or evidence[-1]["actionIndex"] != len(branch["actions"])
    output = self.resolve_project_path(params.get("outputPath"), existing=False)
    if output.suffix.lower() != ".gif" or output.exists():
        raise ValueError("A clip requires a new .gif output path; existing files are never overwritten")
    self.validate_clip_destination(output, root)
    max_frames = bounded_integer(params.get("maxFrames", MAX_CLIP_FRAMES), "clip frame limit", 1, MAX_CLIP_FRAMES)
    segments = []
    if cuts is None:
        # Preserve legacy range selection and its explicit downsampling.
        start = bounded_integer(params.get("startFrame", min(branch["startingCondition"]["initialFrames"], last_evidence_frame)), "clip start frame", 0, last_evidence_frame)
        end = bounded_integer(params.get("endFrame", last_evidence_frame), "clip end frame (last retained evidence)", start, last_evidence_frame)
        selected = [self.verified_evidence(item) for item in evidence if start <= item["frame"] <= end]
        selected = list({item["frame"]: item for item in selected}.values())
        if not selected:
            raise ValueError("The requested clip interval has no recorded frames")
        if len(selected) > max_frames:
            if max_frames == 1:
                selected = [selected[-1]]
            else:
                selected = [selected[round(index * (len(selected) - 1) / (max_frames - 1))] for index in range(max_frames)]
        segments.append((selected, end))
    else:
        # Same-frame input edges are deduplicated within a cut, not across cuts: repeated ranges repeat images.
        logical_frames = list({item["frame"]: item for item in evidence}.values())
        occurrence_count = 0
        for cut in cuts:
            selected = [item for item in logical_frames if cut["startFrame"] <= item["frame"] <= cut["endFrame"]]
            if not selected or selected[0]["frame"] != cut["startFrame"] or selected[-1]["frame"] != cut["endFrame"]:
                raise RequestValidationError("Every montage cut requires both exact endpoints in the retained branch evidence")
            occurrence_count += len(selected)
            if occurrence_count > max_frames:
                raise RequestValidationError(f"The montage exceeds its {max_frames} selected image occurrence limit; cuts are never downsampled")
            segments.append((selected, cut["endFrame"]))

    selected = [item for frames, _end in segments for item in frames]
    durations = []
    previous_centiseconds = 0
    native_frame_periods = 0
    cut_mapping = []
    for frames, end in segments:
        output_start = previous_centiseconds * 10
        samples = []
        gaps = []
        for index, item in enumerate(frames):
            boundary = frames[index + 1]["frame"] if index + 1 < len(frames) else end + 1
            native_frame_periods += boundary - item["frame"]
            # GIF rounding carries across cuts, source time never does; a missing frame holds the previous sample.
            centiseconds = round(native_frame_periods * FRAME_DOTS * 100 / GB_HZ)
            duration = max(1, centiseconds - previous_centiseconds)
            if duration > 65_535:
                raise ValueError("The selected clip is too sparse for GIF timing; choose a shorter interval")
            samples.append({"frame": item["frame"], "outputStartMs": previous_centiseconds * 10,
                            "outputEndMs": (previous_centiseconds + duration) * 10})
            if index + 1 < len(frames) and boundary - item["frame"] > 1:
                gaps.append({"fromFrame": item["frame"], "toFrame": boundary, "missingFrames": boundary - item["frame"] - 1})
            durations.append(duration * 10)
            previous_centiseconds += duration
        cut_mapping.append({"startFrame": frames[0]["frame"], "endFrame": frames[-1]["frame"],
                            "outputStartMs": output_start, "outputEndMs": previous_centiseconds * 10,
                            "sourceFrameCount": len(frames), "samples": samples, "sampledGaps": gaps})

    # A live recording keeps its finalization reserve even when the reader calls its unfinished journal interrupted.
    active_recording = self.recording is not None and self.recording.root == root and self.recording.status == "recording"
    ceiling = recording["limits"]["maxBytes"] - (RECORDING_RESERVE_BYTES if active_recording or recording["status"] == "recording" else 0)
    used = artifact_usage(root, self.resolve_project_path)
    available_bytes = ceiling - used
    if available_bytes <= 0:
        raise RecordingLimitError("Clip output would exceed the recording byte limit")

    class ClipBuffer(io.BytesIO):
        def write(self, value: bytes) -> int:
            check_cancel()
            if self.tell() + len(value) > available_bytes:
                raise RecordingLimitError("Clip output would exceed the recording byte limit")
            return super().write(value)

    from PIL import Image
    images = []
    try:
        for item in selected:
            check_cancel()
            # Never an unbounded read: dimensions checked before decoding, at most 600 RGB frames held, all closed.
            _path, png_bytes = self.verified_evidence_bytes(item)
            with io.BytesIO(png_bytes) as source, Image.open(source) as source_image:
                if source_image.format != "PNG" or source_image.size != (160, 144):
                    raise ValueError("Recorded clip images must be native 160 x 144 PNG framebuffers")
                with source_image.convert("RGBA") as rgba:
                    if digest(rgba.tobytes()) != item["rgbaSha256"]:
                        raise ValueError("A recorded clip framebuffer failed its RGBA integrity check")
                    images.append(rgba.convert("RGB"))
        with ClipBuffer() as buffer:
            images[0].save(buffer, format="GIF", save_all=True, append_images=images[1:], duration=durations, loop=0, optimize=False, disposal=2)
            data = buffer.getvalue()
        with io.BytesIO(data) as source, Image.open(source) as encoded_clip:
            encoded_frame_count = encoded_clip.n_frames
            encoded_duration = 0
            for index in range(encoded_frame_count):
                check_cancel()
                encoded_clip.seek(index)
                encoded_duration += int(encoded_clip.info.get("duration", 0))
    finally:
        for image in images:
            image.close()
    if cuts is not None and (encoded_duration != previous_centiseconds * 10 or encoded_duration > MAX_MONTAGE_SECONDS * 1000):
        raise ValueError("The encoded montage timing differs from its bounded output mapping")
    row = {"path": str(output), "sha256": digest(data), "bytes": len(data), "branchId": branch_id,
           "startFrame": selected[0]["frame"], "endFrame": selected[-1]["frame"],
           "recordingFinalFrame": branch["frame"], "lastEvidenceFrame": last_evidence_frame,
           "partialRecording": partial_recording,
           **({"cuts": cuts} if cuts is not None else {})}
    ledger_data = encoded(row) + b"\n"
    used = artifact_usage(root, self.resolve_project_path)
    # An active attempt keeps its finalization reserve; once closed, clips may use the rest of the same hard cap.
    if used + len(data) + len(ledger_data) > ceiling:
        raise RecordingLimitError("Clip output would exceed the recording byte limit")
    ledger = root / "derived.jsonl"
    if ledger.exists() and (ledger.is_symlink() or ledger.stat().st_size + len(ledger_data) > 1024 * 1024):
        raise RecordingLimitError("The derived-artifact ledger reached its limit")
    output.parent.mkdir(parents=True, exist_ok=True)
    # Parent creation may race an external rename or link: check the same physical boundary again before writing.
    self.validate_clip_destination(output, root)
    if output.exists() or output.is_symlink():
        raise ValueError("A clip requires a new .gif output path; existing files are never overwritten")
    check_cancel()
    # The derived bytes are reserved first: a failed write stays charged, so partial writes cannot escape the quota.
    with ledger.open("ab") as destination:
        destination.write(ledger_data)
    try:
        with output.open("xb") as destination:
            destination.write(data)
    finally:
        if self.recording is not None and self.recording.root == root:
            self.recording.bytes_used = artifact_usage(root, self.resolve_project_path)
    return {"path": str(output), "sha256": row["sha256"], "frameCount": encoded_frame_count, "sourceFrameCount": len(selected),
            "startFrame": row["startFrame"], "endFrame": row["endFrame"], "durationMs": encoded_duration,
            "branchId": branch_id, "recordingPath": str(root), "width": 160, "height": 144,
            "recordingFinalFrame": row["recordingFinalFrame"], "lastEvidenceFrame": last_evidence_frame,
            "partialRecording": partial_recording,
            **({"cuts": cut_mapping, "timing": {
                "mode": "native-game-time", "clockHz": GB_HZ, "dotsPerFrame": FRAME_DOTS,
                "nativeFramePeriods": native_frame_periods,
                "nativeDurationMs": native_frame_periods * FRAME_DOTS * 1000 / GB_HZ,
                "decisionPausesIncluded": False, "sampleDisplay": "hold-until-next-sample", "interpolated": False,
            }} if cuts is not None else {})}
