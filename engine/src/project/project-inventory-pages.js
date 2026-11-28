// A project's inventory as project_inventory pages it: its records filtered and sorted, each with the fields asked for,
// and a cursor to the next page.
import { assertMatchingAccess, compactSettings, loadProjectSnapshot } from "./project-snapshot.js";
import { createHash } from "node:crypto";
import { GameStudioProjectError } from "./project-error.js";
import { isObject } from "../shared/values.js";
import path from "node:path";
const RESOURCE_ORDER = ["scene", "actor", "trigger", "palette", "asset", "variable", "diagnostic"];
const RESOURCE_KINDS = new Set(RESOURCE_ORDER);
const MAXIMUM_PAGE_BYTES = 32 * 1024;
const MAXIMUM_LEGACY_BYTES = 512 * 1024;
const MAXIMUM_QUERY_LENGTH = 128;
const ALLOWED_FIELDS = new Set([
  "id",
  "name",
  "resourcePath",
  "sceneId",
  "type",
  "width",
  "height",
  "x",
  "y",
  "backgroundId",
  "spriteSheetId",
  "actorIds",
  "triggerIds",
  "filename",
  "metadataPath",
  "hasMetadata",
  "colors",
  "symbol",
  "code",
  "severity",
  "message",
  "paletteIds",
  "spritePaletteIds",
  "defaultPlayerSprites",
  "startSceneId",
  "startX",
  "startY",
  "colorMode",
  "defaultSceneTypeId",
  "defaultFontId",
  "compilerPreset",
]);
function sortRecords(left, right) {
  return (
    RESOURCE_ORDER.indexOf(left.kind) - RESOURCE_ORDER.indexOf(right.kind) ||
    left.resourcePath.localeCompare(right.resourcePath) ||
    left.id.localeCompare(right.id)
  );
}
function normalizedQuery(options) {
  return options.query?.toLowerCase();
}
function cursorFilter(options) {
  const query = normalizedQuery(options);
  const filters = {
    sceneId: options.sceneId ?? null,
    resourceTypes: [...(options.resourceTypes ?? [])].sort(),
    assetTypes: [...(options.assetTypes ?? [])].sort(),
    detail: options.detail ?? "standard",
    fields: [...(options.fields ?? [])].sort(),
    includeSettings: options.includeSettings ?? false,
    includeReferencedResources: options.includeReferencedResources ?? false,
    layout: options.layout ?? "normalized",
    ...(query === undefined ? {} : { query }),
  };
  return createHash("sha256").update(JSON.stringify(filters)).digest("base64url").slice(0, 16);
}
function parseCursor(snapshot, options) {
  if (!options.cursor) return 0;
  let payload;
  try {
    payload = JSON.parse(Buffer.from(options.cursor, "base64url").toString("utf8"));
  } catch {
    throw new GameStudioProjectError("INVALID_CURSOR", "Project inventory cursor is not a valid opaque cursor");
  }
  if (
    !isObject(payload) ||
    typeof payload.revision !== "string" ||
    typeof payload.filter !== "string" ||
    (payload.revisionAlgorithm !== undefined && typeof payload.revisionAlgorithm !== "string") ||
    !Number.isSafeInteger(payload.generation) ||
    !Number.isSafeInteger(payload.offset) ||
    typeof payload.offset !== "number" ||
    payload.offset < 0
  ) {
    throw new GameStudioProjectError("INVALID_CURSOR", "Project inventory cursor is malformed");
  }
  if (
    payload.revisionAlgorithm !== snapshot.revisionAlgorithm ||
    payload.revision !== snapshot.revision ||
    payload.generation !== snapshot.selectionGeneration ||
    payload.filter !== cursorFilter(options)
  ) {
    throw new GameStudioProjectError(
      "STALE_CURSOR",
      "Project inventory cursor no longer matches the selected project, revision, or filters",
    );
  }
  return payload.offset;
}
function nextCursor(snapshot, options, offset) {
  const cursor = {
    revision: snapshot.revision,
    revisionAlgorithm: snapshot.revisionAlgorithm,
    generation: snapshot.selectionGeneration,
    filter: cursorFilter(options),
    offset,
  };
  return Buffer.from(JSON.stringify(cursor), "utf8").toString("base64url");
}
function validateOptions(options) {
  const limit = options.limit ?? 50;
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 250) {
    throw new GameStudioProjectError("INVALID_INPUT", "Project inventory limit must be an integer between 1 and 250");
  }
  if (options.detail && !["summary", "standard", "full"].includes(options.detail)) {
    throw new GameStudioProjectError("INVALID_INPUT", "Project inventory detail must be summary, standard, or full");
  }
  if (options.layout && !["normalized", "legacy"].includes(options.layout)) {
    throw new GameStudioProjectError("INVALID_INPUT", "Project inventory layout must be normalized or legacy");
  }
  if (
    options.query !== undefined &&
    (typeof options.query !== "string" ||
      options.query.trim().length === 0 ||
      options.query.length > MAXIMUM_QUERY_LENGTH)
  ) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      `Project inventory query must be a nonblank string of at most ${MAXIMUM_QUERY_LENGTH} characters`,
    );
  }
  for (const kind of options.resourceTypes ?? []) {
    if (!RESOURCE_KINDS.has(kind)) {
      throw new GameStudioProjectError("INVALID_INPUT", `Unsupported project inventory resource type: ${kind}`);
    }
  }
  for (const field of options.fields ?? []) {
    if (!ALLOWED_FIELDS.has(field)) {
      throw new GameStudioProjectError("INVALID_INPUT", `Unsupported project inventory field: ${field}`);
    }
  }
  return limit;
}
function selectFields(result, resource, options) {
  if (!options.fields?.length) return result;
  const selected = {};
  for (const required of ["id", "sceneId"]) {
    if (result[required] !== undefined) selected[required] = result[required];
  }
  for (const field of options.fields) {
    const value = result[field] ?? resource[field];
    if (value !== undefined) selected[field] = value;
  }
  return selected;
}
function projectRecord(kind, resource, options, sceneId) {
  if (options.detail === "full") {
    const full = { ...resource };
    if (sceneId) full.sceneId = sceneId;
    if (kind === "scene") {
      delete full.actors;
      delete full.triggers;
      const scene = resource;
      full.actorIds = scene.actors.map((actor) => actor.id);
      full.triggerIds = scene.triggers.map((trigger) => trigger.id);
    }
    return selectFields(full, resource, options);
  }
  const summary = { id: resource.id, name: resource.name };
  if (sceneId) summary.sceneId = sceneId;
  if (kind === "asset") summary.type = resource.type;
  if (options.detail === "summary") return selectFields(summary, resource, options);
  if (kind === "scene") {
    const scene = resource;
    summary.type = scene.type;
    summary.width = scene.width;
    summary.height = scene.height;
    summary.backgroundId = scene.backgroundId;
    summary.actorIds = scene.actors.map((actor) => actor.id);
    summary.triggerIds = scene.triggers.map((trigger) => trigger.id);
  } else if (kind === "actor") {
    if (resource.x !== undefined) summary.x = resource.x;
    if (resource.y !== undefined) summary.y = resource.y;
    if (resource.spriteSheetId !== undefined) summary.spriteSheetId = resource.spriteSheetId;
  } else if (kind === "trigger") {
    for (const field of ["x", "y", "width", "height"]) {
      if (resource[field] !== undefined) summary[field] = resource[field];
    }
  } else if (kind === "palette") {
    if (resource.colors !== undefined) summary.colors = resource.colors;
  } else if (kind === "asset") {
    const asset = resource;
    summary.filename = asset.filename;
    summary.width = asset.width;
    summary.height = asset.height;
    summary.hasMetadata = asset.hasMetadata;
  } else if (kind === "variable" && resource.symbol !== undefined) {
    summary.symbol = resource.symbol;
  }
  summary.resourcePath = resource.resourcePath;
  return selectFields(summary, resource, options);
}
function referencedIds(scene) {
  const assets = new Set();
  const palettes = new Set();
  if (typeof scene.backgroundId === "string" && scene.backgroundId) assets.add(scene.backgroundId);
  for (const actor of scene.actors) {
    if (typeof actor.spriteSheetId === "string" && actor.spriteSheetId) assets.add(actor.spriteSheetId);
  }
  for (const field of ["paletteIds", "spritePaletteIds"]) {
    for (const value of Array.isArray(scene[field]) ? scene[field] : []) {
      if (typeof value === "string") palettes.add(value);
    }
  }
  return { assets, palettes };
}
function inventoryRecords(snapshot, options) {
  const scene = options.sceneId ? snapshot.scenesById.get(options.sceneId) : undefined;
  if (options.sceneId && !scene) {
    throw new GameStudioProjectError("SCENE_NOT_FOUND", `No scene with id ${options.sceneId} exists in this project`);
  }
  const selectedKinds = new Set(
    options.resourceTypes?.length
      ? options.resourceTypes
      : options.sceneId
        ? ["scene", "actor", "trigger", ...(options.includeReferencedResources ? ["asset", "palette"] : [])]
        : RESOURCE_ORDER,
  );
  const referenced = scene ? referencedIds(scene) : undefined;
  const query = normalizedQuery(options);
  const records = [];
  const add = (kind, resource, owner) => {
    if (!selectedKinds.has(kind)) return;
    if (
      query !== undefined &&
      !resource.name.toLowerCase().includes(query) &&
      !resource.id.toLowerCase().includes(query) &&
      !(kind === "asset" && resource.filename.toLowerCase().includes(query))
    )
      return;
    records.push({
      kind,
      resourcePath: resource.resourcePath,
      id: resource.id,
      resource: projectRecord(kind, resource, options, owner),
    });
  };
  for (const candidate of snapshot.inventory.scenes) {
    if (scene && candidate.id !== scene.id) continue;
    add("scene", candidate);
    for (const actor of candidate.actors) add("actor", actor, candidate.id);
    for (const trigger of candidate.triggers) add("trigger", trigger, candidate.id);
  }
  for (const palette of snapshot.inventory.palettes) {
    if (scene && !referenced?.palettes.has(palette.id)) continue;
    add("palette", palette);
  }
  for (const asset of snapshot.inventory.assets) {
    if (scene && !referenced?.assets.has(asset.id)) continue;
    if (options.assetTypes?.length && !options.assetTypes.includes(asset.type)) continue;
    add("asset", asset);
  }
  for (const variable of snapshot.variablesById.values()) add("variable", variable);
  if (selectedKinds.has("diagnostic") && query === undefined) {
    for (let index = 0; index < snapshot.diagnostics.length; index += 1) {
      const diagnostic = snapshot.diagnostics[index];
      if (!diagnostic) continue;
      if (scene && diagnostic.resourcePath && !diagnostic.resourcePath.startsWith(path.dirname(scene.resourcePath)))
        continue;
      records.push({
        kind: "diagnostic",
        resourcePath: diagnostic.resourcePath ?? "",
        id: `${diagnostic.code}:${index}`,
        resource: diagnostic,
      });
    }
  }
  records.sort(sortRecords);
  return records;
}
function recordArray(result, kind) {
  switch (kind) {
    case "scene":
      return result.scenes;
    case "actor":
      return result.actors;
    case "trigger":
      return result.triggers;
    case "palette":
      return result.palettes;
    case "asset":
      return result.assets;
    case "variable":
      return result.variables;
    case "diagnostic":
      return result.diagnostics;
  }
}
export function inventoryProjectSnapshot(snapshot, options = {}) {
  const limit = validateOptions(options);
  if (options.layout === "legacy") {
    if (options.detail !== "full") {
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "Legacy project inventory requires explicitly setting detail to full",
      );
    }
    if (
      options.cursor ||
      options.sceneId ||
      options.resourceTypes?.length ||
      options.assetTypes?.length ||
      options.fields?.length ||
      options.query !== undefined
    ) {
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "Legacy full project inventory does not support normalized filters or cursors",
      );
    }
    if (Buffer.byteLength(JSON.stringify(snapshot.inventory)) > MAXIMUM_LEGACY_BYTES) {
      throw new GameStudioProjectError(
        "INVENTORY_PAGE_TOO_LARGE",
        "Legacy full project inventory exceeds the 512 KiB compatibility limit",
      );
    }
    return snapshot.inventory;
  }
  const offset = parseCursor(snapshot, options);
  const records = inventoryRecords(snapshot, options);
  if (offset > records.length) {
    throw new GameStudioProjectError(
      "INVALID_CURSOR",
      "Project inventory cursor points beyond the available resources",
    );
  }
  const result = {
    projectPath: snapshot.projectPath,
    projectRoot: snapshot.projectRoot,
    name: snapshot.inventory.name,
    format: snapshot.inventory.format,
    version: snapshot.inventory.version,
    revision: snapshot.revision,
    revisionAlgorithm: snapshot.revisionAlgorithm,
    counts: snapshot.counts,
    health: snapshot.health,
    ...(options.includeSettings ? { settings: compactSettings(snapshot.settings) } : {}),
    scenes: [],
    actors: [],
    triggers: [],
    palettes: [],
    assets: [],
    variables: [],
    diagnostics: [],
    total: records.length,
    returned: 0,
    nextCursor: null,
  };
  for (const record of records.slice(offset, offset + limit)) {
    const destination = recordArray(result, record.kind);
    destination.push(record.resource);
    result.returned += 1;
    const followingOffset = offset + result.returned;
    result.nextCursor = followingOffset < records.length ? nextCursor(snapshot, options, followingOffset) : null;
    if (Buffer.byteLength(JSON.stringify(result)) > MAXIMUM_PAGE_BYTES) {
      destination.pop();
      result.returned -= 1;
      if (result.returned === 0) {
        throw new GameStudioProjectError(
          "INVENTORY_PAGE_TOO_LARGE",
          "One project resource exceeds the 32 KiB normalized page limit; request summary detail or specific fields",
        );
      }
      result.nextCursor = nextCursor(snapshot, options, offset + result.returned);
      break;
    }
  }
  return result;
}
export async function inventoryProjectNormalized(projectPath, options = {}, selectionGeneration = 0, access) {
  if (access) {
    assertMatchingAccess(projectPath, access);
    if (selectionGeneration !== 0 && selectionGeneration !== access.selectionGeneration) {
      throw new GameStudioProjectError(
        "STALE_PROJECT",
        "Indexed project access belongs to a different project selection",
      );
    }
    if (options.resourceTypes?.includes("diagnostic")) await access.strongRefresh();
    await access.ensureFresh();
    if (options.layout !== "legacy") return access.normalizedInventory(options);
    validateOptions(options);
    if (options.detail !== "full") {
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "Legacy project inventory requires explicitly setting detail to full",
      );
    }
    if (
      options.cursor ||
      options.sceneId ||
      options.resourceTypes?.length ||
      options.assetTypes?.length ||
      options.fields?.length ||
      options.query !== undefined
    ) {
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "Legacy full project inventory does not support normalized filters or cursors",
      );
    }
    const inventory = await access.legacyInventory();
    if (Buffer.byteLength(JSON.stringify(inventory)) > MAXIMUM_LEGACY_BYTES) {
      throw new GameStudioProjectError(
        "INVENTORY_PAGE_TOO_LARGE",
        "Legacy full project inventory exceeds the 512 KiB compatibility limit",
      );
    }
    return inventory;
  }
  const snapshot = await loadProjectSnapshot(projectPath, { selectionGeneration });
  return inventoryProjectSnapshot(snapshot, options);
}
