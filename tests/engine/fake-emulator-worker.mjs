// A stand-in for scripts/emulator_worker.py that speaks its line protocol: one JSON request a line on stdin, one JSON
// answer a line on stdout. What it answers to recording_status is named by the recording folder's name, and to
// play_step by the step's frames (another is answered as any request is); `state` answers unless an earlier request
// asked it not to; `close` leaves a mark in the project before it ends; any other request is answered with its method
// and parameters, as they reached the worker. The emulator's tests start it in place of Python (emulator-fixture.mjs).
import { writeFileSync } from "node:fs";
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
  11: (id) =>
    fail(id, { message: "The second input stopped", failedActionIndex: 1, advancedFrames: 7, startFrame: 0, frame: 7, activeButtons: [] }),
};

createInterface({ input: process.stdin, crlfDelay: Infinity }).on("line", (line) => {
  const { id, method, params } = JSON.parse(line);
  const scenario =
    (method === "recording_status" && scenarios[path.basename(params.recordingPath)]) ||
    (method === "play_step" && steps[params.inputs.reduce((total, input) => total + input.frames, 0)]);
  if (scenario) scenario(id, params);
  else if (method === "state") {
    if (!silentState) answer({ id, result: { id, state: "idle" } });
  } else if (method === "close") {
    // What the test reads to know the close request itself came, not only the end of the input.
    writeFileSync(path.join(root, "closed-by-request"), "");
    answer({ id, result: { closed: true } });
    process.exit(0);
  } else answer({ id, result: { method, params } });
});
