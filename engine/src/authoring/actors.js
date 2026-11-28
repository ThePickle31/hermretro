import { lstat, unlink } from "node:fs/promises";
import path from "node:path";
import {
  projectRelativePath,
  readProjectJsonWithRevision,
  resolveProjectPath,
  resourceRevision,
  stableResourceId,
  writeProjectJsonAtomic,
} from "../project/project-files.js";
import { inventoryProject } from "../project/project.js";
import { explicitlyPatchedNativeScriptValues, withNativeScriptEventIds } from "../events/native-script-events.js";
import { isObject } from "../shared/values.js";
import { GameStudioProjectError } from "../project/project-error.js";
import {
  takenResourceSymbols,
  renamedResourceSymbol,
  validateResourceName,
  assertSafeResourceProperties,
  validateActorResource,
  uniqueResourceSymbol,
} from "./resource-rules.js";
import {
  stableId,
  validateName,
  safeSlug,
  walkFiles,
  readJson,
  toRelative,
  mergeObjects,
  writeJsonAtomic,
} from "../project/project-io.js";
import { authoringContext, findScene, availablePath, nextIndex } from "./scene-edits.js";
import { materializeResource } from "../project/inventory.js";
import { withProjectResourceWriteLock } from "../project/project-locks.js";
export function mergeResourceObjects(existing, changes) {
  const merged = { ...existing };
  for (const [key, value] of Object.entries(changes)) {
    const previous = merged[key];
    merged[key] = isObject(previous) && isObject(value) ? mergeResourceObjects(previous, value) : value;
  }
  return merged;
}
export function findProjectScene(inventory, sceneId) {
  const scene =
    "scene" in inventory ? inventory.scene(sceneId) : inventory.scenes.find((candidate) => candidate.id === sceneId);
  if (!scene) {
    throw new GameStudioProjectError("SCENE_NOT_FOUND", `No scene with id ${sceneId} exists in this project`);
  }
  return scene;
}
export function findSceneActor(scene, actorId, access) {
  const actor = access ? access.actor(scene.id, actorId) : scene.actors.find((candidate) => candidate.id === actorId);
  if (!actor) {
    throw new GameStudioProjectError("ACTOR_NOT_FOUND", `No actor with id ${actorId} exists in scene ${scene.id}`);
  }
  return actor;
}
/** Match the actual distributed actor shape and existing deterministic dialogue IDs. */
export function createActorResource(input, id, index, symbol) {
  const script = [];
  if (input.dialogue !== undefined) {
    script.push({
      id: stableResourceId(id, "script", "0", "EVENT_TEXT"),
      command: "EVENT_TEXT",
      args: { text: input.dialogue, avatarId: "" },
      __type: "event",
    });
  }
  return {
    _resourceType: "actor",
    id,
    _index: index,
    symbol,
    prefabId: "",
    name: validateResourceName(input.name, "Actor name"),
    coordinateType: "tiles",
    x: input.x ?? 0,
    y: input.y ?? 0,
    frame: 0,
    animate: false,
    spriteSheetId: input.spriteSheetId ?? "",
    paletteId: "",
    direction: input.direction ?? "down",
    moveSpeed: 1,
    animSpeed: 15,
    isPinned: false,
    persistent: false,
    collisionGroup: "",
    collisionExtraFlags: [],
    prefabScriptOverrides: {},
    script,
    startScript: [],
    updateScript: [],
    hit1Script: [],
    hit2Script: [],
    hit3Script: [],
  };
}
export function mergeActorChanges(existing, input) {
  if (input.properties !== undefined) {
    if (!isObject(input.properties)) {
      throw new GameStudioProjectError("INVALID_INPUT", "Actor properties must be a JSON object");
    }
    assertSafeResourceProperties(input.properties, "Actor properties");
  }
  const updates = { ...(input.properties ?? {}) };
  for (const field of ["name", "x", "y", "direction", "spriteSheetId"]) {
    const value = input[field];
    if (value !== undefined) updates[field] = field === "name" ? validateResourceName(value, "Actor name") : value;
  }
  return withNativeScriptEventIds(mergeResourceObjects(existing, updates));
}
export async function assertExpectedResourceRevision(root, target, expectedRevision) {
  const actualRevision = await resourceRevision(root, target);
  assertLoadedResourceRevision(root, target, actualRevision, expectedRevision);
  return actualRevision;
}
export function assertLoadedResourceRevision(root, target, actualRevision, expectedRevision) {
  if (expectedRevision !== undefined && actualRevision !== expectedRevision) {
    throw new GameStudioProjectError(
      "REVISION_MISMATCH",
      `Resource changed since the expected revision: ${projectRelativePath(root, target)}`,
      target,
    );
  }
}
export function legacyDescriptorScenes(descriptor, resourcePath) {
  const materialize = (resource) => ({
    ...resource,
    id: typeof resource.id === "string" ? resource.id : "",
    name: typeof resource.name === "string" ? resource.name : "",
    resourcePath,
  });
  return (Array.isArray(descriptor.scenes) ? descriptor.scenes : []).filter(isObject).map((scene) => ({
    ...materialize(scene),
    actors: (Array.isArray(scene.actors) ? scene.actors : []).filter(isObject).map(materialize),
    triggers: (Array.isArray(scene.triggers) ? scene.triggers : []).filter(isObject).map(materialize),
  }));
}
export function findLegacyProjectScene(descriptor, resourcePath, sceneId) {
  const scene = legacyDescriptorScenes(descriptor, resourcePath).find((candidate) => candidate.id === sceneId);
  if (!scene) throw new GameStudioProjectError("SCENE_NOT_FOUND", `Scene ${sceneId} disappeared during update`);
  return scene;
}
export function findLegacySceneCollectionResource(descriptor, sceneId, kind, resourceId) {
  const scene = (Array.isArray(descriptor.scenes) ? descriptor.scenes : []).find(
    (candidate) => isObject(candidate) && candidate.id === sceneId,
  );
  if (!isObject(scene))
    throw new GameStudioProjectError("SCENE_NOT_FOUND", `Scene ${sceneId} disappeared during update`);
  const resource = (Array.isArray(scene[kind]) ? scene[kind] : []).find(
    (candidate) => isObject(candidate) && candidate.id === resourceId,
  );
  if (!isObject(resource)) {
    const name = kind === "actors" ? "actor" : "trigger";
    throw new GameStudioProjectError(
      kind === "actors" ? "ACTOR_NOT_FOUND" : "TRIGGER_NOT_FOUND",
      `No ${name} with id ${resourceId} exists in scene ${sceneId}`,
    );
  }
  return resource;
}
export function assertDistributedOwnerIdentity(resource, kind, resourceId, sceneId) {
  if (resource.id !== resourceId) {
    throw new GameStudioProjectError(
      kind === "actor" ? "ACTOR_NOT_FOUND" : "TRIGGER_NOT_FOUND",
      `No ${kind} with id ${resourceId} exists in scene ${sceneId}`,
    );
  }
}
export function rewriteLegacySceneCollection(inventory, sceneId, kind, transform) {
  const scenes = Array.isArray(inventory.descriptor.scenes) ? inventory.descriptor.scenes : [];
  let found = false;
  const rewritten = scenes.map((entry) => {
    if (!isObject(entry) || entry.id !== sceneId) return entry;
    found = true;
    const resources = Array.isArray(entry[kind]) ? entry[kind].filter(isObject) : [];
    return { ...entry, [kind]: transform(resources) };
  });
  if (!found) {
    throw new GameStudioProjectError("SCENE_NOT_FOUND", `Scene ${sceneId} disappeared during update`);
  }
  return { ...inventory.descriptor, scenes: rewritten };
}
function containsReference(value, targetId, keys) {
  if (Array.isArray(value)) return value.some((child) => containsReference(child, targetId, keys));
  if (!isObject(value)) return false;
  for (const [key, child] of Object.entries(value)) {
    if (keys.has(key)) {
      if (child === targetId) return true;
      if (Array.isArray(child) && child.includes(targetId)) return true;
      if (isObject(child) && (child.id === targetId || child.value === targetId)) return true;
    }
    if (containsReference(child, targetId, keys)) return true;
  }
  return false;
}
/** Never rewrite a different authored script just to make deleting a resource succeed. */
export function assertResourceNotReferenced(inventory, kind, targetId, sceneId) {
  if ("structuralReferences" in inventory) {
    const reference = inventory
      .structuralReferences({ type: kind, id: targetId, sceneId })
      .find((candidate) => candidate.owner.resourceId !== targetId);
    if (reference) {
      throw new GameStudioProjectError(
        "RESOURCE_REFERENCED",
        `Cannot delete ${kind} ${targetId}: resource ${reference.owner.resourceId} still references it`,
        reference.owner.resourcePath,
      );
    }
    return;
  }
  const keys =
    kind === "actor"
      ? new Set(["actorId", "actor", "actorIds", "targetActorId"])
      : new Set(["triggerId", "trigger", "triggerIds", "targetTriggerId"]);
  for (const scene of inventory.scenes) {
    const { actors: _actors, triggers: _triggers, ...sceneFields } = scene;
    const resources = [sceneFields, ...scene.actors, ...scene.triggers];
    for (const resource of resources) {
      if (resource.id === targetId) continue;
      if (containsReference(resource, targetId, keys)) {
        throw new GameStudioProjectError(
          "RESOURCE_REFERENCED",
          `Cannot delete ${kind} ${targetId}: resource ${String(resource.id ?? scene.id)} still references it`,
          typeof resource.resourcePath === "string" ? resource.resourcePath : undefined,
        );
      }
    }
  }
}
export async function removeProjectResource(root, candidate) {
  const absolute = path.isAbsolute(candidate) ? candidate : path.resolve(root, candidate);
  const initial = await lstat(absolute);
  if (initial.isSymbolicLink() || !initial.isFile()) {
    throw new GameStudioProjectError(
      "UNSAFE_SYMLINK",
      `Refusing to delete a symbolic link or non-file native project resource: ${absolute}`,
      absolute,
    );
  }
  const safePath = await resolveProjectPath(root, absolute, { mustExist: true, allowRoot: false });
  const confirmed = await lstat(absolute);
  if (confirmed.isSymbolicLink() || !confirmed.isFile() || safePath !== absolute) {
    throw new GameStudioProjectError(
      "UNSAFE_SYMLINK",
      `Native project resource changed while preparing deletion: ${absolute}`,
      absolute,
    );
  }
  await unlink(safePath);
}
export async function inspectActor(projectPath, input, access) {
  if (access) await access.ensureFresh();
  const inventory = access ? undefined : await inventoryProject(projectPath);
  const context = access ?? inventory;
  const scene = findProjectScene(context, input.sceneId);
  const selected = findSceneActor(scene, input.actorId, access);
  const target = path.resolve(context.projectRoot, selected.resourcePath);
  const format = inventory?.format ?? access.projectInspection().format;
  const loaded = await readProjectJsonWithRevision(context.projectRoot, target);
  if (format === "distributed") assertDistributedOwnerIdentity(loaded.json, "actor", input.actorId, scene.id);
  const actor =
    format === "distributed"
      ? loaded.json
      : (() => {
          const currentScene = findLegacyProjectScene(loaded.json, selected.resourcePath, scene.id);
          const { resourcePath: _resourcePath, ...resource } = findSceneActor(currentScene, input.actorId);
          return resource;
        })();
  return {
    projectPath: context.projectPath,
    projectRoot: context.projectRoot,
    sceneId: scene.id,
    resourcePath: selected.resourcePath,
    actor,
    revision: loaded.revision,
  };
}
export async function updateActor(projectPath, input, access) {
  if (access) await access.ensureFresh();
  const inventory = access ? undefined : await inventoryProject(projectPath);
  const context = access ?? inventory;
  const scene = findProjectScene(context, input.sceneId);
  const selected = findSceneActor(scene, input.actorId, access);
  const target = path.resolve(context.projectRoot, selected.resourcePath);
  const format = inventory?.format ?? access.projectInspection().format;
  return withProjectResourceWriteLock(context.projectRoot, target, async () => {
    const loaded = await readProjectJsonWithRevision(context.projectRoot, target);
    assertLoadedResourceRevision(context.projectRoot, target, loaded.revision, input.expectedRevision);
    if (format === "distributed") assertDistributedOwnerIdentity(loaded.json, "actor", input.actorId, scene.id);
    if (format === "legacy" && access && typeof access.strongRefresh === "function") await access.strongRefresh();
    const ownerScene =
      format === "distributed" ? scene : findLegacyProjectScene(loaded.json, selected.resourcePath, scene.id);
    const original =
      format === "distributed"
        ? loaded.json
        : findLegacySceneCollectionResource(loaded.json, scene.id, "actors", input.actorId);
    let actor = mergeActorChanges(original, input);
    if (actor.name !== original.name)
      actor = {
        ...actor,
        symbol: renamedResourceSymbol(
          "actor",
          original,
          actor,
          takenResourceSymbols(await inventoryProject(projectPath, access), input.actorId),
        ),
      };
    const validationContext = format === "legacy" ? (access ?? (await inventoryProject(projectPath))) : context;
    validateActorResource(validationContext, ownerScene, actor, original, {
      explicitlyPatchedValues: explicitlyPatchedNativeScriptValues(input.properties),
      properties: input.properties,
      legacyDescriptor: format === "legacy" ? loaded.json : undefined,
    });
    const updated =
      format === "distributed"
        ? actor
        : rewriteLegacySceneCollection({ descriptor: loaded.json }, scene.id, "actors", (resources) =>
            resources.map((resource) => (resource.id === input.actorId ? actor : resource)),
          );
    await assertExpectedResourceRevision(context.projectRoot, target, loaded.revision);
    await writeProjectJsonAtomic(context.projectRoot, target, updated);
    const revision = await resourceRevision(context.projectRoot, target);
    if (access) await access.noteCommittedPaths([target]);
    return {
      projectPath: context.projectPath,
      projectRoot: context.projectRoot,
      sceneId: scene.id,
      resourcePath: selected.resourcePath,
      actor,
      revision,
    };
  });
}
export async function deleteActor(projectPath, input, access) {
  if (access && typeof access.ensureFresh === "function") await access.ensureFresh();
  const inventory = access ? undefined : await inventoryProject(projectPath);
  const context = access ?? inventory;
  const scene = findProjectScene(context, input.sceneId);
  const actor = findSceneActor(scene, input.actorId, access);
  const target = path.resolve(context.projectRoot, actor.resourcePath);
  return withProjectResourceWriteLock(context.projectRoot, target, async () => {
    const loaded = await readProjectJsonWithRevision(context.projectRoot, target);
    assertLoadedResourceRevision(context.projectRoot, target, loaded.revision, input.expectedRevision);
    if (access) await access.strongRefresh();
    if (access && !access.coverage.complete) {
      throw new GameStudioProjectError(
        "RESOURCE_REFERENCED",
        `Cannot delete actor ${actor.id}: complete reference coverage could not be verified`,
        actor.resourcePath,
      );
    }
    const format = inventory?.format ?? access.projectInspection().format;
    if (format === "legacy") findLegacySceneCollectionResource(loaded.json, scene.id, "actors", input.actorId);
    else assertDistributedOwnerIdentity(loaded.json, "actor", input.actorId, scene.id);
    const references =
      format === "legacy"
        ? { scenes: legacyDescriptorScenes(loaded.json, actor.resourcePath) }
        : (access ?? (await inventoryProject(projectPath)));
    assertResourceNotReferenced(references, "actor", actor.id, scene.id);
    if (format === "distributed") {
      await assertExpectedResourceRevision(context.projectRoot, target, loaded.revision);
      await removeProjectResource(context.projectRoot, target);
    } else {
      const descriptor = rewriteLegacySceneCollection({ descriptor: loaded.json }, scene.id, "actors", (resources) =>
        resources.filter((resource) => resource.id !== actor.id),
      );
      await assertExpectedResourceRevision(context.projectRoot, target, loaded.revision);
      await writeProjectJsonAtomic(context.projectRoot, target, descriptor);
    }
    if (access) await access.noteCommittedPaths([target]);
    return {
      projectPath: context.projectPath,
      projectRoot: context.projectRoot,
      sceneId: scene.id,
      actorId: actor.id,
      resourcePath: actor.resourcePath,
      deleted: true,
    };
  });
}
function actorDefaults(input, id, index, symbol) {
  const script = [];
  if (input.dialogue !== undefined) {
    script.push({
      id: stableId(id, "script", "0", "EVENT_TEXT"),
      command: "EVENT_TEXT",
      args: { text: input.dialogue, avatarId: "" },
      __type: "event",
    });
  }
  return {
    _resourceType: "actor",
    id,
    _index: index,
    symbol,
    prefabId: "",
    name: input.name.trim(),
    coordinateType: "tiles",
    x: input.x ?? 0,
    y: input.y ?? 0,
    frame: 0,
    animate: false,
    spriteSheetId: input.spriteSheetId ?? "",
    paletteId: "",
    direction: input.direction ?? "down",
    moveSpeed: 1,
    animSpeed: 15,
    isPinned: false,
    persistent: false,
    collisionGroup: "",
    collisionExtraFlags: [],
    prefabScriptOverrides: {},
    script,
    startScript: [],
    updateScript: [],
    hit1Script: [],
    hit2Script: [],
    hit3Script: [],
  };
}
export async function createActor(projectPath, input, indexedAccess) {
  validateName(input.name, "Actor name");
  if (input.direction && !["up", "down", "left", "right"].includes(input.direction)) {
    throw new GameStudioProjectError("INVALID_INPUT", "Actor direction must be up, down, left, or right");
  }
  if (input.properties) assertSafeResourceProperties(input.properties, "Actor properties");
  const inventory = await authoringContext(projectPath, indexedAccess, { includeLegacyDescriptor: false });
  const scene = findScene(inventory, input.sceneId, indexedAccess);
  const base = safeSlug(input.name, "actor");
  const owner = path.join(inventory.projectRoot, scene.resourcePath);
  return withProjectResourceWriteLock(inventory.projectRoot, owner, async () => {
    const loaded = await readProjectJsonWithRevision(inventory.projectRoot, owner);
    let target;
    let slug = base;
    let ownerScene;
    let existingActors;
    let existingId;
    let ownerWithActor;
    if (inventory.format === "distributed") {
      if (loaded.json.id !== scene.id)
        throw new GameStudioProjectError("SCENE_NOT_FOUND", `Scene ${scene.id} disappeared during actor creation`);
      const actorsDirectory = path.join(path.dirname(owner), "actors");
      existingActors = await Promise.all(
        (await walkFiles(inventory.projectRoot, actorsDirectory))
          .filter((filename) => filename.endsWith(".gbsres"))
          .map(async (filename) =>
            materializeResource(
              await readJson(inventory.projectRoot, filename),
              toRelative(inventory.projectRoot, filename),
            ),
          ),
      );
      const chosen = await availablePath(inventory.projectRoot, actorsDirectory, base, ".gbsres");
      target = chosen.absolute;
      slug = chosen.slug;
      ownerScene = { ...scene, ...loaded.json, actors: existingActors };
      existingId = (id) =>
        existingActors.some((actor) => actor.id === id) ||
        (indexedAccess
          ? indexedAccess.resource({ type: "actor", id }) !== undefined
          : inventory.actors.some((actor) => actor.id === id));
    } else {
      target = owner;
      const originalScenes = Array.isArray(loaded.json.scenes) ? loaded.json.scenes : [];
      const original = originalScenes.find((value) => isObject(value) && value.id === scene.id);
      if (!isObject(original))
        throw new GameStudioProjectError("SCENE_NOT_FOUND", `Scene ${scene.id} disappeared during actor creation`);
      const originalActors = Array.isArray(original.actors) ? original.actors : [];
      existingActors = originalActors.filter(isObject).map((actor) => materializeResource(actor, scene.resourcePath));
      let suffix = 1;
      while (
        existingActors.some(
          (actor) =>
            safeSlug(actor.name, "actor") === slug ||
            actor.symbol === `actor_${slug}` ||
            (input.id === undefined && actor.id === stableId(scene.id, "actor", slug)),
        )
      )
        slug = `${base}_${++suffix}`;
      ownerScene = { ...scene, ...original, actors: existingActors };
      existingId = (id) =>
        originalScenes.some(
          (value) =>
            isObject(value) &&
            Array.isArray(value.actors) &&
            value.actors.some((actor) => isObject(actor) && actor.id === id),
        );
      ownerWithActor = (actor) => ({
        ...loaded.json,
        scenes: originalScenes.map((value) =>
          value === original ? { ...original, actors: [...originalActors, actor] } : value,
        ),
      });
    }
    const id = input.id ?? stableId(scene.id, "actor", slug);
    if (existingId(id))
      throw new GameStudioProjectError("DUPLICATE_RESOURCE_ID", `An actor with id ${id} already exists`);
    const symbol = uniqueResourceSymbol(
      "actor",
      input.name,
      takenResourceSymbols(await inventoryProject(projectPath, indexedAccess)),
    );
    const actor = withNativeScriptEventIds(
      mergeObjects(actorDefaults(input, id, nextIndex(existingActors), symbol), input.properties ?? {}),
    );
    validateActorResource(indexedAccess ?? inventory, ownerScene, actor, undefined, {
      legacyDescriptor: inventory.format === "legacy" ? loaded.json : undefined,
    });
    if ((await resourceRevision(inventory.projectRoot, owner)) !== loaded.revision) {
      throw new GameStudioProjectError(
        "STALE_RESOURCE",
        "The target scene changed before the requested actor creation",
        owner,
      );
    }
    await writeJsonAtomic(inventory.projectRoot, target, ownerWithActor ? ownerWithActor(actor) : actor);
    await indexedAccess?.noteCommittedPaths([target]);
    return {
      projectPath: inventory.projectPath,
      projectRoot: inventory.projectRoot,
      sceneId: scene.id,
      resourcePath: toRelative(inventory.projectRoot, target),
      actor,
    };
  });
}
