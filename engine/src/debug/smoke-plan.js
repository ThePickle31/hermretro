import { MAX_EMULATOR_GOAL_STEP_FRAMES, MAX_EMULATOR_WATCH_PROBES } from "../emulator/emulator-limits.js";
import { LIVE_SCRIPT_RULES } from "./live-state.js";
import { REACH_SCENE_MOVES, compileReach } from "./reach-goal.js";
import { SourceDebugError } from "./source-debug-error.js";
import { pointerOf, probeSet, sceneAt, sceneLabel, sceneLoading, stopFor, watchReads } from "./step-watch.js";

const TILE_PIXELS = 8;
const GOAL_BUDGET_FRAMES = { normal: 360_000, extended: MAX_EMULATOR_GOAL_STEP_FRAMES };
const STALE = new Set([
  "SOURCE_DEBUG_INVALID_QUERY",
  "SOURCE_DEBUG_ACTOR_UNAVAILABLE",
  "SOURCE_DEBUG_VARIABLE_UNAVAILABLE",
]);

export function planSmoke(checks, symbols, soak) {
  const compiled = checks.map((check) => compileCheck(check, symbols));
  const ready = compiled.filter((check) => check.problem === undefined);
  const tiles = tileReads(ready, symbols);
  return {
    request: {
      scenes: symbols.scenes.map(sceneEntry),
      tiles: tiles.plan,
      checks: ready.map(({ id, steps }) => ({ id, steps: steps.map((step) => step.plan) })),
      ...(soak && symbols.live !== undefined ? { soak: soakReads(symbols) } : {}),
    },
    checks: compiled,
    unwatched: [...tiles.unwatched],
    variable: (probe) => tiles.names.get(probe),
    scene: (pointer) => sceneAt(symbols.scenes, pointer),
    unvisited: (visited) => symbols.scenes.filter((scene) => !visited.includes(pointerOf(scene))).map(sceneLabel),
  };
}

function sceneEntry(scene) {
  const moves = REACH_SCENE_MOVES[scene.type];
  const sized = Number.isInteger(scene.width) && Number.isInteger(scene.height);
  return {
    scene: pointerOf(scene),
    ...(moves === undefined ? {} : { moves }),
    ...(sized ? { width: scene.width * TILE_PIXELS, height: scene.height * TILE_PIXELS } : {}),
  };
}

function soakReads({ live, gameTime }) {
  return { live, rules: LIVE_SCRIPT_RULES, ...(gameTime === undefined ? {} : { gameTime }) };
}

function compileCheck({ id, steps }, symbols) {
  try {
    return { id, steps: steps.map((step) => compileStep(step, symbols)) };
  } catch (error) {
    if (!(error instanceof SourceDebugError)) throw error;
    return { id, problem: STALE.has(error.code) ? "stale" : "unavailable", error: error.message };
  }
}

function compileStep({ goal, avoid = [], toward, budget = "normal" }, symbols) {
  const compiled = compileReach({ goal, avoid, toward }, symbols);
  const { moves, ...search } = compiled.plan.search;
  return {
    ...compiled,
    request: { goal, avoid },
    plan: { ...compiled.plan, search, budgetFrames: GOAL_BUDGET_FRAMES[budget] },
  };
}

function tileReads(checks, symbols) {
  const probes = probeSet();
  const reads = watchReads(probes, symbols);
  const plan = { probes: probes.list, scene: reads.scene(), pickups: [], deaths: [] };
  if (symbols.live !== undefined) plan.loading = sceneLoading(reads);
  if (symbols.fadeRunning !== undefined) plan.fade = probes.at(symbols.fadeRunning, 1);
  const names = new Map();
  const unwatched = new Set();
  const named = (selector) => {
    const { name, address } = symbols.variable(selector);
    const watched = probes.list.some((probe) => probe.address === address);
    if (!watched && probes.list.length >= MAX_EMULATOR_WATCH_PROBES) {
      unwatched.add(name);
      return undefined;
    }
    const { index } = reads.variable(selector);
    names.set(index, name);
    return index;
  };
  const deaths = new Set();
  for (const { goal, avoid } of checks.flatMap((check) => check.steps.map((step) => step.request))) {
    const pickup = goal.variable === undefined ? undefined : named(goal.variable);
    if (pickup !== undefined && !plan.pickups.includes(pickup)) plan.pickups.push(pickup);
    for (const condition of avoid.filter((condition) => condition.variable !== undefined)) {
      if (named(condition.variable) === undefined) continue;
      const [term] = stopFor(condition, reads, symbols.scenes).terms;
      const key = JSON.stringify(term);
      if (!deaths.has(key)) plan.deaths.push(term);
      deaths.add(key);
    }
  }
  return { plan, names, unwatched };
}
