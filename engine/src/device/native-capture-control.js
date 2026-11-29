// Two of a capture session's controls: connecting the selected Chromatic (its USB audio's permission read again
// first), and starting a recording, which the helper confirms later.
import { randomUUID } from "node:crypto";
import { NATIVE_LIMITS, nativeSelectionSchema, nativeStatusSchema } from "../device-capture/native-protocol.js";
import { SESSION_BYTES } from "./native-capture-recording.js";
/** An action that needs capture enabled, refused while it is off. */
export class CaptureDisabledError extends Error {
  constructor() {
    super("Enable device capture in Settings → Connection first.");
  }
}
/**
 * Connects session `a` to the device `configuration` selects from its current list, while capture stays enabled
 * (`enableGeneration`): `permissionRequired` on macOS, and `current()` checks the session is still the service's.
 */
export async function connectDevice(a, configuration, enableGeneration, { permissionRequired, current }) {
  if (
    !configuration ||
    !a.devices ||
    configuration.inventoryId !== a.devices.inventoryId ||
    !a.devicesAt ||
    Date.now() - a.devicesAt >= 60000
  )
    throw new Error("Refresh devices and use the exact selection from the current list.");
  const s = nativeSelectionSchema.parse(configuration.selection);
  if (
    !a.devices.videoDevices.some((d) => d.deviceId === s.videoId && d.label === s.videoLabel) ||
    (s.audioId && !a.devices.audioDevices.some((d) => d.deviceId === s.audioId && d.label === s.audioLabel))
  )
    throw new Error("The selection is not in this session's current device list.");
  if (s.audioId && !permissionRequired)
    throw new Error("USB audio capture is not supported on Linux in this build. Use video only.");
  if (s.audioId) {
    // Passive connected status can carry a bounded permission snapshot.
    // Recheck before using it to decide whether a new connection may start.
    const observationBefore = a.observation;
    const fresh = nativeStatusSchema.parse(await a.helper.request("permission_status"));
    current();
    if (!a.enabled || enableGeneration !== a.enableGeneration) throw new CaptureDisabledError();
    if (!a.devicesAt || Date.now() - a.devicesAt >= 60000)
      throw new Error("Refresh devices and use the exact selection from the current list.");
    // A status event may arrive before this response's continuation.
    if (a.observation === observationBefore) a.observation = fresh;
    if (fresh.permissions.audio !== "authorized") {
      if (a.observation !== fresh && a.observation?.permissions.audio === "authorized")
        throw new Error("USB audio permission changed while connecting. Refresh Connection settings and try again.");
      throw new Error("Enable USB audio in Connection settings to request microphone permission.");
    }
  }
  a.observation = nativeStatusSchema.parse(
    await a.helper.request("connect", {
      inventoryId: configuration.inventoryId,
      selection: { videoDeviceId: s.videoId, ...(s.audioId ? { audioDeviceId: s.audioId } : {}) },
      previewFps: permissionRequired ? 60 : 10,
    }),
  );
  if (!a.enabled || enableGeneration !== a.enableGeneration) {
    a.observation = nativeStatusSchema.parse(await a.helper.request("disconnect"));
    throw new CaptureDisabledError();
  }
  if (
    a.observation.connection !== "connected" ||
    a.observation.selection?.videoDeviceId !== s.videoId ||
    a.observation.selection?.audioDeviceId !== s.audioId
  )
    throw new Error("The native connection did not match the selected Chromatic.");
}
/** Starts a recording of `durationMs` in session `a`; the answer carries `status(captureId)`. */
export function startRecording(a, durationMs, enableGeneration, status) {
  if (a.observation?.connection !== "connected") throw new Error("Connect your Chromatic before recording.");
  if ([...a.recordings.values()].some((r) => ["starting", "recording", "finishing"].includes(r.state)))
    throw new Error("A recording is already active or finishing.");
  if (a.recordings.size >= 2 || SESSION_BYTES - a.totalBytes < NATIVE_LIMITS.maxRecordingBytes)
    throw new Error("This session reached its recording quota. Save your captures and close the session.");
  const captureId = randomUUID(),
    duration = durationMs ?? 180000;
  const recording = {
    captureId,
    state: "starting",
    durationMs: duration,
    deadline: new Date(Date.now() + duration).toISOString(),
  };
  a.recordings.set(captureId, recording);
  recording.timer = setTimeout(() => {
    if (["starting", "recording", "finishing"].includes(recording.state)) {
      recording.state = "failed";
      recording.error = "Native recording deadline passed without a final receipt.";
      a.error = recording.error;
      void a.helper?.close().catch(() => {});
    }
  }, duration + 20000);
  recording.timer.unref?.();
  void a.helper
    .request("start_recording", { captureId, durationMs: duration })
    .then((value) => {
      a.observation = nativeStatusSchema.parse(value);
      if (!a.enabled || enableGeneration !== a.enableGeneration) {
        a.revokePending = true;
        throw new CaptureDisabledError();
      }
      if (a.observation.recording?.captureId !== captureId) throw new Error("Native recording ID did not match.");
      if (recording.state === "starting") recording.state = "recording";
    })
    .catch((error) => {
      recording.state = "failed";
      recording.error = error instanceof Error ? error.message : String(error);
      a.error = recording.error;
      clearTimeout(recording.timer);
    })
    .finally(() => {
      a.working = false;
    });
  return {
    success: true,
    accepted: true,
    captureId,
    deadline: recording.deadline,
    status: status(captureId),
  };
}
