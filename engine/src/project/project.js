import { readdir, realpath, stat } from "node:fs/promises";
import path from "node:path";
import { PROJECT_REVISION_ALGORITHM } from "./project-access.js";
import { GameStudioProjectError } from "./project-error.js";
import { completeInventory, legacyResources, materializeResource, scriptSymbolRecord } from "./inventory.js";
import { asString, isObject } from "../shared/values.js";
import { toRelative, isSystemError, exists, readJson, walkFiles } from "./project-io.js";
import { collectAssets } from "./project-assets.js";
async function descriptorsIn(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (isSystemError(error, "ENOENT") || isSystemError(error, "ENOTDIR")) return [];
    throw error;
  }
  return entries
    .filter((entry) => (entry.isFile() || entry.isSymbolicLink()) && entry.name.toLowerCase().endsWith(".gbsproj"))
    .map((entry) => path.join(directory, entry.name))
    .sort((left, right) => left.localeCompare(right));
}
export async function discoverProject(startPath = process.cwd()) {
  const requested = path.resolve(startPath);
  let descriptorPath;
  if (requested.toLowerCase().endsWith(".gbsproj")) {
    descriptorPath = requested;
  } else {
    let directory = requested;
    try {
      if ((await stat(requested)).isFile()) directory = path.dirname(requested);
    } catch (error) {
      if (isSystemError(error, "ENOENT")) {
        throw new GameStudioProjectError(
          "PROJECT_NOT_FOUND",
          `Project search path does not exist: ${requested}`,
          requested,
        );
      }
      throw error;
    }
    while (true) {
      const matches = await descriptorsIn(directory);
      if (matches.length > 1) {
        throw new GameStudioProjectError(
          "AMBIGUOUS_PROJECT",
          `More than one .gbsproj file exists in ${directory}; provide an explicit project file`,
          directory,
        );
      }
      if (matches[0]) {
        descriptorPath = matches[0];
        break;
      }
      const parent = path.dirname(directory);
      if (parent === directory) break;
      directory = parent;
    }
  }
  if (!descriptorPath) {
    throw new GameStudioProjectError(
      "PROJECT_NOT_FOUND",
      `No .gbsproj project was found at or above ${requested}`,
      requested,
    );
  }
  let projectRoot;
  try {
    projectRoot = await realpath(path.dirname(descriptorPath));
  } catch (error) {
    if (isSystemError(error, "ENOENT")) {
      throw new GameStudioProjectError(
        "PROJECT_NOT_FOUND",
        `Native game project does not exist: ${descriptorPath}`,
        descriptorPath,
      );
    }
    throw error;
  }
  const descriptor = await readJson(projectRoot, path.join(projectRoot, path.basename(descriptorPath)));
  const projectPath = path.join(projectRoot, path.basename(descriptorPath));
  const format = Array.isArray(descriptor.scenes) ? "legacy" : "distributed";
  return {
    projectPath,
    projectRoot,
    descriptor,
    version: typeof descriptor._version === "string" ? descriptor._version : null,
    format,
  };
}
export async function inventoryProject(projectPath, indexedAccess) {
  if (indexedAccess) {
    assertIndexedProjectAccess(projectPath, indexedAccess);
    await indexedAccess.ensureFresh();
    return indexedAccess.legacyInventory();
  }
  const discovery = await discoverProject(projectPath);
  const { projectRoot, descriptor, format } = discovery;
  const diagnostics = [];
  let scenes = [];
  let scripts = [];
  let palettes = [];
  let settings = {};
  if (format === "legacy") {
    ({ settings, scripts, scenes, palettes } = legacyResources(
      descriptor,
      toRelative(projectRoot, discovery.projectPath),
    ));
  } else {
    const projectResourcesRoot = path.join(projectRoot, "project");
    if (!(await exists(projectResourcesRoot))) {
      diagnostics.push({
        severity: "error",
        code: "PROJECT_RESOURCES_MISSING",
        message: "Distributed project is missing its project/ resource directory",
      });
    }
    const settingsPath = path.join(projectResourcesRoot, "settings.gbsres");
    if (await exists(settingsPath)) settings = await readJson(projectRoot, settingsPath);
    else
      diagnostics.push({
        severity: "warning",
        code: "SETTINGS_MISSING",
        message: "Distributed project has no project/settings.gbsres resource",
      });
    const resourceFiles = await walkFiles(projectRoot, projectResourcesRoot);
    const sceneFiles = resourceFiles.filter((file) => path.basename(file) === "scene.gbsres");
    for (const sceneFile of sceneFiles) {
      const sceneData = await readJson(projectRoot, sceneFile);
      const sceneDirectory = path.dirname(sceneFile);
      const actors = [];
      const triggers = [];
      for (const [kind, destination] of [
        ["actors", actors],
        ["triggers", triggers],
      ]) {
        for (const resourceFile of await walkFiles(projectRoot, path.join(sceneDirectory, kind))) {
          if (!resourceFile.endsWith(".gbsres")) continue;
          const resource = await readJson(projectRoot, resourceFile);
          destination.push(materializeResource(resource, toRelative(projectRoot, resourceFile)));
        }
      }
      scenes.push({
        ...materializeResource(sceneData, toRelative(projectRoot, sceneFile)),
        actors,
        triggers,
      });
    }
    for (const scriptFile of resourceFiles.filter(
      (file) => toRelative(projectRoot, file).startsWith("project/scripts/") && file.endsWith(".gbsres"),
    )) {
      const script = await readJson(projectRoot, scriptFile);
      if (isObject(script)) scripts.push(scriptSymbolRecord(script, toRelative(projectRoot, scriptFile)));
    }
    for (const file of resourceFiles.filter((candidate) => {
      const relative = toRelative(projectRoot, candidate);
      return relative.startsWith("project/palettes/") && candidate.endsWith(".gbsres");
    })) {
      const palette = await readJson(projectRoot, file);
      palettes.push(materializeResource(palette, toRelative(projectRoot, file)));
      if (Array.isArray(palette.colors) && palette.colors.length !== 4) {
        diagnostics.push({
          severity: "warning",
          code: "INVALID_PALETTE_SIZE",
          message: `Palette ${asString(palette.name, asString(palette.id))} has ${palette.colors.length} colors; Game Boy Color palettes require exactly four`,
          resourcePath: toRelative(projectRoot, file),
        });
      }
    }
  }
  const assets = await collectAssets(discovery, diagnostics);
  return completeInventory(
    discovery,
    { settings, scenes, scripts, palettes, assets, diagnostics },
    toRelative(projectRoot, discovery.projectPath),
  );
}
export function assertIndexedProjectAccess(projectPath, indexedAccess) {
  const requestedPath = path.resolve(projectPath);
  if (requestedPath !== indexedAccess.projectPath && requestedPath !== indexedAccess.projectRoot) {
    throw new GameStudioProjectError(
      "STALE_PROJECT",
      "Indexed project access does not belong to the requested native game project",
      requestedPath,
    );
  }
  if (indexedAccess.revisionAlgorithm !== PROJECT_REVISION_ALGORITHM) {
    throw new GameStudioProjectError(
      "STALE_PROJECT",
      "Indexed project access uses an obsolete project revision algorithm",
    );
  }
}
