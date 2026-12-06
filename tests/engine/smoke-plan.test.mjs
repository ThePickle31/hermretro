import assert from "node:assert/strict";
import test from "node:test";

const { planSmoke } = await import("../../engine/src/debug/smoke-plan.js");
const { fail } = await import("../../engine/src/debug/source-debug-error.js");
const { LIVE_SCRIPT_RULES } = await import("../../engine/src/debug/live-state.js");

const SCENE_POINTER = 0xc0a0;
const FADE = 0xc0f0;
const GAME_TIME = 0xc0e0;
const LIVE = {
  windowX: 0xc00e,
  windowTargetX: 0xc00f,
  windowY: 0xc010,
  windowTargetY: 0xc012,
  textDrawn: 0xc011,
  actors: 0xc200,
  actorsLength: 0xc030,
  contexts: 0xc600,
  exceptionCode: 0xc020,
  firstContext: 0xc022,
};
const VARIABLES = { lives: 0xd010, oil: 0xd012, seeds: 0xd014 };
const HALL = 5 | (0x4100 << 8);
const CELLAR = 5 | (0x4000 << 8);
const LOGO = 6 | (0x4000 << 8);
const symbols = ({ blind = false, fade = true } = {}) => ({
  sceneAddress: SCENE_POINTER,
  scenes: [
    { name: "Cellar", type: "TOPDOWN", width: 20, height: 18, symbol: "scene_cellar", bank: 5, address: 0x4000 },
    { name: "Hall", type: "PLATFORM", width: 64, height: 18, symbol: "scene_hall", bank: 5, address: 0x4100 },
    { name: "Logo", type: "LOGO", symbol: "scene_logo", bank: 6, address: 0x4000 },
  ],
  variable: (selector) => {
    const address = VARIABLES[selector.toLowerCase()];
    if (address === undefined) fail("SOURCE_DEBUG_VARIABLE_UNAVAILABLE", `No variable ${selector}: Lives, Oil, Seeds.`);
    return { name: selector[0].toUpperCase() + selector.slice(1).toLowerCase(), symbol: "VAR", address };
  },
  live: blind ? undefined : LIVE,
  ...(blind ? { liveReason: "no live symbols" } : { fadeRunning: fade ? FADE : undefined, gameTime: GAME_TIME }),
});

const TO_HALL = { goal: { scene: "Hall" }, avoid: [{ variable: "Lives", below: 3 }] };
const OIL = { goal: { variable: "Oil", changes: true }, avoid: [{ scene: "Cellar" }], budget: "extended" };

test("each check compiles on its own: a name not in this build is stale, a live read it cannot have unavailable", () => {
  const plan = planSmoke(
    [
      { id: "T1", steps: [TO_HALL, OIL] },
      { id: "T2", steps: [TO_HALL, { goal: { variable: "Coins", above: 2 } }] },
      { id: "T3", steps: [{ goal: { scene: "Attic" } }] },
    ],
    symbols(),
  );
  assert.deepEqual(
    plan.checks.map(({ id, problem }) => [id, problem]),
    [
      ["T1", undefined],
      ["T2", "stale"],
      ["T3", "stale"],
    ],
  );
  assert.match(plan.checks[1].error, /Coins/u);
  assert.deepEqual(
    plan.request.checks.map(({ id }) => id),
    ["T1"],
  );
  const towardBlind = planSmoke([{ id: "T4", steps: [{ ...TO_HALL, toward: "right" }] }], symbols({ blind: true }));
  assert.deepEqual(towardBlind.checks, [{ id: "T4", problem: "unavailable", error: "no live symbols" }]);
});

test("the scene table goes once, each step without moves and with its budget in frames", () => {
  const { request } = planSmoke([{ id: "T1", steps: [TO_HALL, OIL] }], symbols());
  assert.deepEqual(request.scenes, [
    { scene: CELLAR, moves: "topdown", width: 160, height: 144 },
    { scene: HALL, moves: "platform", width: 512, height: 144 },
    { scene: LOGO },
  ]);
  assert.equal(request.soak, undefined);
  const [first, second] = request.checks[0].steps;
  assert.equal(first.search.moves, undefined);
  assert.deepEqual([first.budgetFrames, second.budgetFrames], [360_000, 1_440_000]);
  assert.equal(first.avoids, 1);
  assert.equal(first.watch.stops.length, 2);
});

test("pickups are the variables goals name and deaths the avoids on variables, with loading and fade reads", () => {
  const plan = planSmoke(
    [
      { id: "T1", steps: [TO_HALL, OIL] },
      { id: "T2", steps: [{ goal: { variable: "Seeds", equals: 2 }, avoid: [{ variable: "Lives", below: 3 }] }] },
    ],
    symbols(),
  );
  const { tiles } = plan.request;
  const at = (address) => tiles.probes.findIndex((probe) => probe.address === address);
  assert.equal(tiles.scene, at(SCENE_POINTER));
  assert.equal(tiles.fade, at(FADE));
  assert.deepEqual(tiles.pickups, [at(VARIABLES.oil), at(VARIABLES.seeds)]);
  assert.deepEqual(tiles.deaths, [{ probe: at(VARIABLES.lives), op: "lt", value: 3 }]);
  assert.deepEqual(
    tiles.loading.map((term) => tiles.probes[term.probe].address),
    [LIVE.exceptionCode, LIVE.firstContext],
  );
  assert.equal(plan.variable(at(VARIABLES.oil)), "Oil");
  assert.deepEqual(plan.scene(HALL), { scene: "Hall", symbol: "scene_hall" });
});

test("without live reads or a fade read a tile reads only the scene and the named variables", () => {
  const { tiles } = planSmoke(
    [{ id: "T1", steps: [{ goal: { variable: "Oil", changes: true } }] }],
    symbols({ blind: true }),
  ).request;
  assert.deepEqual(Object.keys(tiles).sort(), ["deaths", "pickups", "probes", "scene"]);
  const withoutFade = planSmoke([{ id: "T1", steps: [TO_HALL] }], symbols({ fade: false })).request.tiles;
  assert.equal(withoutFade.fade, undefined);
  assert.ok(withoutFade.loading);
});

test("past the probe limit a watched variable still gives its death and the rest are named as unwatched", () => {
  const many = {
    ...symbols(),
    variable: (selector) => ({ name: selector, symbol: "VAR", address: 0xd000 + 2 * Number(selector.slice(1)) }),
  };
  const pickups = Array.from({ length: 21 }, (_, index) => ({
    id: `T${index}`,
    steps: [{ goal: { variable: `V${index}`, changes: true } }],
  }));
  const death = { id: "T21", steps: [{ goal: { scene: "Hall" }, avoid: [{ variable: "V0", below: 3 }] }] };
  const plan = planSmoke([...pickups, death], many);
  const { tiles } = plan.request;
  assert.equal(tiles.probes.length, 24);
  assert.equal(tiles.pickups.length, 20);
  assert.deepEqual(tiles.deaths, [{ probe: tiles.pickups[0], op: "lt", value: 3 }]);
  assert.deepEqual(plan.unwatched, ["V20"]);
});

test("a soak reads the live state by the engine's rules, with the game time only where the build has it", () => {
  const checks = [{ id: "T1", steps: [TO_HALL] }];
  const plan = planSmoke(checks, symbols(), true);
  assert.deepEqual(plan.request.soak, { live: LIVE, rules: LIVE_SCRIPT_RULES, gameTime: GAME_TIME });
  assert.deepEqual(planSmoke(checks, { ...symbols(), gameTime: undefined }, true).request.soak, {
    live: LIVE,
    rules: LIVE_SCRIPT_RULES,
  });
  assert.equal(planSmoke(checks, symbols({ blind: true }), true).request.soak, undefined);
  assert.deepEqual(plan.unvisited([CELLAR]), ["Hall", "Logo"]);
});
