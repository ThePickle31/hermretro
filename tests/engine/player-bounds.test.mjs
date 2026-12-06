import assert from "node:assert/strict";
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { authoringScripts, authoringWarnings } from "../../engine/src/events/event-catalog.js";
import { playerBoundsWarnings } from "../../engine/src/graphics/player-bounds.js";
import { inventoryProject } from "../../engine/src/project/project.js";
import { ACTOR_A, actor, event, write } from "./crafted-project.mjs";
import { copyStarter } from "./support.mjs";

const SPRITE = "assets/sprites/workshop_player.png.gbsres";
const SCENE = "project/scenes/start/scene.gbsres";
const FEET_ONLY = { boundsY: 0, boundsHeight: 8 };

async function edit(root, relative, change) {
  const file = path.join(root, relative);
  const value = JSON.parse(await readFile(file, "utf8"));
  change(value);
  await writeFile(file, JSON.stringify(value, null, 2));
}
async function starter(t, { grid, bounds, scene }) {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  if (grid)
    await edit(root, "project/engine_field_values.gbsres", (fields) =>
      fields.engineFieldValues.push({ id: "topdown_grid", value: grid }),
    );
  if (bounds) await edit(root, SPRITE, (sprite) => Object.assign(sprite, bounds));
  if (scene) await edit(root, SCENE, (resource) => Object.assign(resource, scene));
  return project;
}
async function warnings(project) {
  const inventory = await inventoryProject(project);
  const authored = authoringWarnings(inventory, await authoringScripts(inventory));
  return playerBoundsWarnings(inventory, authored.untouchedPlayerScenes);
}

test("a top-down player whose box covers only its feet on a 16 px grid is reported", async (t) => {
  const found = await warnings(await starter(t, { grid: 16, bounds: FEET_ONLY }));
  assert.deepEqual(
    found.map((warning) => [warning.code, warning.resourcePath]),
    [["PLAYER_HALF_HEIGHT_COLLISION", SPRITE]],
  );
  assert.match(found[0].suggestedAction, /^Give it the full cell: sprite_edit/);
  assert.match(found[0].message, /Player sprite Workshop Courier has a 16 × 8 collision box at its feet.*\(scene Start\)/);
});

test("a full-cell box, an 8 px grid or another scene type is not reported", async (t) => {
  assert.deepEqual(await warnings(await starter(t, { grid: 16 })), []);
  assert.deepEqual(await warnings(await starter(t, { bounds: FEET_ONLY })), []);
  assert.deepEqual(await warnings(await starter(t, { grid: 16, bounds: FEET_ONLY, scene: { type: "PLATFORM" } })), []);
});

test("only the bounds decide, whatever the sprite's canvas", async (t) => {
  const found = await warnings(await starter(t, { grid: 16, bounds: { ...FEET_ONLY, canvasWidth: 32, canvasHeight: 32 } }));
  assert.deepEqual(found.map((warning) => warning.code), ["PLAYER_HALF_HEIGHT_COLLISION"]);
});

test("a scene whose player sprite is gone uses the scene type's default, as GB Studio does", async (t) => {
  const found = await warnings(await starter(t, { grid: 16, bounds: FEET_ONLY, scene: { playerSpriteSheetId: "gone" } }));
  assert.deepEqual(found.map((warning) => warning.code), ["PLAYER_HALF_HEIGHT_COLLISION"]);
});

test("the build's own descriptor is read even when its folder holds another", async (t) => {
  const project = await starter(t, { grid: 16, bounds: FEET_ONLY });
  await copyFile(project, path.join(path.dirname(project), "other.gbsproj"));
  assert.deepEqual((await warnings(project)).map((warning) => warning.code), ["PLAYER_HALF_HEIGHT_COLLISION"]);
});

test("engine fields that cannot be read leave the check quiet", async (t) => {
  const project = await starter(t, { bounds: FEET_ONLY });
  await writeFile(path.join(path.dirname(project), "project/engine_field_values.gbsres"), "{");
  assert.deepEqual(await warnings(project), []);
});

async function legacy(t, sprite) {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  await rm(path.join(root, "project"), { recursive: true });
  await rm(path.join(root, SPRITE));
  await writeFile(
    project,
    JSON.stringify({
      name: "Legacy",
      _version: "2.0.0",
      settings: { startSceneId: "s1", defaultPlayerSprites: { TOPDOWN: "p1" } },
      engineFieldValues: [{ id: "topdown_grid", value: 16 }],
      spriteSheets: [{ id: "p1", name: "Courier", filename: "workshop_player.png", boundsWidth: 16, ...FEET_ONLY, ...sprite }],
      scenes: [{ id: "s1", name: "One", type: "TOPDOWN", width: 20, height: 18, actors: [], triggers: [] }],
    }),
  );
  return project;
}

test("a legacy project's grid and sprite come from its descriptor", async (t) => {
  const found = await warnings(await legacy(t, {}));
  assert.deepEqual(
    found.map((warning) => [warning.code, warning.resourcePath]),
    [["PLAYER_HALF_HEIGHT_COLLISION", "project.gbsproj"]],
  );
  assert.match(found[0].suggestedAction, /^No tool edits a sprite kept inside a legacy \.gbsproj: ask the user to open and save/);
});

test("a legacy plugin's sprite is fixed in GB Studio's sprite editor", async (t) => {
  const project = await legacy(t, { plugin: "kit" });
  const root = path.dirname(project);
  await mkdir(path.join(root, "plugins/kit/sprites"), { recursive: true });
  await copyFile(path.join(root, "assets/sprites/workshop_player.png"), path.join(root, "plugins/kit/sprites/workshop_player.png"));
  const found = await warnings(project);
  assert.deepEqual(found.map((warning) => warning.code), ["PLAYER_HALF_HEIGHT_COLLISION"]);
  assert.match(found[0].suggestedAction, /^No tool edits a plugin's sprite: ask the user to set its collision box in GB Studio's sprite editor/);
});

const OFFSET = { boundsX: 3, boundsWidth: 10 };
function shooter(t, scene = {}, bounds = OFFSET) {
  return starter(t, { bounds, scene: { type: "SHMUP", collisions: "", ...scene } });
}

test("a one-screen shooter player whose box starts right of its position is reported", async (t) => {
  const found = await warnings(await shooter(t));
  assert.deepEqual(
    found.map((warning) => [warning.code, warning.resourcePath]),
    [["PLAYER_WRAPS_AT_EDGE", SPRITE]],
  );
  assert.equal(
    found[0].message,
    "Player sprite Workshop Courier has its collision box 3 px right of its position, so at a one-screen shooter scene's left edge its x passes 0, wraps to about 2045 and the player vanishes (scene Start).",
  );
  assert.equal(found[0].suggestedAction, "Start its box at its left edge: sprite_edit with boundsX 0.");
});

test("a box at the sprite's left edge, a wall, a wider scene, locked movement or a player with no speed is not reported", async (t) => {
  assert.deepEqual(await warnings(await shooter(t, {}, { boundsX: 0 })), []);
  assert.deepEqual(await warnings(await shooter(t, { collisions: "0f!" })), []);
  assert.deepEqual(await warnings(await shooter(t, { width: 21 })), []);
  const locked = await shooter(t);
  await edit(path.dirname(locked), "project/engine_field_values.gbsres", (fields) => {
    fields.engineFieldValues.find((field) => field.id === "SHOOTER_MOVEMENT_TYPE").value =
      "MOVEMENT_TYPE_LOCK_PERPENDICULAR";
  });
  assert.deepEqual(await warnings(locked), []);
  for (const startMoveSpeed of [0, 1 / 64]) {
    const still = await shooter(t);
    await edit(path.dirname(still), "project/settings.gbsres", (settings) => Object.assign(settings, { startMoveSpeed }));
    assert.deepEqual(await warnings(still), [], String(startMoveSpeed));
  }
});

test("a script that may move, resprite or rebox the player, binds Left, or cannot be read leaves it quiet", async (t) => {
  for (const found of [
    event("place", "EVENT_ACTOR_SET_POSITION", { actorId: "player" }),
    event("move", "EVENT_ACTOR_MOVE_TO", { actorId: "$self$" }),
    event("sprite", "EVENT_PLAYER_SET_SPRITE", { spriteSheetId: "other" }),
    event("box", "EVENT_ACTOR_SET_COLLISION_BOX", { actorId: "player" }),
    event("left", "EVENT_SET_INPUT_SCRIPT", { input: ["left"] }, { true: [] }),
    event("asm", "EVENT_GBVM_SCRIPT", { script: "" }),
    event("pause", "EVENT_SCENE_UPDATE_PAUSE"),
    event("thread", "EVENT_THREAD_START", {}, { true: [event("lock", "EVENT_SCRIPT_LOCK")] }),
    event("hide", "EVENT_ACTOR_HIDE", { actorId: "player" }),
    event("loop", "EVENT_LOOP", {}, { true: [event("wait", "EVENT_WAIT", {})] }),
    event("leave", "EVENT_SWITCH_SCENE", { sceneId: "elsewhere" }),
    event("save", "EVENT_SAVE_DATA", {}, { true: [event("next", "EVENT_SWITCH_SCENE", { sceneId: "elsewhere" })] }),
    event("still", "EVENT_ACTOR_SET_MOVEMENT_SPEED", { actorId: "player", speed: 0 }),
  ])
    assert.deepEqual(await warnings(await shooter(t, { script: [found] })), [], found.command);
});

test("a project without a start speed moves at GB Studio's default, so it is reported", async (t) => {
  const project = await shooter(t);
  await edit(path.dirname(project), "project/settings.gbsres", (settings) => delete settings.startMoveSpeed);
  assert.deepEqual((await warnings(project)).map((warning) => warning.code), ["PLAYER_WRAPS_AT_EDGE"]);
});

test("a game that brings its own engine code or a plugin may change the shooter's movement, so it is not judged", async (t) => {
  for (const folder of ["assets/engine", "plugins/kit"]) {
    const project = await shooter(t);
    await mkdir(path.join(path.dirname(project), folder), { recursive: true });
    assert.deepEqual(await warnings(project), [], folder);
  }
});

test("an actor moving itself, a binding of other buttons or a loop in a thread still leaves the player reported", async (t) => {
  const project = await shooter(t, {
    script: [
      event("fire", "EVENT_SET_INPUT_SCRIPT", { input: ["a", "b"] }, { true: [] }),
      event("thread", "EVENT_THREAD_START", {}, { true: [event("loop", "EVENT_LOOP", {}, { true: [] })] }),
    ],
  });
  await write(
    path.dirname(project),
    "project/scenes/start/actors/bee.gbsres",
    actor(ACTOR_A, "Bee", [], { updateScript: [event("dive", "EVENT_ACTOR_MOVE_TO", { actorId: "$self$" })] }),
  );
  assert.deepEqual((await warnings(project)).map((warning) => warning.code), ["PLAYER_WRAPS_AT_EDGE"]);
});
