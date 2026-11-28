import { createHash } from "node:crypto";
import { readdir, readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { PROJECT_REVISION_ALGORITHM } from "./project-access.js";
import { assertIndexedProjectAccess, discoverProject, inventoryProject } from "./project.js";
import { ProjectRevisionTree } from "./project-revision.js";
import { isSystemError } from "../shared/files.js";
import { FrozenMap, deepFreeze, isObject } from "../shared/values.js";
import { GameStudioProjectError } from "./project-error.js";
export const RESOURCE_ORDER = ["scene", "actor", "trigger", "palette", "asset", "variable", "diagnostic"];
export const RESOURCE_KINDS = new Set(RESOURCE_ORDER);
export const MAXIMUM_PAGE_BYTES = 32 * 1024;
export const MAXIMUM_LEGACY_BYTES = 512 * 1024;
export const MAXIMUM_QUERY_LENGTH = 128;
const INSPECTION_MAXIMUM_BYTES = 4 * 1024;
const INSPECTION_SETTINGS = [
  "colorMode",
  "startSceneId",
  "startX",
  "startY",
  "defaultSceneTypeId",
  "defaultFontId",
  "defaultPlayerSprites",
  "compilerPreset",
];
function withinProject(root, candidate) {
  const relative = path.relative(root, candidate);
  if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new GameStudioProjectError(
      "PATH_OUTSIDE_PROJECT",
      `Refusing to access a path outside the native game project: ${candidate}`,
      candidate,
    );
  }
}
function mapResources(resources) {
  return new FrozenMap(resources.filter((resource) => resource.id).map((resource) => [resource.id, resource]));
}
async function authoredFiles(root, directory) {
  let canonical;
  try {
    canonical = await realpath(directory);
  } catch (error) {
    if (isSystemError(error, "ENOENT")) return [];
    throw error;
  }
  withinProject(root, canonical);
  const entries = await readdir(canonical, { withFileTypes: true });
  entries.sort((left, right) => left.name.localeCompare(right.name));
  const files = [];
  for (const entry of entries) {
    const candidate = path.join(canonical, entry.name);
    if (entry.isSymbolicLink()) {
      let destination;
      try {
        destination = await realpath(candidate);
      } catch {
        throw new GameStudioProjectError(
          "UNSAFE_SYMLINK",
          `Project contains an unreadable symbolic link: ${candidate}`,
          candidate,
        );
      }
      withinProject(root, destination);
      continue;
    }
    if (entry.isDirectory()) files.push(...(await authoredFiles(root, candidate)));
    else if (entry.isFile()) files.push(candidate);
  }
  return files;
}
async function discoveryRevision(discovery, exclude = new Set()) {
  const root = await realpath(discovery.projectRoot);
  if (root !== discovery.projectRoot) {
    throw new GameStudioProjectError(
      "STALE_PROJECT",
      "The selected native game project root changed during collection",
      root,
    );
  }
  const descriptor = await realpath(discovery.projectPath);
  withinProject(root, descriptor);
  if (descriptor !== discovery.projectPath) {
    throw new GameStudioProjectError(
      "STALE_PROJECT",
      "The selected project descriptor changed during collection",
      descriptor,
    );
  }
  const files = [
    descriptor,
    ...(await authoredFiles(root, path.join(root, "project"))),
    ...(await authoredFiles(root, path.join(root, "assets"))),
  ];
  const entries = [];
  for (const file of files) {
    const canonical = await realpath(file);
    withinProject(root, canonical);
    if (canonical !== file) {
      throw new GameStudioProjectError("STALE_PROJECT", "An authored project resource changed during collection", file);
    }
    const relative = path.relative(root, file).split(path.sep).join("/");
    if (exclude.has(relative)) continue;
    const content = await readFile(file);
    entries.push({
      relativePath: relative,
      sha256: createHash("sha256").update(content).digest("hex"),
    });
  }
  return new ProjectRevisionTree(entries).revision();
}
export function assertMatchingAccess(projectPath, access) {
  const requestedPath = path.resolve(projectPath);
  if (requestedPath !== access.projectPath && requestedPath !== access.projectRoot) {
    throw new GameStudioProjectError(
      "STALE_PROJECT",
      "Indexed project access does not belong to the requested native game project",
      requestedPath,
    );
  }
  if (access.revisionAlgorithm !== PROJECT_REVISION_ALGORITHM) {
    throw new GameStudioProjectError(
      "STALE_PROJECT",
      "Indexed project access uses an obsolete project revision algorithm",
    );
  }
}
export async function projectRevision(projectPath, access) {
  if (access) {
    assertMatchingAccess(projectPath, access);
    await access.ensureFresh();
    return access.revision;
  }
  return discoveryRevision(await discoverProject(projectPath));
}
/** Internal create-only transaction check: remove only its new outputs from the
 * current census to prove that the preexisting authored project stayed unchanged. */
export async function projectRevisionBeforeAdditions(projectPath, additions) {
  return discoveryRevision(await discoverProject(projectPath), new Set(additions));
}
async function projectVariables(inventory) {
  let entries;
  let resourcePath;
  if (inventory.format === "legacy") {
    entries = inventory.descriptor.variables;
    resourcePath = path.basename(inventory.projectPath);
  } else {
    const filename = path.join(inventory.projectRoot, "project", "variables.gbsres");
    let canonical;
    try {
      canonical = await realpath(filename);
    } catch (error) {
      if (isSystemError(error, "ENOENT")) return [];
      throw error;
    }
    withinProject(inventory.projectRoot, canonical);
    let parsed;
    try {
      parsed = JSON.parse(await readFile(canonical, "utf8"));
    } catch (error) {
      throw new GameStudioProjectError(
        "INVALID_RESOURCE",
        `Could not parse project variables: ${error instanceof Error ? error.message : String(error)}`,
        canonical,
      );
    }
    if (!isObject(parsed)) {
      throw new GameStudioProjectError(
        "INVALID_RESOURCE",
        "project variables resource must contain a JSON object",
        canonical,
      );
    }
    entries = parsed.variables;
    resourcePath = "project/variables.gbsres";
  }
  return (Array.isArray(entries) ? entries : []).filter(isObject).map((resource) => ({
    ...resource,
    id: typeof resource.id === "string" ? resource.id : "",
    name: typeof resource.name === "string" ? resource.name : "",
    resourcePath,
  }));
}
function projectHealth(diagnostics) {
  const byCode = {};
  let errorCount = 0;
  let warningCount = 0;
  let infoCount = 0;
  for (const diagnostic of diagnostics) {
    byCode[diagnostic.code] = (byCode[diagnostic.code] ?? 0) + 1;
    if (diagnostic.severity === "error") errorCount += 1;
    else if (diagnostic.severity === "warning") warningCount += 1;
    else infoCount += 1;
  }
  return { errorCount, warningCount, infoCount, byCode };
}
export async function loadProjectSnapshot(projectPath, options = {}, access) {
  const attempts = options.maxAttempts ?? 3;
  if (!Number.isSafeInteger(attempts) || attempts < 1 || attempts > 10) {
    throw new GameStudioProjectError("INVALID_INPUT", "Snapshot maxAttempts must be an integer between 1 and 10");
  }
  const generation = options.selectionGeneration ?? 0;
  if (!Number.isSafeInteger(generation) || generation < 0) {
    throw new GameStudioProjectError("INVALID_INPUT", "Snapshot selectionGeneration must be a non-negative integer");
  }
  if (access) {
    assertMatchingAccess(projectPath, access);
    if (options.selectionGeneration !== undefined && generation !== access.selectionGeneration) {
      throw new GameStudioProjectError(
        "STALE_PROJECT",
        "Indexed project access belongs to a different project selection",
      );
    }
    await access.ensureFresh();
    return access.snapshot();
  }
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const discovery = await discoverProject(projectPath);
    let before;
    let inventory;
    let variables;
    let after;
    try {
      before = await discoveryRevision(discovery);
      inventory = await inventoryProject(discovery.projectPath);
      variables = await projectVariables(inventory);
      after = await discoveryRevision(discovery);
    } catch (error) {
      if (
        (isSystemError(error, "ENOENT") ||
          (error instanceof GameStudioProjectError && error.code === "STALE_PROJECT")) &&
        attempt + 1 < attempts
      ) {
        continue;
      }
      throw error;
    }
    if (before !== after) continue;
    deepFreeze(inventory);
    deepFreeze(variables);
    const counts = { ...inventory.counts, variables: variables.length };
    const health = projectHealth(inventory.diagnostics);
    return Object.freeze({
      projectPath: inventory.projectPath,
      projectRoot: inventory.projectRoot,
      revision: after,
      revisionAlgorithm: PROJECT_REVISION_ALGORITHM,
      selectionGeneration: generation,
      descriptor: inventory.descriptor,
      settings: inventory.settings,
      scenesById: mapResources(inventory.scenes),
      actorsById: mapResources(inventory.actors),
      triggersById: mapResources(inventory.triggers),
      assetsById: mapResources(inventory.assets),
      palettesById: mapResources(inventory.palettes),
      variablesById: mapResources(variables),
      diagnostics: inventory.diagnostics,
      counts: deepFreeze(counts),
      health: deepFreeze(health),
      inventory,
    });
  }
  throw new GameStudioProjectError(
    "STALE_PROJECT",
    "Native game project resources kept changing while collecting a consistent snapshot",
    projectPath,
  );
}
export function compactSettings(settings) {
  const result = {};
  for (const key of INSPECTION_SETTINGS) {
    const value = settings[key];
    if (value !== undefined) result[key] = value;
  }
  return result;
}
export function inspectProjectSnapshot(snapshot, options = {}) {
  const limit = options.diagnosticLimit ?? 5;
  if (!Number.isSafeInteger(limit) || limit < 0 || limit > 50) {
    throw new GameStudioProjectError("INVALID_INPUT", "Diagnostic limit must be an integer between 0 and 50");
  }
  const result = {
    projectPath: snapshot.projectPath,
    projectRoot: snapshot.projectRoot,
    name: snapshot.inventory.name,
    author: snapshot.inventory.author,
    format: snapshot.inventory.format,
    version: snapshot.inventory.version,
    revision: snapshot.revision,
    revisionAlgorithm: snapshot.revisionAlgorithm,
    settings: compactSettings(snapshot.settings),
    counts: { ...snapshot.counts },
    health: { ...snapshot.health, byCode: { ...snapshot.health.byCode } },
    diagnostics: snapshot.diagnostics.slice(0, limit),
    diagnosticCount: snapshot.diagnostics.length,
    diagnosticsTruncated: snapshot.diagnostics.length > limit,
  };
  while (Buffer.byteLength(JSON.stringify(result)) > INSPECTION_MAXIMUM_BYTES && result.diagnostics.length > 0) {
    result.diagnostics = result.diagnostics.slice(0, -1);
    result.diagnosticsTruncated = true;
  }
  if (Buffer.byteLength(JSON.stringify(result)) > INSPECTION_MAXIMUM_BYTES) {
    throw new GameStudioProjectError(
      "PROJECT_INSPECTION_TOO_LARGE",
      "Compact project inspection exceeds the 4 KiB response limit",
    );
  }
  return result;
}
export async function inspectProject(projectPath, options = {}, indexedAccess) {
  if (indexedAccess) {
    assertIndexedProjectAccess(projectPath, indexedAccess);
    await indexedAccess.strongRefresh();
    await indexedAccess.ensureFresh();
    if (options.diagnosticLimit === undefined) return indexedAccess.projectInspection();
    return inspectProjectSnapshot(await indexedAccess.snapshot(), {
      diagnosticLimit: options.diagnosticLimit,
    });
  }
  const snapshot = await loadProjectSnapshot(projectPath, {
    selectionGeneration: options.selectionGeneration,
  });
  return inspectProjectSnapshot(snapshot, { diagnosticLimit: options.diagnosticLimit });
}
