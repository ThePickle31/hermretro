// How each operation of a scene batch changes its overlay: the project's resources as the batch leaves them,
// which nothing is written from until every operation applies and the whole is checked.
import path from "node:path";
import {
  resolveProjectPath,
  projectPathExists,
  projectRelativePath,
  nextResourceIndex,
  resourceSlug,
  stableResourceId,
  readProjectJson,
} from "../project/project-files.js";
import { readFile } from "node:fs/promises";
import {
  projectError,
  findScene,
  strippedResource,
  requiredString,
  toProjectResource,
  sceneResource,
  selectedResourceId,
  assertSafeValue,
} from "./scene-batch-common.js";
import { isObject } from "../shared/values.js";
import { isDeepStrictEqual } from "node:util";
import {
  takenResourceSymbols,
  uniqueResourceSymbol,
  validateActorResource,
  renamedResourceSymbol,
  resolveNativeAssetIdentity,
  IMMUTABLE_KEYS as RESOURCE_IMMUTABLE_KEYS,
  reservedPropertyMessage,
} from "./resource-rules.js";
import { createActorResource, mergeActorChanges } from "./actors.js";
import { explicitlyPatchedNativeScriptValues, withNativeScriptEventIds } from "../events/native-script-events.js";
import { createTriggerResource, mergeTriggerChanges, validateTriggerResource } from "./triggers.js";
import { liftTargetEventId, applyScriptEdit, buildSceneTransitionEvent } from "./game-scripts.js";
import { applyVariableUpdate } from "./game-variables.js";
import { applyCollisionEdits } from "./collisions.js";
import { validateNativeSceneUpdate } from "../project/project.js";
async function stageFile(overlay, relativePath, after) {
  const existing = overlay.staged.get(relativePath);
  if (existing) {
    existing.after = after;
    return;
  }
  const absolutePath = path.join(overlay.snapshot.projectRoot, relativePath);
  await resolveProjectPath(overlay.snapshot.projectRoot, absolutePath, { mustExist: false });
  let before = null;
  if (await projectPathExists(overlay.snapshot.projectRoot, absolutePath)) {
    await resolveProjectPath(overlay.snapshot.projectRoot, absolutePath, { mustExist: true });
    before = await readFile(absolutePath);
  }
  overlay.staged.set(relativePath, { relativePath, absolutePath, before, after });
}
export async function markResource(overlay, resource, deleted = false) {
  if (overlay.format === "legacy") {
    if (!overlay.descriptor) projectError("INVALID_RESOURCE", "Legacy transaction is missing its descriptor");
    await stageFile(
      overlay,
      projectRelativePath(overlay.snapshot.projectRoot, overlay.snapshot.projectPath),
      overlay.descriptor,
    );
  } else {
    await stageFile(overlay, resource.relativePath, deleted ? null : resource.value);
  }
}
export async function createOverlay(snapshot, sceneId) {
  const selected = findScene(snapshot, sceneId);
  const inventory = snapshot.inventory;
  const distributed = inventory.format === "distributed";
  let descriptor;
  let sceneValue = strippedResource(selected);
  const actors = new Map();
  const triggers = new Map();
  if (!distributed) {
    descriptor = structuredClone(snapshot.descriptor);
    const scenes = Array.isArray(descriptor.scenes) ? descriptor.scenes : [];
    const original = scenes.find((candidate) => isObject(candidate) && candidate.id === sceneId);
    if (!isObject(original)) projectError("SCENE_NOT_FOUND", `Scene ${sceneId} disappeared from the legacy descriptor`);
    sceneValue = original;
  }
  for (const [resources, destination, collectionKey] of [
    [selected.actors, actors, "actors"],
    [selected.triggers, triggers, "triggers"],
  ]) {
    for (const resource of resources) {
      let value = strippedResource(resource);
      if (!distributed) {
        const collection = sceneValue[collectionKey];
        const original = (Array.isArray(collection) ? collection : []).find(
          (candidate) => isObject(candidate) && candidate.id === resource.id,
        );
        if (!isObject(original))
          projectError("RESOURCE_NOT_FOUND", `Resource ${resource.id} disappeared from the legacy descriptor`);
        value = original;
      }
      destination.set(resource.id, { id: resource.id, relativePath: resource.resourcePath, value });
    }
  }
  return {
    snapshot,
    inventory,
    format: inventory.format,
    scene: { id: selected.id, relativePath: selected.resourcePath, value: sceneValue },
    actors,
    triggers,
    ...(descriptor ? { descriptor } : {}),
    deletedActorIds: new Set(),
    deletedTriggerIds: new Set(),
    deletedVariableIds: new Set(),
    deletedPaths: new Map(),
    staged: new Map(),
  };
}
const OPERATION_SELECTORS = ["sceneId", "actorId", "triggerId", "scriptKey", "eventId", "branchPath"];
function assertOneSelection(forms) {
  for (const key of OPERATION_SELECTORS) {
    const [first, ...others] = forms.filter((form) => form[key] !== undefined);
    if (others.some((form) => !isDeepStrictEqual(form[key], first[key])))
      projectError(
        "INVALID_INPUT",
        `The operation names its ${key} more than once with different values (in input, target or beside them); give it once`,
      );
  }
}
function operationFields(operation) {
  const { type: _type, clientId: _clientId, input = {}, ...rest } = operation;
  if (!isObject(input)) projectError("INVALID_INPUT", "Operation input must be a JSON object");
  for (const target of [rest.target, input.target]) {
    if (target !== undefined && !isObject(target))
      projectError("INVALID_INPUT", "Operation target must be a JSON object");
  }
  assertOneSelection([rest, input, rest.target ?? {}, input.target ?? {}]);
  const target =
    rest.target === undefined && input.target === undefined ? {} : { target: { ...rest.target, ...input.target } };
  return { ...rest, ...input, ...target };
}
function normalizeOperationType(type) {
  const raw = requiredString(type, "Operation type");
  const aliases = {
    actor_create: "actor.create",
    actor_update: "actor.update",
    actor_delete: "actor.delete",
    trigger_create: "trigger.create",
    trigger_update: "trigger.update",
    trigger_delete: "trigger.delete",
    script_edit: "event.edit",
    "script.edit": "event.edit",
    event_edit: "event.edit",
    collision_edit: "collision.edit",
    variable_update: "variable.update",
    scene_transition: "scene.transition",
    scene_update: "scene.update",
  };
  return aliases[raw] ?? raw;
}
function nextOverlayIndex(resources) {
  return nextResourceIndex([...resources.values()].map(toProjectResource));
}
async function chooseResourcePath(overlay, kind, name) {
  const base = resourceSlug(name, kind === "actors" ? "actor" : "trigger");
  const folder = path.join(path.dirname(overlay.scene.relativePath), kind);
  for (let index = 1; index <= 10_000; index++) {
    const slug = index === 1 ? base : `${base}_${index}`;
    const relativePath = path.join(folder, `${slug}.gbsres`).split(path.sep).join("/");
    const staged = overlay.staged.get(relativePath);
    if (staged?.after === null) continue;
    if (
      staged ||
      (await projectPathExists(overlay.snapshot.projectRoot, path.join(overlay.snapshot.projectRoot, relativePath)))
    )
      continue;
    return { relativePath, slug };
  }
  projectError("RESOURCE_NAME_EXHAUSTED", `Could not choose a unique ${kind} resource path for ${base}`);
}
function assertKnownScene(input, sceneId) {
  if (input.sceneId !== undefined && input.sceneId !== sceneId) {
    projectError("INVALID_INPUT", `Operation scene ${String(input.sceneId)} does not match batch scene ${sceneId}`);
  }
}
function pushLegacyResource(overlay, kind, value) {
  if (overlay.format !== "legacy") return;
  const collection = overlay.scene.value[kind];
  if (!Array.isArray(collection)) {
    overlay.scene.value[kind] = [value];
  } else {
    collection.push(value);
  }
}
function replaceLegacyResource(overlay, kind, resourceId, replacement) {
  if (overlay.format !== "legacy") return;
  const collection = overlay.scene.value[kind];
  if (!Array.isArray(collection)) projectError("INVALID_RESOURCE", `Legacy scene has an invalid ${kind} collection`);
  const index = collection.findIndex((candidate) => isObject(candidate) && candidate.id === resourceId);
  if (index < 0) projectError("RESOURCE_NOT_FOUND", `Legacy ${kind} resource ${resourceId} disappeared`);
  if (replacement) collection[index] = replacement;
  else collection.splice(index, 1);
}
function assertUniqueResourceId(overlay, id, replacing) {
  const existing =
    !replacing &&
    (overlay.snapshot.actorsById.has(id) ||
      overlay.snapshot.triggersById.has(id) ||
      overlay.snapshot.scenesById.has(id));
  if (existing || overlay.actors.has(id) || overlay.triggers.has(id)) {
    projectError("DUPLICATE_RESOURCE_ID", `A resource with id ${id} already exists`);
  }
}
function overlaySymbols(overlay, exceptId) {
  const otherScenes = [...overlay.snapshot.scenesById.values()].filter((scene) => scene.id !== overlay.scene.id);
  return takenResourceSymbols(
    {
      scenes: [...otherScenes, sceneResource(overlay)],
      scripts: overlay.inventory.scripts,
      assets: overlay.inventory.assets,
    },
    exceptId,
  );
}
async function chooseCreatedResource(overlay, kind, name, fields) {
  const singular = kind === "actors" ? "actor" : "trigger";
  const requestedId =
    fields.id === undefined
      ? undefined
      : requiredString(fields.id, `${singular[0].toUpperCase()}${singular.slice(1)} id`);
  const deleted = kind === "actors" ? overlay.deletedActorIds : overlay.deletedTriggerIds;
  const replacing = requestedId !== undefined && deleted.has(requestedId);
  const chosen = replacing
    ? { relativePath: overlay.deletedPaths.get(requestedId) }
    : overlay.format === "distributed"
      ? await chooseResourcePath(overlay, kind, name)
      : { relativePath: overlay.scene.relativePath, slug: resourceSlug(name, singular) };
  const id = requestedId ?? stableResourceId(overlay.scene.id, singular, chosen.slug);
  assertUniqueResourceId(overlay, id, replacing);
  deleted.delete(id);
  return { id, relativePath: chosen.relativePath };
}
async function applyActorOperation(overlay, type, fields) {
  assertKnownScene(fields, overlay.scene.id);
  if (type === "actor.create") {
    const name = requiredString(fields.name, "Actor name");
    const chosen = await chooseCreatedResource(overlay, "actors", name, fields);
    const id = chosen.id;
    const input = { ...fields, sceneId: overlay.scene.id, name };
    const created = createActorResource(
      input,
      id,
      nextOverlayIndex(overlay.actors),
      uniqueResourceSymbol("actor", name, overlaySymbols(overlay)),
    );
    const value =
      fields.properties === undefined
        ? created
        : mergeActorChanges(created, { sceneId: overlay.scene.id, actorId: id, properties: fields.properties });
    validateActorResource(overlay.inventory, sceneResource(overlay), value, undefined, overlayScriptProject(overlay));
    const resource = { id, relativePath: chosen.relativePath, value };
    overlay.actors.set(id, resource);
    pushLegacyResource(overlay, "actors", value);
    await markResource(overlay, resource);
    return { resourceId: id, resourcePath: chosen.relativePath };
  }
  const actorId = selectedResourceId(fields, "actorId", "Actor id");
  const resource = overlay.actors.get(actorId);
  if (!resource) projectError("ACTOR_NOT_FOUND", `No actor with id ${actorId} exists in scene ${overlay.scene.id}`);
  if (type === "actor.delete") {
    overlay.actors.delete(actorId);
    overlay.deletedActorIds.add(actorId);
    overlay.deletedPaths.set(actorId, resource.relativePath);
    replaceLegacyResource(overlay, "actors", actorId);
    await markResource(overlay, resource, true);
    return { resourceId: actorId, resourcePath: resource.relativePath };
  }
  let merged = mergeActorChanges(resource.value, { ...fields, sceneId: overlay.scene.id, actorId });
  if (merged.name !== resource.value.name)
    merged = {
      ...merged,
      symbol: renamedResourceSymbol("actor", resource.value, merged, overlaySymbols(overlay, actorId)),
    };
  validateActorResource(overlay.inventory, sceneResource(overlay), merged, resource.value, {
    ...overlayScriptProject(overlay),
    explicitlyPatchedValues: explicitlyPatchedNativeScriptValues(
      isObject(fields.properties) ? fields.properties : undefined,
    ),
    properties: isObject(fields.properties) ? fields.properties : undefined,
  });
  resource.value = merged;
  replaceLegacyResource(overlay, "actors", actorId, merged);
  await markResource(overlay, resource);
  return { resourceId: actorId, resourcePath: resource.relativePath };
}
async function applyTriggerOperation(overlay, type, fields) {
  assertKnownScene(fields, overlay.scene.id);
  if (type === "trigger.create") {
    const name = requiredString(fields.name, "Trigger name");
    const chosen = await chooseCreatedResource(overlay, "triggers", name, fields);
    const id = chosen.id;
    const input = { ...fields, sceneId: overlay.scene.id, name };
    const created = createTriggerResource(
      input,
      id,
      nextOverlayIndex(overlay.triggers),
      uniqueResourceSymbol("trigger", name, overlaySymbols(overlay)),
    );
    const value =
      fields.properties === undefined
        ? created
        : mergeTriggerChanges(created, { sceneId: overlay.scene.id, triggerId: id, properties: fields.properties });
    validateTriggerResource(sceneResource(overlay), value, undefined, overlayScriptProject(overlay));
    const resource = { id, relativePath: chosen.relativePath, value };
    overlay.triggers.set(id, resource);
    pushLegacyResource(overlay, "triggers", value);
    await markResource(overlay, resource);
    return { resourceId: id, resourcePath: chosen.relativePath };
  }
  const triggerId = selectedResourceId(fields, "triggerId", "Trigger id");
  const resource = overlay.triggers.get(triggerId);
  if (!resource)
    projectError("TRIGGER_NOT_FOUND", `No trigger with id ${triggerId} exists in scene ${overlay.scene.id}`);
  if (type === "trigger.delete") {
    overlay.triggers.delete(triggerId);
    overlay.deletedTriggerIds.add(triggerId);
    overlay.deletedPaths.set(triggerId, resource.relativePath);
    replaceLegacyResource(overlay, "triggers", triggerId);
    await markResource(overlay, resource, true);
    return { resourceId: triggerId, resourcePath: resource.relativePath };
  }
  let merged = mergeTriggerChanges(resource.value, { ...fields, sceneId: overlay.scene.id, triggerId });
  if (merged.name !== resource.value.name)
    merged = {
      ...merged,
      symbol: renamedResourceSymbol("trigger", resource.value, merged, overlaySymbols(overlay, triggerId)),
    };
  validateTriggerResource(sceneResource(overlay), merged, resource.value, {
    ...overlayScriptProject(overlay),
    explicitlyPatchedValues: explicitlyPatchedNativeScriptValues(
      isObject(fields.properties) ? fields.properties : undefined,
    ),
  });
  resource.value = merged;
  replaceLegacyResource(overlay, "triggers", triggerId, merged);
  await markResource(overlay, resource);
  return { resourceId: triggerId, resourcePath: resource.relativePath };
}
function resolveScriptOwner(overlay, fields) {
  const target = isObject(fields.target) ? fields.target : fields;
  assertKnownScene(target, overlay.scene.id);
  if (target.actorId && target.triggerId)
    projectError("INVALID_INPUT", "Specify either actorId or triggerId, not both");
  if (target.actorId !== undefined) {
    const actorId = requiredString(target.actorId, "Actor id");
    const actor = overlay.actors.get(actorId);
    if (!actor) projectError("ACTOR_NOT_FOUND", `No actor with id ${actorId} exists in scene ${overlay.scene.id}`);
    return { owner: actor, target };
  }
  if (target.triggerId !== undefined) {
    const triggerId = requiredString(target.triggerId, "Trigger id");
    const trigger = overlay.triggers.get(triggerId);
    if (!trigger)
      projectError("TRIGGER_NOT_FOUND", `No trigger with id ${triggerId} exists in scene ${overlay.scene.id}`);
    return { owner: trigger, target };
  }
  return { owner: overlay.scene, target };
}
// What the script checks need to know about the project a batch edits.
export function overlayScriptProject(overlay) {
  return {
    projectRoot: overlay.inventory.projectRoot,
    legacyDescriptor: overlay.format === "legacy" ? overlay.descriptor : undefined,
  };
}
async function applyEventOperation(overlay, operation) {
  const fields = liftTargetEventId(operation);
  const { owner, target } = resolveScriptOwner(overlay, fields);
  const input = { ...fields, ...target, target: { ...target, sceneId: overlay.scene.id } };
  const edited = applyScriptEdit(owner.value, input, overlayScriptProject(overlay));
  owner.value = edited.resource;
  if (owner.id === overlay.scene.id) {
    if (overlay.format === "legacy" && overlay.descriptor) {
      const scenes = Array.isArray(overlay.descriptor.scenes) ? overlay.descriptor.scenes : [];
      const index = scenes.findIndex((scene) => isObject(scene) && scene.id === overlay.scene.id);
      if (index < 0) projectError("SCENE_NOT_FOUND", `Legacy scene ${overlay.scene.id} disappeared`);
      scenes[index] = edited.resource;
      overlay.scene.value = edited.resource;
    }
  } else {
    replaceLegacyResource(overlay, overlay.actors.has(owner.id) ? "actors" : "triggers", owner.id, edited.resource);
  }
  await markResource(overlay, owner);
  return {
    resourceId: owner.id,
    resourcePath: owner.relativePath,
    ...(typeof edited.event.id === "string" ? { eventId: edited.event.id } : {}),
  };
}
async function applyTransitionOperation(overlay, fields) {
  const destinationId = requiredString(fields.destinationSceneId, "Destination scene id");
  const destination = overlay.snapshot.scenesById.get(destinationId);
  if (!destination) projectError("SCENE_NOT_FOUND", `No destination scene with id ${destinationId} exists`);
  const event = buildSceneTransitionEvent(fields, destination);
  return applyEventOperation(overlay, { ...fields, action: "insert", event });
}
async function loadVariablesResource(overlay) {
  if (overlay.variables) return overlay.variables;
  if (overlay.format === "legacy") {
    if (!overlay.descriptor || !Array.isArray(overlay.descriptor.variables)) {
      projectError(
        "UNSUPPORTED_PROJECT_FORMAT",
        "This legacy project does not contain a verified native variables collection",
      );
    }
    overlay.variables = {
      id: "variables",
      relativePath: overlay.scene.relativePath,
      value: {
        variables: overlay.descriptor.variables,
        constants: Array.isArray(overlay.descriptor.constants) ? overlay.descriptor.constants : [],
      },
    };
    return overlay.variables;
  }
  const relativePath = "project/variables.gbsres";
  const absolutePath = path.join(overlay.snapshot.projectRoot, relativePath);
  const value = (await projectPathExists(overlay.snapshot.projectRoot, absolutePath))
    ? await readProjectJson(overlay.snapshot.projectRoot, absolutePath)
    : { _resourceType: "variables", variables: [], constants: [] };
  overlay.variables = { id: "variables", relativePath, value };
  return overlay.variables;
}
async function applyVariableOperation(overlay, type, fields) {
  const resource = await loadVariablesResource(overlay);
  const action = type === "variable.delete" ? "delete" : type === "variable.upsert" ? "upsert" : fields.action;
  if (action !== "delete" && action !== "upsert")
    projectError("INVALID_INPUT", "Variable action must be upsert or delete");
  const input = { ...fields, action };
  const edited = applyVariableUpdate(resource.value, input);
  resource.value = edited.resource;
  if (overlay.format === "legacy" && overlay.descriptor) {
    overlay.descriptor.variables = edited.resource.variables;
    if (Array.isArray(overlay.descriptor.constants)) overlay.descriptor.constants = edited.resource.constants;
  }
  if (action === "delete" && typeof edited.variable.id === "string") overlay.deletedVariableIds.add(edited.variable.id);
  await markResource(overlay, resource);
  return {
    resourceId: typeof edited.variable.id === "string" ? edited.variable.id : undefined,
    resourcePath: resource.relativePath,
  };
}
async function applyCollisionOperation(overlay, fields) {
  assertKnownScene(fields, overlay.scene.id);
  const edited = applyCollisionEdits(overlay.scene.value, { ...fields, sceneId: overlay.scene.id });
  if (overlay.format === "legacy" && overlay.descriptor) {
    const scenes = Array.isArray(overlay.descriptor.scenes) ? overlay.descriptor.scenes : [];
    const index = scenes.findIndex((scene) => isObject(scene) && scene.id === overlay.scene.id);
    if (index < 0) projectError("SCENE_NOT_FOUND", `Legacy scene ${overlay.scene.id} disappeared`);
    scenes[index] = edited.scene;
  }
  overlay.scene.value = edited.scene;
  await markResource(overlay, overlay.scene);
  return { resourceId: overlay.scene.id, resourcePath: overlay.scene.relativePath, changed: edited.changed };
}
async function applySceneUpdateOperation(overlay, fields) {
  assertKnownScene(fields, overlay.scene.id);
  const { sceneId: _sceneId, properties, ...typed } = fields;
  if (properties !== undefined && !isObject(properties))
    projectError("INVALID_INPUT", "Scene properties must be a JSON object");
  assertSafeValue(properties, "Scene properties", true);
  assertSafeValue(typed, "Scene updates", true);
  const updates = { ...(isObject(properties) ? properties : {}), ...typed };
  const updated = withNativeScriptEventIds({ ...overlay.scene.value, ...updates });
  validateNativeSceneUpdate(
    overlay.scene.value,
    updated,
    updates,
    (id) => resolveNativeAssetIdentity(overlay.inventory, id)?.type === "background",
    overlayScriptProject(overlay),
  );
  if (overlay.format === "legacy" && overlay.descriptor) {
    const scenes = Array.isArray(overlay.descriptor.scenes) ? overlay.descriptor.scenes : [];
    const index = scenes.findIndex((scene) => isObject(scene) && scene.id === overlay.scene.id);
    if (index < 0) projectError("SCENE_NOT_FOUND", `Legacy scene ${overlay.scene.id} disappeared`);
    scenes[index] = updated;
  }
  overlay.scene.value = updated;
  await markResource(overlay, overlay.scene);
  return { resourceId: overlay.scene.id, resourcePath: overlay.scene.relativePath };
}
export async function applyOperation(overlay, operation, index) {
  if (!isObject(operation)) projectError("INVALID_INPUT", `Operation ${index} must be an object`);
  const type = normalizeOperationType(operation.type);
  const fields = operationFields(operation);
  assertSafeValue(fields, `Operation ${index}`);
  for (const key of RESOURCE_IMMUTABLE_KEYS) {
    if (key !== "id" && fields[key] !== undefined && !(key === "symbol" && type.startsWith("variable.")))
      projectError("INVALID_PROPERTY", reservedPropertyMessage(`Operation ${index}`, key));
  }
  let result;
  switch (type) {
    case "actor.create":
    case "actor.update":
    case "actor.delete":
      result = await applyActorOperation(overlay, type, fields);
      break;
    case "trigger.create":
    case "trigger.update":
    case "trigger.delete":
      result = await applyTriggerOperation(overlay, type, fields);
      break;
    case "event.edit":
      result = await applyEventOperation(overlay, fields);
      break;
    case "scene.transition":
      result = await applyTransitionOperation(overlay, fields);
      break;
    case "collision.edit":
      result = await applyCollisionOperation(overlay, fields);
      break;
    case "variable.upsert":
    case "variable.delete":
    case "variable.update":
      result = await applyVariableOperation(overlay, type, fields);
      break;
    case "scene.update":
      result = await applySceneUpdateOperation(overlay, fields);
      break;
    default:
      projectError("INVALID_BATCH_OPERATION", `Unsupported scene batch operation ${type}`);
  }
  return {
    index,
    type,
    ...(operation.clientId !== undefined ? { clientId: requiredString(operation.clientId, "Client id") } : {}),
    ...result,
  };
}
