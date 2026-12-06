import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const { compileStepWatch } = await import("../../engine/src/debug/step-watch.js");
const { variablesNamed } = await import("../../engine/src/debug/source-debug-queries.js");
const { sampleFrames, validateObservationExecution } = await import("../../engine/src/emulator/emulator-answers.js");
const { emulatorSchemas } = await import("../../engine/src/tool-domains/emulator-schemas.js");
const { tools } = JSON.parse(readFileSync(new URL("../../engine/contract/tools.json", import.meta.url), "utf8"));

const SCENE_POINTER = 0xc0a0;
const ACTORS = 0xc200;
const LIVE = {
  windowX: 0xc00e,
  windowTargetX: 0xc00f,
  windowY: 0xc010,
  windowTargetY: 0xc012,
  textDrawn: 0xc011,
  actors: ACTORS,
  exceptionCode: 0xc020,
  firstContext: 0xc022,
};
/** The build's symbols; `live` null for a build without the live symbols. */
const symbols = (live = LIVE) => ({
  sceneAddress: SCENE_POINTER,
  scenes: [
    { name: "Cellar", symbol: "scene_cellar", bank: 5, address: 0x4000 },
    { name: "Hall", symbol: "scene_hall", bank: 5, address: 0x4100 },
  ],
  variable: (selector) => {
    if (selector.toLowerCase() !== "lives") throw Object.assign(new Error("no such variable"), { code: "X" });
    return { name: "Lives", symbol: "VAR_LIVES", address: 0xd010 };
  },
  live: live ?? undefined,
  liveReason: live === null ? "this build's engine files differ" : undefined,
});

test("until conditions become stops on probes of the build's addresses, each probe read once", () => {
  const { plan } = compileStepWatch(
    {
      until: [
        { scene: "changes" },
        { scene: "Hall" },
        { variable: "lives", below: 3 },
        { variable: "Lives", changes: true },
        { dialogue: "shown" },
        { player: "x", above: 120 },
        { player: "y", below: 16 },
      ],
    },
    symbols(),
  );
  assert.deepEqual(plan.probes, [
    { address: SCENE_POINTER, length: 3, signed: false },
    { address: 0xd010, length: 2, signed: true },
    { address: 0xc00e, length: 1, signed: false },
    { address: 0xc010, length: 1, signed: false },
    { address: 0xc00f, length: 1, signed: false },
    { address: 0xc012, length: 1, signed: false },
    { address: 0xc011, length: 1, signed: false },
    { address: ACTORS + 1, length: 2, signed: false },
    { address: 0xc020, length: 1, signed: false },
    { address: 0xc022, length: 2, signed: false },
    { address: ACTORS + 3, length: 2, signed: false },
  ]);
  const loading = [
    { probe: 8, op: "ne", value: 0 },
    { probe: 9, op: "eq", value: 0 },
  ];
  assert.deepEqual(plan.stops, [
    { terms: [{ probe: 0, op: "changed" }] },
    { terms: [{ probe: 0, op: "eq", value: 5 | (0x4100 << 8) }] },
    { terms: [{ probe: 1, op: "lt", value: 3 }] },
    { terms: [{ probe: 1, op: "changed" }] },
    {
      terms: [
        { probe: 3, op: "lt", value: 144 },
        { probe: 2, op: "same", other: 4 },
        { probe: 3, op: "same", other: 5 },
        { probe: 6, op: "ne", value: 0 },
      ],
    },
    { terms: [{ probe: 7, op: "gt", value: 121 * 32 - 1 }], unless: loading },
    { terms: [{ probe: 10, op: "lt", value: 16 * 32 }], unless: loading },
  ]);
  assert.equal(plan.logs, undefined);
});

test("the worker's answer comes back as the condition that stopped the step and the changes, named", () => {
  const until = [{ variable: "Lives", below: 3 }];
  const watched = compileStepWatch({ until, watch: { scene: true, variableNames: ["lives"] } }, symbols());
  assert.deepEqual(watched.plan.logs, [1, 0]);
  const described = watched.describe({
    stopped: { stop: 0, frame: 140, inputIndex: 1 },
    events: [
      { frame: 120, probe: 0, value: 2 },
      { frame: 130, probe: 0, value: 2 },
      { frame: 135, probe: 1, value: 5 | (0x4000 << 8) },
      { frame: 139, probe: 1, value: 7 },
    ],
    eventsTruncated: true,
  });
  assert.deepEqual(described, {
    stopped: { until: 0, condition: until[0], frame: 140 },
    events: [
      { frame: 120, variable: "Lives", symbol: "VAR_LIVES", value: 2 },
      { frame: 130, variable: "Lives", symbol: "VAR_LIVES", value: 2 },
      { frame: 135, scene: "Cellar", symbol: "scene_cellar" },
      { frame: 139, scene: null },
    ],
    eventsTruncated: true,
  });
  assert.deepEqual(compileStepWatch({ until }, symbols()).describe({ events: [] }), {});
});

test("a scene no build scene is named, live state the build lacks and too many probes are refused", () => {
  assert.throws(() => compileStepWatch({ until: [{ scene: "Attic" }] }, symbols()), /No scene of this build is named "Attic": Cellar, Hall/);
  assert.throws(() => compileStepWatch({ until: [{ dialogue: "shown" }] }, symbols(null)), /engine files differ/);
  const many = symbols();
  many.variable = (selector) => ({ name: selector, address: 0xc300 + Number(selector) * 2 });
  const variables = Array.from({ length: 8 }, (_, index) => String(index));
  const until = Array.from({ length: 16 }, (_, index) => ({ variable: String(index + 8), changes: true }));
  assert.throws(() => compileStepWatch({ until, watch: { scene: true, variableNames: variables } }, many), /at most 24 values/);
});

test("a symbol selects its own variable or scene even where another one's name is the same text", () => {
  const lives = { id: "0", name: "Lives", symbol: "var_lives" };
  const extra = { id: "1", name: "Lives", symbol: "var_lives_2" };
  const named = { id: "2", name: "var_lives", symbol: "var_named" };
  const variables = [lives, extra, named];
  assert.deepEqual(variablesNamed(variables, "var_lives"), [lives]);
  assert.deepEqual(variablesNamed(variables, "Lives"), [lives, extra]);
  assert.deepEqual(variablesNamed(variables, "lives"), [lives, extra]);
  assert.deepEqual(variablesNamed(variables, "var_named"), [named]);
  const cellars = symbols();
  cellars.scenes = [
    { name: "Cellar", symbol: "scene_cellar", bank: 5, address: 0x4000 },
    { name: "Cellar", symbol: "scene_cellar_2", bank: 5, address: 0x4100 },
    { name: "scene_cellar", symbol: "scene_attic", bank: 5, address: 0x4200 },
  ];
  const stop = (scene) => compileStepWatch({ until: [{ scene }] }, cellars).plan.stops[0].terms[0].value;
  assert.equal(stop("scene_cellar"), 5 | (0x4000 << 8));
  assert.equal(stop("scene_attic"), 5 | (0x4200 << 8));
  assert.throws(() => stop("Cellar"), /Several scenes are named "Cellar": give one by its symbol, scene_cellar, scene_cellar_2/);
});

const STEP = {
  frames: 60,
  inputs: [
    { buttons: ["right"], frames: 30, samples: 2 },
    { buttons: ["a"], frames: 30, samples: 1 },
  ],
  watch: { probes: [{ address: SCENE_POINTER, length: 3, signed: false }], stops: [{ terms: [{ probe: 0, op: "changed" }] }], logs: [0] },
};
const answer = (frame, inputIndex, watch) => ({
  paused: true,
  clock: { mode: "paused" },
  startFrame: 100,
  frame,
  advancedFrames: frame - 100,
  activeButtons: STEP.inputs[inputIndex].buttons,
  appliedButtons: STEP.inputs[inputIndex].buttons,
  watch,
});

test("a stopped step keeps its samples before the stop and ends on the stop's frame", () => {
  assert.deepEqual(sampleFrames(100, STEP.inputs), [
    { frame: 115, inputIndex: 0 },
    { frame: 130, inputIndex: 0 },
    { frame: 160, inputIndex: 1 },
  ]);
  assert.deepEqual(sampleFrames(100, STEP.inputs, { frame: 122, inputIndex: 0 }), [
    { frame: 115, inputIndex: 0 },
    { frame: 122, inputIndex: 0 },
  ]);
  assert.deepEqual(sampleFrames(100, STEP.inputs, { frame: 130, inputIndex: 0 }), [
    { frame: 115, inputIndex: 0 },
    { frame: 130, inputIndex: 0 },
  ]);
  assert.deepEqual(sampleFrames(100, STEP.inputs, { frame: 141, inputIndex: 1 }), [
    { frame: 115, inputIndex: 0 },
    { frame: 130, inputIndex: 0 },
    { frame: 141, inputIndex: 1 },
  ]);
});

test("a watched step's answer is held to the stop it names and the frames it played", () => {
  const stopped = { stop: 0, frame: 141, inputIndex: 1 };
  validateObservationExecution(answer(141, 1, { stopped, events: [{ frame: 141, probe: 0, value: 1 }] }), STEP);
  validateObservationExecution(answer(160, 1, { events: [] }), STEP);
  for (const [label, result, message] of [
    ["frames past the stop", answer(150, 1, { stopped, events: [] }), /native-frame/],
    ["a stop outside its input", answer(141, 0, { stopped: { ...stopped, inputIndex: 0 }, events: [] }), /inconsistent stop/],
    ["a stop the step did not ask for", answer(141, 1, { stopped: { ...stopped, stop: 1 }, events: [] }), /inconsistent stop/],
    ["an event after the stop", answer(141, 1, { stopped, events: [{ frame: 150, probe: 0, value: 1 }] }), /events/],
    ["an event of a probe not logged", answer(160, 1, { events: [{ frame: 150, probe: 2, value: 1 }] }), /events/],
    ["no watch answer", answer(160, 1, undefined), /inconsistent stop/],
  ]) {
    assert.throws(() => validateObservationExecution(result, STEP), message, label);
  }
  const { watch: _watch, ...unwatched } = STEP;
  assert.throws(() => validateObservationExecution(answer(160, 1, { events: [] }), unwatched), /did not ask for/);
});

test("a step takes each kind of until condition and watch, and refuses any other shape", () => {
  const parsed = (fields) => emulatorSchemas.emulatorStep.safeParse({ buttons: [], frames: 60, ...fields }).success;
  for (const stop of [
    { scene: "changes" },
    { scene: "Hall" },
    { dialogue: "shown" },
    { variable: "lives", equals: 0 },
    { variable: "lives", notEquals: 3 },
    { variable: "lives", below: 1 },
    { variable: "lives", above: -1 },
    { variable: "lives", changes: true },
    { player: "x", above: 120 },
    { player: "y", below: 0 },
  ]) {
    assert.ok(parsed({ until: [stop] }), JSON.stringify(stop));
  }
  for (const stop of [
    {},
    { variable: "lives" },
    { equals: 1 },
    { scene: "Hall", dialogue: "shown" },
    { scene: "Hall", equals: 1 },
    { dialogue: "shown", changes: true },
    { variable: "lives", equals: 1, above: 0 },
    { player: "x", equals: 3 },
    { player: "x", changes: true },
    { player: "y", above: -1 },
    { player: "y", below: 2048 },
    { variable: "lives", equals: 40000 },
    { dialogue: "hidden" },
    { scene: "Hall", frames: 3 },
  ]) {
    assert.ok(!parsed({ until: [stop] }), JSON.stringify(stop));
  }
  for (const watch of [{ scene: true }, { variableNames: ["lives"] }, { scene: true, variableNames: ["lives"] }]) {
    assert.ok(parsed({ watch }), JSON.stringify(watch));
  }
  for (const watch of [{}, { scene: false }, { variableNames: [] }, { scene: true, actors: ["hero"] }]) {
    assert.ok(!parsed({ watch }), JSON.stringify(watch));
  }
});

test("the listed step schema gives until and watch one flat object each", () => {
  const { until, watch } = tools.find((tool) => tool.name === "emulator_step").inputSchema.properties;
  for (const schema of [until.items, watch]) {
    assert.equal(schema.type, "object");
    assert.equal(schema.anyOf, undefined);
    assert.ok(schema.properties);
  }
});
