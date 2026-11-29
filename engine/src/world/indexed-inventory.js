// What the world index makes of its files: the project's inventory, the lookups it answers from, the health of its
// diagnostics, and changed actors and triggers put in place without building the inventory anew.
import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";
import { duplicateSymbolDiagnostics } from "../authoring/resource-rules.js";
import { completeInventory, legacyResources, materializeResource, scriptSymbolRecord } from "../project/inventory.js";
import { legacyPhysicalAssetMetadataLookup, legacyPluginAssetCandidates } from "../project/legacy-project-assets.js";
import { FrozenMap, asNumber, asString, deepFreeze, isObject } from "../shared/values.js";
export const ASSET_EXTENSIONS = new Set([".png", ".wav", ".uge", ".mod", ".vgm", ".vgz"]);
function assetType(folder, metadata) {
  if (typeof metadata?._resourceType === "string") return metadata._resourceType;
  const names = {
    backgrounds: "background",
    sprites: "sprite",
    avatars: "avatar",
    emotes: "emote",
    fonts: "font",
    tilesets: "tileset",
    music: "music",
    sounds: "sound",
  };
  return names[folder] ?? folder;
}
function isPhysicalPng(file) {
  return file.pngHeader !== undefined && file.pngHeader.width > 0 && file.pngHeader.height > 0;
}
export function health(diagnostics) {
  const byCode = {};
  let errorCount = 0;
  let warningCount = 0;
  let infoCount = 0;
  for (const item of diagnostics) {
    byCode[item.code] = (byCode[item.code] ?? 0) + 1;
    if (item.severity === "error") errorCount += 1;
    else if (item.severity === "warning") warningCount += 1;
    else infoCount += 1;
  }
  return { errorCount, warningCount, infoCount, byCode };
}
/** The project's inventory from its indexed files: its settings, scenes with their actors and triggers, scripts,
 * palettes and assets, with what is missing or malformed among them as diagnostics. */
export function buildIndexedInventory(indexedFiles, discovery, descriptorName) {
  const { descriptor, format } = discovery;
  const diagnostics = [];
  let scenes = [];
  let scripts = [];
  let palettes = [];
  let settings = {};
  const projectFiles = [...indexedFiles.values()]
    .filter((item) => item.relativePath.startsWith("project/"))
    .sort((left, right) => left.relativePath.localeCompare(right.relativePath));
  if (format === "legacy") {
    ({ settings, scripts, scenes, palettes } = legacyResources(descriptor, descriptorName));
  } else {
    if (projectFiles.length === 0)
      diagnostics.push({
        severity: "error",
        code: "PROJECT_RESOURCES_MISSING",
        message: "Distributed project is missing its project/ resource directory",
      });
    const settingsFile = indexedFiles.get("project/settings.gbsres");
    if (settingsFile?.json) settings = settingsFile.json;
    else
      diagnostics.push({
        severity: "warning",
        code: "SETTINGS_MISSING",
        message: "Distributed project has no project/settings.gbsres resource",
      });
    const sceneFiles = [];
    const actorsBySceneDirectory = new Map();
    const triggersBySceneDirectory = new Map();
    for (const file of projectFiles) {
      if (file.category === "scene") sceneFiles.push(file);
      else if (file.category === "actor" || file.category === "trigger") {
        const marker = file.category === "actor" ? "/actors/" : "/triggers/";
        const markerPosition = file.relativePath.indexOf(marker);
        if (markerPosition < 0 || !file.json) continue;
        const directory = file.relativePath.slice(0, markerPosition);
        const buckets = file.category === "actor" ? actorsBySceneDirectory : triggersBySceneDirectory;
        const entries = buckets.get(directory) ?? [];
        entries.push(file);
        buckets.set(directory, entries);
      }
    }
    for (const sceneFile of sceneFiles) {
      if (!sceneFile.json) continue;
      const directory = path.posix.dirname(sceneFile.relativePath);
      const actors = (actorsBySceneDirectory.get(directory) ?? []).map((item) =>
        materializeResource(item.json, item.relativePath),
      );
      const triggers = (triggersBySceneDirectory.get(directory) ?? []).map((item) =>
        materializeResource(item.json, item.relativePath),
      );
      scenes.push({ ...materializeResource(sceneFile.json, sceneFile.relativePath), actors, triggers });
    }
    for (const file of projectFiles.filter((item) => item.category === "script" && isObject(item.json)))
      scripts.push(scriptSymbolRecord(file.json, file.relativePath));
    for (const file of projectFiles.filter((item) => item.category === "palette")) {
      if (!file.json) continue;
      const palette = file.json;
      palettes.push(materializeResource(palette, file.relativePath));
      if (Array.isArray(palette.colors) && palette.colors.length !== 4)
        diagnostics.push({
          severity: "warning",
          code: "INVALID_PALETTE_SIZE",
          message: `Palette ${asString(palette.name, asString(palette.id))} has ${palette.colors.length} colors; Game Boy Color palettes require exactly four`,
          resourcePath: file.relativePath,
        });
    }
  }
  const files = [...indexedFiles.values()]
    .filter((item) => item.relativePath.startsWith("assets/"))
    .sort((left, right) => left.relativePath.localeCompare(right.relativePath));
  const physical = files.filter((item) => ASSET_EXTENSIONS.has(path.extname(item.relativePath).toLowerCase()));
  const physicalPaths = new Set(physical.map((item) => item.relativePath));
  const assets = [];
  const legacyRootMetadata = new Map();
  if (format === "legacy") {
    for (const folder of ["backgrounds", "sprites"]) {
      const prefix = `assets/${folder}/`;
      const physicalFilenames = new Set(
        physical
          .filter((file) => file.relativePath.startsWith(prefix) && isPhysicalPng(file))
          .map((file) => file.relativePath.slice(prefix.length)),
      );
      legacyRootMetadata.set(
        folder,
        legacyPhysicalAssetMetadataLookup(discovery, folder, undefined, physicalFilenames),
      );
    }
  }
  for (const file of physical) {
    const parts = file.relativePath.split("/");
    const metadata = indexedFiles.get(`${file.relativePath}.gbsres`)?.json;
    const nativeMetadata =
      metadata ??
      (isPhysicalPng(file)
        ? (legacyRootMetadata.get(parts[1] ?? "")?.(parts.slice(2).join("/")) ?? undefined)
        : undefined);
    if (!metadata && format === "distributed" && parts[1] !== "ui")
      diagnostics.push({
        severity: "info",
        code: "ASSET_METADATA_MISSING",
        message: `Asset ${file.relativePath} has no .gbsres metadata yet; the game editor can import it on refresh`,
        resourcePath: file.relativePath,
      });
    const extension = path.extname(file.relativePath);
    assets.push({
      ...nativeMetadata,
      id: asString(nativeMetadata?.id),
      name: asString(nativeMetadata?.name, path.basename(file.relativePath, extension)),
      type: assetType(parts[1] ?? "asset", metadata),
      filename: asString(nativeMetadata?.filename, path.basename(file.relativePath)),
      resourcePath: file.relativePath,
      metadataPath: metadata ? `${file.relativePath}.gbsres` : null,
      hasMetadata: Boolean(metadata),
      width: asNumber(nativeMetadata?.imageWidth) ?? file.pngHeader?.width ?? asNumber(nativeMetadata?.width),
      height: asNumber(nativeMetadata?.imageHeight) ?? file.pngHeader?.height ?? asNumber(nativeMetadata?.height),
    });
  }
  // The cold/warm census only caches canonical regular files and rejects symlinks.
  // Legacy descriptors identify plugin images by plugin name plus relative filename.
  for (const candidate of legacyPluginAssetCandidates(discovery)) {
    const file = indexedFiles.get(candidate.relativePath);
    if (!file || !isPhysicalPng(file)) continue;
    const { metadata, folder } = candidate;
    const extension = path.posix.extname(file.relativePath);
    assets.push({
      ...metadata,
      id: asString(metadata.id),
      name: asString(metadata.name, path.posix.basename(file.relativePath, extension)),
      type: assetType(folder, undefined),
      filename: asString(metadata.filename, path.posix.basename(file.relativePath)),
      resourcePath: file.relativePath,
      metadataPath: null,
      hasMetadata: false,
      width: asNumber(metadata.imageWidth) ?? file.pngHeader.width,
      height: asNumber(metadata.imageHeight) ?? file.pngHeader.height,
    });
  }
  for (const file of files.filter((item) => item.relativePath.endsWith(".gbsres"))) {
    const expectedAsset = file.relativePath.slice(0, -".gbsres".length);
    if (!physicalPaths.has(expectedAsset))
      diagnostics.push({
        severity: "warning",
        code: "ASSET_FILE_MISSING",
        message: `Asset metadata ${file.relativePath} has no corresponding asset file`,
        resourcePath: file.relativePath,
      });
  }
  return completeInventory(discovery, { settings, scenes, scripts, palettes, assets, diagnostics }, descriptorName);
}
/** The lookups the index answers from: actors and triggers by scene and ID, each resource's scene, assets by ID and
 * by path, palettes by ID, and each kind's resources. */
export function resourceMaps(inventory, variables = []) {
  const maps = {
    actors: new Map(),
    triggers: new Map(),
    sceneIdsByResource: new Map(),
    assetsById: new Map(),
    assetsByPath: new Map(),
    palettesById: new Map(),
    kind: new Map(),
  };
  if (!inventory) return maps;
  maps.kind.set("scene", inventory.scenes);
  maps.kind.set("actor", inventory.actors);
  maps.kind.set("trigger", inventory.triggers);
  maps.kind.set("palette", inventory.palettes);
  maps.kind.set("asset", inventory.assets);
  maps.kind.set("variable", variables);
  for (const palette of inventory.palettes) {
    const matches = maps.palettesById.get(palette.id) ?? [];
    matches.push(palette);
    maps.palettesById.set(palette.id, matches);
  }
  for (const scene of inventory.scenes) {
    maps.sceneIdsByResource.set(scene.resourcePath, scene.id);
    for (const actor of scene.actors) {
      maps.actors.set(`${scene.id}\u0000${actor.id}`, actor);
      maps.sceneIdsByResource.set(actor.resourcePath, scene.id);
    }
    for (const trigger of scene.triggers) {
      maps.triggers.set(`${scene.id}\u0000${trigger.id}`, trigger);
      maps.sceneIdsByResource.set(trigger.resourcePath, scene.id);
    }
  }
  for (const asset of inventory.assets) {
    if (asset.id) {
      const matches = maps.assetsById.get(asset.id) ?? [];
      matches.push(asset);
      maps.assetsById.set(asset.id, matches);
    }
    for (const key of new Set(
      [asset.resourcePath, asset.metadataPath, asset.filename].filter((item) => Boolean(item)),
    )) {
      const matches = maps.assetsByPath.get(key) ?? [];
      matches.push(asset);
      maps.assetsByPath.set(key, matches);
    }
  }
  return maps;
}
/** The changed actors and triggers put in place of the ones they were, in the inventory, the snapshot's maps and the
 * index's own, with their diagnostics checked again: the diagnostics, or undefined when a change is more than an edit
 * of resources the index already holds (a new or removed one, an ID changed), which needs the inventory built anew. */
export function replaceChangedOwners(inventory, previousSnapshot, files, maps, changedPaths) {
  const replacements = [];
  for (const relative of new Set(changedPaths)) {
    const file = files.get(relative);
    if (!file?.json || (file.category !== "actor" && file.category !== "trigger")) return undefined;
    const sceneId = maps.sceneIdsByResource.get(relative);
    if (!sceneId) return undefined;
    const scene = previousSnapshot.scenesById.get(sceneId);
    if (!scene) return undefined;
    const previous = (file.category === "actor" ? scene.actors : scene.triggers).find(
      (resource) => resource.resourcePath === relative,
    );
    if (!previous) return undefined;
    const next = materializeResource(file.json, relative);
    if (next.id !== previous.id) return undefined;
    replacements.push({ previous, next, scene, kind: file.category });
  }
  if (replacements.length === 0) return undefined;
  const replacementByPath = new Map(replacements.map((item) => [item.previous.resourcePath, item]));
  const diagnostics = inventory.diagnostics.filter(
    (item) => item.code !== "DUPLICATE_SYMBOL" && (!item.resourcePath || !replacementByPath.has(item.resourcePath)),
  );
  const spriteIds = new Set(inventory.assets.filter((asset) => asset.type === "sprite").map((asset) => asset.id));
  const actorsById = previousSnapshot.actorsById;
  const triggersById = previousSnapshot.triggersById;
  for (const replacement of replacements) {
    const { previous, next, scene, kind } = replacement;
    const sceneResources = kind === "actor" ? scene.actors : scene.triggers;
    const scenePosition = sceneResources.indexOf(previous);
    if (scenePosition < 0) return undefined;
    sceneResources[scenePosition] = next;
    const flatResources = kind === "actor" ? inventory.actors : inventory.triggers;
    const flatPosition = flatResources.indexOf(previous);
    if (flatPosition < 0) return undefined;
    flatResources[flatPosition] = next;
    const scoped = `${scene.id}\u0000${next.id}`;
    if (kind === "actor") {
      maps.actors.set(scoped, next);
      actorsById.set(next.id, next);
      const spriteId = asString(next.spriteSheetId);
      if (spriteId && !spriteIds.has(spriteId))
        diagnostics.push({
          severity: "warning",
          code: "SPRITE_NOT_FOUND",
          message: `Actor ${next.name || next.id} references missing sprite ${spriteId}`,
          resourcePath: next.resourcePath,
        });
      const x = asNumber(next.x),
        y = asNumber(next.y);
      const width = asNumber(scene.width),
        height = asNumber(scene.height);
      if (
        x !== null &&
        y !== null &&
        width !== null &&
        height !== null &&
        (x < 0 || y < 0 || x >= width || y >= height)
      ) {
        diagnostics.push({
          severity: "error",
          code: "ACTOR_OUT_OF_BOUNDS",
          message: `Actor ${next.name || next.id} is outside the ${width} by ${height} scene`,
          resourcePath: next.resourcePath,
        });
      }
    } else {
      maps.triggers.set(scoped, next);
      triggersById.set(next.id, next);
      const x = asNumber(next.x),
        y = asNumber(next.y);
      const width = asNumber(next.width),
        height = asNumber(next.height);
      const sceneWidth = asNumber(scene.width),
        sceneHeight = asNumber(scene.height);
      if (
        x !== null &&
        y !== null &&
        width !== null &&
        height !== null &&
        sceneWidth !== null &&
        sceneHeight !== null &&
        (x < 0 || y < 0 || width <= 0 || height <= 0 || x + width > sceneWidth || y + height > sceneHeight)
      ) {
        diagnostics.push({
          severity: "error",
          code: "TRIGGER_OUT_OF_BOUNDS",
          message: `Trigger ${next.name || next.id} extends outside the ${sceneWidth} by ${sceneHeight} scene`,
          resourcePath: next.resourcePath,
        });
      }
    }
  }
  diagnostics.push(...duplicateSymbolDiagnostics(inventory));
  inventory.diagnostics = diagnostics;
  return diagnostics;
}
/** The snapshot narrowed to one scene: its actors and triggers, the palettes and assets it names, and, when asked
 * for, the variables and the diagnostics of its folder. */
export function sceneSelection(snapshot, maps, options) {
  const scene = snapshot.scenesById.get(options.sceneId);
  if (!scene)
    throw new GameStudioProjectError("SCENE_NOT_FOUND", `No scene with id ${options.sceneId} exists in this project`);
  const selectedKinds = new Set(options.resourceTypes ?? []);
  const referencedAssetIds = new Set();
  const referencedPaletteIds = new Set();
  if (typeof scene.backgroundId === "string") referencedAssetIds.add(scene.backgroundId);
  for (const actor of scene.actors) {
    if (typeof actor.spriteSheetId === "string") referencedAssetIds.add(actor.spriteSheetId);
  }
  for (const field of ["paletteIds", "spritePaletteIds"]) {
    for (const value of Array.isArray(scene[field]) ? scene[field] : []) {
      if (typeof value === "string") referencedPaletteIds.add(value);
    }
  }
  const palettes = [...referencedPaletteIds].flatMap((id) => maps.palettesById.get(id) ?? []);
  const assets = [...referencedAssetIds].flatMap((id) => maps.assetsById.get(id) ?? []);
  const wantsVariables = selectedKinds.has("variable");
  const wantsDiagnostics = selectedKinds.has("diagnostic");
  const prefix = path.posix.dirname(scene.resourcePath);
  const diagnostics = wantsDiagnostics
    ? snapshot.diagnostics.filter((item) => !item.resourcePath || item.resourcePath.startsWith(prefix))
    : [];
  return {
    ...snapshot,
    variablesById: wantsVariables ? snapshot.variablesById : new Map(),
    diagnostics,
    inventory: {
      ...snapshot.inventory,
      scenes: [scene],
      actors: scene.actors,
      triggers: scene.triggers,
      palettes,
      assets,
      diagnostics,
    },
  };
}
/** A frozen copy of the snapshot a caller can keep: its inventory and variables cloned, its maps frozen. */
export function detachedSnapshot(current) {
  const inventory = structuredClone(current.inventory);
  deepFreeze(inventory);
  const variables = structuredClone([...current.variablesById.values()]);
  deepFreeze(variables);
  const frozenMap = (entries) =>
    new FrozenMap(entries.filter((resource) => resource.id).map((resource) => [resource.id, resource]));
  const snapshot = {
    projectPath: current.projectPath,
    projectRoot: current.projectRoot,
    revision: current.revision,
    revisionAlgorithm: current.revisionAlgorithm,
    selectionGeneration: current.selectionGeneration,
    descriptor: inventory.descriptor,
    settings: inventory.settings,
    scenesById: frozenMap(inventory.scenes),
    actorsById: frozenMap(inventory.actors),
    triggersById: frozenMap(inventory.triggers),
    assetsById: frozenMap(inventory.assets),
    palettesById: frozenMap(inventory.palettes),
    variablesById: frozenMap(variables),
    diagnostics: inventory.diagnostics,
    counts: deepFreeze({ ...current.counts }),
    health: deepFreeze({ ...current.health, byCode: { ...current.health.byCode } }),
    inventory,
  };
  return Object.freeze(snapshot);
}
/** The assets an ID, a path, or both name: one, none, or more than one. */
export function findAsset(maps, query) {
  let matches;
  if (query.assetId && query.assetPath) {
    matches = (maps.assetsById.get(query.assetId) ?? []).filter(
      (item) =>
        item.resourcePath === query.assetPath ||
        item.metadataPath === query.assetPath ||
        item.filename === query.assetPath,
    );
  } else if (query.assetId) matches = maps.assetsById.get(query.assetId) ?? [];
  else if (query.assetPath) matches = maps.assetsByPath.get(query.assetPath) ?? [];
  else matches = [];
  const first = matches[0];
  if (matches.length === 1 && first) return { status: "unique", matches, asset: first };
  return matches.length === 0 ? { status: "missing", matches } : { status: "ambiguous", matches };
}
