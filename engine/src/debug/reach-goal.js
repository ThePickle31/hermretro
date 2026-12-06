import { LIVE_ACTOR_BYTES, LIVE_ACTOR_SLOTS, LIVE_SYMBOLS } from "./live-state.js";
import {
  SUBPIXELS_PER_PIXEL,
  namedEvent,
  pointerOf,
  probeSet,
  sceneAt,
  sceneLoading,
  stopFor,
  watchReads,
} from "./step-watch.js";
import { boundedList } from "./source-debug-queries.js";
import { fail } from "./source-debug-error.js";

export const REACH_SCENE_MOVES = Object.freeze({
  PLATFORM: "platform",
  TOPDOWN: "topdown",
  POINTNCLICK: "topdown",
  ADVENTURE: "adventure",
  SHMUP: "shooter",
});
const PLATFORM_LANDED_STATES = [1, 8];

export function compileReach({ goal, avoid = [], toward }, symbols) {
  const probes = probeSet();
  const reads = watchReads(probes, symbols);
  const stops = [
    ...avoid.map((condition) => stopFor(condition, reads, symbols.scenes)),
    ...goalStops(goal, reads, symbols),
  ];
  const labels = milestoneLabels([goal, ...avoid], reads);
  return {
    plan: {
      watch: {
        probes: probes.list,
        ...(stops.length ? { stops: stops.map((stop) => ({ ...stop, level: true })) } : {}),
        logs: [...labels.keys()],
        keepStopFrame: true,
      },
      avoids: avoid.length,
      ...(goal.survives === undefined ? {} : { survives: goal.survives }),
      search: searchReads(symbols, toward),
    },
    avoid: (index) => avoid[index],
    milestones: (events) => events.map((event) => namedEvent(event, labels, symbols.scenes)),
    scene: (value) => sceneAt(symbols.scenes, value),
  };
}

function goalStops(goal, reads, symbols) {
  if (goal.touches) return [touchStop(reads, symbols.scenes, goal.actor)];
  if (goal.survives !== undefined) return [];
  return [stopFor(goal, reads, symbols.scenes)];
}

function milestoneLabels(conditions, reads) {
  const labels = new Map([[reads.scene(), { scene: true }]]);
  for (const { variable } of conditions.filter((condition) => condition.variable !== undefined)) {
    const { name, symbol, index } = reads.variable(variable);
    labels.set(index, { variable: name, symbol });
  }
  return labels;
}

function searchReads(symbols, toward) {
  const probes = probeSet();
  const reads = watchReads(probes, symbols);
  const scene = reads.scene();
  const live = symbols.live === undefined ? {} : liveReads(probes, reads, symbols);
  if (toward !== undefined && symbols.live === undefined) fail("SOURCE_DEBUG_ABI_UNSUPPORTED", symbols.liveReason);
  return {
    probes: probes.list,
    scene,
    ...live,
    moves: sceneMoves(symbols.scenes),
    ...(toward === undefined ? {} : { toward: typeof toward === "string" ? { direction: toward } : toward }),
  };
}

function liveReads(probes, reads, { live, platform }) {
  return {
    player: { x: reads.player("x"), y: reads.player("y"), unit: SUBPIXELS_PER_PIXEL },
    scripts: { address: live.contexts, length: LIVE_SYMBOLS.contexts[1] },
    ...(platform === undefined
      ? {}
      : { platform: { probe: probes.at(platform.state, 1), landed: PLATFORM_LANDED_STATES } }),
  };
}

function sceneMoves(scenes) {
  return scenes
    .filter((scene) => REACH_SCENE_MOVES[scene.type] !== undefined)
    .map((scene) => ({ scene: pointerOf(scene), moves: REACH_SCENE_MOVES[scene.type] }));
}

function touchStop(reads, scenes, selector) {
  const actors = reads.liveAddress("actors");
  const { scene, actor } = touchedActor(scenes, selector);
  return {
    terms: [
      { probe: reads.scene(), op: "eq", value: pointerOf(scene) },
      {
        probe: reads.live("actorsLength"),
        op: "eq",
        value: Math.min(scene.actors.actors.length + 1, LIVE_ACTOR_SLOTS),
      },
      { op: "touches", actor: actors + actor.slot * LIVE_ACTOR_BYTES, player: actors },
    ],
    unless: sceneLoading(reads),
  };
}

function touchedActor(scenes, selector) {
  const matches = scenes.flatMap((scene) =>
    (scene.actors?.actors ?? [])
      .filter((actor) => [actor.name, actor.symbol, actor.id].includes(selector))
      .map((actor) => ({ scene, actor })),
  );
  if (matches.length !== 1 || matches[0].actor.ambiguous)
    fail(
      "SOURCE_DEBUG_ACTOR_UNAVAILABLE",
      matches.length === 0
        ? `No actor named ${JSON.stringify(selector)} is read live in this build.`
        : `Actor ${JSON.stringify(selector)} cannot be told apart from another: ${boundedList(matches.map(({ actor }) => actor.id))}.`,
    );
  return matches[0];
}
