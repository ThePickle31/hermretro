// engine/src/device/chromatic.js: the Chromatic device service with a stand-in for the vendor tool (the service takes
// its executor as an option), so no device or vendor binary is touched. A device listing is run once for each of the
// representative ways a vendor run ends: a good answer, the vendor's own error with and without its recovery, a nonzero exit, output that
// is cut short, truncated, not UTF-8 or not JSON, a run stopped by a signal, a process that never started, and a wrong
// envelope. (A play's JSONL stream and a Windows elevated run are not reached here.) Each settled
// operation is compared with its expected copy in tests/engine/chromatic-service/ (expected.mjs).
import { mkdtemp, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { ChromaticService } from "../../engine/src/device/chromatic.js";
import { expectedCopies } from "./expected.mjs";

const matches = expectedCopies(new URL("./chromatic-service/", import.meta.url));
const NOW = Date.parse("2026-11-28T12:00:00.000Z");
const TARGET = { platform: "linux", arch: "x64", glibcVersion: "2.39" };

const device = (player) => ({
  player,
  location: { bus_id: "1", port_chain: [player] },
  gwu2x: { vendor_id: 0x33aa, product_id: 0x0120 },
  player_function: { vendor_id: 0x374e, product_id: 0x0100 + player },
});
const envelope = (fields) => ({ schema_version: 1, operation: "list-devices", ...fields });
const listed = envelope({ ok: true, result: { devices: [device(1), device(2), device(2)], unmatched: [] }, error: null });

/** A vendor run as runChromaticCaptured reports it: `stdout` written, its process started, exited and closed. */
function run(stdout, { exitCode = 0, stderr = "", stream = {}, process: overrides = {}, observationErrors = [] } = {}) {
  return (args, onEvent, onOutput) => {
    const out = Buffer.from(typeof stdout === "string" ? stdout : JSON.stringify(stdout));
    const err = Buffer.from(stderr);
    onEvent({ type: "started", pid: 4242 });
    if (out.length) onOutput("stdout", out);
    if (err.length) onOutput("stderr", err);
    const capture = (bytes) => ({
      text: bytes.toString("utf8"),
      bytes: bytes.length,
      endObserved: true,
      closeObserved: true,
      truncated: false,
      utf8Valid: true,
    });
    return Promise.resolve({
      pid: 4242,
      spawn: true,
      exit: { code: exitCode, signal: null },
      close: { code: exitCode, signal: null },
      stdout: { ...capture(out), ...stream },
      stderr: capture(err),
      observationErrors,
      ...overrides,
    });
  };
}

const SCENARIOS = {
  "a good answer": run(listed),
  "the vendor's error": run(envelope({ ok: false, result: null, error: { code: "device_busy", message: "The device is busy." } }), { exitCode: 2 }),
  "the vendor's error with recovery": run(
    envelope({ ok: false, result: null, error: { code: "device.permission_denied", message: "Permission denied opening the device." } }),
    { exitCode: 1 },
  ),
  "another player on the device": run(
    envelope({ ok: false, result: null, error: { code: "device.player_ambiguous", message: "Two devices answer.", details: { requested_player: 2 } } }),
    { exitCode: 1 },
  ),
  "an error answer that exited 0": run(envelope({ ok: false, result: null, error: { code: "x", message: "Odd." } })),
  "a nonzero exit with a good answer": run(listed, { exitCode: 3 }),
  "output cut short": run(listed, { stream: { endObserved: false } }),
  "an observation error": run(listed, { observationErrors: ["a pipe broke"] }),
  "output truncated": run(listed, { stream: { truncated: true } }),
  "output not UTF-8": run(listed, { stream: { utf8Valid: false } }),
  "output not JSON": run("not json"),
  "a run stopped by a signal": run(listed, { process: { exit: { code: null, signal: "SIGTERM" }, close: { code: null, signal: "SIGTERM" } } }),
  "a wrong envelope": run({ schema_version: 2, operation: "list-devices", ok: true, result: {}, error: null }),
  "a device list of the wrong shape": run(envelope({ ok: true, result: { devices: "none", unmatched: [] }, error: null })),
  "a process that never started": () =>
    Promise.resolve({
      error: { message: "spawn ENOENT" },
      close: { code: -2, signal: null },
      stdout: { text: "", bytes: 0, endObserved: true, closeObserved: true, truncated: false, utf8Valid: true },
      stderr: { text: "", bytes: 0, endObserved: true, closeObserved: true, truncated: false, utf8Valid: true },
      observationErrors: [],
    }),
  "an executor that throws": () => Promise.reject(new Error("the executor failed")),
};

/** A journal folder the service makes itself, in a new folder only this user can write (as the journal requires). */
async function stateRoot(t) {
  const parent = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-chromatic-")));
  t.after(() => rm(parent, { recursive: true, force: true }));
  return path.join(parent, "chromatic");
}

/** The service's answers made comparable: its random IDs named in the order they first appear, its state folder <state>. */
function comparable(value, state) {
  const ids = new Map();
  const text = JSON.stringify(value)
    .split(JSON.stringify(state).slice(1, -1))
    .join("<state>")
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g, (id) => {
      if (!ids.has(id)) ids.set(id, `<id-${ids.size + 1}>`);
      return ids.get(id);
    });
  return JSON.parse(text);
}

/** Run one device listing to its end: the operation as its status reads once it has settled. */
async function settled(service, input) {
  let operation = service.execute(input);
  for (let turn = 0; operation.state === "running" && turn < 200; turn++) {
    await new Promise((done) => setImmediate(done));
    operation = service.execute({ command: "operation_status", operationId: operation.operationId });
  }
  return operation;
}

test("a device listing tells how its vendor run ended, for representative ways it ends", async (t) => {
  const outcomes = [];
  for (const [name, execute] of Object.entries(SCENARIOS)) {
    const state = await stateRoot(t);
    const service = new ChromaticService({ stateRoot: state, execute, now: () => NOW, ...TARGET });
    let outcome;
    try {
      outcome = { operation: await settled(service, { command: "list_devices" }) };
    } catch (error) {
      outcome = { refused: `${error.name}: ${error.message}` };
    }
    await service.close();
    outcomes.push(`${JSON.stringify(name)}: ${JSON.stringify(comparable(outcome, state))}`);
  }
  await matches("listings", `{\n${outcomes.join(",\n")}\n}\n`);
});

test("a service's status, and the inputs it refuses before any vendor run", async (t) => {
  const state = await stateRoot(t);
  const service = new ChromaticService({ stateRoot: state, execute: SCENARIOS["a good answer"], now: () => NOW, ...TARGET });
  t.after(() => service.close());
  const call = (input, root) => {
    try {
      return { returned: service.execute(input, root) };
    } catch (error) {
      return { refused: `${error.code}: ${error.message}` };
    }
  };
  const cases = [
    ["status", { command: "status" }],
    ["an unknown command", { command: "erase" }],
    ["a field the command does not take", { command: "list_devices", confirm: true }],
    ["an operation's status by neither id", { command: "operation_status" }],
    ["an operation's status by both ids", { command: "operation_status", operationId: "a", requestId: "b" }],
    ["a detection without a requestId", { command: "detect_cartridge", deviceToken: "x", confirm: true }],
    ["a detection not confirmed", { command: "detect_cartridge", requestId: "r1", deviceToken: "x" }],
    ["a detection of no selected device", { command: "detect_cartridge", requestId: "r2", deviceToken: "x", confirm: true }],
    ["driver setup in another session", { command: "install_drivers", requestId: "r3", sessionId: "other", confirm: true }],
  ];
  const outcomes = cases.map(([name, input]) => `${JSON.stringify(name)}: ${JSON.stringify(comparable(call(input), state))}`);
  await matches("refusals", `{\n${outcomes.join(",\n")}\n}\n`);
});

test("a flash or a play starts with a ROM binding and play time it takes, and is refused with one it does not", async (t) => {
  const sha = "a".repeat(64);
  const rom = { romPath: "game.gb", expectedSha256: sha, expectedSizeBytes: 0x8000 };
  /** Each case on a service of its own that has just listed its devices, with the token of the first. */
  const call = async (input, root) => {
    const state = await stateRoot(t);
    const service = new ChromaticService({ stateRoot: state, execute: SCENARIOS["a good answer"], now: () => NOW, ...TARGET });
    try {
      const [{ deviceToken }] = (await settled(service, { command: "list_devices" })).result.devices;
      const started = service.execute({ requestId: "r1", deviceToken, confirm: true, ...input }, root === null ? null : state);
      // A case that passes its checks starts an operation: only its command is kept, not the run it starts.
      return { started: started.command };
    } catch (error) {
      return { refused: `${error.code}: ${error.message}` };
    } finally {
      await service.close();
    }
  };
  const cases = [
    ["a flash with a binding it takes", { command: "flash", ...rom }],
    ["a flash with no ROM", { command: "flash", ...rom, romPath: undefined }],
    ["a flash with no root", { command: "flash", ...rom }, null],
    ["a flash with a digest in capitals", { command: "flash", ...rom, expectedSha256: sha.toUpperCase() }],
    ["a flash of a ROM too small", { command: "flash", ...rom, expectedSizeBytes: 0x14f }],
    ["a flash of a ROM over 8 MiB", { command: "flash", ...rom, expectedSizeBytes: 8 * 1024 * 1024 + 1 }],
    ["a play of 300 seconds with isolated saves", { command: "play", ...rom, durationSeconds: 300, saveMode: "isolated" }],
    ["a play of 0 seconds", { command: "play", ...rom, durationSeconds: 0 }],
    ["a play of 301 seconds", { command: "play", ...rom, durationSeconds: 301 }],
    ["a play with an unknown save mode", { command: "play", ...rom, saveMode: "shared" }],
  ];
  const outcomes = [];
  for (const [name, input, root] of cases) outcomes.push(`${JSON.stringify(name)}: ${JSON.stringify(await call(input, root))}`);
  await matches("rom-refusals", `{\n${outcomes.join(",\n")}\n}\n`);
});
