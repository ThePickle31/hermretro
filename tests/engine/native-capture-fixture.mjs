// The device capture service (engine/src/device/native-device-capture.js) with a stand-in for its native helper: the
// service takes its helper through its helperFactory option, so no device, camera, microphone or helper binary is
// touched. The stand-in answers the helper's requests with what a Chromatic would give (a device list, a connection,
// preview frames and screenshots written into its own session folder, a recording and its final receipt) and records
// each request. What a test reads is normalized (normalizer) so that ids, ports, tokens, times and durations that
// change from run to run do not, and is compared with its expected copy (expected.mjs).
import { createHash, randomUUID } from "node:crypto";
import { mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { request } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

import { NativeDeviceCaptureService } from "../../engine/src/device/native-device-capture.js";

const REPOSITORY = fileURLToPath(new URL("../../", import.meta.url));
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
const MEDIA = new Map([
  [sha256(JPEG), "<the JPEG frame>"],
  [sha256(PNG), "<the PNG screenshot>"],
  [sha256(MP4), "<the MP4 recording>"],
]);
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
  /** Keeps each request for `command` waiting (a poll's status read, say) until the function returned is called. */
  hold(command) {
    let release;
    this.#holds.set(command, new Promise((resolve) => (release = resolve)));
    return () => {
      this.#holds.delete(command);
      release();
    };
  }
  async request(command, payload) {
    this.log.push(payload === undefined ? command : { [command]: payload });
    if (this.#holds.has(command)) {
      this.held++;
      await this.#holds.get(command);
      this.held--;
    }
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
    this.onEvent({
      event: "recording",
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
    this.onEvent({ event: "fatal", error });
  }
  async close() {
    this.log.push("close");
    if (this.closeError) throw this.closeError;
  }
}

const PERMISSIONS = {
  linux: { video: "not_required", audio: "not_supported" },
  darwin: { video: "not_determined", audio: "not_determined" },
};

/**
 * A service for one selected project (generation 1) on `platform`, its helpers stand-ins. `selected` and `deselect`
 * say and change whether the project is still selected; `options` reach the service as they are.
 */
export async function captureService(t, { platform = "linux", ...options } = {}) {
  const projectRoot = await realpath(await mkdtemp(path.join(tmpdir(), "native-capture-project-")));
  const helpers = [];
  let selected = true;
  const service = new NativeDeviceCaptureService({
    platform,
    assetsRoot: path.join(REPOSITORY, "engine/src"),
    deviceAssetsRoot: path.join(REPOSITORY, "player/skins"),
    isSelected: (root, generation) => selected && root === projectRoot && generation === 1,
    helperFactory: async (onEvent) => {
      const directory = await mkdtemp(path.join(await realpath(tmpdir()), "chromatic-native-capture-"));
      const helper = new StandInHelper(directory, onEvent, PERMISSIONS[platform] ?? PERMISSIONS.linux, platform === "darwin");
      helpers.push(helper);
      return helper;
    },
    ...options,
  });
  t.after(async () => {
    await service.dispose().catch(() => {});
    for (const folder of [projectRoot, ...helpers.map((helper) => helper.ready.sessionDir)])
      await rm(folder, { recursive: true, force: true });
  });
  const folders = () => [
    [projectRoot, "<project>"],
    ...helpers.map((helper) => [helper.ready.sessionDir, "<native-folder>"]),
  ];
  return { service, projectRoot, helper: () => helpers.at(-1), deselect: () => (selected = false), normalize: normalizer(folders) };
}

/** Waits for `check()` to hold, as the service's polls (every 100 ms, or 1000/60 ms connected on macOS) make it hold. */
export async function until(check, what, ms = 5000) {
  const end = Date.now() + ms;
  while (!check()) {
    if (Date.now() > end) throw new Error(`Timed out waiting for ${what}.`);
    await delay(5);
  }
}

/**
 * `attempt()` until `done(result)` holds, for a request that the service's own poll, running at its own times, can
 * find busy (a clock sample, a trace change): the first result that is not, or the last one tried.
 */
export async function retried(attempt, done, tries = 100) {
  let result;
  for (let tried = 0; tried < tries; tried++) {
    result = await attempt();
    if (done(result)) break;
    await delay(2);
  }
  return result;
}

/** What a promise settled with: its value, or its error's message. */
export async function settled(promise) {
  try {
    return { resolved: await promise };
  } catch (error) {
    return { rejected: error instanceof Error ? error.message : String(error) };
  }
}

const HEADERS = [
  "content-type",
  "cache-control",
  "content-security-policy",
  "content-disposition",
  "cross-origin-resource-policy",
  "permissions-policy",
  "referrer-policy",
  "x-content-type-options",
  "x-frame-options",
];
// Headers the run decides: durations, and the helper's state sequence, which each poll raises.
const VARYING_HEADERS = new Set([
  "x-chromatic-state-sequence",
  "x-chromatic-read-duration-ms",
  "x-chromatic-cache-published-at-ms",
  "x-chromatic-wait-duration-ms",
  "server-timing",
]);

/**
 * An HTTP request to the session's loopback view (`route` under its token), the browser's headers given: `host` and,
 * with a body, `origin`, `content-type` and `content-length`, each changed or left out (`undefined`) by `headers`.
 * The answer: its status, its security and Chromatic headers, and its body (JSON, the page, a known medium, or `<bytes>`).
 */
export function call(service, route, options) {
  return callAt(service.status().url, route, options);
}

/** `call` for a view at `base`, a URL ending in `/` (the emulator's listener, say). */
export function callAt(base, route, { method = "GET", headers = {}, body, path: requestPath } = {}) {
  const view = new URL(base);
  const data = body === undefined ? undefined : Buffer.from(typeof body === "string" ? body : JSON.stringify(body));
  const sent = {
    host: view.host,
    ...(data ? { origin: view.origin, "content-type": "application/json", "content-length": data.length } : {}),
    ...headers,
  };
  return new Promise((resolve, reject) => {
    const outgoing = request(
      {
        host: "127.0.0.1",
        port: view.port,
        method,
        path: requestPath ?? `${view.pathname}${route}`,
        headers: Object.fromEntries(Object.entries(sent).filter(([, value]) => value !== undefined)),
      },
      (incoming) => {
        const chunks = [];
        incoming.on("data", (chunk) => chunks.push(chunk));
        incoming.on("end", () => resolve(answer(incoming, Buffer.concat(chunks))));
      },
    );
    outgoing.on("error", reject);
    outgoing.end(data);
  });
}

/** An answer as `call` reports it. */
export function answer(incoming, bytes) {
  const headers = {};
  for (const [name, value] of Object.entries(incoming.headers))
    if (HEADERS.includes(name) || name.startsWith("x-chromatic-") || name === "server-timing")
      headers[name] = VARYING_HEADERS.has(name) ? "<varies>" : value;
  const type = incoming.headers["content-type"] ?? "";
  const body = !bytes.length
    ? undefined
    : type.startsWith("application/json")
      ? JSON.parse(bytes.toString("utf8"))
      : type.startsWith("text/html")
        ? bytes.includes("Synthetic native UI review") ? "<the page, marked a synthetic review>" : "<the page>"
        : (MEDIA.get(sha256(bytes)) ?? "<bytes>");
  return { status: incoming.statusCode, headers, ...(body === undefined ? {} : { body }) };
}

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g;
const TIME = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z$/;
const FIXED = new Map([
  [NATIVE_SESSION, "<native-session>"],
  [CONNECTION, "<connection>"],
  [INVENTORY, "<inventory>"],
  [RECONNECTION, "<reconnection>"],
]);
// Durations and instants the run decides, and the helper's state sequence, which each poll raises.
const VARYING = (key) => key === "stateSequence" || (/(?:Ms|At)$/.test(key) && !["durationMs", "requestedDurationMs"].includes(key));
// Diagnostics whose counts and durations follow the polls (and restart with them): only their shape is compared.
const SHAPES = new Set(["previewCacheMetrics", "diagnosticTrace", "previousDiagnosticTrace"]);

/**
 * A function from a value to its JSON text with what changes between runs replaced: the folders `folders()` names, the
 * view's URL, a session's captures folder, ids (each `<id-N>` in the order first seen, across every call of this function), times, durations and
 * the state sequence. The diagnostics in SHAPES keep only their shape.
 */
export function normalizer(folders) {
  const ids = new Map();
  const text = (value) => {
    for (const [folder, name] of folders()) value = value.split(folder).join(name);
    value = value.replace(/http:\/\/127\.0\.0\.1:\d+\/[a-f0-9]{64}\//g, "<view>/").replace(/127\.0\.0\.1:\d+/g, "<loopback>");
    // A session's captures folder is named by the digest of its identity, which holds the session's id.
    value = value.replace(/\/captures\/[a-f0-9]{64}\//g, "/captures/<session-digest>/");
    value = value.replace(UUID, (id) => {
      if (FIXED.has(id)) return FIXED.get(id);
      if (!ids.has(id)) ids.set(id, `<id-${ids.size + 1}>`);
      return ids.get(id);
    });
    return TIME.test(value) ? "<time>" : value;
  };
  // Counts and durations, measured or not yet (null, or left out), follow the polls, and so does a list's length: a
  // shape keeps what is not a number (names, reasons, flags) and the objects that hold it.
  const measured = (value) => typeof value === "number" || value === null || value === undefined;
  const shape = (value) =>
    typeof value === "string"
      ? text(value)
      : Array.isArray(value)
        ? "<list>"
        : value && typeof value === "object"
          ? Object.fromEntries(
              Object.entries(value)
                .filter(([, item]) => !measured(item))
                .map(([key, item]) => [key, shape(item)]),
            )
          : value;
  const walk = (value, key) => {
    if (typeof value === "string") return text(value);
    if (typeof value === "number") return VARYING(key) ? "<n>" : value;
    if (Array.isArray(value)) return value.map((item) => walk(item, key));
    if (value && typeof value === "object")
      return SHAPES.has(key) ? shape(value) : Object.fromEntries(Object.entries(value).map(([name, item]) => [name, walk(item, name)]));
    return value;
  };
  return (value) => `${JSON.stringify(walk(value, ""), null, 2)}\n`;
}

/** A scenario's steps, each a name and what it gave, compared at the end with the expected copy `name`. */
export function steps(matches, normalize) {
  const recorded = [];
  return {
    add: (step, value) => recorded.push({ step, value }),
    check: (name) => matches(name, normalize(recorded)),
  };
}
