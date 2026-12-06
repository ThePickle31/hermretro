import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { PNG } from "pngjs";

const { registerEmulatorReachTools } = await import("../../engine/src/tool-domains/emulator-reach.js");
const { createToolResults } = await import("../../engine/src/tool-domains/results.js");
const { compileReach } = await import("../../engine/src/debug/reach-goal.js");
const { EmulatorError } = await import("../../engine/src/emulator/emulator-errors.js");

const HALL = 5 | (0x4100 << 8);
const SYMBOLS = {
  sceneAddress: 0xc0a0,
  scenes: [{ name: "Hall", type: "TOPDOWN", symbol: "scene_hall", bank: 5, address: 0x4100 }],
  variable: () => ({ name: "Lives", symbol: "VAR_LIVES", address: 0xd010 }),
  live: undefined,
  liveReason: "no live symbols in this stand-in",
};
const GOAL = { scene: "Hall" };
const AVOID = [{ variable: "Lives", below: 3 }];
const START = 100;
const pin = (events) => ({ eventCount: events, byteLength: events * 100, sha256: String(events).padStart(64, "0") });
const SPAN = (from, to, fromFrame, toFrame) => ({
  sessionId: "a".repeat(32),
  branchId: "branch-0001",
  fromActionIndex: from,
  toActionIndex: to,
  fromFrame,
  toFrame,
  fromPrefixPin: pin(from),
  prefixPin: pin(to),
  emptyInterval: from === to,
});

function sample(frame) {
  const png = PNG.sync.write(new PNG({ width: 160, height: 144 }));
  return { frame, sha256: createHash("sha256").update(png).digest("hex"), pngBase64: png.toString("base64") };
}

const FOUND = {
  outcome: "found",
  inputs: [
    { buttons: ["right"], frames: 3_000 },
    { buttons: [], frames: 700 },
  ],
  frames: 3_700,
  margins: {
    survivalRate: 0.5,
    trials: 4,
    complete: true,
    narrowestWindow: { frames: 1, frame: 3_000, scene: HALL },
    failures: [{ scene: HALL, x: 32, y: 48, stop: 0, count: 3 }],
  },
  searchMs: 1_200,
  emulatedFrames: 40_000,
};

function reachTool(plan, steps = []) {
  const handlers = new Map();
  const seen = { plans: [], steps: [] };
  let active = true;
  const service = {
    get active() {
      return active;
    },
    status: async () => ({ romSha256: "b".repeat(64), frame: START }),
    reachPlan: async (request) => {
      seen.plans.push(request);
      return plan;
    },
    playStep: async (options, _signal, watch) => {
      seen.steps.push(options.inputs);
      const answer = steps[seen.steps.length - 1](options.inputs, watch);
      if (answer instanceof Error) {
        active = answer.lost !== true;
        throw answer;
      }
      return answer;
    },
    control: async () => ({}),
  };
  const emulator = {
    service,
    get active() {
      return active;
    },
    perform: (action) => action(new AbortController().signal),
    reachGoal: async (request) => compileReach(request, SYMBOLS),
  };
  registerEmulatorReachTools(
    { registerTool: (name, _config, handler) => handlers.set(name, handler) },
    { emulator, ...createToolResults((value) => value) },
  );
  const call = (input) =>
    handlers.get("emulator_reach")({ goal: GOAL, avoid: AVOID, ...input }, { signal: new AbortController().signal });
  return { call, seen };
}

function played(start, inputs, { stopped, events = [], truncated, span } = {}) {
  const frames = inputs.reduce((total, input) => total + input.frames, 0);
  const frame = stopped?.frame ?? start + frames;
  return {
    startFrame: start,
    frame,
    advancedFrames: frame - start,
    samples: [sample(frame)],
    watch: { ...(stopped ? { stopped } : {}), events, ...(truncated ? { eventsTruncated: true } : {}) },
    ...(span ? { recordingSpan: span } : {}),
  };
}

test("a route found is played in steps and reported reached, with its milestones, span and margins by name", async () => {
  const { call, seen } = reachTool(FOUND, [
    (inputs) => played(START, inputs, { span: SPAN(4, 6, START, START + 3_600) }),
    (inputs) =>
      played(START + 3_600, inputs, {
        stopped: { stop: 1, frame: START + 3_700, inputIndex: 0 },
        events: [{ frame: START + 3_700, probe: 1, value: HALL }],
        span: SPAN(6, 7, START + 3_600, START + 3_700),
      }),
  ]);
  const result = await call({});
  assert.notEqual(result.isError, true, JSON.stringify(result.structuredContent));
  const { plans, steps } = seen;
  assert.equal(plans[0].frame, START);
  assert.equal(plans[0].budgetMs, 30_000);
  assert.equal(plans[0].margins, true);
  assert.deepEqual(
    steps.map((step) => step.map((input) => input.frames)),
    [[3_000, 600], [100]],
  );
  const facts = result.structuredContent;
  assert.equal(facts.status, "reached");
  assert.equal(facts.frame, START + 3_700);
  assert.equal(facts.advancedFrames, 3_700);
  assert.deepEqual(facts.recordingSpan, SPAN(4, 7, START, START + 3_700));
  assert.deepEqual(facts.milestones, [{ frame: START + 3_700, scene: "Hall", symbol: "scene_hall" }]);
  assert.deepEqual(facts.route, { frames: 3_700, inputs: 2 });
  assert.deepEqual(facts.search, { ms: 1_200, emulatedFrames: 40_000 });
  assert.deepEqual(facts.margins, {
    survivalRate: 0.5,
    trials: 4,
    complete: true,
    narrowestWindow: { frames: 1, frame: START + 3_000, scene: "Hall", symbol: "scene_hall" },
    failures: [{ scene: "Hall", symbol: "scene_hall", x: 32, y: 48, avoid: AVOID[0], count: 3 }],
  });
  assert.equal(facts.sample, undefined);
  assert.equal(result.content.filter((item) => item.type === "image").length, 1);
});

test("an avoid met in the play stops it diverged, at the avoid's frame, without margins", async () => {
  const { call, seen } = reachTool(FOUND, [
    (inputs) =>
      played(START, inputs, {
        stopped: { stop: 0, frame: START + 900, inputIndex: 0 },
        span: SPAN(4, 5, START, START + 900),
      }),
  ]);
  const facts = (await call({ includeImages: false })).structuredContent;
  assert.equal(seen.steps.length, 1);
  assert.equal(facts.status, "diverged");
  assert.deepEqual(facts.diverged, { reason: "avoid", frame: START + 900, plannedFrame: START + 3_700, avoid: AVOID[0] });
  assert.equal(facts.frame, START + 900);
  assert.equal(facts.margins, undefined);
});

test("a step that fails stops the play, with the frames and span it confirmed, its receipt and the session's loss", async () => {
  const execution = {
    status: "known-partial",
    requestedFrames: 100,
    startFrame: START + 3_600,
    frame: START + 3_640,
    advancedFrames: 40,
    recordingSpan: SPAN(6, 7, START + 3_600, START + 3_640),
  };
  const failure = Object.assign(new EmulatorError("The emulator worker stopped"), { lost: true, execution });
  const { call } = reachTool(FOUND, [
    (inputs) => played(START, inputs, { span: SPAN(4, 6, START, START + 3_600) }),
    () => failure,
  ]);
  const result = await call({});
  const facts = result.structuredContent;
  assert.equal(facts.status, "failed");
  assert.equal(result.content.filter((item) => item.type === "image").length, 0);
  assert.equal(facts.frame, START + 3_640);
  assert.equal(facts.advancedFrames, 3_640);
  assert.deepEqual(facts.recordingSpan, SPAN(4, 7, START, START + 3_640));
  assert.deepEqual(facts.failure, { code: "EMULATOR_STEP_FAILED", error: "The emulator worker stopped" });
  assert.deepEqual(facts.execution, execution);
  assert.equal(facts.session.status, "lost");
  assert.equal(facts.session.recording, "interrupted");
});

test("a first step that fails after running counts the frames it confirmed and leaves the rest unknown", async () => {
  const execution = {
    status: "unknown",
    requestedFrames: 3_600,
    confirmedPrefix: { startFrame: START, frame: START + 250, advancedFrames: 250 },
  };
  const failure = Object.assign(new EmulatorError("The emulator worker timed out"), { lost: true, execution });
  const facts = (await reachTool(FOUND, [() => failure]).call({})).structuredContent;
  assert.equal(facts.status, "failed");
  assert.equal(facts.frame, START + 250);
  assert.equal(facts.advancedFrames, 250);
  assert.equal(facts.recordingSpan, undefined);
  assert.deepEqual(facts.execution, execution);
  assert.equal(facts.session.recording, "none");
});

test("milestones cut at their limit keep every one on the goal's frame and say so, as do a step's own", async () => {
  const ticks = (count) => Array.from({ length: count }, (_, index) => ({ frame: START + index + 1, probe: 0, value: index }));
  const goal = [
    { frame: START + 3_700, probe: 1, value: HALL },
    { frame: START + 3_700, probe: 0, value: 2 },
  ];
  const { call } = reachTool(FOUND, [
    (inputs) => played(START, inputs, { events: ticks(32), truncated: true }),
    (inputs) => played(START + 3_600, inputs, { stopped: { stop: 1, frame: START + 3_700, inputIndex: 0 }, events: goal }),
  ]);
  const facts = (await call({})).structuredContent;
  assert.equal(facts.milestones.length, 32);
  assert.deepEqual(facts.milestones.at(-2), { frame: START + 3_700, scene: "Hall", symbol: "scene_hall" });
  assert.equal(facts.milestones.at(-1).frame, START + 3_700);
  assert.equal(facts.milestonesTruncated, true);
});

test("a goal not found plays nothing and names the best progress", async () => {
  const notFound = {
    outcome: "notFound",
    reason: "budget",
    best: { scene: HALL, frame: 240, player: { x: 40, y: 96 } },
    searchMs: 30_000,
    emulatedFrames: 90_000,
  };
  const { call, seen } = reachTool(notFound);
  const facts = (await call({ budget: "extended" })).structuredContent;
  assert.equal(seen.plans[0].budgetMs, 120_000);
  assert.equal(seen.steps.length, 0);
  assert.deepEqual(facts, {
    status: "notFound",
    reason: "budget",
    frame: START,
    advancedFrames: 0,
    best: { scene: "Hall", symbol: "scene_hall", frames: 240, player: { x: 40, y: 96 } },
    search: { ms: 30_000, emulatedFrames: 90_000 },
  });
});

test("a refusal and a failed search are errors with their codes, and nothing plays", async () => {
  const { call, seen } = reachTool({
    outcome: "refused",
    code: "REACH_AVOID_ALREADY_TRUE",
    message: "An avoid is already true where the reach starts.",
  });
  const refused = await call({});
  assert.equal(refused.isError, true);
  assert.equal(refused.structuredContent.code, "REACH_AVOID_ALREADY_TRUE");
  const failed = await reachTool({ outcome: "scratchFailed", message: "The reach's scratch copy failed: boom" }).call({});
  assert.equal(failed.structuredContent.code, "REACH_SEARCH_FAILED");
  const unplayable = await reachTool({ ...FOUND, frames: 3_701 }).call({});
  assert.match(unplayable.structuredContent.error, /cannot play/);
  assert.equal(seen.steps.length, 0);
});
