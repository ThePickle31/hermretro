// The first editing tools' scenes and settings: a scene created or updated (scene_create, scene_update) and the
// project's settings (settings_update), each checked against the project as it is.
import { inventoryProject, assertIndexedProjectAccess } from "../project/project.js";
import {
  readJson,
  exists,
  validateName,
  assertWithinRoot,
  assertSafeObject,
  safeSlug,
  toRelative,
  stableId,
  mergeObjects,
  writeJsonAtomic,
} from "../project/project-io.js";
import { isObject, asString, asNumber } from "../shared/values.js";
import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";
import {
  findInvalidNativeScriptEvent,
  explicitlyPatchedNativeScriptValues,
  withNativeScriptEventIds,
} from "../events/native-script-events.js";
import { assertNoActorPalette, resolveNativeAssetIdentity } from "./resource-rules.js";
import { readProjectJsonWithRevision, resourceRevision } from "../project/project-files.js";
import { materializeResource } from "../project/inventory.js";
import { withProjectResourceWriteLock } from "../project/project-locks.js";
export async function authoringContext(projectPath, indexedAccess, options = {}) {
  if (!indexedAccess) return inventoryProject(projectPath);
  assertIndexedProjectAccess(projectPath, indexedAccess);
  await indexedAccess.ensureFresh();
  const inspection = indexedAccess.projectInspection();
  const legacy = inspection.format === "legacy";
  const descriptor =
    legacy && options.includeLegacyDescriptor !== false
      ? await readJson(indexedAccess.projectRoot, indexedAccess.projectPath)
      : { name: inspection.name };
  let settings = {};
  if (options.includeSettings) {
    const cachedSettings = indexedAccess.settings;
    if (typeof cachedSettings === "function") {
      settings = cachedSettings.call(indexedAccess);
    } else if (legacy) {
      settings = isObject(descriptor.settings) ? descriptor.settings : {};
    } else {
      const settingsPath = path.join(indexedAccess.projectRoot, "project", "settings.gbsres");
      settings = (await exists(settingsPath)) ? await readJson(indexedAccess.projectRoot, settingsPath) : {};
    }
  }
  return {
    projectPath: indexedAccess.projectPath,
    projectRoot: indexedAccess.projectRoot,
    format: inspection.format,
    descriptor,
    settings,
    scenes: options.includeScenes ? indexedAccess.resourcesByKind("scene") : [],
    actors: [],
    // Indexed edits query their exact asset IDs directly rather than materializing all assets.
    assets: [],
  };
}
export function findScene(inventory, sceneId, indexedAccess) {
  const scene =
    indexedAccess?.scene(sceneId) ??
    (!indexedAccess ? inventory.scenes.find((candidate) => candidate.id === sceneId) : undefined);
  if (!scene) throw new GameStudioProjectError("SCENE_NOT_FOUND", `No scene with id ${sceneId} exists in this project`);
  return scene;
}
function resourceWithoutInventoryFields(resource) {
  const { resourcePath: _resourcePath, actors: _actors, triggers: _triggers, ...original } = resource;
  return original;
}
function sceneDefaults(inventory, input, id, index, slug) {
  return {
    _resourceType: "scene",
    id,
    _index: index,
    type: input.type ?? asString(inventory.settings.defaultSceneTypeId, "TOPDOWN"),
    name: input.name.trim(),
    symbol: input.symbol ?? `scene_${slug}`,
    x: input.x ?? 0,
    y: input.y ?? 0,
    width: input.width ?? 20,
    height: input.height ?? 18,
    backgroundId: input.backgroundId ?? "",
    tilesetId: "",
    colorModeOverride: "none",
    paletteIds: [],
    spritePaletteIds: [],
    autoFadeSpeed: 1,
    script: [],
    playerHit1Script: [],
    playerHit2Script: [],
    playerHit3Script: [],
    collisions: "",
  };
}
function validateDimensions(input) {
  for (const key of ["width", "height"]) {
    const value = input[key];
    if (value !== undefined && (!Number.isInteger(value) || value < 1 || value > 255)) {
      throw new GameStudioProjectError("INVALID_INPUT", `Scene ${key} must be an integer between 1 and 255`);
    }
  }
}
/** Shared by direct and transactional scene edits; inspect the merged native resource. */
export function validateNativeSceneUpdate(previous, updated, changes, backgroundExists, project) {
  if (updated.name !== undefined) validateName(updated.name, "Scene name");
  for (const key of ["width", "height"]) {
    const value = updated[key];
    if (!Number.isInteger(value) || value < 1 || value > 255) {
      throw new GameStudioProjectError("INVALID_INPUT", `Scene ${key} must be an integer between 1 and 255`);
    }
  }
  const collisions = previous.collisions;
  const hasExistingCollisionGrid =
    typeof collisions === "string" || Array.isArray(collisions)
      ? collisions.length > 0
      : collisions !== undefined && collisions !== null;
  if ((updated.width !== previous.width || updated.height !== previous.height) && hasExistingCollisionGrid) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "Resizing a scene with an existing collision grid requires explicit collision resizing semantics",
    );
  }
  if (Object.prototype.hasOwnProperty.call(changes, "backgroundId") || updated.backgroundId !== previous.backgroundId) {
    if (updated.backgroundId !== undefined && typeof updated.backgroundId !== "string") {
      throw new GameStudioProjectError("INVALID_INPUT", "Scene backgroundId must be a string");
    }
    if (
      typeof updated.backgroundId === "string" &&
      updated.backgroundId !== "" &&
      !backgroundExists(updated.backgroundId)
    ) {
      throw new GameStudioProjectError("BACKGROUND_NOT_FOUND", `No background with id ${updated.backgroundId} exists`);
    }
  }
  const invalid = findInvalidNativeScriptEvent(updated, previous, {
    explicitlyPatchedValues: explicitlyPatchedNativeScriptValues(changes),
    ...project,
  });
  if (invalid) throw new GameStudioProjectError("INVALID_EVENT", invalid.message);
  // Actors and triggers given in the scene's own properties (a legacy scene holds them) are written as given.
  for (const kind of ["actors", "triggers"]) {
    for (const resource of Array.isArray(changes[kind]) ? changes[kind].filter(isObject) : []) {
      if (kind === "actors") assertNoActorPalette(resource, undefined, resource);
      const invalid = findInvalidNativeScriptEvent(resource, undefined, project);
      if (invalid) throw new GameStudioProjectError("INVALID_EVENT", invalid.message);
    }
  }
}
export function nextIndex(resources) {
  return resources.reduce((highest, resource) => Math.max(highest, asNumber(resource._index) ?? -1), -1) + 1;
}
export async function availablePath(root, parent, base, extension) {
  for (let index = 1; index < 10_000; index++) {
    const slug = index === 1 ? base : `${base}_${index}`;
    const candidate = path.join(parent, `${slug}${extension}`);
    assertWithinRoot(root, candidate);
    if (!(await exists(candidate))) return { absolute: candidate, slug };
  }
  throw new GameStudioProjectError("RESOURCE_NAME_EXHAUSTED", `Could not choose a unique resource path for ${base}`);
}
export async function createScene(projectPath, input, indexedAccess) {
  validateName(input.name, "Scene name");
  validateDimensions(input);
  if (input.properties) assertSafeObject(input.properties, "Scene properties", true);
  const inventory = await authoringContext(projectPath, indexedAccess, {
    includeScenes: true,
    includeSettings: true,
    includeLegacyDescriptor: false,
  });
  const slugBase = safeSlug(input.name, "scene");
  if (inventory.format === "legacy") {
    const target = inventory.projectPath;
    return withProjectResourceWriteLock(inventory.projectRoot, target, async () => {
      const loaded = await readProjectJsonWithRevision(inventory.projectRoot, target);
      const originalScenes = Array.isArray(loaded.json.scenes) ? loaded.json.scenes : [];
      const scenes = originalScenes
        .filter(isObject)
        .map((scene) => materializeResource(scene, toRelative(inventory.projectRoot, target)));
      const settings = isObject(loaded.json.settings) ? loaded.json.settings : {};
      const projectName = asString(loaded.json.name, "project");
      let slug = slugBase;
      let suffix = 1;
      while (
        scenes.some(
          (scene) =>
            safeSlug(scene.name, "scene") === slug ||
            scene.symbol === `scene_${slug}` ||
            (input.id === undefined && scene.id === stableId(projectName, "scene", slug)),
        )
      )
        slug = `${slugBase}_${++suffix}`;
      const id = input.id ?? stableId(projectName, "scene", slug);
      if (scenes.some((scene) => scene.id === id)) {
        throw new GameStudioProjectError("DUPLICATE_RESOURCE_ID", `A scene with id ${id} already exists`);
      }
      const scene = withNativeScriptEventIds(
        mergeObjects(sceneDefaults({ settings }, input, id, nextIndex(scenes), slug), input.properties ?? {}),
      );
      const invalid = findInvalidNativeScriptEvent(scene, undefined, {
        projectRoot: inventory.projectRoot,
        legacyDescriptor: loaded.json,
      });
      if (invalid) throw new GameStudioProjectError("INVALID_EVENT", invalid.message);
      if ((await resourceRevision(inventory.projectRoot, target)) !== loaded.revision) {
        throw new GameStudioProjectError(
          "STALE_RESOURCE",
          "The project descriptor changed before the requested scene creation",
          target,
        );
      }
      await writeJsonAtomic(inventory.projectRoot, target, {
        ...loaded.json,
        scenes: [...originalScenes, { ...scene, actors: [], triggers: [] }],
      });
      await indexedAccess?.noteCommittedPaths([target]);
      return {
        projectPath: inventory.projectPath,
        projectRoot: inventory.projectRoot,
        resourcePath: toRelative(inventory.projectRoot, target),
        scene,
      };
    });
  }
  const chosen = await availablePath(
    inventory.projectRoot,
    path.join(inventory.projectRoot, "project", "scenes"),
    slugBase,
    "",
  );
  const { slug } = chosen;
  const target = path.join(chosen.absolute, "scene.gbsres");
  const id = input.id ?? stableId(inventory.descriptor.name ?? "project", "scene", slug);
  if (indexedAccess ? indexedAccess.scene(id) !== undefined : inventory.scenes.some((scene) => scene.id === id)) {
    throw new GameStudioProjectError("DUPLICATE_RESOURCE_ID", `A scene with id ${id} already exists`);
  }
  const scene = withNativeScriptEventIds(
    mergeObjects(sceneDefaults(inventory, input, id, nextIndex(inventory.scenes), slug), input.properties ?? {}),
  );
  const invalid = findInvalidNativeScriptEvent(scene, undefined, { projectRoot: inventory.projectRoot });
  if (invalid) throw new GameStudioProjectError("INVALID_EVENT", invalid.message);
  await writeJsonAtomic(inventory.projectRoot, target, scene);
  await indexedAccess?.noteCommittedPaths([target]);
  return {
    projectPath: inventory.projectPath,
    projectRoot: inventory.projectRoot,
    resourcePath: toRelative(inventory.projectRoot, target),
    scene,
  };
}
export async function updateScene(projectPath, input, indexedAccess) {
  if (input.name !== undefined) validateName(input.name, "Scene name");
  validateDimensions(input);
  if (input.properties) assertSafeObject(input.properties, "Scene properties", true);
  const inventory = await authoringContext(projectPath, indexedAccess);
  const existing = findScene(inventory, input.sceneId, indexedAccess);
  const updates = { ...(input.properties ?? {}) };
  for (const key of ["name", "type", "width", "height", "x", "y", "backgroundId"]) {
    if (input[key] !== undefined) updates[key] = input[key];
  }
  const target = path.join(inventory.projectRoot, existing.resourcePath);
  const backgroundExists = (id) => resolveNativeAssetIdentity(indexedAccess ?? inventory, id)?.type === "background";
  return withProjectResourceWriteLock(inventory.projectRoot, target, async () => {
    const loaded = await readProjectJsonWithRevision(inventory.projectRoot, target);
    let scene;
    let owner;
    if (inventory.format === "distributed") {
      scene = withNativeScriptEventIds(mergeObjects(loaded.json, updates));
      validateNativeSceneUpdate(loaded.json, scene, updates, backgroundExists, { projectRoot: inventory.projectRoot });
      owner = scene;
    } else {
      const originalScenes = Array.isArray(loaded.json.scenes) ? loaded.json.scenes : [];
      const original = originalScenes.find((value) => isObject(value) && value.id === input.sceneId);
      if (!isObject(original))
        throw new GameStudioProjectError("SCENE_NOT_FOUND", `Scene ${input.sceneId} disappeared during update`);
      const updated = withNativeScriptEventIds(mergeObjects(original, updates));
      validateNativeSceneUpdate(original, updated, updates, backgroundExists, {
        projectRoot: inventory.projectRoot,
        legacyDescriptor: loaded.json,
      });
      scene = resourceWithoutInventoryFields(updated);
      owner = { ...loaded.json, scenes: originalScenes.map((value) => (value === original ? updated : value)) };
    }
    if ((await resourceRevision(inventory.projectRoot, target)) !== loaded.revision) {
      throw new GameStudioProjectError(
        "STALE_RESOURCE",
        "The target resource changed before the requested scene edit",
        target,
      );
    }
    await writeJsonAtomic(inventory.projectRoot, target, owner);
    await indexedAccess?.noteCommittedPaths([target]);
    return {
      projectPath: inventory.projectPath,
      projectRoot: inventory.projectRoot,
      resourcePath: existing.resourcePath,
      scene,
    };
  });
}
export async function updateSettings(projectPath, updates, indexedAccess) {
  if (!isObject(updates)) throw new GameStudioProjectError("INVALID_INPUT", "Settings updates must be a JSON object");
  assertSafeObject(updates, "Settings updates", true);
  const inventory = await authoringContext(projectPath, indexedAccess, {
    includeSettings: true,
    includeLegacyDescriptor: false,
  });
  const target =
    inventory.format === "distributed"
      ? path.join(inventory.projectRoot, "project", "settings.gbsres")
      : inventory.projectPath;
  if (inventory.format === "distributed" && !(await exists(target))) {
    const settings = mergeObjects({ _resourceType: "settings", ...inventory.settings }, updates);
    await writeJsonAtomic(inventory.projectRoot, target, settings);
    await indexedAccess?.noteCommittedPaths([target]);
    return {
      projectPath: inventory.projectPath,
      projectRoot: inventory.projectRoot,
      resourcePath: toRelative(inventory.projectRoot, target),
      settings,
    };
  }
  return withProjectResourceWriteLock(inventory.projectRoot, target, async () => {
    const loaded = await readProjectJsonWithRevision(inventory.projectRoot, target);
    const original =
      inventory.format === "distributed"
        ? { _resourceType: "settings", ...loaded.json }
        : isObject(loaded.json.settings)
          ? loaded.json.settings
          : {};
    const settings = mergeObjects(original, updates);
    if ((await resourceRevision(inventory.projectRoot, target)) !== loaded.revision) {
      throw new GameStudioProjectError(
        "STALE_RESOURCE",
        "The target resource changed before the requested settings edit",
        target,
      );
    }
    await writeJsonAtomic(
      inventory.projectRoot,
      target,
      inventory.format === "distributed" ? settings : { ...loaded.json, settings },
    );
    await indexedAccess?.noteCommittedPaths([target]);
    return {
      projectPath: inventory.projectPath,
      projectRoot: inventory.projectRoot,
      resourcePath: toRelative(inventory.projectRoot, target),
      settings,
    };
  });
}
