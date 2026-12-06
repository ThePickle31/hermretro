// A stand-in for scripts/emulator_worker.py that speaks its line protocol: one JSON request a line on stdin, one JSON
// answer a line on stdout. What it answers to recording_status is named by the recording folder's name, to play_step
// by the step's frames, and to a replay to action 4 (another is answered as any request is); an open with a recording
// makes its folder; `state` answers unless an earlier request asked it not to; `close` leaves a mark in the project
// before it ends; any other request is answered with its method and parameters, as they reached the worker. The
// emulator's tests start it in place of Python (emulator-fixture.mjs).
import { mkdirSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";
import path from "node:path";

const FINALIZED = "This recording is finalized; restart the ROM before advancing or changing inputs";
// The project folder the service passes as `--root <folder>`.
const root = process.argv[process.argv.indexOf("--root") + 1];
let silentState = false;
const answer = (value) => process.stdout.write(`${JSON.stringify(value)}\n`);
const fail = (id, error) => answer({ id, error });

const scenarios = {
  ok: (id, params) => answer({ id, result: { id, recordingPath: params.recordingPath } }),
  timeline: (id) =>
    fail(id, {
      message: "The timeline stopped",
      failedActionIndex: 2,
      advancedFrames: 5,
      startFrame: 10,
      frame: 15,
      activeButtons: ["a"],
      recordingSpan: { from: 10, to: 15 },
      sampledButtons: ["b"],
      appliedButtons: ["a", "b"],
    }),
  "timeline-unknown-buttons": (id) =>
    fail(id, {
      message: "The timeline stopped",
      failedActionIndex: 0,
      advancedFrames: 0,
      startFrame: 0,
      frame: 0,
      activeButtons: [],
      appliedButtons: ["a", "turbo"],
    }),
  "timeline-without-frame": (id) =>
    fail(id, { message: "Not a timeline", failedActionIndex: 0, advancedFrames: 0, startFrame: 0, activeButtons: [] }),
  finalized: (id) => fail(id, { message: FINALIZED }),
  "unknown-execution": (id) =>
    fail(id, {
      message: "The worker lost track",
      executionStatus: "unknown",
      confirmedPrefix: { startFrame: 1, frame: 4, advancedFrames: 3 },
    }),
  "unknown-execution-bad-prefix": (id) =>
    fail(id, {
      message: "The worker lost track",
      executionStatus: "unknown",
      confirmedPrefix: { startFrame: 1, frame: 4, advancedFrames: 2 },
    }),
  "pre-execution": (id) => fail(id, { message: "Refused before it ran", executionStatus: "pre-execution-rejected" }),
  "no-message": (id) => fail(id, { code: 7 }),
  noise: (id, params) => {
    process.stdout.write("not json at all\n");
    answer({ id: "text", result: "a string id is no answer" });
    answer({ id: id + 1000, result: "an id nobody asked" });
    answer({ id, result: { id, recordingPath: params.recordingPath } });
  },
  crash: () => {
    process.stderr.write("boom\n");
    setTimeout(() => process.exit(3), 50);
  },
  silent: () => {},
  "silent-state": (id, params) => {
    silentState = true;
    answer({ id, result: { id, recordingPath: params.recordingPath } });
  },
};

// What it answers to play_step is named by the step's frames in all.
const steps = {
  5: (id) =>
    fail(id, {
      message: "The step stopped part way",
      failedActionIndex: 0,
      advancedFrames: 2,
      startFrame: 100,
      frame: 102,
      activeButtons: ["a"],
      appliedButtons: ["a"],
      sampledButtons: ["a"],
      recordingSpan: { from: 100, to: 102 },
    }),
  6: (id) =>
    fail(id, { message: "The step stopped at its end", failedActionIndex: 0, advancedFrames: 6, startFrame: 0, frame: 6, activeButtons: [] }),
  7: (id) =>
    fail(id, {
      message: "The worker lost track of the step",
      executionStatus: "unknown",
      confirmedPrefix: { startFrame: 0, frame: 3, advancedFrames: 3 },
    }),
  8: (id) => fail(id, { message: "Refused before the step ran", executionStatus: "pre-execution-rejected" }),
  9: (id) => fail(id, { message: "The step failed" }),
  // A worker that stops in the middle of a step.
  13: () => {
    process.stderr.write("lost in the step\n");
    setTimeout(() => process.exit(4), 50);
  },
  // A step that ran to its end, answered with no image to show for it.
  12: (id) =>
    answer({
      id,
      result: {
        paused: true,
        clock: { mode: "paused" },
        startFrame: 0,
        frame: 12,
        advancedFrames: 12,
        activeButtons: ["a"],
        appliedButtons: ["a"],
        sampledButtons: ["a"],
        width: 160,
        height: 144,
        samples: [],
      },
    }),
  11: (id) =>
    fail(id, { message: "The second input stopped", failedActionIndex: 1, advancedFrames: 7, startFrame: 0, frame: 7, activeButtons: [] }),
};

// A replay to action 4 is answered with a report that holds, and an image that is no PNG.
const replayWithNoImage = (id, params) =>
  answer({
    id,
    result: {
      replay: {
        status: "matched",
        comparedFrames: 10,
        replayedActions: 4,
        toActionIndex: 4,
        coverage: "every-frame",
        deterministic: true,
        source: { recordingPath: params.recordingPath, actionCount: 5 },
      },
      samples: [{ role: "end", frame: 10, pngBase64: "AAAA", sha256: "0".repeat(64) }],
    },
  });

createInterface({ input: process.stdin, crlfDelay: Infinity }).on("line", (line) => {
  const { id, method, params } = JSON.parse(line);
  const scenario =
    (method === "recording_status" && scenarios[path.basename(params.recordingPath)]) ||
    (method === "play_step" && steps[params.inputs.reduce((total, input) => total + input.frames, 0)]) ||
    (method === "replay" && params.toActionIndex === 4 && replayWithNoImage);
  if (scenario) scenario(id, params);
  else if (method === "state") {
    if (!silentState) answer({ id, result: { id, state: "idle" } });
  } else if (method === "open") {
    // A recorded open makes the recording's folder, as the worker does, before it answers.
    if (params.recording?.outputPath) mkdirSync(params.recording.outputPath, { recursive: true });
    answer({ id, result: { method, params } });
  } else if (method === "smoke_run") {
    writeFileSync(path.join(root, "smoke-worker"), String(process.pid));
    if (params.checks[0]?.id !== "silent") answer({ id, result: { method, params } });
  } else if (method === "close") {
    // What the test reads to know the close request itself came, not only the end of the input.
    writeFileSync(path.join(root, "closed-by-request"), "");
    answer({ id, result: { closed: true } });
    process.exit(0);
  } else answer({ id, result: { method, params } });
});
