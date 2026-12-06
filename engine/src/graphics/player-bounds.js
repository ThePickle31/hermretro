import path from "node:path";
import { ENGINE_FIELD_RESOURCE_PATH } from "../authoring/engine-fields.js";
import { readProjectJson } from "../project/project-files.js";
import { scenePlayerSprite } from "./sprite-analysis.js";

function feetOnlyBox(sprite) {
  return (
    (sprite.boundsX || 0) === 0 &&
    (sprite.boundsY || 0) === 0 &&
    (sprite.boundsWidth || 16) === 16 &&
    (sprite.boundsHeight || 16) === 8
  );
}
async function topdownGrid(inventory) {
  const fields =
    inventory.format === "legacy"
      ? inventory.descriptor.engineFieldValues
      : (await readProjectJson(inventory.projectRoot, path.join(inventory.projectRoot, ENGINE_FIELD_RESOURCE_PATH)))
          .engineFieldValues;
  return Number(fields.find((field) => field.id === "topdown_grid")?.value);
}
function topdownPlayerSprites(inventory, sprites) {
  const settings = inventory.settings ?? {};
  const scenes = new Map();
  for (const scene of inventory.scenes ?? []) {
    if (String(scene.type || settings.defaultSceneTypeId || "TOPDOWN").toUpperCase() !== "TOPDOWN") continue;
    const { id } = scenePlayerSprite(settings, scene, (candidate) => sprites.has(candidate));
    if (id !== null) scenes.set(id, [...(scenes.get(id) ?? []), scene.name || scene.id]);
  }
  return scenes;
}
async function halfHeightPlayers(inventory) {
  const sprites = new Map(
    inventory.assets.filter((asset) => asset.type === "sprite").map((asset) => [asset.id, asset]),
  );
  const players = [...topdownPlayerSprites(inventory, sprites)].filter(([id]) => feetOnlyBox(sprites.get(id)));
  if (players.length === 0 || (await topdownGrid(inventory)) !== 16) return [];
  return players.map(([id, scenes]) => {
    const sprite = sprites.get(id);
    return {
      severity: "warning",
      code: "PLAYER_HALF_HEIGHT_COLLISION",
      message: `Player sprite ${sprite.name || id} has a 16 × 8 collision box at its feet, so on the 16 px top-down grid only the lower half of a cell touches (scene${scenes.length === 1 ? "" : "s"} ${scenes.slice(0, 3).join(", ")}${scenes.length > 3 ? ` and ${scenes.length - 3} more` : ""}).`,
      suggestedAction: sprite.metadataPath
        ? "Give it the full cell: sprite_edit with boundsY -8 and boundsHeight 16."
        : sprite.resourcePath.startsWith("plugins/")
          ? "No tool edits a plugin's sprite: ask the user to set its collision box in GB Studio's sprite editor to boundsY -8 and boundsHeight 16."
          : "No tool edits a sprite kept inside a legacy .gbsproj: ask the user to open and save the project in GB Studio, which moves it to its own .gbsres, then sprite_edit it with boundsY -8 and boundsHeight 16.",
      resourcePath: sprite.metadataPath ?? path.relative(inventory.projectRoot, inventory.projectPath),
    };
  });
}
export function playerBoundsWarnings(inventory) {
  return halfHeightPlayers(inventory).catch(() => []);
}
