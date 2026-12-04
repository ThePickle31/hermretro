// A stand-in for the device capture service's native helper (engine/src/device/native-device-capture.js takes its
// helper through its helperFactory option), so no device, camera, microphone or helper binary is touched. It answers
// the helper's requests with what a Chromatic would give (a device list, a connection, preview frames and screenshots
// written into its own session folder, a recording and its final receipt), records each request, and can hold a
// request or fail as the helper would.
import { createHash, randomUUID } from "node:crypto";
import { writeFile } from "node:fs/promises";
import path from "node:path";

import { nativeEventSchema } from "../../engine/src/device-capture/native-protocol.js";

export const NATIVE_SESSION = "5e55a1e5-0000-4000-8000-000000000001";
export const CONNECTION = "c0aaec7e-0000-4000-8000-000000000002";
export const INVENTORY = "1aeae700-0000-4000-8000-000000000003";
/** A second connection's id, for a reconnect. */
export const RECONNECTION = "c0aaec7e-0000-4000-8000-000000000004";
/** A 16 by 16 JPEG preview, a 16 by 16 PNG screenshot and the head of an MP4 recording. */
export const JPEG = Buffer.from(
  "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAQABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAP/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAwX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwCWN//9k=",
  "base64",
);
export const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAABAAAAAQAQMAAAAlPW0iAAAAA1BMVEUgQICC9rcfAAAADElEQVQI12NgIA0AAAAwAAHHqoWOAAAAAElFTkSuQmCC",
  "base64",
);
export const MP4 = Buffer.concat([Buffer.from([0, 0, 0, 16]), Buffer.from("ftypisom"), Buffer.alloc(4), Buffer.alloc(48, 7)]);
export const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
export const VIDEO = { videoId: "video-1", videoLabel: "Chromatic - Player 01" };
export const AUDIO = { audioId: "audio-1", audioLabel: "Microphone (Chromatic - Player 01)" };
const TIMING = { clock: "system-uptime", callbackReceivedAtMs: 1, encodeStartedAtMs: 2, encodeFinishedAtMs: 3, publishedAtMs: 4 };

/** The native helper as the service sees it: `ready`, `request` and `close`, and its events through `onEvent`. */
export class StandInHelper {
  log = [];
  /** A command and the error each request for it throws. */
  failures = new Map();
  closeError;
  connection = "disconnected";
  selection = null;
  latest = null;
  recording = null;
  lastError = null;
  /** The connection the helper's next frames belong to. */
  connectionId = CONNECTION;
  /** How many requests a hold is keeping waiting. */
  held = 0;
  #holds = new Map();
  #sequence = 0;
  #frames = 0;
  #files = 0;
  constructor(sessionDir, onEvent, permissions, timed) {
    this.ready = { sessionId: NATIVE_SESSION, sessionDir };
    this.onEvent = onEvent;
    this.permissions = { ...permissions };
    this.timed = timed;
  }
  #identity() {
    return { sessionId: NATIVE_SESSION, stateSequence: ++this.#sequence };
  }
  status() {
    return {
      ...this.#identity(),
      connection: this.connection,
      selection: this.selection,
      permissions: { ...this.permissions },
      source: null,
      recording: this.recording,
      latestFrame: this.latest,
      lastError: this.lastError,
    };
  }
  /** An event to the service, as the helper's protocol has it: one the protocol does not have fails the test. */
  #send(event) {
    this.onEvent(nativeEventSchema.parse(event));
  }
  async #file(name, bytes) {
    await writeFile(path.join(this.ready.sessionDir, name), bytes, { mode: 0o600 });
    return { basename: name, bytes: bytes.length, sha256: sha256(bytes) };
  }
  /** A new preview frame, as the helper publishes one while connected. */
  async publish() {
    const frameId = ++this.#frames;
    this.latest = {
      frameId,
      ...(await this.#file(`frame-${frameId}.jpg`, JPEG)),
      width: 16,
      height: 16,
      sourcePTS: frameId,
      format: "jpeg",
      connectionId: this.connectionId,
      previewSequence: frameId,
      ...(this.timed ? { timing: TIMING } : {}),
    };
  }
  /**
   * Keeps each request for `command` waiting (a poll's status read, say) until the function returned is called: its
   * answer made when it is let go, or, `answered`, made first and held back.
   */
  hold(command, { answered = false } = {}) {
    let release;
    this.#holds.set(command, { answered, until: new Promise((resolve) => (release = resolve)) });
    return () => {
      this.#holds.delete(command);
      release();
    };
  }
  async request(command, payload) {
    this.log.push(payload === undefined ? command : { [command]: payload });
    const hold = this.#holds.get(command);
    if (!hold) return this.#answer(command, payload);
    this.held++;
    const answer = hold.answered ? this.#answer(command, payload) : undefined;
    // An answer made first must not fail unseen while it waits: it is read once the hold ends.
    answer?.catch(() => {});
    await hold.until;
    this.held--;
    return answer ?? this.#answer(command, payload);
  }
  async #answer(command, payload) {
    if (this.failures.has(command)) throw this.failures.get(command);
    if (command === "status" || command === "permission_status" || command === "stop_recording") return this.status();
    if (command === "list")
      return {
        ...this.#identity(),
        inventoryId: INVENTORY,
        permissions: { ...this.permissions },
        videoDevices: [
          { deviceId: VIDEO.videoId, label: VIDEO.videoLabel, player: "01", formats: [{ width: 160, height: 144, minFps: 1, maxFps: 60 }] },
        ],
        audioDevices: [{ deviceId: AUDIO.audioId, label: AUDIO.audioLabel, player: "01" }],
        counts: {
          video: { total: 1, unlabeled: 0, unsupported: 0, omitted: 0 },
          audio: { total: 1, unlabeled: 0, unsupported: 0, omitted: 0 },
        },
      };
    if (command === "connect") {
      const { videoDeviceId, audioDeviceId } = payload.selection;
      this.connection = "connected";
      this.selection = { videoDeviceId, videoLabel: VIDEO.videoLabel, player: "01" };
      if (audioDeviceId) Object.assign(this.selection, { audioDeviceId, audioLabel: AUDIO.audioLabel });
      await this.publish();
      return this.status();
    }
    if (command === "disconnect") {
      Object.assign(this, { connection: "disconnected", selection: null, latest: null });
      return this.status();
    }
    if (command === "request_permission") {
      this.permissions[payload.media] = "authorized";
      return this.status();
    }
    if (command === "live_frame") return { ...this.#identity(), ...this.latest, leaseId: randomUUID() };
    if (command === "release_frame") return { ...this.#identity(), leaseId: payload.leaseId, released: true };
    if (command === "screenshot") {
      const file = await this.#file(`shot-${++this.#files}.png`, PNG);
      return { ...this.#identity(), frameId: this.#frames, ...file, width: 16, height: 16, sourcePTS: this.#frames, format: "png", connectionId: CONNECTION };
    }
    if (command === "clock") return { ...this.#identity(), clock: "system-uptime", uptimeMs: 1_000_000 };
    if (command === "start_recording") {
      this.recording = {
        captureId: payload.captureId,
        state: "recording",
        durationMs: 0,
        requestedDurationMs: payload.durationMs,
        deadlineUnixMs: 0,
        videoSamples: 0,
        audioSamples: 0,
        droppedVideoSamples: 0,
        droppedAudioSamples: 0,
      };
      return this.status();
    }
    throw new Error(`The stand-in helper does not know ${command}.`);
  }
  /** The recording's final receipt, as the helper sends it when the recording ends: `fields` change it. */
  async finishRecording(fields = {}) {
    const { captureId, requestedDurationMs } = this.recording;
    const file = await this.#file(`recording-${++this.#files}.mp4`, MP4);
    this.recording = null;
    this.#send({
      event: "recording_finished",
      ...this.#identity(),
      recording: {
        captureId,
        state: "complete",
        ...file,
        format: "mp4",
        durationMs: requestedDurationMs,
        requestedDurationMs,
        videoSamples: 60,
        audioSamples: 0,
        droppedVideoSamples: 0,
        droppedAudioSamples: 0,
        reason: "duration",
        error: null,
        devicesReleased: true,
        ...fields,
      },
    });
  }
  /** The helper failing, as it reports it: a fatal event, and every status after it failed with that error. */
  fail(error) {
    Object.assign(this, { connection: "failed", latest: null, recording: null, lastError: error });
    this.#send({ event: "fatal", sessionId: NATIVE_SESSION, error, devicesReleased: false });
  }
  async close() {
    this.log.push("close");
    if (this.closeError) throw this.closeError;
  }
}
