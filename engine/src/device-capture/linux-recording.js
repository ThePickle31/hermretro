// A Linux recording: the file FFmpeg's WebM pipe writes, with its digest and packet evidence, and what it reports while
// it runs, once it finishes, and when it never started.
import { createHash } from "node:crypto";
import { constants } from "node:fs";
import { open } from "node:fs/promises";
import path from "node:path";
import { LinuxPacketStats } from "./linux-packet-stats.js";
import { NATIVE_LIMITS } from "./native-protocol.js";
/** How much longer than requested a recording's reported duration may run. */
const DURATION_GRACE_MS = 15000;
/** A new recording `id` of `duration` ms in `directory`, its file created there; `started`, `deadline` and `expires`
 * are its one deadline, taken before the preview closed. */
export async function openRecording(directory, { id, duration, started, deadline, expires }) {
  const basename = `capture-${id}.webm`,
    file = await open(
      path.join(directory, basename),
      constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW,
      0o600,
    );
  return {
    id,
    basename,
    file,
    bytes: 0,
    digest: createHash("sha256"),
    stats: new LinuxPacketStats(),
    requested: duration,
    started,
    deadline,
    expires,
    reason: "stop",
  };
}
/** The WebM pipe's consumer: each chunk written whole to the recording's file and digest, within its byte limit. */
export function recordingWriter(recording) {
  return async (bytes) => {
    if (recording.bytes + bytes.length > NATIVE_LIMITS.maxRecordingBytes) {
      recording.reason = "limit";
      throw new Error("Linux recording reached its byte limit; its partial file is retained.");
    }
    let offset = 0;
    while (offset < bytes.length) {
      const result = await recording.file.write(bytes, offset, bytes.length - offset);
      if (!result.bytesWritten) throw new Error("Linux recording write stopped.");
      recording.digest.update(bytes.subarray(offset, offset + result.bytesWritten));
      recording.bytes += result.bytesWritten;
      offset += result.bytesWritten;
    }
  };
}
/** A recording that is still running, as the status reports it. */
export function recordingProgress(r) {
  return {
    captureId: r.id,
    state: "recording",
    durationMs: Math.min(performance.now() - r.started, r.requested + DURATION_GRACE_MS),
    requestedDurationMs: r.requested,
    deadlineUnixMs: r.deadline,
    videoSamples: r.stats.count,
    audioSamples: 0,
    droppedVideoSamples: null,
    droppedAudioSamples: 0,
  };
}
/** A recording whose producer ended for `reason`, its file closed, with the session's `processes` so far. */
export function finishedRecording(r, reason, processes) {
  const durationMs = Math.min(Math.max(0, performance.now() - r.started), r.requested + DURATION_GRACE_MS);
  return {
    captureId: r.id,
    state: r.error ? (r.bytes ? "partial" : "failed") : "complete",
    basename: r.bytes ? r.basename : null,
    format: "webm",
    bytes: r.bytes,
    sha256: r.bytes ? r.digest.digest("hex") : null,
    durationMs,
    requestedDurationMs: r.requested,
    videoSamples: r.stats.count,
    audioSamples: 0,
    droppedVideoSamples: null,
    droppedAudioSamples: 0,
    reason: r.reason === "limit" ? "limit" : reason,
    error: r.error ? { code: "LINUX_RECORDING_FAILED", message: r.error.message.slice(0, 2000) } : null,
    devicesReleased: true,
    processes: processes.map((record) => ({ ...record })),
    sampleEvidence: "encoded-output",
    encodedDurationMs: Math.max(0, ((r.stats.lastPTS ?? 0) - (r.stats.firstPTS ?? 0) + r.stats.lastDuration) * 1000),
    sourceGeneration: r.generation,
    sourceClock: "ffmpeg-relative-input",
  };
}
/** A recording whose producer never started, for `error`, with the session's `processes` so far. */
export function unstartedRecording(r, error, processes) {
  return {
    captureId: r.id,
    state: "failed",
    basename: null,
    format: "webm",
    bytes: 0,
    sha256: null,
    durationMs: Math.min(performance.now() - r.started, r.requested + DURATION_GRACE_MS),
    requestedDurationMs: r.requested,
    videoSamples: 0,
    audioSamples: 0,
    droppedVideoSamples: null,
    droppedAudioSamples: 0,
    reason: "error",
    error: {
      code: "LINUX_RECORDING_NOT_STARTED",
      message: String(error instanceof Error ? error.message : error).slice(0, 2000),
    },
    devicesReleased: true,
    sampleEvidence: "encoded-output",
    processes: processes.map((record) => ({ ...record })),
  };
}
