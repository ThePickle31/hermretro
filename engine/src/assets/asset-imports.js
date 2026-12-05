// Assets imported into a project (asset_import): images checked and written beside their record, music and sounds
// through audio.js's prepareAudioImport, new art over an imported image through asset-replace.js, a batch all or none,
// and a native asset's own record kept.
import path from "node:path";
import { assetError, assertDistributedProject, RESOURCE_ID, ensureName } from "./asset-common.js";
import { open, mkdir, rm } from "node:fs/promises";
import { isSystemError } from "../shared/files.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { paletteProject } from "../graphics/palettes.js";
import {
  projectPathExists,
  projectRelativePath,
  resolveProjectPath,
  stableResourceId,
  resourceSlug,
} from "../project/project-files.js";
import { ENGINE_FIELD_RESOURCE_PATH, selectEngineFields, fieldEntries } from "../authoring/engine-fields.js";
import { analyzeGraphicsImage } from "../graphics/graphics.js";
import { isAudioKind, prepareAudioImport } from "./audio.js";
import { inventoryProject } from "../project/project.js";
import { createSpriteResource } from "../graphics/sprites.js";
import { createHash } from "node:crypto";
import { applyPreparedProjectTransaction } from "../authoring/scene-batch.js";
import {
  nativeImportPath,
  readNativeImportSnapshot,
  readNativeProjectMetadata,
} from "../project/native-import-files.js";
import { MAX_NATIVE_METADATA_BYTES, createNativeSpriteMetadata } from "../graphics/native-sprite-metadata.js";
import {
  readBoundedPng,
  validateBackgroundPng,
  validatePixels,
  MAX_PNG_BYTES,
  decodePngBytes,
  validateBackgroundDimensions,
} from "./png.js";
import { projectColorMode } from "../graphics/sprite-analysis.js";
import { RESIZED_ART, prepareReplacement, restoreReplacement, writeReplacement } from "./asset-replace.js";
const MAX_BATCH_IMPORTS = 32;
const IMPORT_ANALYSIS_VIOLATIONS = 8;
// An import never overwrites an asset unasked: what replacing its art takes instead.
const REPLACE_ART = `To replace art with a PNG of the same size, pass replace:true with sourcePath: the asset keeps its ID, so its scenes and actors keep using it. ${RESIZED_ART} A scene bound to a tilemap room keeps its background: pointing it at another leaves the room's recipe stale, so change that room through the tilemap tools (tilemap_inspect reads its binding).`;
export function assetResult(metadata, relativeAssetPath, profile) {
  const kind = metadata._resourceType === "background" ? "background" : "sprite";
  const width = Number(kind === "background" ? metadata.imageWidth : metadata.width);
  const height = Number(kind === "background" ? metadata.imageHeight : metadata.height);
  const result = {
    id: String(metadata.id),
    kind,
    name: String(metadata.name),
    assetPath: relativeAssetPath,
    metadataPath: `${relativeAssetPath}.gbsres`,
    width,
    height,
  };
  if (typeof metadata.checksum === "string") result.checksum = metadata.checksum;
  if (profile !== undefined) result.profile = profile;
  return result;
}
function normalizedDestination(root, assetPath, kind) {
  if (!assetPath || path.extname(assetPath).toLowerCase() !== ".png") {
    assetError("INVALID_ASSET_PATH", "An asset destination must name a .png file.");
  }
  const folder = kind === "background" ? "backgrounds" : "sprites";
  const destination = path.resolve(root, assetPath);
  const relative = path.relative(path.join(root, "assets", folder), destination);
  if (!relative || relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    assetError("INVALID_ASSET_PATH", `A ${kind} destination must remain inside assets/${folder}.`, destination);
  }
  return destination;
}
// An import can take a PNG outside the manual shades as it is, which the other readers of a background cannot.
function validateImportedBackground(image, autoColor) {
  try {
    validateBackgroundPng(image, autoColor);
  } catch (error) {
    if (!(error instanceof GameStudioProjectError) || error.code !== "INVALID_BACKGROUND_COLOR") throw error;
    assetError(
      error.code,
      `${error.message} Or import it with background.autoColor:true, for automatic palettes from the PNG's colours.`,
    );
  }
}
async function exclusiveWrite(filename, content, created) {
  let handle;
  try {
    handle = await open(filename, "wx", 0o600);
  } catch (error) {
    if (isSystemError(error, "EEXIST")) {
      assetError("ASSET_ALREADY_EXISTS", `Refusing to overwrite the existing asset resource ${filename}.`, filename);
    }
    throw error;
  }
  created.push(filename);
  try {
    await handle.writeFile(content);
    await handle.sync();
  } finally {
    await handle.close();
  }
}
export async function importAssetBatch(projectRoot, input, access) {
  const { assets, ...single } = input;
  if (Object.values(single).some((value) => value !== undefined)) {
    assetError("INVALID_INPUT", "assets replaces the single-asset fields: give each asset its own entry.");
  }
  if (!Array.isArray(assets) || assets.length < 1 || assets.length > MAX_BATCH_IMPORTS) {
    assetError("INVALID_INPUT", `assets takes 1–${MAX_BATCH_IMPORTS} entries.`);
  }
  const root = await assertDistributedProject(projectRoot, access);
  const context = await importContext(root, access);
  const prepared = [];
  for (const [index, entry] of assets.entries()) {
    try {
      prepared.push(await prepareImport(root, entry, context, access));
    } catch (error) {
      if (!(error instanceof GameStudioProjectError)) throw error;
      throw new GameStudioProjectError(
        error.code,
        `assets[${index}] (${entry.assetPath}): ${error.message} Nothing was imported.`,
        error.resourcePath,
      );
    }
  }
  await writePreparedImports(prepared);
  return { imported: prepared.map((item) => item.result), count: prepared.length };
}
export async function importContext(root, access) {
  const settings = (await paletteProject(root, access)).settings;
  return {
    colorMode: projectColorMode(settings),
    spriteMode: settings.spriteMode === "8x8" ? "8x8" : "8x16",
    sceneType:
      typeof settings.defaultSceneTypeId === "string" && settings.defaultSceneTypeId
        ? settings.defaultSceneTypeId
        : "TOPDOWN",
    gridSize: await topdownGridSize(root, access),
    claimedIds: new Set(),
    claimedPaths: new Set(),
  };
}
async function topdownGridSize(root, access) {
  if (!(await projectPathExists(root, path.join(root, ENGINE_FIELD_RESOURCE_PATH)))) return 8;
  const selected = await selectEngineFields(root, access);
  const field = fieldEntries(selected.resource, selected.legacy, selected.filename).find(
    (entry) => entry.id === "topdown_grid",
  );
  return Number(field?.value) === 16 ? 16 : 8;
}
function importAnalysis(image, assetPath, kind, context) {
  const analysis = analyzeGraphicsImage(image, assetPath, {
    kind,
    colorMode: context.colorMode,
    spriteMode: context.spriteMode,
  });
  return {
    status: analysis.validationStatus,
    paletteFamilies: analysis.paletteFamilies,
    ...(kind === "background"
      ? { uniqueTiles: analysis.uniqueTiles, uniqueTilesWithFlips: analysis.uniqueTilesWithFlips }
      : {}),
    tileBudget: analysis.tileBudget,
    violationCount: analysis.violationCount,
    violations: analysis.violations.slice(0, IMPORT_ANALYSIS_VIOLATIONS),
  };
}
// A PNG checked for import as a new asset, with the record written beside it: nothing may be at its destination yet.
async function prepareNewImage(target, input, context, access) {
  const { root, destination, relativeDestination, sidecar } = target;
  const source = input.sourcePath
    ? await resolveProjectPath(root, input.sourcePath, { mustExist: true })
    : await resolveProjectPath(root, destination, { mustExist: true });
  await resolveProjectPath(root, destination);
  await resolveProjectPath(root, sidecar);
  if (input.sourcePath && (await projectPathExists(root, destination))) {
    assetError(
      "ASSET_ALREADY_EXISTS",
      `Refusing to overwrite existing PNG ${relativeDestination}. ${REPLACE_ART}`,
      destination,
    );
  }
  if (await projectPathExists(root, sidecar)) {
    assetError(
      "ASSET_ALREADY_EXISTS",
      `Refusing to overwrite existing metadata ${relativeDestination}.gbsres. ${REPLACE_ART}`,
      sidecar,
    );
  }
  const { bytes, image } = await readBoundedPng(root, source);
  const autoColor = input.background?.autoColor ?? false;
  if (input.kind === "background") validateImportedBackground(image, autoColor);
  else validatePixels(image, input.kind, autoColor);
  const filename = path.basename(destination);
  const name = ensureName(input.name ?? path.basename(filename, ".png"));
  const id = input.id ?? stableResourceId("asset", input.kind, relativeDestination);
  const duplicate =
    context.claimedIds.has(id) ||
    (access
      ? access.asset({ assetId: id }).status !== "missing"
      : (await inventoryProject(root)).assets.some((asset) => asset.id === id));
  if (duplicate) {
    assetError("DUPLICATE_RESOURCE_ID", `The asset ID ${id} is already used by this native game project.`);
  }
  let metadata;
  let diagnostics = [];
  if (input.kind === "background") {
    metadata = createBackgroundMetadata({
      id,
      name,
      filename,
      widthPx: image.width,
      heightPx: image.height,
      autoColor,
    });
  } else {
    ({ metadata, diagnostics } = await createSpriteResource(
      root,
      {
        id,
        name,
        filename,
        width: image.width,
        height: image.height,
        image,
        checksum: createHash("sha1").update(bytes).digest("hex"),
        profile: input.sprite.profile,
        templateAssetId: input.sprite.templateAssetId,
        paletteIndex: input.sprite.paletteIndex,
        frameWidth: input.sprite.frameWidth,
        frameHeight: input.sprite.frameHeight,
        gridSize: context.gridSize,
        sceneType: input.sprite.sceneType ?? context.sceneType,
        spriteMode: context.spriteMode,
        colorMode: context.colorMode,
      },
      access,
    ));
  }
  context.claimedIds.add(id);
  return { bytes, image, metadata, diagnostics };
}
export async function prepareImport(root, input, context, access) {
  if (input.sprite?.profile === "native_metadata") {
    assetError("INVALID_INPUT", "A native_metadata sprite imports on its own with expectedRevision, not in assets.");
  }
  if (
    input.expectedRevision !== undefined ||
    input.dryRun !== undefined ||
    input.sprite?.metadataPath !== undefined ||
    input.sprite?.sourceSha256 !== undefined ||
    input.sprite?.metadataSha256 !== undefined
  ) {
    assetError(
      "INVALID_INPUT",
      "Metadata paths, digests, expectedRevision and dryRun apply only to native_metadata sprite import.",
    );
  }
  if (input.replace && isAudioKind(input.kind)) {
    assetError("INVALID_INPUT", "replace applies to a background or sprite PNG only.");
  }
  if (isAudioKind(input.kind)) return prepareAudioImport(root, input, context, access);
  if (input.kind !== "background" && input.kind !== "sprite") {
    assetError("INVALID_INPUT", "Asset kind must be background, sprite, music or sound.");
  }
  if (input.kind === "sprite" && !input.replace && !input.sprite?.profile) {
    assetError("SPRITE_PROFILE_REQUIRED", "Importing a sprite requires an explicit, proven sprite profile.");
  }
  if (input.id !== undefined && !RESOURCE_ID.test(input.id)) {
    assetError("INVALID_RESOURCE_ID", "An imported native game asset ID must be a valid UUID.");
  }
  const destination = normalizedDestination(root, input.assetPath, input.kind);
  const relativeDestination = projectRelativePath(root, destination);
  if (context.claimedPaths.has(destination)) {
    assetError("ASSET_ALREADY_EXISTS", `${relativeDestination} appears twice in this import.`, destination);
  }
  const target = { root, destination, relativeDestination, sidecar: `${destination}.gbsres` };
  const asset = input.replace
    ? await prepareReplacement(target, input, context)
    : await prepareNewImage(target, input, context, access);
  const { bytes, image, metadata, diagnostics = [] } = asset;
  context.claimedPaths.add(destination);
  const analysis = importAnalysis(image, relativeDestination, input.kind, context);
  const sprite =
    input.kind === "sprite"
      ? {
          numTiles: metadata.numTiles,
          canvas: { width: metadata.canvasWidth, height: metadata.canvasHeight },
          bounds: {
            x: metadata.boundsX,
            y: metadata.boundsY,
            width: metadata.boundsWidth,
            height: metadata.boundsHeight,
          },
          ...(input.sprite?.paletteIndex === undefined ? {} : { paletteIndex: input.sprite.paletteIndex }),
        }
      : {};
  return {
    root,
    destination,
    sidecar: target.sidecar,
    bytes,
    copiesSource: input.sourcePath !== undefined,
    previous: asset.previous,
    metadata,
    result: {
      ...assetResult(metadata, relativeDestination, input.sprite?.profile),
      ...sprite,
      analysis,
      ...(diagnostics.length > 0 ? { diagnostics } : {}),
      ...(input.replace ? { replaced: true } : {}),
    },
  };
}
// Every prepared import written: a failure removes the files this call created and puts back the art it replaced.
export async function writePreparedImports(prepared) {
  const created = [];
  const replaced = [];
  try {
    for (const item of prepared) {
      if (item.previous !== undefined) {
        replaced.push(item);
        await writeReplacement(item);
        continue;
      }
      const parent = path.dirname(item.destination);
      await mkdir(parent, { recursive: true });
      await resolveProjectPath(item.root, parent, { mustExist: true });
      if (item.copiesSource) await exclusiveWrite(item.destination, item.bytes, created);
      await exclusiveWrite(item.sidecar, `${JSON.stringify(item.metadata, null, 2)}\n`, created);
    }
  } catch (error) {
    await Promise.allSettled(created.reverse().map((filename) => rm(filename, { force: true })));
    await Promise.allSettled(replaced.reverse().map(restoreReplacement));
    throw error;
  }
}
export async function importNativeMetadata(projectRoot, input, access) {
  const options = input.sprite;
  if (input.replace) {
    assetError("INVALID_INPUT", "replace does not apply to native_metadata, which creates only new outputs.");
  }
  if (
    input.kind !== "sprite" ||
    input.background !== undefined ||
    options.templateAssetId !== undefined ||
    !input.sourcePath ||
    !options.metadataPath ||
    !input.expectedRevision?.trim() ||
    !/^[a-f0-9]{64}$/i.test(options.sourceSha256 ?? "") ||
    !/^[a-f0-9]{64}$/i.test(options.metadataSha256 ?? "")
  ) {
    assetError(
      "INVALID_INPUT",
      "native_metadata requires a sprite, sourcePath, metadataPath, both SHA-256 digests and expectedRevision; background and template options are not allowed.",
    );
  }
  if (input.id !== undefined && !RESOURCE_ID.test(input.id))
    assetError("INVALID_RESOURCE_ID", "The imported sprite ID must be a valid UUID.");
  const { value, ...transaction } = await applyPreparedProjectTransaction(
    projectRoot,
    { expectedRevision: input.expectedRevision, dryRun: input.dryRun },
    async (snapshot) => {
      const root = snapshot.projectRoot;
      const destination = await nativeImportPath(root, input.assetPath);
      if (normalizedDestination(root, input.assetPath, "sprite") !== destination)
        assetError("INVALID_ASSET_PATH", "Invalid sprite destination.");
      const metadataPath = `${input.assetPath}.gbsres`;
      await nativeImportPath(root, metadataPath);
      if ((await projectPathExists(root, destination)) || (await projectPathExists(root, metadataPath)))
        assetError("ASSET_ALREADY_EXISTS", "Native sprite import requires a new PNG and metadata sidecar.");
      if (
        path.extname(input.sourcePath).toLowerCase() !== ".png" ||
        ![".json", ".gbsres"].includes(path.extname(options.metadataPath).toLowerCase())
      ) {
        assetError("INVALID_ASSET_PATH", "Native sprite sources require a PNG and a JSON or gbsres metadata file.");
      }
      const [png, metadata] = await Promise.all([
        readNativeImportSnapshot(root, input.sourcePath, MAX_PNG_BYTES),
        readNativeImportSnapshot(root, options.metadataPath, MAX_NATIVE_METADATA_BYTES),
      ]);
      if (
        png.identity.sha256 !== options.sourceSha256.toLowerCase() ||
        metadata.identity.sha256 !== options.metadataSha256.toLowerCase()
      ) {
        assetError(
          "NATIVE_IMPORT_DIGEST_MISMATCH",
          "The native sprite source pair does not match the supplied digests.",
        );
      }
      const image = decodePngBytes(png.bytes, input.sourcePath);
      validatePixels(image, "sprite", false);
      const indexedSource = snapshot.inventory.assets.find(
        (asset) =>
          asset.type === "sprite" &&
          asset.resourcePath === input.sourcePath &&
          asset.metadataPath === options.metadataPath &&
          typeof asset.id === "string" &&
          asset.id !== "",
      );
      const id = (input.id ?? stableResourceId("asset", "sprite", input.assetPath)).toLowerCase();
      const name = ensureName(input.name ?? path.basename(input.assetPath, ".png"));
      const existingIds = new Set(),
        pending = [snapshot.inventory, [...snapshot.variablesById.values()], await readNativeProjectMetadata(root)];
      while (pending.length) {
        const node = pending.pop();
        if (!node || typeof node !== "object") continue;
        if (Array.isArray(node)) {
          for (const child of node) pending.push(child);
        } else
          for (const [key, value] of Object.entries(node)) {
            if (key === "id" && typeof value === "string") existingIds.add(value.toLowerCase());
            else if (value && typeof value === "object") pending.push(value);
          }
      }
      const created = createNativeSpriteMetadata(
        metadata.bytes,
        png.bytes,
        image,
        { id, name, filename: path.basename(input.assetPath) },
        existingIds,
        {
          allowCodePointNames: indexedSource !== undefined,
          ...(indexedSource === undefined ? {} : { expectedSourceId: indexedSource.id }),
        },
      );
      const outputMetadata = Buffer.from(`${JSON.stringify(created.metadata, null, 2)}\n`);
      return {
        files: [
          { relativePath: input.sourcePath, before: png.bytes, after: png.bytes, beforeIdentity: png.identity },
          {
            relativePath: options.metadataPath,
            before: metadata.bytes,
            after: metadata.bytes,
            beforeIdentity: metadata.identity,
          },
          { relativePath: input.assetPath, before: null, after: png.bytes, createOnly: true },
          { relativePath: metadataPath, before: null, after: outputMetadata, createOnly: true },
        ],
        value: {
          ...assetResult(created.metadata, input.assetPath, "native_metadata"),
          idMap: created.idMap,
          analysis: importAnalysis(image, input.assetPath, "sprite", {
            colorMode: projectColorMode(snapshot.inventory.settings),
            spriteMode: snapshot.inventory.settings.spriteMode === "8x8" ? "8x8" : "8x16",
          }),
          diagnostics: created.diagnostics,
          counts: created.counts,
          patternAccounting: created.patternAccounting,
          sourceSha256: png.identity.sha256,
          metadataSha256: metadata.identity.sha256,
          outputSha256: png.identity.sha256,
          outputMetadataSha256: createHash("sha256").update(outputMetadata).digest("hex"),
        },
      };
    },
    access,
  );
  return { ...value, ...transaction };
}
/** Construct the same native background sidecar used by PNG import. */
export function createBackgroundMetadata(input) {
  if (!RESOURCE_ID.test(input.id)) {
    assetError("INVALID_RESOURCE_ID", "An imported native game asset ID must be a valid UUID.");
  }
  validateBackgroundDimensions(input.widthPx, input.heightPx);
  const name = ensureName(input.name);
  return {
    _resourceType: "background",
    id: input.id,
    name,
    symbol: `bg_${resourceSlug(name, "background")}`,
    tileColors: "",
    filename: input.filename,
    width: input.widthPx / 8,
    height: input.heightPx / 8,
    imageWidth: input.widthPx,
    imageHeight: input.heightPx,
    autoColor: input.autoColor ?? false,
  };
}
