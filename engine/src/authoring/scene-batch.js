import { rmdir } from "node:fs/promises";
import path from "node:path";
import { readProjectJsonWithRevision } from "../project/project-files.js";
import { PROJECT_REVISION_ALGORITHM } from "../project/project-access.js";
import { loadProjectSnapshot, projectRevision } from "../project/project-snapshot.js";
import { discoverProject } from "../project/project.js";
import { validateTriggerResource } from "./triggers.js";
import { findInvalidNativeScriptEvent } from "../events/native-script-events.js";
import { isObject } from "../shared/values.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { validateActorResource } from "./resource-rules.js";
import {
  stagedBytes,
  projectError,
  requiredString,
  strippedResource,
  sceneResource,
  toProjectResource,
  findScene,
  collectScriptEvents,
  collectEventReferences,
  containsStructuralTriggerReference,
  assertCompleteDestructiveCoverage,
  allAuthoredOwners,
} from "./scene-batch-common.js";
import { markResource, createOverlay, overlayScriptProject, applyOperation } from "./scene-batch-operations.js";
import { commitStagedFiles, addPreparedFile, withPreparedAssets } from "./scene-batch-staging.js";
import { withProjectWriteLock } from "../project/project-locks.js";
const MAX_BATCH_OPERATIONS = 100;
const MAX_INSPECTION_RESOURCES = 100;
const MAX_INSPECTION_EVENTS = 250;
const MAX_REFERENCE_SAMPLES = 10;
const projectMutationQueues = new Map();
function assertIndexedProjectAccess(projectPath, indexedAccess) {
  if (!indexedAccess) return;
  const requestedPath = path.resolve(projectPath);
  if (requestedPath !== indexedAccess.projectPath && requestedPath !== indexedAccess.projectRoot) {
    projectError("STALE_PROJECT", "Indexed project access does not belong to the requested native game project");
  }
  if (indexedAccess.revisionAlgorithm !== PROJECT_REVISION_ALGORITHM) {
    projectError("STALE_PROJECT", "Indexed project access uses an obsolete project revision algorithm");
  }
}
function boundedLimit(value, fallback, maximum, label) {
  if (value === undefined) return fallback;
  if (!Number.isInteger(value) || typeof value !== "number" || value < 0 || value > maximum) {
    projectError("INVALID_INPUT", `${label} must be an integer between 0 and ${maximum}`);
  }
  return value;
}
/** Keep local project operations ordered; authored writes also exclude other plugin processes. */
export async function withProjectMutation(projectRoot, action, options = {}) {
  const previous = projectMutationQueues.get(projectRoot) ?? Promise.resolve();
  let release;
  const pending = new Promise((resolve) => {
    release = resolve;
  });
  const tail = previous.catch(() => undefined).then(() => pending);
  projectMutationQueues.set(projectRoot, tail);
  await previous.catch(() => undefined);
  try {
    // The authored project gate must be outside per-resource gates (and uses a distinct lock namespace).
    // Artifact compilation and browser state retain local ordering without blocking other authoring processes.
    return options.authoredWrite === false ? await action() : await withProjectWriteLock(projectRoot, action);
  } finally {
    release();
    if (projectMutationQueues.get(projectRoot) === tail) projectMutationQueues.delete(projectRoot);
  }
}
function assertExpectedRevision(snapshot, expectedRevision) {
  if (expectedRevision !== undefined && expectedRevision !== snapshot.revision) {
    projectError(
      "STALE_PROJECT_REVISION",
      `Expected project revision ${expectedRevision}, but the current revision is ${snapshot.revision}`,
    );
  }
}
function compactResource(resource, includeScripts, remaining) {
  const result = structuredClone(resource);
  for (const [key, value] of Object.entries(result)) {
    if (!(key === "script" || /^[A-Za-z][A-Za-z0-9]*Script$/.test(key)) || !Array.isArray(value)) continue;
    if (!includeScripts) {
      delete result[key];
      continue;
    }
    let events = 0;
    collectScriptEvents(value, () => {
      events++;
    });
    if (events > remaining.value) {
      result[key] = [];
      remaining.truncated = true;
    } else {
      remaining.value -= events;
    }
  }
  return result;
}
export async function inspectScene(projectPath, input, indexedAccess) {
  assertIndexedProjectAccess(projectPath, indexedAccess);
  const sceneId = requiredString(input.sceneId, "Scene id");
  const maxActors = boundedLimit(input.maxActors, 25, MAX_INSPECTION_RESOURCES, "maxActors");
  const maxTriggers = boundedLimit(input.maxTriggers, 25, MAX_INSPECTION_RESOURCES, "maxTriggers");
  const maxEvents = boundedLimit(input.maxEvents, 50, MAX_INSPECTION_EVENTS, "maxEvents");
  let projectRoot;
  let selectedProjectPath;
  let revision;
  let selected;
  if (indexedAccess) {
    await indexedAccess.ensureFresh();
    const indexedScene = indexedAccess.scene(sceneId);
    if (!indexedScene) projectError("SCENE_NOT_FOUND", `No scene with id ${sceneId} exists in this project`);
    projectRoot = indexedAccess.projectRoot;
    selectedProjectPath = indexedAccess.projectPath;
    revision = indexedAccess.revision;
    selected = indexedScene;
  } else {
    const snapshot = await loadProjectSnapshot(projectPath);
    projectRoot = snapshot.projectRoot;
    selectedProjectPath = snapshot.projectPath;
    revision = snapshot.revision;
    selected = findScene(snapshot, sceneId);
  }
  const format =
    path.resolve(projectRoot, selected.resourcePath) === path.resolve(selectedProjectPath) ? "legacy" : "distributed";
  const loaded = await readProjectJsonWithRevision(projectRoot, selected.resourcePath);
  const nativeScene =
    format === "legacy"
      ? Array.isArray(loaded.json.scenes)
        ? loaded.json.scenes.find((value) => isObject(value) && value.id === sceneId)
        : undefined
      : loaded.json;
  if (!isObject(nativeScene) || nativeScene.id !== sceneId) {
    projectError("SCENE_NOT_FOUND", `Scene ${sceneId} changed or disappeared from its native resource`);
  }
  const normalizeNative = (resource) => {
    const { resourcePath: _resourcePath, ...value } = resource;
    return {
      ...value,
      id: typeof resource.id === "string" ? resource.id : "",
      name: typeof resource.name === "string" ? resource.name : "",
    };
  };
  const { actors: _sceneActors, triggers: _sceneTriggers, ...sceneData } = normalizeNative(nativeScene);
  const actors =
    format === "legacy"
      ? Array.isArray(nativeScene.actors)
        ? nativeScene.actors.filter(isObject).map(normalizeNative)
        : []
      : selected.actors.map(strippedResource);
  const triggers =
    format === "legacy"
      ? Array.isArray(nativeScene.triggers)
        ? nativeScene.triggers.filter(isObject).map(normalizeNative)
        : []
      : selected.triggers.map(strippedResource);
  let eventCount = 0;
  for (const resource of [sceneData, ...actors, ...triggers]) {
    collectScriptEvents(resource, () => {
      eventCount++;
    });
  }
  const remaining = { value: maxEvents, truncated: false };
  return {
    projectPath: selectedProjectPath,
    projectRoot,
    revision,
    revisionAlgorithm: PROJECT_REVISION_ALGORITHM,
    sceneRevision: loaded.revision,
    scene: compactResource(sceneData, input.includeScripts ?? false, remaining),
    actors: actors.slice(0, maxActors).map((actor) => compactResource(actor, input.includeScripts ?? false, remaining)),
    triggers: triggers
      .slice(0, maxTriggers)
      .map((trigger) => compactResource(trigger, input.includeScripts ?? false, remaining)),
    counts: { actors: actors.length, triggers: triggers.length, events: eventCount },
    truncated: {
      actors: actors.length > maxActors,
      triggers: triggers.length > maxTriggers,
      events: remaining.truncated,
    },
  };
}
function validateFinalGraph(overlay, indexedAccess) {
  const selected = sceneResource(overlay);
  const originalScene = overlay.snapshot.scenesById.get(overlay.scene.id);
  const project = overlayScriptProject(overlay);
  const invalidScene = findInvalidNativeScriptEvent(overlay.scene.value, originalScene, project);
  if (invalidScene) projectError("INVALID_EVENT", invalidScene.message);
  for (const actor of overlay.actors.values()) {
    const original = originalScene?.actors.find((candidate) => candidate.id === actor.id);
    validateActorResource(overlay.inventory, selected, actor.value, original, project);
  }
  for (const trigger of overlay.triggers.values()) {
    const original = originalScene?.triggers.find((candidate) => candidate.id === trigger.id);
    validateTriggerResource(selected, trigger.value, original, project);
  }
  const deletedResources =
    overlay.deletedActorIds.size > 0 || overlay.deletedTriggerIds.size > 0 || overlay.deletedVariableIds.size > 0;
  if (deletedResources) assertCompleteDestructiveCoverage(indexedAccess);
  const owners =
    deletedResources && !indexedAccess
      ? allAuthoredOwners(overlay.snapshot).filter((owner) => owner.sceneId !== overlay.scene.id)
      : [];
  if (deletedResources && indexedAccess) {
    // The index proves the on-disk owners, not this proposed overlay. A new or
    // changed surviving owner can introduce helper-hidden dependencies even
    // when none existed before. Without overlay extraction, refuse that mixed
    // transaction. Pure owner removal still removes its hidden references.
    const unchangedOwner = (next, previous) =>
      previous !== undefined && JSON.stringify(strippedResource(next)) === JSON.stringify(strippedResource(previous));
    const originalActors = new Map(originalScene?.actors.map((owner) => [owner.id, owner]));
    const originalTriggers = new Map(originalScene?.triggers.map((owner) => [owner.id, owner]));
    if (
      !unchangedOwner(selected, originalScene) ||
      [...overlay.actors.values()].some(
        (owner) => !unchangedOwner(toProjectResource(owner), originalActors.get(owner.id)),
      ) ||
      [...overlay.triggers.values()].some(
        (owner) => !unchangedOwner(toProjectResource(owner), originalTriggers.get(owner.id)),
      )
    ) {
      projectError(
        "RESOURCE_IN_USE",
        "Cannot verify new dependencies when a destructive scene transaction also creates or changes a surviving owner",
      );
    }
    const retainedReference = (reference) => {
      if (reference.owner.sceneId !== overlay.scene.id) return true;
      if (!reference.reviewedContract) return false;
      // The final authored-argument scan cannot recover a hidden helper effect.
      // Retain it conservatively while its owner survives this transaction.
      if (reference.owner.resourceType === "actor") return overlay.actors.has(reference.owner.resourceId);
      if (reference.owner.resourceType === "trigger") return overlay.triggers.has(reference.owner.resourceId);
      return true;
    };
    for (const actorId of overlay.deletedActorIds) {
      const reference = indexedAccess.structuralReferences({ type: "actor", id: actorId }).find(retainedReference);
      if (reference) {
        projectError("RESOURCE_IN_USE", `Actor ${actorId} is still referenced by ${reference.resourcePath}`);
      }
    }
    for (const triggerId of overlay.deletedTriggerIds) {
      const reference = indexedAccess
        .structuralReferences({
          type: "trigger",
          id: triggerId,
          sceneId: overlay.scene.id,
        })
        .find(retainedReference);
      if (reference) {
        projectError("RESOURCE_IN_USE", `Trigger ${triggerId} is still referenced by ${reference.resourcePath}`);
      }
    }
    for (const variableId of overlay.deletedVariableIds) {
      const reference = indexedAccess
        .structuralReferences({ type: "variable", id: variableId })
        .find(retainedReference);
      if (reference) {
        projectError("RESOURCE_IN_USE", `Variable ${variableId} is still referenced by ${reference.resourcePath}`);
      }
    }
  }
  for (const resource of [overlay.scene, ...overlay.actors.values(), ...overlay.triggers.values()]) {
    owners.push({ sceneId: overlay.scene.id, resource: resource.value, path: resource.relativePath });
  }
  for (const owner of owners) {
    const references = collectEventReferences(owner.resource);
    for (const actorId of overlay.deletedActorIds) {
      if (references.actors.has(actorId))
        projectError("RESOURCE_IN_USE", `Actor ${actorId} is still referenced by ${owner.path}`);
    }
    for (const triggerId of overlay.deletedTriggerIds) {
      if (containsStructuralTriggerReference(owner.resource, triggerId)) {
        projectError("RESOURCE_IN_USE", `Trigger ${triggerId} is still referenced by ${owner.path}`);
      }
    }
    for (const variableId of overlay.deletedVariableIds) {
      if (references.variables.has(variableId))
        projectError("RESOURCE_IN_USE", `Variable ${variableId} is still referenced by ${owner.path}`);
    }
    if (owner.sceneId === overlay.scene.id) {
      for (const sceneId of references.scenes) {
        if (!overlay.snapshot.scenesById.has(sceneId))
          projectError("SCENE_NOT_FOUND", `Script ${owner.path} references missing scene ${sceneId}`);
      }
    }
  }
}
/** Internal native-authoring adapter; callers own format-specific validation, not a public file-write API. */
export async function applyPreparedProjectTransaction(projectPath, input, prepare, indexedAccess) {
  assertIndexedProjectAccess(projectPath, indexedAccess);
  const expectedRevision = requiredString(input.expectedRevision, "Expected project revision");
  const initial = indexedAccess ? undefined : await discoverProject(projectPath);
  return withProjectMutation(indexedAccess?.projectRoot ?? initial.projectRoot, async () => {
    if (indexedAccess) await indexedAccess.strongRefresh();
    const snapshot = indexedAccess ? await indexedAccess.snapshot() : await loadProjectSnapshot(initial.projectPath);
    if (snapshot.inventory.format !== "distributed") {
      projectError(
        "UNSUPPORTED_PROJECT_FORMAT",
        "Prepared native authoring transactions require a distributed native game project",
      );
    }
    assertExpectedRevision(snapshot, expectedRevision);
    const preparedSemanticGeneration = indexedAccess?.semanticGeneration;
    const prepared = await prepare(snapshot);
    if (!Array.isArray(prepared.files)) projectError("INVALID_INPUT", "A prepared transaction requires a file array");
    const staged = new Map();
    const identities = new Set();
    for (const file of prepared.files) await addPreparedFile(snapshot, staged, identities, file);
    let operationResults;
    let verifySemanticFreshness = false;
    if (prepared.sceneBatch !== undefined) {
      const { sceneId, operations, newAssets = [] } = prepared.sceneBatch;
      if (!Array.isArray(operations) || operations.length > MAX_BATCH_OPERATIONS || !Array.isArray(newAssets)) {
        projectError("INVALID_INPUT", `Prepared scene operations must contain at most ${MAX_BATCH_OPERATIONS} entries`);
      }
      const augmented = withPreparedAssets(snapshot, newAssets, staged);
      const overlay = await createOverlay(augmented, requiredString(sceneId, "Scene id"));
      operationResults = [];
      for (let index = 0; index < operations.length; index++) {
        operationResults.push(await applyOperation(overlay, operations[index], index));
      }
      validateFinalGraph(overlay, indexedAccess);
      verifySemanticFreshness =
        overlay.deletedActorIds.size > 0 || overlay.deletedTriggerIds.size > 0 || overlay.deletedVariableIds.size > 0;
      for (const file of overlay.staged.values()) await addPreparedFile(snapshot, staged, identities, file);
    }
    const changed = [...staged.values()].filter((file) =>
      file.after === null ? file.before !== null : !file.before?.equals(stagedBytes(file.after)),
    );
    // Even an empty/no-op plan and a dry run must finish against current before images.
    await commitStagedFiles(
      snapshot,
      staged,
      indexedAccess,
      verifySemanticFreshness,
      input.dryRun === true,
      preparedSemanticGeneration,
    );
    if (
      input.dryRun !== true &&
      indexedAccess &&
      changed.length > 0 &&
      !changed.some((file) => file.createOnly || file.preserveMode)
    ) {
      await indexedAccess.noteCommittedPaths(changed.map((file) => file.absolutePath));
    }
    const revision = indexedAccess?.revision ?? (await projectRevision(snapshot.projectPath));
    return {
      projectPath: snapshot.projectPath,
      projectRoot: snapshot.projectRoot,
      previousRevision: snapshot.revision,
      revision,
      revisionAlgorithm: PROJECT_REVISION_ALGORITHM,
      dryRun: input.dryRun === true,
      changedPaths: changed.map((file) => file.relativePath).sort((left, right) => left.localeCompare(right)),
      transactionGuarantee: "distributed-best-effort-rollback",
      ...(operationResults === undefined ? {} : { operationResults }),
      value: prepared.value,
    };
  });
}
function stagedChange(entry) {
  return entry.after === null ? entry.before !== null : !entry.before?.equals(stagedBytes(entry.after));
}
function transactionResult(snapshot, sceneId, staged, operationResults, dryRun, revision) {
  return {
    projectPath: snapshot.projectPath,
    projectRoot: snapshot.projectRoot,
    sceneId,
    revision,
    revisionAlgorithm: PROJECT_REVISION_ALGORITHM,
    previousRevision: snapshot.revision,
    dryRun,
    changedPaths: [...staged.values()]
      .filter(stagedChange)
      .map((entry) => entry.relativePath)
      .sort((left, right) => left.localeCompare(right)),
    operationResults,
    transactionGuarantee:
      snapshot.inventory.format === "legacy" ? "legacy-single-file-atomic" : "distributed-best-effort-rollback",
  };
}
export async function applySceneBatch(projectPath, input, indexedAccess) {
  assertIndexedProjectAccess(projectPath, indexedAccess);
  const sceneId = requiredString(input.sceneId, "Scene id");
  if (
    !Array.isArray(input.operations) ||
    input.operations.length === 0 ||
    input.operations.length > MAX_BATCH_OPERATIONS
  ) {
    projectError("INVALID_INPUT", `Scene batch operations must contain between 1 and ${MAX_BATCH_OPERATIONS} entries`);
  }
  const initial = indexedAccess ? undefined : await loadProjectSnapshot(projectPath);
  return withProjectMutation(indexedAccess?.projectRoot ?? initial.projectRoot, async () => {
    if (indexedAccess) await indexedAccess.ensureFresh();
    const snapshot = indexedAccess ? await indexedAccess.snapshot() : await loadProjectSnapshot(initial.projectPath);
    assertExpectedRevision(snapshot, input.expectedRevision);
    const overlay = await createOverlay(snapshot, sceneId);
    const results = [];
    for (let index = 0; index < input.operations.length; index++) {
      const operation = input.operations[index];
      if (!operation) projectError("INVALID_BATCH_OPERATION", `Operation ${index} is missing`);
      try {
        results.push(await applyOperation(overlay, operation, index));
      } catch (error) {
        if (error instanceof GameStudioProjectError) {
          throw new GameStudioProjectError(
            error.code,
            `Operation ${index} (${String(operation.type)}) failed: ${error.message}`,
            error.resourcePath,
          );
        }
        throw error;
      }
    }
    validateFinalGraph(overlay, indexedAccess);
    if (input.dryRun) return transactionResult(snapshot, sceneId, overlay.staged, results, true, snapshot.revision);
    await commitStagedFiles(
      snapshot,
      overlay.staged,
      indexedAccess,
      overlay.deletedActorIds.size > 0 || overlay.deletedTriggerIds.size > 0 || overlay.deletedVariableIds.size > 0,
    );
    if (indexedAccess)
      await indexedAccess.noteCommittedPaths([...overlay.staged.values()].map((entry) => entry.absolutePath));
    const revision = indexedAccess?.revision ?? (await projectRevision(snapshot.projectPath));
    return transactionResult(snapshot, sceneId, overlay.staged, results, false, revision);
  });
}
async function pruneEmptySceneDirectories(projectRoot, relativePaths) {
  const candidates = new Set();
  for (const relativePath of relativePaths) {
    let current = path.dirname(path.join(projectRoot, relativePath));
    const scenesRoot = path.join(projectRoot, "project", "scenes");
    while (current !== scenesRoot && current.startsWith(`${scenesRoot}${path.sep}`)) {
      candidates.add(current);
      current = path.dirname(current);
    }
  }
  for (const candidate of [...candidates].sort((left, right) => right.length - left.length)) {
    try {
      await rmdir(candidate);
    } catch (error) {
      if (!isObject(error) || !["ENOENT", "ENOTEMPTY"].includes(String(error.code))) throw error;
    }
  }
}
export async function deleteScene(projectPath, input, indexedAccess) {
  assertIndexedProjectAccess(projectPath, indexedAccess);
  const sceneId = requiredString(input.sceneId, "Scene id");
  const initial = indexedAccess ? undefined : await loadProjectSnapshot(projectPath);
  return withProjectMutation(indexedAccess?.projectRoot ?? initial.projectRoot, async () => {
    if (indexedAccess) await indexedAccess.ensureFresh();
    const snapshot = indexedAccess ? await indexedAccess.snapshot() : await loadProjectSnapshot(initial.projectPath);
    assertExpectedRevision(snapshot, input.expectedRevision);
    const selected = findScene(snapshot, sceneId);
    if (snapshot.settings.startSceneId === sceneId) {
      projectError("RESOURCE_IN_USE", `Scene ${sceneId} is selected as the project start scene`);
    }
    assertCompleteDestructiveCoverage(indexedAccess);
    const references = indexedAccess
      ? indexedAccess
          .structuralReferences({ type: "scene", id: sceneId })
          .filter((reference) => reference.owner.sceneId !== sceneId)
          .map((reference) => reference.resourcePath)
      : allAuthoredOwners(snapshot)
          .filter((owner) => owner.sceneId !== sceneId && collectEventReferences(owner.resource).scenes.has(sceneId))
          .map((owner) => owner.path);
    if (references.length > 0) {
      const sample = references.slice(0, MAX_REFERENCE_SAMPLES).join(", ");
      projectError(
        "RESOURCE_IN_USE",
        `Scene ${sceneId} is still referenced by ${sample}${references.length > MAX_REFERENCE_SAMPLES ? ", ..." : ""}`,
      );
    }
    const overlay = await createOverlay(snapshot, sceneId);
    if (overlay.format === "legacy") {
      if (!overlay.descriptor) projectError("INVALID_RESOURCE", "Legacy scene deletion is missing its descriptor");
      overlay.descriptor.scenes = (Array.isArray(overlay.descriptor.scenes) ? overlay.descriptor.scenes : []).filter(
        (scene) => !isObject(scene) || scene.id !== sceneId,
      );
      await markResource(overlay, overlay.scene, true);
    } else {
      for (const resource of [...overlay.actors.values(), ...overlay.triggers.values(), overlay.scene]) {
        await markResource(overlay, resource, true);
      }
    }
    const results = [{ index: 0, type: "scene.delete", resourceId: sceneId, resourcePath: selected.resourcePath }];
    if (input.dryRun) return transactionResult(snapshot, sceneId, overlay.staged, results, true, snapshot.revision);
    await commitStagedFiles(snapshot, overlay.staged, indexedAccess, true);
    if (overlay.format === "distributed")
      await pruneEmptySceneDirectories(snapshot.projectRoot, [...overlay.staged.keys()]);
    if (indexedAccess)
      await indexedAccess.noteCommittedPaths([...overlay.staged.values()].map((entry) => entry.absolutePath));
    const revision = indexedAccess?.revision ?? (await projectRevision(snapshot.projectPath));
    return transactionResult(snapshot, sceneId, overlay.staged, results, false, revision);
  });
}
export const sceneInspect = inspectScene;
export const sceneDelete = deleteScene;
export const sceneApply = applySceneBatch;
