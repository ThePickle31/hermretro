// A background's tile palettes (palette_paint): the palette each tile uses, read and painted.
import { decodeResourceBytes, encodeResourceBytes } from "../project/resource-codec.js";
import { GameStudioProjectError } from "../project/project-error.js";
import {
  validatePositiveInteger,
  validateSlot,
  HARDWARE_PALETTE_SLOTS,
  paletteProject,
  requireScene,
  resolvePaletteSlots,
  resolveUiPalette,
} from "./palettes.js";
import path from "node:path";
import { readProjectJson, writeProjectJsonAtomic } from "../project/project-files.js";
export function decodeBackgroundPaletteTiles(metadata, totalTiles) {
  const encoded = typeof metadata.tileColors === "string" ? metadata.tileColors : "";
  const decoded = decodeResourceBytes(encoded, { maximumValues: totalTiles, allowImplicitZeroGrid: true });
  if (decoded.length === 0) return new Uint8Array(totalTiles);
  if (decoded.length !== totalTiles) {
    throw new GameStudioProjectError(
      "INVALID_TILE_COLOR_GRID",
      `Background tile colors decode to ${decoded.length} entries, but the background contains ${totalTiles} tiles.`,
    );
  }
  return decoded;
}
/** Apply bounded palette edits without mutating metadata or accessing a project. */
export function applyBackgroundPaletteEdits(metadata, input) {
  const { width, height } = input;
  if (input.edits.length === 0 || input.edits.length > 1_024) {
    throw new GameStudioProjectError("INVALID_PALETTE_EDIT", "Provide between 1 and 1,024 bounded palette edits.");
  }
  validatePositiveInteger(width, "Background tile width");
  validatePositiveInteger(height, "Background tile height");
  const totalTiles = width * height;
  if (!Number.isSafeInteger(totalTiles) || totalTiles > 1_048_576) {
    throw new GameStudioProjectError(
      "INVALID_TILE_COLOR_GRID",
      "The background palette grid exceeds its safe size limit.",
    );
  }
  validateSlot(input.reservedUiSlot);
  const tileColors = decodeBackgroundPaletteTiles(metadata, totalTiles);
  const changed = new Set();
  for (const edit of input.edits) {
    validateSlot(edit.slot);
    if (edit.slot === input.reservedUiSlot) {
      throw new GameStudioProjectError(
        "UI_PALETTE_SLOT_RESERVED",
        `Background palette slot ${edit.slot} is reserved for the UI/font palette.`,
      );
    }
    if (input.assignedSlots !== undefined && !input.assignedSlots.includes(edit.slot)) {
      throw new GameStudioProjectError(
        "UNASSIGNED_PALETTE_SLOT",
        `Scene background palette slot ${edit.slot} has no assigned palette.`,
      );
    }
    const editWidth = edit.width ?? 1;
    const editHeight = edit.height ?? 1;
    validatePositiveInteger(editWidth, "Palette edit width");
    validatePositiveInteger(editHeight, "Palette edit height");
    if (
      !Number.isSafeInteger(edit.x) ||
      !Number.isSafeInteger(edit.y) ||
      edit.x < 0 ||
      edit.y < 0 ||
      edit.x + editWidth > width ||
      edit.y + editHeight > height
    ) {
      throw new GameStudioProjectError(
        "PALETTE_EDIT_OUT_OF_BOUNDS",
        `Palette edit (${edit.x}, ${edit.y}) exceeds the ${width}×${height} background tile grid.`,
      );
    }
    for (let y = edit.y; y < edit.y + editHeight; y += 1) {
      for (let x = edit.x; x < edit.x + editWidth; x += 1) {
        const index = y * width + x;
        const previous = tileColors[index];
        if (previous >= HARDWARE_PALETTE_SLOTS) {
          throw new GameStudioProjectError(
            "UNSUPPORTED_TILE_COLOR_ATTRIBUTES",
            `Tile (${x}, ${y}) contains opaque unverified attribute bits (${previous}); refusing to alter its native metadata.`,
          );
        }
        if (previous !== edit.slot) {
          tileColors[index] = edit.slot;
          changed.add(index);
        }
      }
    }
  }
  const tileSlotHistogram = {};
  for (const slot of tileColors) tileSlotHistogram[String(slot)] = (tileSlotHistogram[String(slot)] ?? 0) + 1;
  return {
    metadata: changed.size > 0 ? { ...metadata, tileColors: encodeResourceBytes(tileColors) } : metadata,
    affectedTileCount: changed.size,
    tileSlotHistogram,
  };
}
export async function paintBackgroundPalette(projectPath, input, access) {
  const inventory = await paletteProject(projectPath, access);
  const background =
    access === undefined
      ? inventory.assets.find((asset) => asset.type === "background" && asset.id === input.backgroundId)
      : access.asset({ assetId: input.backgroundId }).asset;
  if (background === undefined || background.type !== "background" || background.metadataPath === null) {
    throw new GameStudioProjectError(
      "BACKGROUND_NOT_FOUND",
      `No editable background exists with id ${input.backgroundId}.`,
    );
  }
  if (input.edits.length === 0 || input.edits.length > 1_024) {
    throw new GameStudioProjectError("INVALID_PALETTE_EDIT", "Provide between 1 and 1,024 bounded palette edits.");
  }
  const scene = input.sceneId === undefined ? undefined : requireScene(inventory, input.sceneId, access);
  if (scene !== undefined && scene.backgroundId !== background.id) {
    throw new GameStudioProjectError(
      "SCENE_BACKGROUND_MISMATCH",
      "The selected scene does not use the selected background.",
    );
  }
  const metadataPath = path.join(inventory.projectRoot, background.metadataPath);
  const metadata = await readProjectJson(inventory.projectRoot, metadataPath);
  const width = typeof metadata.width === "number" ? metadata.width : Math.ceil((background.width ?? 0) / 8);
  const height = typeof metadata.height === "number" ? metadata.height : Math.ceil((background.height ?? 0) / 8);
  const sceneSlots = scene === undefined ? undefined : resolvePaletteSlots(inventory, scene, "background", access);
  const applied = applyBackgroundPaletteEdits(metadata, {
    width,
    height,
    edits: input.edits,
    reservedUiSlot: resolveUiPalette(inventory, access).slot,
    ...(sceneSlots === undefined
      ? {}
      : {
          assignedSlots: sceneSlots.flatMap((palette, slot) => (palette === null ? [] : [slot])),
        }),
  });
  if (applied.affectedTileCount > 0) {
    await writeProjectJsonAtomic(inventory.projectRoot, metadataPath, applied.metadata);
  }
  const affectedSceneCount =
    access === undefined
      ? inventory.scenes.filter((candidate) => candidate.backgroundId === background.id).length
      : new Set(
          access
            .assetUsers(background.id)
            .filter((reference) => reference.owner.resourceType === "scene")
            .map((reference) => reference.owner.sceneId ?? reference.owner.resourceId)
            .filter((sceneId) => access.scene(sceneId)?.backgroundId === background.id),
        ).size;
  return {
    projectPath: inventory.projectPath,
    projectRoot: inventory.projectRoot,
    resourcePath: background.metadataPath,
    backgroundId: background.id,
    affectedTileCount: applied.affectedTileCount,
    affectedSceneCount,
    tileSlotHistogram: applied.tileSlotHistogram,
  };
}
