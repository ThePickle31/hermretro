// An imported background or sprite given new art (asset_import replace): the PNG at its path is overwritten and its
// record kept, so every scene and actor that names the asset goes on using it.
import { createHash } from "node:crypto";
import { assetError } from "./asset-common.js";
import { readBoundedPng, validateBackgroundPng, validatePixels } from "./png.js";
import {
  projectPathExists,
  readProjectJson,
  resolveProjectPath,
  writeProjectBytesAtomic,
  writeProjectJsonAtomic,
} from "../project/project-files.js";
import {
  addsInkOutsideFrames,
  assertSpriteTileLimit,
  compiledTileCount,
  spriteTileCount,
} from "../graphics/sprites.js";
import { recipeBoundToBackground } from "../tilemaps/tilemap-files.js";
// Art of another size cannot replace: scenes hold collisions and sizes, and sprites frames, for the old dimensions.
export const RESIZED_ART =
  "For art of another size, import the new PNG at a new assetPath, then point the scene (scene_update backgroundId) or the actor (actor_update spriteSheetId) at it.";
// What replace leaves as it is, so a call that asks for something else is refused before anything is read.
function assertReplaceInput(input) {
  if (!input.sourcePath) {
    assetError("INVALID_INPUT", "replace needs sourcePath: the new PNG, somewhere else in the project.");
  }
  if (input.name !== undefined) {
    assetError("INVALID_INPUT", "replace keeps the asset's name; leave name out and rename it with asset_update.");
  }
  if (input.sprite !== undefined) {
    assetError(
      "INVALID_INPUT",
      "replace keeps the sprite's frames, states, bounds and palette slots; leave sprite out. For another profile or frame size, import at a new assetPath and point the actor at it (actor_update spriteSheetId).",
    );
  }
}
// The asset's record as it is now, refused when it is not what the call says it replaces.
async function replaceableMetadata(target, input, context) {
  const { root, destination, relativeDestination, sidecar } = target;
  if (!(await projectPathExists(root, destination)) || !(await projectPathExists(root, sidecar))) {
    assetError(
      "ASSET_NOT_FOUND",
      `There is no imported ${input.kind} at ${relativeDestination} to replace; import it without replace.`,
      destination,
    );
  }
  const metadata = await readProjectJson(root, sidecar);
  if (metadata._resourceType !== input.kind) {
    assetError("UNSUPPORTED_ASSET_KIND", `${relativeDestination}.gbsres is not ${input.kind} metadata.`, sidecar);
  }
  if (input.id !== undefined && input.id !== metadata.id) {
    assetError("INVALID_INPUT", "replace keeps the asset's ID; leave id out or give the existing one.");
  }
  // Two paths can spell one file where the disk ignores case, so the record's ID says whether it is taken.
  if (context.claimedIds.has(metadata.id)) {
    assetError("ASSET_ALREADY_EXISTS", `${relativeDestination} appears twice in this import.`, destination);
  }
  context.claimedIds.add(metadata.id);
  return metadata;
}
// A background's own rules: its colour setting stays, and a tilemap room's background changes only through its recipe.
async function assertReplaceableBackground(target, input, metadata) {
  const autoColor = metadata.autoColor === true;
  if (input.background?.autoColor !== undefined && input.background.autoColor !== autoColor) {
    assetError(
      "INVALID_INPUT",
      `replace keeps the background's autoColor (${autoColor}); leave it out, or change it first with asset_update.`,
    );
  }
  const recipePath = await recipeBoundToBackground(target.root, {
    id: String(metadata.id),
    path: target.relativeDestination,
  });
  if (recipePath !== undefined) {
    assetError(
      "ASSET_BOUND_TO_TILEMAP",
      `${target.relativeDestination} is the background of the tilemap room ${recipePath}, compiled from its recipe: change that room through the tilemap tools (tilemap_inspect reads it, tilemap_edit changes its cells).`,
      target.destination,
    );
  }
}
// The sprite's record over the new pixels: its frames stay where they are, and what is counted from pixels is recounted.
function replacedSpriteMetadata(target, metadata, image, previous, bytes, context) {
  // A sprite's own mode comes before the project's, as the scene analysis reads it.
  const smallTiles = (metadata.spriteMode ?? context.spriteMode) === "8x8";
  if (addsInkOutsideFrames(image, previous, metadata, smallTiles ? 8 : 16)) {
    assetError(
      "INVALID_INPUT",
      `The new PNG adds pixels where the frames of ${target.relativeDestination} take no tile, so they would not show: replace keeps the frames. Keep the redraw inside the tiles the old art used, or import it at a new assetPath and point the actor at it (actor_update spriteSheetId).`,
      target.destination,
    );
  }
  const checksum = createHash("sha1").update(bytes).digest("hex");
  // The count reads 8 × 16 tiles; a sprite made for the 8 × 8 mode keeps the count its template gave it.
  if (smallTiles) return { ...metadata, checksum };
  // A scene holds the frames the sprite's states show; the record's count takes every frame it keeps.
  assertSpriteTileLimit(compiledTileCount(image, metadata), context.colorMode);
  return { ...metadata, checksum, numTiles: spriteTileCount(image, metadata) };
}
/** Check a replacement and return what it writes: the new PNG, the asset's record, and what they replace. */
export async function prepareReplacement(target, input, context) {
  const { root, destination, relativeDestination } = target;
  assertReplaceInput(input);
  const metadata = await replaceableMetadata(target, input, context);
  if (input.kind === "background") await assertReplaceableBackground(target, input, metadata);
  const source = await resolveProjectPath(root, input.sourcePath, { mustExist: true });
  if (source === (await resolveProjectPath(root, destination, { mustExist: true }))) {
    assetError(
      "INVALID_INPUT",
      "replace needs a sourcePath other than assetPath: the new PNG, not the one it replaces.",
    );
  }
  const previous = await readBoundedPng(root, destination);
  const { bytes, image } = await readBoundedPng(root, source);
  if (image.width !== previous.image.width || image.height !== previous.image.height) {
    assetError(
      "INVALID_ASSET_DIMENSIONS",
      `The new PNG is ${image.width} × ${image.height}, and ${relativeDestination} is ${previous.image.width} × ${previous.image.height}: replace keeps the size. ${RESIZED_ART}`,
      source,
    );
  }
  if (input.kind === "background") validateBackgroundPng(image, metadata.autoColor === true);
  else validatePixels(image, "sprite", false);
  return {
    bytes,
    image,
    metadata:
      input.kind === "background"
        ? metadata
        : replacedSpriteMetadata(target, metadata, image, previous.image, bytes, context),
    previous: { bytes: previous.bytes, metadata },
  };
}
/** Write a replacement over the asset's files, each whole or not at all. */
export async function writeReplacement(item) {
  await writeProjectBytesAtomic(item.root, item.destination, item.bytes);
  await writeProjectJsonAtomic(item.root, item.sidecar, item.metadata);
}
/** Put back what a replacement overwrote, when a later write of its import fails. */
export async function restoreReplacement(item) {
  await writeProjectBytesAtomic(item.root, item.destination, item.previous.bytes);
  await writeProjectJsonAtomic(item.root, item.sidecar, item.previous.metadata);
}
