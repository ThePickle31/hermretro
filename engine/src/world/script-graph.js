// A world script graph while it is built: what the project holds (its resources by type and ID, its scenes' actors and
// triggers, its global variables, reusable scripts, prefabs and engine fields), the bounds of the walk, and the nodes,
// references, structural references and limitations gathered so far.
import path from "node:path";
import { PROJECT_RESPONSE_LIMITS } from "../project/project-access.js";
import { isObject } from "../shared/values.js";
export const SCRIPT_KEY = /^(?:script|[A-Za-z][A-Za-z0-9]*Script)$/;
export const FORMAL_VARIABLE = /^V\d+$/;
export const LOCAL_VARIABLE = /^L\d+$/;
export function nonempty(value) {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}
export function numberValue(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (isObject(value) && value.type === "number" && typeof value.value === "number") return value.value;
  return undefined;
}
export function owner(resource, definitionPath) {
  return {
    ...(resource.sceneId === undefined ? {} : { sceneId: resource.sceneId }),
    resourceType: resource.type,
    resourceId: resource.id,
    resourcePath: resource.resourcePath,
    ...(definitionPath === undefined ? {} : { definitionPath }),
  };
}
export function identity(resource) {
  return {
    type: resource.type,
    id: resource.id,
    ...(resource.sceneId === undefined ? {} : { sceneId: resource.sceneId }),
    resourcePath: resource.resourcePath,
  };
}
/** Whether a reference belongs to a resource at one of `paths`: its own, or its scene's edge that contains it. */
export function referenceOfPaths(reference, paths) {
  return (
    paths.has(reference.owner.resourcePath) ||
    ((reference.relation === "contains-actor" || reference.relation === "contains-trigger") &&
      reference.target.resourcePath !== undefined &&
      paths.has(reference.target.resourcePath))
  );
}
export class ScriptGraph {
  inventory;
  options;
  resolution;
  engineFields;
  compilerResources;
  maxDepth;
  maxCallDepth;
  maxEvents;
  globalVariables;
  scriptResources;
  prefabs;
  settings;
  authored = [];
  nodes = [];
  references = [];
  structuralReferences = [];
  limitations = [];
  reviewedEvents = new Map();
  byType = new Map();
  byId = new Map();
  childrenByScene = new Map();
  #limitationKeys = new Set();
  /** Its resources in the order the graph lists them: the settings, each scene with its actors and triggers, the
   * palettes, assets and variables, then the reusable scripts and prefabs. */
  constructor({
    inventory,
    options,
    resolution,
    engineFields,
    compilerResources,
    supplemental,
    variables,
    variablesPath,
  }) {
    this.inventory = inventory;
    this.options = options;
    this.resolution = resolution;
    this.engineFields = engineFields;
    this.compilerResources = compilerResources;
    this.maxDepth = options.maxEventDepth ?? PROJECT_RESPONSE_LIMITS.eventNestingDepth;
    this.maxCallDepth = options.maxCustomScriptDepth ?? PROJECT_RESPONSE_LIMITS.customScriptDepth;
    this.maxEvents = options.maxEventsPerOwner ?? PROJECT_RESPONSE_LIMITS.eventsPerOwner;
    this.scriptResources = new Map(
      supplemental.filter((resource) => resource.type === "script").map((resource) => [resource.id, resource]),
    );
    this.prefabs = new Map(
      supplemental
        .filter((resource) => resource.type === "actorPrefab" || resource.type === "triggerPrefab")
        .map((resource) => [resource.id, resource]),
    );
    this.globalVariables = new Set(
      (Array.isArray(variables) ? variables : [])
        .filter(isObject)
        .map((variable) => nonempty(variable.id))
        .filter((id) => id !== undefined),
    );
    this.settings = {
      type: "settings",
      id: "settings",
      resourcePath: inventory.format === "legacy" ? path.basename(inventory.projectPath) : "project/settings.gbsres",
      resource: inventory.settings,
    };
    this.authored.push(this.settings);
    this.nodes.push(identity(this.settings));
    for (const scene of inventory.scenes) {
      this.#addResource("scene", scene, scene.resourcePath, scene.id);
      for (const actor of scene.actors) this.#addResource("actor", actor, actor.resourcePath, scene.id);
      for (const trigger of scene.triggers) this.#addResource("trigger", trigger, trigger.resourcePath, scene.id);
    }
    for (const palette of inventory.palettes) this.#addResource("palette", palette, palette.resourcePath);
    for (const asset of inventory.assets) this.#addResource("asset", asset, asset.resourcePath);
    for (const variable of Array.isArray(variables) ? variables.filter(isObject) : [])
      this.#addResource("variable", variable, variablesPath);
    for (const resource of supplemental) {
      this.authored.push(resource);
      this.nodes.push(identity(resource));
    }
    for (const resource of this.authored) {
      let lookup = this.byType.get(resource.type);
      if (!lookup) this.byType.set(resource.type, (lookup = new Map()));
      if (!lookup.has(resource.id)) lookup.set(resource.id, resource);
      const identities = this.byId.get(resource.id);
      if (identities) identities.push(resource);
      else this.byId.set(resource.id, [resource]);
      if (resource.sceneId && (resource.type === "actor" || resource.type === "trigger")) {
        const children = this.childrenByScene.get(resource.sceneId);
        if (children) children.push(resource);
        else this.childrenByScene.set(resource.sceneId, [resource]);
      }
    }
  }
  #addResource(type, resource, resourcePath, sceneId) {
    const id = nonempty(resource.id);
    if (!id) return;
    const entry = { type, id, resourcePath, resource, ...(sceneId === undefined ? {} : { sceneId }) };
    this.authored.push(entry);
    this.nodes.push(identity(entry));
  }
  /** A limitation, once for each code, resource and message. */
  limit(code, message, affected) {
    const key = `${code}:${affected?.resourcePath ?? ""}:${message}`;
    if (this.#limitationKeys.has(key)) return;
    this.#limitationKeys.add(key);
    this.limitations.push({
      code,
      message,
      ...(affected ? { resourcePath: affected.resourcePath, owner: affected } : {}),
    });
  }
  /** The resource of that type and ID, or, when the project has none, what a reference to it names. */
  target(type, id, sceneId) {
    const resource = this.byType.get(type)?.get(id);
    return resource ? identity(resource) : { type, id, ...(sceneId === undefined ? {} : { sceneId }) };
  }
  edge(source, destination, relation, provenance = "authored", event, access, extra) {
    this.references.push({
      owner: source,
      target: destination,
      relation,
      provenance,
      confidence: access === "unknown" || provenance === "heuristic" ? "partial" : "verified",
      ...(event ? { event } : {}),
      ...(access ? { access } : {}),
      ...extra,
    });
  }
  result() {
    return {
      references: this.references,
      structuralReferences: this.structuralReferences,
      nodes: this.nodes,
      coverage: {
        complete: this.limitations.length === 0,
        limitations: this.limitations,
        ...(this.reviewedEvents.size ? { reviewedCustomEvents: [...this.reviewedEvents.values()] } : {}),
      },
      customEventFingerprint: this.resolution.fingerprint,
    };
  }
}
