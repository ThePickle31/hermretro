// The device capture service (engine/src/device/native-device-capture.js) for a test, its helpers stand-ins
// (native-capture-helper.mjs), with requests to its view and waits for its polls. What a test reads is normalized
// (normalizer) so that ids, ports, tokens, times and durations that change from run to run do not, and is compared with
// its expected copy (expected.mjs).
import { mkdtemp, realpath, rm } from "node:fs/promises";
import { request } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

import { NativeDeviceCaptureService } from "../../engine/src/device/native-device-capture.js";
import { CONNECTION, INVENTORY, JPEG, MP4, NATIVE_SESSION, PNG, RECONNECTION, StandInHelper, sha256 } from "./native-capture-helper.mjs";

const REPOSITORY = fileURLToPath(new URL("../../", import.meta.url));
const MEDIA = new Map([
  [sha256(JPEG), "<the JPEG frame>"],
  [sha256(PNG), "<the PNG screenshot>"],
  [sha256(MP4), "<the MP4 recording>"],
]);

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
export async function until(check, what, ms = 30_000) {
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
 * The answer: its status, its security and Chromatic headers, and its body (JSON, the page, a known medium, or `<bytes>`),
 * and with `raw` the body's bytes as well.
 */
export function call(service, route, options) {
  return callAt(service.status().url, route, options);
}

/** `call` for a view at `base`, a URL ending in `/` (the emulator's listener, say). */
export function callAt(base, route, { method = "GET", headers = {}, body, path: requestPath, raw = false } = {}) {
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
        incoming.on("end", () => {
          const bytes = Buffer.concat(chunks);
          resolve({ ...answer(incoming, bytes), ...(raw ? { bytes } : {}) });
        });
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
