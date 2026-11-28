import { open, rename, rm } from "node:fs/promises";
import { inspectAudioAsset, isAudioKind } from "./audio.js";
import { applyPreparedProjectTransaction } from "../authoring/scene-batch.js";
import {
  projectRelativePath,
  resolveProjectPath,
  resourceSlug,
  writeProjectJsonAtomic,
} from "../project/project-files.js";
import { inventoryProject } from "../project/project.js";
import { assetError, assertDistributedProject, ensureName, findAssetMetadata } from "./asset-common.js";
import {
  assetResult,
  importAssetBatch,
  importContext,
  prepareImport,
  writePreparedImports,
  importNativeMetadata,
} from "./asset-imports.js";
import { readBoundedPng, validatePixels, validateBackgroundPng } from "./png.js";
import { decodeBackgroundPaletteTiles } from "../graphics/background-palettes.js";
export async function importAsset(projectRoot, { detail = "compact", ...input }, access) {
  if (input.assets !== undefined) return importAssetBatch(projectRoot, input, access);
  if (input.sprite?.profile === "native_metadata") {
    const { idMap, patternAccounting, ...imported } = await importNativeMetadata(projectRoot, input, access);
    return detail === "full" ? { ...imported, idMap, patternAccounting } : imported;
  }
  const root = await assertDistributedProject(projectRoot, access);
  const prepared = await prepareImport(root, input, await importContext(root, access), access);
  await writePreparedImports([prepared]);
  return prepared.result;
}
export async function inspectAsset(projectRoot, input, access) {
  const loaded = await findAssetMetadata(projectRoot, input, access);
  if (isAudioKind(loaded.metadata._resourceType)) return inspectAudioAsset(loaded);
  if (loaded.metadata._resourceType !== "background" && loaded.metadata._resourceType !== "sprite") {
    assetError("UNSUPPORTED_ASSET_KIND", `Asset ${loaded.assetPath} is not a registered background or sprite.`);
  }
  return assetResult(loaded.metadata, loaded.assetPath);
}
export async function updateAsset(projectRoot, input, access) {
  if (input.copyTileColorsFrom !== undefined) return copyBackgroundTileColors(projectRoot, input, access);
  if (input.expectedRevision !== undefined || input.dryRun !== undefined) {
    assetError("INVALID_INPUT", "expectedRevision and dryRun apply to copyTileColorsFrom only.");
  }
  const loaded = await findAssetMetadata(await assertDistributedProject(projectRoot, access), input, access);
  if (loaded.metadata._resourceType !== "background" && loaded.metadata._resourceType !== "sprite") {
    assetError("UNSUPPORTED_ASSET_KIND", "Only native background and sprite metadata can be updated.");
  }
  if (input.autoColor !== undefined && loaded.metadata._resourceType !== "background") {
    assetError("INVALID_INPUT", "autoColor applies only to background assets.");
  }
  const updated = { ...loaded.metadata };
  if (input.name !== undefined) {
    updated.name = ensureName(input.name);
    updated.symbol = `${loaded.metadata._resourceType === "background" ? "bg" : "sprite"}_${resourceSlug(String(updated.name), "asset")}`;
  }
  if (input.autoColor !== undefined) {
    if (!input.autoColor) {
      const { image } = await readBoundedPng(loaded.projectRoot, loaded.assetPath);
      validatePixels(image, "background", false);
    }
    updated.autoColor = input.autoColor;
  }
  await writeProjectJsonAtomic(loaded.projectRoot, loaded.metadataPath, updated);
  return assetResult(updated, loaded.assetPath);
}
/** Initialize replacement art with an existing palette grid, without repainting reserved UI cells. */
async function copyBackgroundTileColors(projectPath, input, access) {
  if (
    !input.copyTileColorsFrom?.trim() ||
    !input.expectedRevision?.trim() ||
    input.name !== undefined ||
    input.autoColor !== undefined
  ) {
    assetError(
      "INVALID_INPUT",
      "copyTileColorsFrom requires an existing background ID and expectedRevision, without name or autoColor edits.",
    );
  }
  const { value, ...transaction } = await applyPreparedProjectTransaction(
    projectPath,
    { expectedRevision: input.expectedRevision, dryRun: input.dryRun },
    async (snapshot) => {
      const root = snapshot.projectRoot;
      const expectedPath =
        input.assetPath === undefined
          ? undefined
          : projectRelativePath(root, await resolveProjectPath(root, input.assetPath, { mustExist: true }));
      const select = (id, assetPath) => {
        if (!id && !assetPath) assetError("INVALID_INPUT", "Provide either assetId or assetPath.");
        const matches = snapshot.inventory.assets.filter(
          (asset) =>
            (id === undefined || asset.id === id) && (assetPath === undefined || asset.resourcePath === assetPath),
        );
        if (matches.length !== 1)
          assetError("ASSET_NOT_FOUND", "Palette transfer requires two uniquely registered backgrounds.");
        const selected = matches[0];
        if (typeof selected.id !== "string" || !selected.id.trim()) {
          assetError("ASSET_NOT_REGISTERED", "Palette transfer requires registered backgrounds with explicit IDs.");
        }
        if (snapshot.inventory.assets.filter((asset) => asset.id === selected.id).length !== 1) {
          assetError(
            "ASSET_NOT_FOUND",
            "A palette transfer background ID must be unique, even when selecting by path.",
          );
        }
        return selected;
      };
      const source = select(input.copyTileColorsFrom);
      const target = select(input.assetId, expectedPath);
      if (source.id === target.id || source.resourcePath === target.resourcePath) {
        assetError("INVALID_INPUT", "Palette transfer requires a different source background.");
      }
      const readBackground = async (asset) => {
        if (!asset.hasMetadata || !asset.metadataPath || typeof asset.id !== "string" || !asset.id.trim()) {
          assetError("ASSET_NOT_REGISTERED", "Palette transfer requires registered backgrounds with explicit IDs.");
        }
        const handle = await open(await resolveProjectPath(root, asset.metadataPath, { mustExist: true }), "r");
        let bytes;
        try {
          const info = await handle.stat();
          if (!info.isFile() || info.size > 2 * 1024 * 1024)
            assetError("INVALID_RESOURCE", "Background metadata must be a regular file no larger than 2 MiB.");
          // A fixed read also bounds a file that grows after stat.
          const buffer = Buffer.alloc(2 * 1024 * 1024 + 1);
          let length = 0;
          while (length < buffer.length) {
            const part = await handle.read(buffer, length, buffer.length - length, length);
            if (part.bytesRead === 0) break;
            length += part.bytesRead;
          }
          if (length > 2 * 1024 * 1024) assetError("INVALID_RESOURCE", "Background metadata exceeds 2 MiB.");
          bytes = buffer.subarray(0, length);
        } finally {
          await handle.close();
        }
        const metadata = JSON.parse(bytes.toString("utf8"));
        if (typeof metadata !== "object" || metadata === null || Array.isArray(metadata))
          assetError("INVALID_RESOURCE", "Background metadata must be an object.");
        const data = metadata;
        if (data._resourceType !== "background" || data.id !== asset.id || data.autoColor !== false) {
          assetError("INVALID_INPUT", "Palette transfer requires two registered manual-color backgrounds.");
        }
        const png = await readBoundedPng(root, asset.resourcePath);
        validateBackgroundPng(png.image, false);
        if (
          data.imageWidth !== png.image.width ||
          data.imageHeight !== png.image.height ||
          data.width !== png.image.width / 8 ||
          data.height !== png.image.height / 8
        ) {
          assetError("INVALID_TILE_COLOR_GRID", "Background metadata dimensions must match the actual PNG.");
        }
        if (typeof data.tileColors !== "string")
          assetError("INVALID_TILE_COLOR_GRID", "Background tileColors must be an encoded string.");
        return { asset, bytes, data, png };
      };
      const from = await readBackground(source),
        to = await readBackground(target);
      if (from.png.image.width !== to.png.image.width || from.png.image.height !== to.png.image.height) {
        assetError("INVALID_TILE_COLOR_GRID", "Palette transfer requires equal image and tile dimensions.");
      }
      const grid = decodeBackgroundPaletteTiles(from.data, (from.png.image.width * from.png.image.height) / 64);
      if (to.data.tileColors !== "" && to.data.tileColors !== from.data.tileColors) {
        assetError(
          "TILE_COLORS_ALREADY_SET",
          "Destination palette assignments are already set; palette transfer only initializes empty metadata.",
        );
      }
      const updated = { ...to.data, tileColors: from.data.tileColors };
      return {
        files: [
          { relativePath: source.resourcePath, before: from.png.bytes, after: from.png.bytes },
          { relativePath: source.metadataPath, before: from.bytes, after: from.bytes },
          { relativePath: target.resourcePath, before: to.png.bytes, after: to.png.bytes },
          {
            relativePath: target.metadataPath,
            before: to.bytes,
            after: to.data.tileColors === from.data.tileColors ? to.bytes : updated,
          },
        ],
        value: {
          ...assetResult(updated, target.resourcePath),
          tileColors: {
            copiedFrom: source.id,
            tiles: grid.length,
            uiTiles: grid.filter((cell) => (cell & 7) === 7).length,
          },
        },
      };
    },
    access,
  );
  return { ...value, ...transaction };
}
export async function deleteAsset(projectRoot, input, access) {
  const root = await assertDistributedProject(projectRoot, access);
  if (access) await access.strongRefresh();
  const loaded = await findAssetMetadata(root, input, access);
  if (loaded.metadata._resourceType !== "background" && loaded.metadata._resourceType !== "sprite") {
    assetError("UNSUPPORTED_ASSET_KIND", "Only registered background and sprite assets can be deleted.");
  }
  const id = String(loaded.metadata.id);
  let inUse;
  if (access) {
    const identity = { type: "asset", id, resourcePath: loaded.metadataPath };
    inUse =
      !access.coverage.complete ||
      access.assetUsers(id).length > 0 ||
      access.structuralReferences(identity).some((reference) => reference.owner.resourcePath !== loaded.metadataPath);
  } else {
    const inventory = await inventoryProject(loaded.projectRoot);
    const usedByScene = inventory.scenes.some((scene) => scene.backgroundId === id);
    const usedByActor = inventory.actors.some((actor) => actor.spriteSheetId === id);
    const playerSprites = inventory.settings.defaultPlayerSprites;
    const usedByPlayer =
      typeof playerSprites === "object" &&
      playerSprites !== null &&
      !Array.isArray(playerSprites) &&
      Object.values(playerSprites).includes(id);
    inUse = usedByScene || usedByActor || usedByPlayer;
  }
  if (inUse) {
    assetError("ASSET_IN_USE", `Asset ${id} is still referenced by a scene, actor, or player setting.`);
  }
  const png = await resolveProjectPath(loaded.projectRoot, loaded.assetPath, { mustExist: true });
  const sidecar = await resolveProjectPath(loaded.projectRoot, loaded.metadataPath, { mustExist: true });
  const suffix = `.deleting.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2)}`;
  const temporaryPng = `${png}${suffix}`;
  const temporarySidecar = `${sidecar}${suffix}`;
  await rename(png, temporaryPng);
  try {
    await rename(sidecar, temporarySidecar);
  } catch (error) {
    await rename(temporaryPng, png);
    throw error;
  }
  await Promise.all([rm(temporaryPng), rm(temporarySidecar)]);
  return { ...assetResult(loaded.metadata, loaded.assetPath), deleted: true };
}
