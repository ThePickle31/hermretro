// The world script graph of a project: its resources as nodes, and what each script reads, writes, calls and shows
// as references, with the structural references that keep resources together and what the walk could not establish.
// A change to only some actors and triggers rebuilds their part of the graph from the one before.
import { createHash } from "node:crypto";
import { readdir, readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { resolveProjectPath } from "../project/project-files.js";
import { inventoryProject } from "../project/project.js";
import { REVIEWED_CUSTOM_EVENTS } from "./custom-event-dependencies.js";
import { isObject } from "../shared/values.js";
import { identity, nonempty, owner, referenceOfPaths, ScriptGraph } from "./script-graph.js";
import { walkOwner } from "./script-graph-events.js";
import { scanStructural } from "./script-graph-structural.js";
async function resourceFiles(root, directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT") return [];
    throw error;
  }
  const result = [];
  for (const entry of entries.sort((left, right) => left.name.localeCompare(right.name))) {
    if (entry.isSymbolicLink()) {
      // Resolve explicitly so an escaping plugin/resource link cannot be traversed.
      await resolveProjectPath(root, path.join(directory, entry.name), { mustExist: true });
      continue;
    }
    if (entry.isDirectory()) result.push(...(await resourceFiles(root, path.join(directory, entry.name))));
    else if (entry.isFile() && entry.name.endsWith(".gbsres")) result.push(path.join(directory, entry.name));
  }
  return result;
}
export async function supplementalResources(root, options) {
  const result = [];
  const candidates = [];
  if (options.filesByPath) {
    for (const [candidate, file] of options.filesByPath) {
      if (candidate.endsWith(".gbsres") && file.json) {
        const relative = path.isAbsolute(candidate) ? path.relative(root, candidate) : candidate;
        candidates.push([relative.split(path.sep).join("/"), file.json]);
      }
    }
  } else {
    for (const directory of [
      "project/scripts",
      "project/customEvents",
      "project/prefabs/actors",
      "project/actorPrefabs",
      "project/prefabs/triggers",
      "project/triggerPrefabs",
      "plugins",
    ]) {
      for (const filename of await resourceFiles(root, path.join(root, directory))) {
        const safe = await resolveProjectPath(root, filename, { mustExist: true, allowRoot: false });
        let parsed;
        try {
          parsed = JSON.parse(await readFile(safe, "utf8"));
        } catch {
          continue;
        }
        if (isObject(parsed)) candidates.push([path.relative(root, safe).split(path.sep).join("/"), parsed]);
      }
    }
  }
  for (const [resourcePath, resource] of candidates) {
    const rawKind = resource._resourceType;
    const kind = rawKind === "customEvent" ? "script" : rawKind;
    if (kind !== "script" && kind !== "actorPrefab" && kind !== "triggerPrefab") continue;
    const id = nonempty(resource.id);
    if (id) result.push({ type: kind, id, resourcePath, resource });
  }
  return result;
}
async function indexedProjectEngineFields(root, files) {
  // loadEngineSchema reads this local base and plugins/**/engine/engine.json.
  // Project definitions are appended after the stock schema, so a unique,
  // enabled project declaration proves that the compiler has this key. A
  // stock-only key remains unproved here; graph inspection never runs a loader.
  if (!files) return undefined;
  const schemas = [...files]
    .map(([name, file]) => [(path.isAbsolute(name) ? path.relative(root, name) : name).split(path.sep).join("/"), file])
    .filter(
      ([name]) =>
        name === "assets/engine/engine.json" ||
        (/^plugins\/(?:[^/]+\/)*engine\/engine\.json$/.test(name) &&
          name.split("/").every((part) => part && !part.startsWith("."))),
    );
  if (schemas.length === 0 || schemas.length > 64) return undefined;
  const fields = [];
  try {
    for (const [name, file] of schemas) {
      if (!file.identity || file.identity.size > 1024n * 1024n) return undefined;
      const safe = await resolveProjectPath(root, name, { mustExist: true, allowRoot: false });
      const bytes = await readFile(safe);
      if (
        BigInt(bytes.length) !== file.identity.size ||
        createHash("sha256").update(bytes).digest("hex") !== file.sha256
      )
        return undefined;
      const schema = JSON.parse(bytes.toString("utf8"));
      if (!isObject(schema)) return undefined;
      if (schema.fields === undefined || schema.fields === null) continue;
      if (!Array.isArray(schema.fields) || !schema.fields.every(isObject)) return undefined;
      fields.push(...schema.fields);
    }
  } catch {
    return undefined;
  }
  return fields;
}
/** The project's world script graph. Given the previous graph and the paths that changed since, when those are actors
 * and triggers edited in place it replaces only their parts of the previous graph and says so with `partial: true`;
 * otherwise it builds the whole graph again. */
export async function buildWorldScriptGraph(projectRoot, options = {}) {
  const registry = options.reviewedCustomEvents ?? REVIEWED_CUSTOM_EVENTS;
  const files =
    options.filesByPath &&
    new Map(
      [...options.filesByPath].map(([name, file]) => [
        (path.isAbsolute(name) ? path.relative(projectRoot, name) : name).split(path.sep).join("/"),
        file,
      ]),
    );
  const resolution = registry.resolve(files, options.reviewedCompiler);
  const previous = options.previousGraph;
  const changes = options.changedPaths;
  if (
    previous &&
    options.inventory &&
    changes &&
    changes.length > 0 &&
    (!files || !registry.needsDependencyRefresh(files, changes)) &&
    previous.customEventFingerprint === resolution.fingerprint &&
    changes.every((candidate) => /^project\/scenes\/.+\/(?:actors|triggers)\/[^/]+\.gbsres$/.test(candidate))
  ) {
    const changed = new Set(changes);
    const changedOwners = new Set(
      previous.nodes
        .filter((node) => node.resourcePath && changed.has(node.resourcePath))
        .map((node) => node.resourcePath),
    );
    const currentOwners = new Set();
    for (const scene of options.inventory.scenes) {
      for (const resource of [...scene.actors, ...scene.triggers]) {
        if (changed.has(resource.resourcePath)) currentOwners.add(resource.resourcePath);
      }
    }
    // Existing owners preserve stable IDs. Additions and removals can change
    // opaque references authored elsewhere, so rebuild them conservatively.
    if (changed.size === changedOwners.size && changed.size === currentOwners.size) {
      const partial = await buildWorldScriptGraphInternal(projectRoot, options, resolution, changed);
      const retainedLimitations = previous.coverage.limitations.filter(
        (limitation) =>
          !(limitation.owner && changed.has(limitation.owner.resourcePath)) &&
          !(limitation.resourcePath && changed.has(limitation.resourcePath)),
      );
      const retainedNodes = previous.nodes.filter((node) => !node.resourcePath || !changed.has(node.resourcePath));
      const addedNodes = partial.nodes.filter((node) => node.resourcePath && changed.has(node.resourcePath));
      const limitations = [...retainedLimitations, ...partial.coverage.limitations];
      return {
        references: [
          ...previous.references.filter((reference) => !referenceOfPaths(reference, changed)),
          ...partial.references,
        ],
        structuralReferences: [
          ...previous.structuralReferences.filter((reference) => !changed.has(reference.owner.resourcePath)),
          ...partial.structuralReferences,
        ],
        nodes: [...retainedNodes, ...addedNodes],
        coverage: { complete: limitations.length === 0, limitations },
        customEventFingerprint: resolution.fingerprint,
        partial: true,
      };
    }
  }
  return buildWorldScriptGraphInternal(projectRoot, options, resolution);
}
async function buildWorldScriptGraphInternal(projectRoot, options, resolution, ownerPaths) {
  const inventory = options.inventory ?? (await inventoryProject(projectRoot));
  const root = inventory.projectRoot ?? (await realpath(projectRoot));
  const engineFields = await indexedProjectEngineFields(root, options.filesByPath);
  const compilerResources =
    options.filesByPath &&
    [...options.filesByPath]
      .map(([name, file]) => ({
        path: (path.isAbsolute(name) ? path.relative(root, name) : name).split(path.sep).join("/"),
        type: file.json?._resourceType,
        id: file.json?.id,
      }))
      .filter((file) => /^(?:project|assets|plugins)\/.+\.gbsres$/.test(file.path));
  const supplemental = await supplementalResources(root, options);
  const variablesPath =
    inventory.format === "legacy" ? path.basename(inventory.projectPath) : "project/variables.gbsres";
  let variables =
    inventory.format === "legacy"
      ? inventory.descriptor.variables
      : (options.filesByPath?.get(variablesPath) ?? options.filesByPath?.get(path.join(root, variablesPath)))?.json
          ?.variables;
  if (variables === undefined && inventory.format !== "legacy" && !options.filesByPath) {
    try {
      const safe = await resolveProjectPath(root, variablesPath, { mustExist: true, allowRoot: false });
      variables = JSON.parse(await readFile(safe, "utf8")).variables;
    } catch {
      variables = [];
    }
  }
  const graph = new ScriptGraph({
    inventory,
    options,
    resolution,
    engineFields,
    compilerResources,
    supplemental,
    variables,
    variablesPath,
  });
  const players = isObject(graph.settings.resource.defaultPlayerSprites)
    ? graph.settings.resource.defaultPlayerSprites
    : {};
  if (!ownerPaths) {
    const settingsOwner = owner(graph.settings);
    const startScene = nonempty(graph.settings.resource.startSceneId);
    if (startScene) graph.edge(settingsOwner, graph.target("scene", startScene), "start-scene");
    const font = nonempty(graph.settings.resource.defaultFontId);
    if (font) graph.edge(settingsOwner, graph.target("asset", font), "font");
    for (const sprite of new Set(
      Object.values(players)
        .map(nonempty)
        .filter((value) => value !== undefined),
    ))
      graph.edge(settingsOwner, graph.target("asset", sprite), "sprite");
    for (const key of ["defaultBackgroundPaletteIds", "defaultSpritePaletteIds"]) {
      const ids = graph.settings.resource[key];
      if (Array.isArray(ids))
        for (const palette of new Set(ids.map(nonempty).filter((value) => value !== undefined)))
          graph.edge(settingsOwner, graph.target("palette", palette), "palette");
    }
    for (const key of ["defaultSpritePaletteId", "defaultUIPaletteId", "playerPaletteId"]) {
      const palette = nonempty(graph.settings.resource[key]);
      if (palette) graph.edge(settingsOwner, graph.target("palette", palette), "palette");
    }
  }
  for (const scene of graph.byType.get("scene")?.values() ?? []) {
    const sceneOwner = owner(scene);
    for (const child of graph.childrenByScene.get(scene.id) ?? []) {
      if (ownerPaths && !ownerPaths.has(child.resourcePath)) continue;
      graph.edge(sceneOwner, identity(child), child.type === "actor" ? "contains-actor" : "contains-trigger");
    }
    if (ownerPaths) continue;
    const background = nonempty(scene.resource.backgroundId);
    if (background) graph.edge(sceneOwner, graph.target("asset", background), "background");
    const scenePlayer = nonempty(scene.resource.playerSpriteSheetId);
    const inheritedPlayer = nonempty(players[nonempty(scene.resource.type) ?? ""]);
    if (scenePlayer ?? inheritedPlayer)
      graph.edge(
        sceneOwner,
        graph.target("asset", scenePlayer ?? inheritedPlayer),
        "sprite",
        scenePlayer ? "authored" : "inherited-setting",
      );
    const paletteKeys = [
      ["paletteIds", "defaultBackgroundPaletteIds"],
      ["spritePaletteIds", "defaultSpritePaletteIds"],
    ];
    for (const [actual, defaults] of paletteKeys) {
      const declared = Array.isArray(scene.resource[actual]) ? scene.resource[actual] : [];
      const fallback = Array.isArray(graph.settings.resource[defaults]) ? graph.settings.resource[defaults] : [];
      const seen = new Set();
      for (let index = 0; index < Math.max(declared.length, fallback.length); index++) {
        const explicit = nonempty(declared[index]);
        const inherited = nonempty(fallback[index]);
        const palette = explicit ?? inherited;
        if (!palette || seen.has(palette)) continue;
        seen.add(palette);
        graph.edge(
          sceneOwner,
          graph.target("palette", palette),
          "palette",
          explicit ? "authored" : "inherited-setting",
        );
      }
      if (seen.size === 0 && inventory.palettes[0])
        graph.edge(sceneOwner, graph.target("palette", inventory.palettes[0].id), "palette", "inherited-setting");
    }
    walkOwner(graph, scene);
  }
  for (const resource of graph.authored) {
    if (resource.type !== "actor" && resource.type !== "trigger") continue;
    if (ownerPaths && !ownerPaths.has(resource.resourcePath)) continue;
    walkOwner(graph, resource);
  }
  for (const resource of graph.authored) {
    if (ownerPaths && !ownerPaths.has(resource.resourcePath)) continue;
    scanStructural(graph, resource);
  }
  return graph.result();
}
