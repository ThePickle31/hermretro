import { LIVE_SCENE_ACTORS, compiledActorOrder } from "../debug/live-state.js";
import { asString, isObject } from "../shared/values.js";
import { compiledBranches, eventCatalog } from "./event-definitions.js";
import { DEFERRED_SCRIPT_EVENTS, MAXIMUM_EVENT_DEPTH } from "./native-script-events.js";

const WAITING_EVENTS = new Set([
  "EVENT_ACTOR_MOVE_CANCEL",
  "EVENT_ACTOR_MOVE_RELATIVE",
  "EVENT_ACTOR_MOVE_TO",
  "EVENT_ACTOR_MOVE_TO_VALUE",
  "EVENT_ACTOR_PUSH",
  "EVENT_AWAIT_INPUT",
  "EVENT_CAMERA_LOCK",
  "EVENT_CAMERA_SET_LOCK",
  "EVENT_CHOICE",
  "EVENT_DIALOGUE_CLOSE_NONMODAL",
  "EVENT_FADE_IN",
  "EVENT_IDLE",
  "EVENT_LINK_TRANSFER",
  "EVENT_MENU",
  "EVENT_TEXT",
  "EVENT_TEXT_DRAW",
]);
const SCENE_CHANGING_EVENTS = new Set([
  "EVENT_LOAD_DATA",
  "EVENT_SCENE_POP_ALL_STATE",
  "EVENT_SCENE_POP_STATE",
  "EVENT_SWITCH_SCENE",
]);
const ENDING_EVENTS = new Set(["EVENT_STOP", "EVENT_THREAD_STOP"]);
const UNLOCKING_EVENTS = new Set(["EVENT_SCRIPT_UNLOCK", "EVENT_THREAD_START"]);
const OPAQUE_EVENTS = new Set([
  "EVENT_ACTOR_INVOKE",
  "EVENT_CALL_CUSTOM_EVENT",
  "EVENT_GBVM_SCRIPT",
  "EVENT_GOTO_LABEL",
]);
const ON_SCREEN_EVENTS = new Set([
  "EVENT_ACTOR_EFFECTS",
  "EVENT_ACTOR_EMOTE",
  "EVENT_ACTOR_MOVE_RELATIVE",
  "EVENT_ACTOR_MOVE_TO",
  "EVENT_ACTOR_MOVE_TO_VALUE",
  "EVENT_ACTOR_PUSH",
  "EVENT_AWAIT_INPUT",
  "EVENT_CAMERA_LOCK",
  "EVENT_CAMERA_MOVE_TO",
  "EVENT_CAMERA_SHAKE",
  "EVENT_CHOICE",
  "EVENT_DIALOGUE_CLOSE_NONMODAL",
  "EVENT_FADE_IN",
  "EVENT_FADE_OUT",
  "EVENT_IDLE",
  "EVENT_LAUNCH_PROJECTILE",
  "EVENT_LAUNCH_PROJECTILE_SLOT",
  "EVENT_MENU",
  "EVENT_OVERLAY_MOVE_TO",
  "EVENT_RATE_LIMIT",
  "EVENT_TEXT",
  "EVENT_WAIT",
  "EVENT_WEAPON_ATTACK",
]);
const SCRIPT_SETTING_EVENTS = new Set(["EVENT_SET_INPUT_SCRIPT", "EVENT_SET_MUSIC_ROUTINE", "EVENT_SET_TIMER_SCRIPT"]);
const SYNTHESIZED_SOUNDS = new Set(["beep", "tone", "crash"]);
const UNCONDITIONAL_BRANCHES = { EVENT_GROUP: "true", EVENT_SAVE_DATA: "true" };
const MAXIMUM_TRIGGERS = 30;

function opaque(command) {
  return OPAQUE_EVENTS.has(command) || !Object.hasOwn(eventCatalog().events, command);
}
function* listed(events, part) {
  if (!Array.isArray(events)) return;
  for (const event of events) {
    if (!isObject(event) || typeof event.command !== "string") continue;
    const override = part.overrides?.[event.id];
    const args = { ...(isObject(event.args) ? event.args : {}), ...(isObject(override?.args) ? override.args : {}) };
    if (!args.__comment) yield { event, args, part };
  }
}
function compiled({ event, args }) {
  return compiledBranches(eventCatalog().events[event.command], args, isObject(event.children) ? event.children : {});
}
function inline(found) {
  const { command } = found.event;
  return compiled(found).filter(
    ([key]) => !DEFERRED_SCRIPT_EVENTS.has(command) || (command === "EVENT_SAVE_DATA" && key === "true"),
  );
}
function raw({ event }) {
  return SCRIPT_SETTING_EVENTS.has(event.command) || !isObject(event.children) ? [] : Object.entries(event.children);
}
const RUN = { branches: inline, ends: true };
const REACH = { branches: compiled, ends: true };
const FADE_SEARCH = { branches: raw, ends: false };
function* walked(events, part, walk, depth = 0) {
  if (depth > MAXIMUM_EVENT_DEPTH) return false;
  for (const found of listed(events, part)) {
    yield found;
    const { command } = found.event;
    let ended = walk.ends && (command === "EVENT_STOP" || command === "EVENT_LOOP" || leaves(found));
    for (const [key, branch] of walk.branches(found))
      if ((yield* walked(branch, part, walk, depth + 1)) && UNCONDITIONAL_BRANCHES[command] === key) ended = true;
    if (ended) return true;
  }
  return false;
}
function* startRun(tops, walk) {
  for (const { event, part } of tops) if (yield* walked([event], part, walk)) return;
}
function first(found, matches) {
  for (const each of found) if (matches(each)) return each;
  return undefined;
}
function waitingSound(args) {
  const seconds = typeof args.duration === "number" ? args.duration : 0.5;
  return args.wait === true && (!args.type || SYNTHESIZED_SOUNDS.has(args.type)) && Math.round(seconds * 60) > 0;
}
function waitsFrames(args) {
  const duration = args.units === "frames" ? args.frames : args.time;
  if (!isObject(duration) || duration.type !== "number" || typeof duration.value !== "number") return true;
  return (args.units === "frames" ? duration.value : Math.ceil(duration.value * 60)) > 0;
}
function effectFrames(units, args) {
  if (units === "frames") return typeof args.frames === "number" ? args.frames : 30;
  return Math.ceil((typeof args.time === "number" ? args.time : 0.5) * 60);
}
function waits({ event, args, part }) {
  if (event.command === "EVENT_SOUND_PLAY_EFFECT") return waitingSound(args);
  if (event.command === "EVENT_WAIT") return waitsFrames(args);
  if (event.command === "EVENT_CAMERA_MOVE_TO") return Number(args.speed) !== 0;
  if (event.command === "EVENT_CAMERA_SHAKE") return effectFrames(args.units, args) > 0;
  if (event.command === "EVENT_OVERLAY_MOVE_TO") return Number(args.speed) !== -3;
  if (event.command === "EVENT_ACTOR_EMOTE") return asString(args.emoteId) !== "";
  if (event.command === "EVENT_ACTOR_EFFECTS")
    return (
      args.effect === "splitIn" ||
      args.effect === "splitOut" ||
      (args.effect === "flicker" && effectFrames(args.timeUnits, args) !== 0)
    );
  return WAITING_EVENTS.has(event.command);
}
function leaves({ event, args, part }) {
  return (
    SCENE_CHANGING_EVENTS.has(event.command) &&
    (event.command !== "EVENT_SWITCH_SCENE" || part.scenes.has(args.sceneId))
  );
}
function stops(found) {
  return ENDING_EVENTS.has(found.event.command) || leaves(found);
}
function endsLoop(found) {
  return waits(found) || stops(found) || opaque(found.event.command);
}
function freesLock(found) {
  return stops(found) || UNLOCKING_EVENTS.has(found.event.command) || opaque(found.event.command);
}
function lights(found) {
  return found.event.command === "EVENT_FADE_IN" || leaves(found) || opaque(found.event.command);
}
function onScreen({ event }) {
  return ON_SCREEN_EVENTS.has(event.command) || opaque(event.command);
}
function compiledActors(scene, prefabs) {
  return [...(scene.actors ?? [])]
    .sort(compiledActorOrder)
    .slice(0, LIVE_SCENE_ACTORS)
    .map((actor) => {
      const prefab = prefabs.get(actor.prefabId);
      return { actor, prefab: prefab?.type === "actorPrefab" ? prefab : undefined };
    })
    .filter(({ actor, prefab }) => asString({ ...actor, ...prefab?.resource }.spriteSheetId) !== "");
}
function startScripts(scene, actors, known) {
  const sceneName = scene.name || scene.id;
  return [
    ...actors.map(({ actor, prefab }) => ({
      owner: actor,
      events: { ...actor, ...prefab?.resource }.startScript,
      overrides: prefab ? actor.prefabScriptOverrides : undefined,
      ...known,
      where: `the start script of actor ${actor.name || actor.id} in scene ${sceneName}`,
      resourcePath: prefab?.resourcePath ?? actor.resourcePath,
    })),
    {
      owner: scene,
      events: scene.script,
      ...known,
      where: `the start script of scene ${sceneName}`,
      resourcePath: scene.resourcePath,
    },
  ];
}
function lockedLoop(entries, locks, depth = 0) {
  if (depth > MAXIMUM_EVENT_DEPTH) return undefined;
  for (const found of entries) {
    const { command } = found.event;
    if (command === "EVENT_LOOP")
      return locks > 0 && !first(walked(found.event.children?.true, found.part, RUN), freesLock) ? found : undefined;
    if (stops(found) || opaque(command)) return undefined;
    if (command === "EVENT_SCRIPT_LOCK") locks += 1;
    if (UNLOCKING_EVENTS.has(command)) locks = Math.max(0, locks - 1);
    for (const [key, branch] of inline(found)) {
      const end = lockedLoop(listed(branch, found.part), locks, depth + 1);
      if (typeof end !== "number") return end;
      if (UNCONDITIONAL_BRANCHES[command] === key) locks = end;
      else if (end !== locks) return undefined;
    }
  }
  return locks;
}
function soundBeforeFadeIn(tops) {
  let end = tops.length;
  for (const [index, { event, part }] of tops.entries()) {
    const reached = first(walked([event], part, FADE_SEARCH), onScreen);
    if (!reached) continue;
    if (reached.event.command === "EVENT_FADE_IN" || opaque(reached.event.command)) return undefined;
    end = index;
    break;
  }
  return first(
    startRun(tops.slice(0, end), RUN),
    ({ event, args }) => event.command === "EVENT_SOUND_PLAY_EFFECT" && waitingSound(args),
  );
}
export function scriptTiming(inventory, prefabs) {
  const known = {
    scenes: new Set((inventory.scenes ?? []).map((scene) => scene.id)),
  };
  const warnings = [];
  const dropped = new Set();
  const endless = new Map();
  for (const scene of inventory.scenes ?? []) {
    const sceneName = scene.name || scene.id;
    const actors = compiledActors(scene, prefabs);
    for (const actor of scene.actors ?? []) if (!actors.some((kept) => kept.actor === actor)) dropped.add(actor);
    for (const trigger of [...(scene.triggers ?? [])].sort(compiledActorOrder).slice(MAXIMUM_TRIGGERS))
      dropped.add(trigger);
    const tops = startScripts(scene, actors, known).flatMap((part) => [...listed(part.events, part)]);
    const loop = lockedLoop(tops, 1);
    if (loop?.event) {
      endless.set(loop.part.owner, loop.event);
      warnings.push({
        severity: "warning",
        code: "ENDLESS_LOOP_IN_START_SCRIPT",
        message: `EVENT_LOOP in ${loop.part.where} never ends while the start script holds its lock: the player never moves and no other script runs.`,
        suggestedAction:
          "Run the loop in a thread (EVENT_THREAD_START) or an actor's updateScript, with an EVENT_WAIT in every pass.",
        event: "EVENT_LOOP",
        resourcePath: loop.part.resourcePath,
      });
    }
    if (scene.autoFadeSpeed === null && !first(startRun(tops, REACH), lights))
      warnings.push({
        severity: "warning",
        code: "NO_FADE_IN",
        message: `Scene ${sceneName} has autoFadeSpeed null and its start scripts never fade in, so it stays dark.`,
        suggestedAction:
          "Add EVENT_FADE_IN to the scene's start script, or fade in automatically with scene_update properties.autoFadeSpeed 1.",
        resourcePath: scene.resourcePath,
      });
    const sound = scene.autoFadeSpeed === null ? undefined : soundBeforeFadeIn(tops);
    if (sound)
      warnings.push({
        severity: "warning",
        code: "SOUND_BEFORE_FADE_IN",
        message: `A waiting EVENT_SOUND_PLAY_EFFECT in ${sound.part.where} plays before the scene's automatic fade-in, so the screen stays blank until it ends.`,
        suggestedAction: "Put an EVENT_FADE_IN first in the start script, or play the sound with wait false.",
        event: "EVENT_SOUND_PLAY_EFFECT",
        resourcePath: sound.part.resourcePath,
      });
  }
  return {
    warnings,
    dropped,
    freezes: (place, loop) =>
      !dropped.has(place.owner) &&
      endless.get(place.owner) !== loop &&
      !first(walked(loop.children?.true, { overrides: place.overrides, ...known }, RUN), endsLoop),
  };
}
