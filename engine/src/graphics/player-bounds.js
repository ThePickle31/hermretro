import path from "node:path";
import { ENGINE_FIELD_RESOURCE_PATH } from "../authoring/engine-fields.js";
import { gameBringsCompilerInput } from "../build/build-directories.js";
import { readProjectJson } from "../project/project-files.js";
import { decodeCollisions } from "../tilemaps/tilemap-files.js";
import { scenePlayerSprite } from "./sprite-analysis.js";

const SCREEN_TILES_WIDE = 20;
const WRAPPED_X = 2048;
const SUBPIXELS = 32;
const PLACING_EVENTS = new Set([
  "EVENT_ACTOR_MOVE_RELATIVE",
  "EVENT_ACTOR_MOVE_TO",
  "EVENT_ACTOR_MOVE_TO_VALUE",
  "EVENT_ACTOR_PUSH",
  "EVENT_ACTOR_SET_POSITION",
  "EVENT_ACTOR_SET_POSITION_RELATIVE",
  "EVENT_ACTOR_SET_POSITION_TO_VALUE",
]);
const SHAPING_EVENTS = new Set([
  "EVENT_ACTOR_SET_COLLISION_BOX",
  "EVENT_ACTOR_SET_MOVEMENT_SPEED",
  "EVENT_ACTOR_SET_SPRITE",
]);
const HIDING_EVENTS = new Set(["EVENT_ACTOR_DEACTIVATE", "EVENT_ACTOR_HIDE"]);
const HOLDING_EVENTS = new Set([
  "EVENT_GOTO_LABEL",
  "EVENT_HIDE_SPRITES",
  "EVENT_LOAD_DATA",
  "EVENT_LOOP",
  "EVENT_LOOP_FOR",
  "EVENT_LOOP_WHILE",
  "EVENT_SAVE_DATA",
  "EVENT_SCENE_POP_ALL_STATE",
  "EVENT_SCENE_POP_STATE",
  "EVENT_SWITCH_SCENE",
]);

function mayBePlayer(place, actorId) {
  const actors = place.scene.actors ?? [];
  return actorId === "$self$"
    ? place.inScript || !actors.includes(place.owner)
    : !actors.some((actor) => actor.id === actorId);
}
export function playerEffect(place, command, args) {
  if (
    command === "EVENT_PLAYER_SET_SPRITE" ||
    (SHAPING_EVENTS.has(command) && mayBePlayer(place, args.actorId)) ||
    (command === "EVENT_SET_INPUT_SCRIPT" && [args.input].flat().includes("left"))
  )
    return "project";
  if (
    command === "EVENT_SCENE_UPDATE_PAUSE" ||
    command === "EVENT_SCRIPT_LOCK" ||
    (place.starting && HOLDING_EVENTS.has(command)) ||
    ((PLACING_EVENTS.has(command) || (place.starting && HIDING_EVENTS.has(command))) &&
      mayBePlayer(place, args.actorId))
  )
    return "scene";
  return undefined;
}

function feetOnlyBox(sprite) {
  return (
    (sprite.boundsX || 0) === 0 &&
    (sprite.boundsY || 0) === 0 &&
    (sprite.boundsWidth || 16) === 16 &&
    (sprite.boundsHeight || 16) === 8
  );
}
async function engineField(inventory, id) {
  const fields =
    inventory.format === "legacy"
      ? inventory.descriptor.engineFieldValues
      : (await readProjectJson(inventory.projectRoot, path.join(inventory.projectRoot, ENGINE_FIELD_RESOURCE_PATH)))
          .engineFieldValues;
  return fields.find((field) => field.id === id)?.value;
}
function playerSprites(inventory, sprites, type, accepts) {
  const settings = inventory.settings ?? {};
  const scenes = new Map();
  for (const scene of inventory.scenes ?? []) {
    if (String(scene.type || settings.defaultSceneTypeId || "TOPDOWN").toUpperCase() !== type || !accepts(scene))
      continue;
    const { id } = scenePlayerSprite(settings, scene, (candidate) => sprites.has(candidate));
    if (id !== null) scenes.set(id, [...(scenes.get(id) ?? []), scene.name || scene.id]);
  }
  return scenes;
}
function spriteWarning(inventory, code, sprite, scenes, problem, fix, box) {
  return {
    severity: "warning",
    code,
    message: `Player sprite ${sprite.name || sprite.id} ${problem} (scene${scenes.length === 1 ? "" : "s"} ${scenes.slice(0, 3).join(", ")}${scenes.length > 3 ? ` and ${scenes.length - 3} more` : ""}).`,
    suggestedAction: sprite.metadataPath
      ? `${fix}: sprite_edit with ${box}.`
      : sprite.resourcePath.startsWith("plugins/")
        ? `No tool edits a plugin's sprite: ask the user to set its collision box in GB Studio's sprite editor to ${box}.`
        : `No tool edits a sprite kept inside a legacy .gbsproj: ask the user to open and save the project in GB Studio, which moves it to its own .gbsres, then sprite_edit it with ${box}.`,
    resourcePath: sprite.metadataPath ?? path.relative(inventory.projectRoot, inventory.projectPath),
  };
}
async function halfHeightPlayers(inventory, sprites) {
  const players = [...playerSprites(inventory, sprites, "TOPDOWN", () => true)].filter(([id]) =>
    feetOnlyBox(sprites.get(id)),
  );
  if (players.length === 0 || Number(await engineField(inventory, "topdown_grid")) !== 16) return [];
  return players.map(([id, scenes]) =>
    spriteWarning(
      inventory,
      "PLAYER_HALF_HEIGHT_COLLISION",
      sprites.get(id),
      scenes,
      "has a 16 × 8 collision box at its feet, so on the 16 px top-down grid only the lower half of a cell touches",
      "Give it the full cell",
      "boundsY -8 and boundsHeight 16",
    ),
  );
}
async function wrappingPlayers(inventory, sprites, untouchedScenes) {
  const { startMoveSpeed = 1 } = inventory.settings ?? {};
  if (
    !(Math.floor(startMoveSpeed * SUBPIXELS) > 0) ||
    ((await engineField(inventory, "SHOOTER_MOVEMENT_TYPE")) ?? "MOVEMENT_TYPE_FREE") !== "MOVEMENT_TYPE_FREE" ||
    (await gameBringsCompilerInput(inventory.projectRoot))
  )
    return [];
  const open = (scene) =>
    Number(scene.width) === SCREEN_TILES_WIDE &&
    untouchedScenes.has(scene.id) &&
    decodeCollisions(scene, scene.width * scene.height).every((cell) => cell === 0);
  return [...playerSprites(inventory, sprites, "SHMUP", open)]
    .filter(([id]) => sprites.get(id).boundsX > 0)
    .map(([id, scenes]) => {
      const sprite = sprites.get(id);
      return spriteWarning(
        inventory,
        "PLAYER_WRAPS_AT_EDGE",
        sprite,
        scenes,
        `has its collision box ${sprite.boundsX} px right of its position, so at a one-screen shooter scene's left edge its x passes 0, wraps to about ${WRAPPED_X - sprite.boundsX} and the player vanishes`,
        "Start its box at its left edge",
        "boundsX 0",
      );
    });
}
export async function playerBoundsWarnings(inventory, untouchedScenes) {
  const sprites = new Map(
    inventory.assets.filter((asset) => asset.type === "sprite").map((asset) => [asset.id, asset]),
  );
  return [
    ...(await halfHeightPlayers(inventory, sprites).catch(() => [])),
    ...(await wrappingPlayers(inventory, sprites, untouchedScenes).catch(() => [])),
  ];
}
