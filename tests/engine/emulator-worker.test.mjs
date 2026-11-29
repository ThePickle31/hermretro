// engine/src/emulator/emulator.js and its worker: how the service talks to the worker process. Requests go out one JSON
// line each with an id that keeps counting across workers; an answer is matched by its id, and output that is not one
// is passed over; a worker's error becomes an EmulatorTimelineError or an EmulatorError with what is known of its
// execution; a worker that stops fails what was waiting with its last stderr; a request that times out ends the
// worker, or, when asked to keep the session, only itself. The worker is fake-emulator-worker.mjs, started in place of
// Python, so no ROM runs and PyBoy is not needed.
import assert from "node:assert/strict";
import { access, chmod, mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { EmulatorService } from "../../engine/src/emulator/emulator.js";
import { EmulatorError, EmulatorTimelineError } from "../../engine/src/emulator/emulator-errors.js";

const WORKER = fileURLToPath(new URL("./fake-emulator-worker.mjs", import.meta.url));
const SCENARIOS = [
  "ok",
  "timeline",
  "timeline-unknown-buttons",
  "timeline-without-frame",
  "finalized",
  "unknown-execution",
  "unknown-execution-bad-prefix",
  "pre-execution",
  "no-message",
  "noise",
  "crash",
  "silent",
  "silent-state",
];

/** A path as one literal word for the shell: single quotes, each quote in it closed, escaped and reopened. */
const shellWord = (value) => `'${value.replaceAll("'", "'\\''")}'`;

/** A service whose "Python" starts the fake worker, over a project with one folder for each of its scenarios. */
async function service(t, requestTimeoutMs = 5_000) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-emulator-worker-")));
  let emulator;
  // The service gives its recording lease back (a file in the project) as it closes: the project goes after, whatever
  // the close or the setup did.
  t.after(async () => {
    try {
      await emulator?.close();
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
  for (const name of SCENARIOS) await mkdir(path.join(root, name));
  const python = path.join(root, "python");
  await writeFile(python, `#!/bin/sh\nexec ${shellWord(process.execPath)} ${shellWord(WORKER)} "$@"\n`);
  await chmod(python, 0o700);
  emulator = new EmulatorService({ projectRoot: root, pythonPath: python, workerPath: WORKER, requestTimeoutMs });
  return { emulator, root };
}

/** A request once the ended worker's streams have closed: until then the service refuses to start another. */
async function onceClosed(request) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await request();
    } catch (error) {
      if (attempt > 100 || !/Previous worker transport closure is unresolved/.test(error.message)) throw error;
      await new Promise((done) => setTimeout(done, 10));
    }
  }
}

const status = (emulator, root, name) => emulator.recordingStatus({ recordingPath: path.join(root, name) });
/** A rejection as what a tool's result is made from: its class, message and the details it carries. */
async function refusal(promise) {
  const error = await promise.then(
    () => assert.fail("expected a refusal"),
    (caught) => caught,
  );
  assert.ok(error instanceof EmulatorError, `${error}`);
  const details = {};
  for (const key of ["failedActionIndex", "advancedFrames", "startFrame", "frame", "activeButtons", "recordingSpan", "sampledButtons", "appliedButtons", "execution"])
    if (error[key] !== undefined) details[key] = error[key];
  return { name: error.name, timeline: error instanceof EmulatorTimelineError, message: error.message, ...details };
}

test("an answer is matched to its request, and ids keep counting from one", async (t) => {
  const { emulator, root } = await service(t);
  assert.deepEqual(await status(emulator, root, "ok"), { id: 1, recordingPath: path.join(root, "ok") });
  assert.deepEqual(await status(emulator, root, "ok"), { id: 2, recordingPath: path.join(root, "ok") });
  assert.deepEqual(await emulator.status(), { id: 3, state: "idle" });
});

test("output that is not an answer to a request is passed over", async (t) => {
  const { emulator, root } = await service(t);
  assert.deepEqual(await status(emulator, root, "noise"), { id: 1, recordingPath: path.join(root, "noise") });
  assert.deepEqual(await emulator.status(), { id: 2, state: "idle" });
});

test("a worker's timeline error carries how far the timeline got", async (t) => {
  const { emulator, root } = await service(t);
  assert.deepEqual(await refusal(status(emulator, root, "timeline")), {
    name: "EmulatorTimelineError",
    timeline: true,
    message: "The timeline stopped",
    failedActionIndex: 2,
    advancedFrames: 5,
    startFrame: 10,
    frame: 15,
    activeButtons: ["a"],
    recordingSpan: { from: 10, to: 15 },
    sampledButtons: ["b"],
    appliedButtons: ["a", "b"],
  });
  // Applied buttons the emulator does not have are left out; without a frame it is no timeline error.
  assert.deepEqual(await refusal(status(emulator, root, "timeline-unknown-buttons")), {
    name: "EmulatorTimelineError",
    timeline: true,
    message: "The timeline stopped",
    failedActionIndex: 0,
    advancedFrames: 0,
    startFrame: 0,
    frame: 0,
    activeButtons: [],
  });
  assert.deepEqual(await refusal(status(emulator, root, "timeline-without-frame")), {
    name: "EmulatorError",
    timeline: false,
    message: "Not a timeline",
  });
});

test("a worker's other errors carry what is known of their execution", async (t) => {
  const { emulator, root } = await service(t);
  assert.deepEqual(await refusal(status(emulator, root, "unknown-execution")), {
    name: "EmulatorError",
    timeline: false,
    message: "The worker lost track",
    execution: { status: "unknown", confirmedPrefix: { startFrame: 1, frame: 4, advancedFrames: 3 } },
  });
  assert.deepEqual(await refusal(status(emulator, root, "unknown-execution-bad-prefix")), {
    name: "EmulatorError",
    timeline: false,
    message: "The worker lost track",
    execution: { status: "unknown" },
  });
  assert.deepEqual(await refusal(status(emulator, root, "pre-execution")), {
    name: "EmulatorError",
    timeline: false,
    message: "Refused before it ran",
    execution: { status: "pre-execution-rejected" },
  });
  assert.deepEqual(await refusal(status(emulator, root, "no-message")), {
    name: "EmulatorError",
    timeline: false,
    message: "The PyBoy emulator reported an unknown error",
  });
  const finalized = await refusal(status(emulator, root, "finalized"));
  assert.match(finalized.message, /^This recording is finalized; restart the ROM before advancing or changing inputs\. A finalized recording/);
});

test("a worker that stops fails what was waiting with its last stderr, and the next request starts another", async (t) => {
  const { emulator, root } = await service(t);
  assert.deepEqual(await status(emulator, root, "ok"), { id: 1, recordingPath: path.join(root, "ok") });
  assert.deepEqual(await refusal(status(emulator, root, "crash")), {
    name: "EmulatorError",
    timeline: false,
    message: "The PyBoy emulator stopped (exit code 3): boom",
  });
  await assert.rejects(emulator.status(), /No emulator session is running; run a ROM first/);
  assert.deepEqual(await onceClosed(() => status(emulator, root, "ok")), { id: 3, recordingPath: path.join(root, "ok") });
});

test("a request that times out ends the worker, unless it keeps the session", async (t) => {
  // Long enough for a worker to start on a slow machine (each request here but the silent ones starts or reaches one in
  // time), so only the requests that get no answer run out of it.
  const { emulator, root } = await service(t, 3_000);
  assert.deepEqual(await refusal(status(emulator, root, "silent")), {
    name: "EmulatorError",
    timeline: false,
    message: "The emulator recording_status request timed out",
  });
  await assert.rejects(emulator.status(), /No emulator session is running; run a ROM first/);
  assert.deepEqual(await onceClosed(() => status(emulator, root, "silent-state")), {
    id: 2,
    recordingPath: path.join(root, "silent-state"),
  });
  await assert.rejects(
    emulator.status({ keepSession: true }),
    /^EmulatorError: The emulator state request timed out; the session is still running$/,
  );
  assert.deepEqual(await status(emulator, root, "ok"), { id: 4, recordingPath: path.join(root, "ok") });
});

test("closing sends the worker its close and waits for it to end", async (t) => {
  const { emulator, root } = await service(t);
  await status(emulator, root, "ok");
  await emulator.close();
  await access(path.join(root, "closed-by-request"));
  assert.equal(emulator.recordingAccessDiagnostic().localTransports.workerTransportsAwaitingClose, 0);
  await assert.rejects(emulator.status(), /No emulator session is running; run a ROM first/);
});
