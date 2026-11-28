// What the scene batch's modules share: its error, and the checks and readings of a project's resources its
// operations, its staging and its tools each make.
import { GameStudioProjectError } from "../project/project-error.js";
import { isObject } from "../shared/values.js";
const FORBIDDEN_KEYS = new Set(["__proto__", "prototype", "constructor"]);
export const IMMUTABLE_KEYS = new Set(["id", "_resourceType", "_index", "symbol"]);
const TRIGGER_REFERENCE_KEYS = new Set(["triggerId", "trigger", "triggerIds", "targetTriggerId"]);
export class ProjectTransactionError extends GameStudioProjectError {
  recovery;
  constructor(code, cause, recovery) {
    super(
      code,
      `Native import failed: ${recovery.originalCause.message}. ${recovery.conflictedPaths.length ? "Recovery conflicts require inspection; preserved files were not overwritten." : "Published outputs were rolled back."}`,
    );
    this.recovery = recovery;
    Object.defineProperty(this, "cause", { value: cause });
  }
}
export function stagedBytes(value) {
  return Buffer.isBuffer(value) ? Buffer.from(value) : Buffer.from(`${JSON.stringify(value, null, 2)}\n`, "utf8");
}
export function projectError(code, message) {
  throw new GameStudioProjectError(code, message);
}
export function requiredString(value, label) {
  if (typeof value !== "string" || value.trim().length === 0) {
    projectError("INVALID_INPUT", `${label} must be a non-empty string`);
  }
  return value.trim();
}
export function selectedResourceId(fields, key, label) {
  if (fields[key] !== undefined && fields.id !== undefined && fields[key] !== fields.id) {
    projectError(
      "INVALID_INPUT",
      `${label} is given twice: ${key} ${JSON.stringify(fields[key])} and id ${JSON.stringify(fields.id)}; give one of them`,
    );
  }
  return requiredString(fields[key] ?? fields.id, label);
}
export function assertSafeValue(value, label, forbidImmutable = false) {
  if (Array.isArray(value)) {
    for (const child of value) assertSafeValue(child, label);
    return;
  }
  if (!isObject(value)) return;
  for (const [key, child] of Object.entries(value)) {
    if (FORBIDDEN_KEYS.has(key) || (forbidImmutable && IMMUTABLE_KEYS.has(key))) {
      projectError("INVALID_PROPERTY", `${label} cannot modify reserved property ${key}`);
    }
    assertSafeValue(child, label);
  }
}
export function strippedResource(resource) {
  const cloned = structuredClone(resource);
  delete cloned.resourcePath;
  if ("actors" in resource && "triggers" in resource) {
    delete cloned.actors;
    delete cloned.triggers;
  }
  return cloned;
}
export function sceneResource(overlay) {
  return {
    ...overlay.scene.value,
    id: overlay.scene.id,
    name: typeof overlay.scene.value.name === "string" ? overlay.scene.value.name : "",
    resourcePath: overlay.scene.relativePath,
    actors: [...overlay.actors.values()].map(toProjectResource),
    triggers: [...overlay.triggers.values()].map(toProjectResource),
  };
}
export function toProjectResource(resource) {
  return {
    ...resource.value,
    id: resource.id,
    name: typeof resource.value.name === "string" ? resource.value.name : "",
    resourcePath: resource.relativePath,
  };
}
export function findScene(snapshot, sceneId) {
  const scene = snapshot.scenesById.get(sceneId);
  if (!scene) projectError("SCENE_NOT_FOUND", `No scene with id ${sceneId} exists in this project`);
  return scene;
}
export function collectScriptEvents(value, visit) {
  if (Array.isArray(value)) {
    for (const child of value) collectScriptEvents(child, visit);
    return;
  }
  if (!isObject(value)) return;
  if (typeof value.command === "string") visit(value);
  for (const [key, child] of Object.entries(value)) {
    if (key === "args") continue;
    if (Array.isArray(child) || isObject(child)) collectScriptEvents(child, visit);
  }
}
export function collectEventReferences(value) {
  const references = { scenes: new Set(), actors: new Set(), variables: new Set() };
  collectScriptEvents(value, (event) => {
    if (!isObject(event.args)) return;
    const args = event.args;
    if (event.command === "EVENT_SWITCH_SCENE" && typeof args.sceneId === "string") references.scenes.add(args.sceneId);
    if (typeof args.actorId === "string" && args.actorId !== "$self$" && args.actorId !== "player") {
      references.actors.add(args.actorId);
    }
    if (typeof args.variable === "string") references.variables.add(args.variable);
    collectVariableValues(args, references.variables);
  });
  return references;
}
function collectVariableValues(value, output) {
  if (Array.isArray(value)) {
    for (const child of value) collectVariableValues(child, output);
    return;
  }
  if (!isObject(value)) return;
  if (value.type === "variable" && typeof value.value === "string") output.add(value.value);
  for (const child of Object.values(value)) collectVariableValues(child, output);
}
export function containsStructuralTriggerReference(value, triggerId) {
  if (Array.isArray(value)) {
    return value.some((child) => containsStructuralTriggerReference(child, triggerId));
  }
  if (!isObject(value)) return false;
  for (const [key, child] of Object.entries(value)) {
    if (TRIGGER_REFERENCE_KEYS.has(key)) {
      if (child === triggerId) return true;
      if (Array.isArray(child) && child.includes(triggerId)) return true;
      if (isObject(child) && (child.id === triggerId || child.value === triggerId)) return true;
    }
    if (containsStructuralTriggerReference(child, triggerId)) return true;
  }
  return false;
}
export function assertCompleteDestructiveCoverage(indexedAccess) {
  if (indexedAccess && !indexedAccess.coverage.complete) {
    projectError(
      "RESOURCE_IN_USE",
      "Cannot verify complete semantic reference coverage for a destructive scene transaction",
    );
  }
}
export function allAuthoredOwners(snapshot) {
  const owners = [];
  for (const scene of snapshot.scenesById.values()) {
    owners.push({ sceneId: scene.id, resource: strippedResource(scene), path: scene.resourcePath });
    for (const resource of [...scene.actors, ...scene.triggers]) {
      owners.push({ sceneId: scene.id, resource: strippedResource(resource), path: resource.resourcePath });
    }
  }
  return owners;
}
