import assert from "node:assert/strict";
import test from "node:test";

import { authoringWarnings } from "../../engine/src/events/event-catalog.js";
import { actor, event } from "./crafted-project.mjs";

const TIMING_CODES = new Set(["LOOP_WITHOUT_WAIT", "ENDLESS_LOOP_IN_START_SCRIPT", "SOUND_BEFORE_FADE_IN", "NO_FADE_IN"]);

const SPRITE = "sprite-figure";
const ASSETS = [{ type: "sprite", id: "" }];

function room(id, scene) {
  return { id, name: id, resourcePath: `project/scenes/${id}/scene.gbsres`, autoFadeSpeed: 1, actors: [], triggers: [], script: [], ...scene };
}
function warnings(scene, prefabs = new Map(), others = [], assets = ASSETS) {
  const inventory = {
    settings: {},
    assets,
    scenes: [{ ...room("scene-title", scene), name: "Title", resourcePath: "project/scenes/title/scene.gbsres" }, ...others],
  };
  return authoringWarnings(inventory, { scripts: new Map(), prefabs }).warnings.filter((warning) =>
    TIMING_CODES.has(warning.code),
  );
}
const codes = (scene, prefabs, others, assets) => warnings(scene, prefabs, others, assets).map((warning) => warning.code);
const seconds = (value) => ({ type: "number", value });
const wait = (id, time = 0.5) => event(id, "EVENT_WAIT", { units: "time", time: seconds(time) });
const text = (id) => event(id, "EVENT_TEXT", { text: "Hello" });
const sound = (id, args = {}) => event(id, "EVENT_SOUND_PLAY_EFFECT", { type: "beep", duration: 0.5, wait: true, ...args });
const thread = (id, events) => event(id, "EVENT_THREAD_START", {}, { true: events });
const loop = (id, events) => event(id, "EVENT_LOOP", {}, { true: events });
const ifInput = (id, events) => event(id, "EVENT_IF_INPUT", { input: ["a"] }, { true: events, false: [] });
const elseOff = (id, events) =>
  event(id, "EVENT_IF_INPUT", { input: ["a"], __disableElse: true }, { true: [], false: events });
const fadeIn = (id) => event(id, "EVENT_FADE_IN", { speed: 2 });
const stop = (id) => event(id, "EVENT_STOP");
const inThread = (events) => ({ script: [thread("t", [loop("l", events)])] });
const figure = (id, name, extra) => actor(id, name, [], { spriteSheetId: SPRITE, ...extra });
const group = (id, events) => event(id, "EVENT_GROUP", {}, { true: events });
const toScene = (id, sceneId = "scene-title") => event(id, "EVENT_SWITCH_SCENE", { sceneId });
const lock = (id) => event(id, "EVENT_SCRIPT_LOCK");
const unlock = (id) => event(id, "EVENT_SCRIPT_UNLOCK");

test("a loop that never waits freezes the game, in a thread or an update script too", () => {
  const found = warnings({
    script: [thread("t", [loop("l1", [ifInput("i", [event("v", "EVENT_INC_VALUE", { variable: "0" })])])])],
    actors: [figure("guard", "Guard", { updateScript: [loop("l2", [])], resourcePath: "project/scenes/title/actors/guard.gbsres" })],
  });
  assert.deepEqual(
    found.map((warning) => [warning.code, warning.event, warning.resourcePath]),
    [
      ["LOOP_WITHOUT_WAIT", "EVENT_LOOP", "project/scenes/title/scene.gbsres"],
      ["LOOP_WITHOUT_WAIT", "EVENT_LOOP", "project/scenes/title/actors/guard.gbsres"],
    ],
  );
  assert.match(found[0].message, /EVENT_LOOP in scene Title never waits/);
});

test("a loop that may wait, or calls what cannot be read, is not reported", () => {
  assert.deepEqual(codes({ script: [thread("t", [loop("l", [ifInput("i", []), wait("w")])])] }), []);
  assert.deepEqual(codes({ script: [thread("t", [loop("l", [ifInput("i", [wait("w")])])])] }), []);
  assert.deepEqual(codes({ script: [thread("t", [loop("l", [event("c", "EVENT_CALL_CUSTOM_EVENT", { customEventId: "x" })])])] }), []);
  assert.deepEqual(codes({ script: [thread("t", [loop("l", [event("p", "PLUGIN_EVENT")])])] }), []);
});

test("an endless loop in a start script is reported once, even when it never waits", () => {
  assert.deepEqual(codes({ script: [loop("l", [wait("w")])] }), ["ENDLESS_LOOP_IN_START_SCRIPT"]);
  const found = warnings({ script: [loop("l", [])] });
  assert.deepEqual(found.map((warning) => warning.code), ["ENDLESS_LOOP_IN_START_SCRIPT"]);
  assert.match(found[0].message, /the start script of scene Title never ends/);
});

test("an actor's start script runs locked with the scene's", () => {
  const found = warnings({
    actors: [figure("guard", "Guard", { startScript: [loop("l", [wait("w")])], resourcePath: "project/scenes/title/actors/guard.gbsres" })],
  });
  assert.deepEqual(
    found.map((warning) => [warning.code, warning.resourcePath]),
    [["ENDLESS_LOOP_IN_START_SCRIPT", "project/scenes/title/actors/guard.gbsres"]],
  );
});

test("a start-script loop that can leave, runs unlocked or runs in a thread is not endless", () => {
  assert.deepEqual(codes({ script: [loop("l", [ifInput("i", [toScene("s")]), wait("w")])] }), []);
  assert.deepEqual(codes({ script: [unlock("u"), loop("l", [wait("w")])] }), []);
  assert.deepEqual(codes({ script: [thread("t", [loop("l", [wait("w")])])] }), []);
});

test("a waiting sound before the automatic fade-in leaves the screen blank", () => {
  const found = warnings({ script: [sound("s1"), sound("s2"), text("t")] });
  assert.deepEqual(
    found.map((warning) => [warning.code, warning.event, warning.resourcePath]),
    [["SOUND_BEFORE_FADE_IN", "EVENT_SOUND_PLAY_EFFECT", "project/scenes/title/scene.gbsres"]],
  );
  assert.deepEqual(codes({ script: [sound("s")] }), ["SOUND_BEFORE_FADE_IN"]);
  const first = warnings({
    actors: [figure("bell", "Bell", { startScript: [sound("a")], resourcePath: "project/scenes/title/actors/bell.gbsres" })],
    script: [sound("s"), text("t")],
  });
  assert.deepEqual(first.map((warning) => warning.resourcePath), ["project/scenes/title/actors/bell.gbsres"]);
});

test("a sound after the fade-in, or one that does not wait, is not reported", () => {
  assert.deepEqual(codes({ script: [sound("s", { wait: false }), text("t")] }), []);
  assert.deepEqual(codes({ script: [sound("s", { wait: undefined }), text("t")] }), []);
  assert.deepEqual(codes({ script: [event("f", "EVENT_FADE_IN", { speed: 2 }), sound("s"), text("t")] }), []);
  assert.deepEqual(codes({ script: [text("t"), sound("s")] }), []);
  assert.deepEqual(codes({ script: [sound("s", { type: "sound-asset" }), text("t")] }), []);
  assert.deepEqual(codes({ script: [thread("th", [sound("s")]), text("t")] }), []);
  assert.deepEqual(codes({ script: [event("c", "EVENT_CALL_CUSTOM_EVENT", { customEventId: "x" }), sound("s")] }), []);
  assert.deepEqual(codes({ actors: [figure("guard", "Guard", { startScript: [text("t")] })], script: [sound("s")] }), []);
});

test("a prefab actor's overridden args decide whether its sound waits", () => {
  const prefabs = new Map([
    ["prefab-bell", { type: "actorPrefab", id: "prefab-bell", resourcePath: "project/prefabs/actors/bell.gbsres", resource: { startScript: [sound("s")] } }],
  ]);
  const bell = (overrides) => figure("bell", "Bell", { prefabId: "prefab-bell", prefabScriptOverrides: overrides });
  assert.deepEqual(
    warnings({ actors: [bell({})] }, prefabs).map((warning) => [warning.code, warning.resourcePath]),
    [["SOUND_BEFORE_FADE_IN", "project/prefabs/actors/bell.gbsres"]],
  );
  assert.deepEqual(codes({ actors: [bell({ s: { args: { wait: false } } })] }, prefabs), []);
});

test("a scene with no automatic fade-in and no EVENT_FADE_IN stays dark", () => {
  const found = warnings({ autoFadeSpeed: null, script: [sound("s"), text("t")] });
  assert.deepEqual(
    found.map((warning) => [warning.code, warning.resourcePath]),
    [["NO_FADE_IN", "project/scenes/title/scene.gbsres"]],
  );
  assert.match(found[0].message, /Scene Title has autoFadeSpeed null/);
});

test("a scene that fades in itself, or leaves at once, is not dark", () => {
  assert.deepEqual(codes({ autoFadeSpeed: null, script: [event("f", "EVENT_FADE_IN", { speed: 2 }), text("t")] }), []);
  assert.deepEqual(codes({ autoFadeSpeed: null, script: [thread("th", [event("f", "EVENT_FADE_IN")])] }), []);
  assert.deepEqual(codes({ autoFadeSpeed: null, script: [toScene("s")] }), []);
  assert.deepEqual(codes({ autoFadeSpeed: 1, script: [text("t")] }), []);
});

test("an event waits only as its args compile: a loop of non-waiting variants still freezes", () => {
  for (const body of [
    [sound("s", { wait: false })],
    [sound("s", { type: "sound-asset" })],
    [wait("w", 0)],
    [event("w", "EVENT_WAIT", { units: "frames", frames: seconds(0) })],
    [event("c", "EVENT_CAMERA_SET_POSITION", { x: seconds(0), y: seconds(0) })],
    [event("c", "EVENT_CAMERA_MOVE_TO", { x: seconds(0), y: seconds(0), speed: 0 })],
    [event("d", "EVENT_SAVE_DATA", { saveSlot: 0 }, { true: [], load: [wait("w")] })],
    [event("o", "EVENT_OVERLAY_MOVE_TO", { x: 0, y: 0, speed: -3 })],
    [event("k", "EVENT_CAMERA_SHAKE", { units: "frames", frames: 0 })],
    [event("k", "EVENT_CAMERA_SHAKE", { units: "time", time: 0 })],
    [event("e", "EVENT_ACTOR_EFFECTS", { effect: "flicker", timeUnits: "frames", frames: 0 })],
    [event("e", "EVENT_ACTOR_EFFECTS", { effect: "none" })],
    [event("f", "EVENT_FADE_OUT", { speed: 2 })],
  ])
    assert.deepEqual(codes(inThread(body)), ["LOOP_WITHOUT_WAIT"], JSON.stringify(body));
  for (const body of [
    [event("c", "EVENT_CAMERA_MOVE_TO", { x: seconds(0), y: seconds(0), speed: 2 })],
    [event("o", "EVENT_OVERLAY_MOVE_TO", { x: 0, y: 0, speed: 1 })],
    [event("k", "EVENT_CAMERA_SHAKE", { units: "frames" })],
    [event("e", "EVENT_ACTOR_EFFECTS", { effect: "flicker" })],
    [event("e", "EVENT_ACTOR_EFFECTS", { effect: "splitIn", distance: 8, speed: 2 })],
  ])
    assert.deepEqual(codes(inThread(body)), [], JSON.stringify(body));
  assert.deepEqual(codes({ script: [event("o", "EVENT_OVERLAY_MOVE_TO", { speed: -3 }), sound("s")] }), []);
  assert.deepEqual(codes(inThread([event("h", "EVENT_THREAD_STOP", { variable: "0" })])), []);
});

test("a prefab instance's overridden args decide whether its loop waits", () => {
  const prefabs = new Map([
    [
      "prefab-bell",
      {
        type: "actorPrefab",
        id: "prefab-bell",
        resourcePath: "project/prefabs/actors/bell.gbsres",
        resource: { updateScript: [loop("l", [sound("s")])] },
      },
    ],
  ]);
  const bell = (overrides) => figure("bell", "Bell", { prefabId: "prefab-bell", prefabScriptOverrides: overrides });
  assert.deepEqual(codes({ actors: [bell({})] }, prefabs), []);
  assert.deepEqual(codes({ actors: [bell({ s: { args: { wait: false } } })] }, prefabs), ["LOOP_WITHOUT_WAIT"]);
});

test("only the branches GB Studio compiles count, and nothing after EVENT_STOP runs", () => {
  assert.deepEqual(codes({ script: [elseOff("i", [loop("l", [wait("w")])])] }), []);
  assert.deepEqual(codes({ script: [elseOff("i", [sound("s")]), text("t")] }), []);
  assert.deepEqual(codes(inThread([elseOff("i", [wait("w")])])), ["LOOP_WITHOUT_WAIT"]);
  assert.deepEqual(
    codes({ script: [loop("l", [elseOff("i", [toScene("s")]), wait("w")])] }),
    ["ENDLESS_LOOP_IN_START_SCRIPT"],
  );
  assert.deepEqual(codes({ autoFadeSpeed: null, script: [elseOff("i", [fadeIn("f")])] }), ["NO_FADE_IN"]);
  assert.deepEqual(codes({ autoFadeSpeed: null, script: [stop("x"), fadeIn("f")] }), ["NO_FADE_IN"]);
  assert.deepEqual(codes({ script: [stop("x"), sound("s"), text("t")] }), []);
  assert.deepEqual(codes({ script: [ifInput("i", [stop("x"), sound("s")]), text("t")] }), []);
});

test("the start script's lock follows Thread Start, Unlock and Lock", () => {
  assert.deepEqual(codes({ script: [thread("t", []), loop("l", [wait("w")])] }), []);
  assert.deepEqual(
    codes({ script: [unlock("u"), lock("k"), loop("l", [wait("w")])] }),
    ["ENDLESS_LOOP_IN_START_SCRIPT"],
  );
  assert.deepEqual(codes({ script: [ifInput("i", [unlock("u")]), loop("l", [wait("w")])] }), []);
});

test("actors' start scripts run in their _index order", () => {
  const scene = (bellIndex, guideIndex) => ({
    actors: [
      figure("guide", "A Guide", { _index: guideIndex, startScript: [text("t")] }),
      figure("bell", "Z Bell", { _index: bellIndex, startScript: [sound("s")], resourcePath: "bell.gbsres" }),
    ],
  });
  const found = warnings(scene(0, 1));
  assert.deepEqual(found.map((warning) => [warning.code, warning.resourcePath]), [["SOUND_BEFORE_FADE_IN", "bell.gbsres"]]);
  assert.deepEqual(codes(scene(1, 0)), []);
});

test("Save Data's On Save branch runs in the start script, its load branch later", () => {
  const save = (onSave, onLoad = []) => event("d", "EVENT_SAVE_DATA", { saveSlot: 0 }, { true: onSave, load: onLoad });
  assert.deepEqual(codes({ script: [save([sound("s")]), text("t")] }), ["SOUND_BEFORE_FADE_IN"]);
  assert.deepEqual(codes({ script: [save([], [sound("s")]), text("t")] }), []);
  assert.deepEqual(codes({ script: [loop("l", [save([stop("x")]), wait("w")])] }), []);
});

test("only the actors GB Studio compiles count: the first 20 with a sprite ID, a prefab's deciding", () => {
  const spriteless = (extra) => actor("ghost", "Ghost", [], extra);
  assert.deepEqual(codes({ actors: [spriteless({ startScript: [sound("s")] })], script: [text("t")] }), []);
  assert.deepEqual(codes({ actors: [spriteless({ updateScript: [loop("l", [])] })] }), []);
  assert.deepEqual(codes({ autoFadeSpeed: null, actors: [spriteless({ startScript: [fadeIn("f")] })] }), ["NO_FADE_IN"]);
  assert.deepEqual(
    codes({ actors: [spriteless({ startScript: [unlock("u")] })], script: [loop("l", [wait("w")])] }),
    ["ENDLESS_LOOP_IN_START_SCRIPT"],
  );
  const crowd = Array.from({ length: 20 }, (_, index) => figure(`a${index}`, `A${index}`, { _index: index }));
  assert.deepEqual(codes({ actors: [...crowd, figure("late", "Late", { _index: 20, startScript: [sound("s")] })], script: [text("t")] }), []);
  const prefabs = new Map([
    ["prefab-lit", { type: "actorPrefab", id: "prefab-lit", resourcePath: "lit.gbsres", resource: { spriteSheetId: SPRITE, startScript: [sound("s")] } }],
    ["prefab-blank", { type: "actorPrefab", id: "prefab-blank", resourcePath: "blank.gbsres", resource: { spriteSheetId: "", startScript: [sound("s")] } }],
  ]);
  assert.deepEqual(codes({ actors: [spriteless({ prefabId: "prefab-lit" })], script: [text("t")] }, prefabs), ["SOUND_BEFORE_FADE_IN"]);
  assert.deepEqual(codes({ actors: [figure("g", "G", { prefabId: "prefab-blank" })], script: [text("t")] }, prefabs), []);
  assert.deepEqual(
    codes({ actors: [figure("p", "P", { spriteSheetId: "plugin-sprite", updateScript: [loop("l", [])] })] }),
    ["LOOP_WITHOUT_WAIT"],
  );
  const triggers = Array.from({ length: 31 }, (_, index) => ({
    id: `t${index}`,
    _index: index,
    name: `T${index}`,
    script: index === 30 ? [loop("l", [])] : [text("x")],
  }));
  assert.deepEqual(codes({ triggers }), []);
});

test("a stop ends the whole start script, across actors and inside a Group", () => {
  assert.deepEqual(
    codes({ autoFadeSpeed: null, actors: [figure("g", "G", { startScript: [stop("x")] })], script: [fadeIn("f")] }),
    ["NO_FADE_IN"],
  );
  assert.deepEqual(codes({ autoFadeSpeed: null, script: [group("g", [stop("x")]), fadeIn("f")] }), ["NO_FADE_IN"]);
  assert.deepEqual(codes({ script: [group("g", [stop("x")]), sound("s"), text("t")] }), []);
  assert.deepEqual(codes({ actors: [figure("g", "G", { startScript: [stop("x")] })], script: [sound("s"), text("t")] }), []);
  assert.deepEqual(codes({ autoFadeSpeed: null, script: [unlock("u"), loop("l", [wait("w")]), fadeIn("f")] }), ["NO_FADE_IN"]);
});

test("one prefab instance's endless loop does not hide another instance's freeze", () => {
  const prefabs = new Map([
    ["prefab-bell", { type: "actorPrefab", id: "prefab-bell", resourcePath: "bell.gbsres", resource: { startScript: [loop("l", [wait("w")])] } }],
  ]);
  const bell = (extra) => figure("bell", "Bell", { prefabId: "prefab-bell", ...extra });
  const other = room("scene-other", {
    actors: [
      figure("door", "Door", { _index: 0, startScript: [unlock("u")] }),
      bell({ _index: 1, prefabScriptOverrides: { w: { args: { time: seconds(0) } } } }),
    ],
  });
  assert.deepEqual(codes({ actors: [bell()] }, prefabs, [other]), ["LOOP_WITHOUT_WAIT", "ENDLESS_LOOP_IN_START_SCRIPT"]);
});

test("a Group or On Save carries the lock count it ends with", () => {
  assert.deepEqual(codes({ script: [group("g", [lock("k")]), loop("l", [wait("w")])] }), ["ENDLESS_LOOP_IN_START_SCRIPT"]);
  assert.deepEqual(
    codes({ script: [unlock("u"), group("g", [lock("k")]), loop("l", [wait("w")])] }),
    ["ENDLESS_LOOP_IN_START_SCRIPT"],
  );
  assert.deepEqual(
    codes({ script: [unlock("u"), event("d", "EVENT_SAVE_DATA", {}, { true: [lock("k")], load: [] }), loop("l", [wait("w")])] }),
    ["ENDLESS_LOOP_IN_START_SCRIPT"],
  );
  assert.deepEqual(codes({ script: [group("g", [unlock("u")]), loop("l", [wait("w")])] }), []);
});

test("a switch to a scene that no longer exists neither leaves nor lights the scene", () => {
  assert.deepEqual(codes(inThread([toScene("s", "gone")])), ["LOOP_WITHOUT_WAIT"]);
  assert.deepEqual(codes({ script: [loop("l", [ifInput("i", [toScene("s", "gone")]), wait("w")])] }), ["ENDLESS_LOOP_IN_START_SCRIPT"]);
  assert.deepEqual(codes({ autoFadeSpeed: null, script: [toScene("s", "gone")] }), ["NO_FADE_IN"]);
  assert.deepEqual(codes(inThread([toScene("s", "scene-other")]), undefined, [room("scene-other")]), []);
});

test("a switch to a scene that exists ends the start script, so a sound after it never plays", () => {
  assert.deepEqual(codes({ script: [toScene("s"), sound("w"), text("t")] }), []);
  assert.deepEqual(codes({ script: [toScene("s", "gone"), sound("w"), text("t")] }), ["SOUND_BEFORE_FADE_IN"]);
});

test("an emote with no emote named does not wait, and one naming an emote the project may hold does", () => {
  const emote = (emoteId) => event("e", "EVENT_ACTOR_EMOTE", { actorId: "player", emoteId });
  assert.deepEqual(codes(inThread([emote("")])), ["LOOP_WITHOUT_WAIT"]);
  assert.deepEqual(codes(inThread([emote("plugin-emote")])), []);
});
