import assert from "node:assert/strict";
import test from "node:test";

const { compileReach, REACH_SCENE_MOVES } = await import("../../engine/src/debug/reach-goal.js");
const { routeSteps } = await import("../../engine/src/emulator/emulator-reach.js");

const SCENE_POINTER = 0xc0a0;
const ACTORS = 0xc200;
const CONTEXTS = 0xc600;
const LIVE = {
  windowX: 0xc00e,
  windowTargetX: 0xc00f,
  windowY: 0xc010,
  windowTargetY: 0xc012,
  textDrawn: 0xc011,
  actors: ACTORS,
  actorsLength: 0xc030,
  contexts: CONTEXTS,
  exceptionCode: 0xc020,
  firstContext: 0xc022,
};
const HALL = 5 | (0x4100 << 8);
const symbols = (live = LIVE) => ({
  sceneAddress: SCENE_POINTER,
  scenes: [
    { name: "Cellar", type: "TOPDOWN", symbol: "scene_cellar", bank: 5, address: 0x4000 },
    {
      name: "Hall",
      type: "PLATFORM",
      symbol: "scene_hall",
      bank: 5,
      address: 0x4100,
      actors: {
        actors: [
          { id: "a1", name: "Guard", symbol: "actor_guard", slot: 1 },
          { id: "a2", name: "Key", symbol: "actor_key", slot: 2 },
          { id: "a3", name: "Twin", symbol: "actor_twin", slot: 3, ambiguous: true },
        ],
      },
    },
    { name: "Logo", type: "LOGO", symbol: "scene_logo", bank: 6, address: 0x4000 },
  ],
  variable: (selector) => {
    if (selector.toLowerCase() !== "lives") throw Object.assign(new Error("no such variable"), { code: "X" });
    return { name: "Lives", symbol: "VAR_LIVES", address: 0xd010 };
  },
  live: live ?? undefined,
  platform: live === null ? undefined : { state: 0xc040, velocityX: 0xc041, velocityY: 0xc043 },
  liveReason: live === null ? "this build's engine files differ" : undefined,
});

test("a reach's avoids come before its goal, every stop level, and the scene and variables are logged", () => {
  const { plan } = compileReach(
    { goal: { scene: "Hall" }, avoid: [{ variable: "Lives", below: 3 }], toward: "right" },
    symbols(),
  );
  assert.deepEqual(plan.watch, {
    probes: [
      { address: 0xd010, length: 2, signed: true },
      { address: SCENE_POINTER, length: 3, signed: false },
    ],
    stops: [
      { terms: [{ probe: 0, op: "lt", value: 3 }], level: true },
      { terms: [{ probe: 1, op: "eq", value: HALL }], level: true },
    ],
    logs: [1, 0],
    keepStopFrame: true,
  });
  assert.equal(plan.avoids, 1);
  assert.equal(plan.survives, undefined);
  assert.deepEqual(plan.search, {
    probes: [
      { address: SCENE_POINTER, length: 3, signed: false },
      { address: ACTORS + 1, length: 2, signed: false },
      { address: ACTORS + 3, length: 2, signed: false },
      { address: 0xc040, length: 1, signed: false },
    ],
    scene: 0,
    player: { x: 1, y: 2, unit: 32 },
    scripts: { address: CONTEXTS, length: 304 },
    platform: { probe: 3, landed: [1, 8] },
    moves: [
      { scene: 5 | (0x4000 << 8), moves: "topdown" },
      { scene: HALL, moves: "platform" },
    ],
    toward: { direction: "right" },
  });
  assert.equal(REACH_SCENE_MOVES.SHMUP, "shooter");
});

test("a survive goal has no stop, and the worker's answer comes back in the reach's names", () => {
  const avoid = [{ scene: "Cellar" }];
  const compiled = compileReach({ goal: { survives: 600 }, avoid }, symbols());
  assert.equal(compiled.plan.survives, 600);
  assert.equal(compiled.plan.watch.stops.length, 1);
  assert.deepEqual(compiled.avoid(0), avoid[0]);
  assert.deepEqual(compiled.scene(HALL), { scene: "Hall", symbol: "scene_hall" });
  assert.deepEqual(compiled.milestones([{ frame: 40, probe: 0, value: HALL }]), [
    { frame: 40, scene: "Hall", symbol: "scene_hall" },
  ]);
});

test("touching an actor is the game's overlap of its live slot and the player's, while its scene runs and has loaded", () => {
  const { plan } = compileReach({ goal: { actor: "Key", touches: true } }, symbols());
  assert.deepEqual(plan.watch.probes, [
    { address: SCENE_POINTER, length: 3, signed: false },
    { address: 0xc030, length: 1, signed: false },
    { address: 0xc020, length: 1, signed: false },
    { address: 0xc022, length: 2, signed: false },
  ]);
  assert.deepEqual(plan.watch.stops, [
    {
      terms: [
        { probe: 0, op: "eq", value: HALL },
        { probe: 1, op: "eq", value: 4 },
        { op: "touches", actor: ACTORS + 2 * 56, player: ACTORS },
      ],
      unless: [
        { probe: 2, op: "ne", value: 0 },
        { probe: 3, op: "eq", value: 0 },
      ],
      level: true,
    },
  ]);
  assert.throws(() => compileReach({ goal: { actor: "Ghost", touches: true } }, symbols()), /No actor named "Ghost"/);
  assert.throws(() => compileReach({ goal: { actor: "Twin", touches: true } }, symbols()), /cannot be told apart/);
  assert.throws(() => compileReach({ goal: { actor: "Key", touches: true } }, symbols(null)), /engine files differ/);
});

test("without live symbols the search steers by scene alone, and toward a place is refused", () => {
  const { plan } = compileReach({ goal: { scene: "Hall" } }, symbols(null));
  assert.deepEqual(Object.keys(plan.search).sort(), ["moves", "probes", "scene"]);
  assert.throws(() => compileReach({ goal: { scene: "Hall" }, toward: { x: 8, y: 8 } }, symbols(null)), /engine files differ/);
});

test("a route is played in steps within a step's inputs and frames, a long input split across them", () => {
  const steps = routeSteps([
    { buttons: ["right"], frames: 5_000 },
    ...Array.from({ length: 70 }, (_, index) => ({ buttons: index % 2 ? [] : ["a"], frames: 4 })),
  ]);
  assert.deepEqual(
    steps.map((step) => [step.length, step.reduce((total, input) => total + input.frames, 0)]),
    [
      [1, 3_600],
      [64, 1_400 + 63 * 4],
      [7, 7 * 4],
    ],
  );
  assert.deepEqual(routeSteps([]), []);
});
