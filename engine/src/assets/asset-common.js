// What the asset tools share: a resource id's form, an asset error, the checks before writing an asset, and finding an
// asset's metadata. It imports none of the asset modules, so each of them can use it.
import { GameStudioProjectError } from "../project/project-error.js";
import { discoverProject, inventoryProject } from "../project/project.js";
import { projectRelativePath, resolveProjectPath, readProjectJson } from "../project/project-files.js";
export const RESOURCE_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export function assetError(code, message, resourcePath) {
  throw new GameStudioProjectError(code, message, resourcePath);
}
export async function assertDistributedProject(projectRoot, access) {
  const project = access ? access.projectInspection() : await discoverProject(projectRoot);
  if (project.format !== "distributed") {
    assetError("UNSUPPORTED_PROJECT_FORMAT", "Native PNG asset authoring requires a distributed native game project.");
  }
  return project.projectRoot;
}
export function ensureName(value) {
  if (!value.trim()) assetError("INVALID_INPUT", "Asset names cannot be empty.");
  return value.trim();
}
export async function findAssetMetadata(projectRoot, input, access) {
  if (!input.assetId && !input.assetPath) {
    assetError("INVALID_INPUT", "Provide either assetId or assetPath.");
  }
  const project = access ? undefined : await inventoryProject(projectRoot);
  const root = access?.projectRoot ?? project.projectRoot;
  const expectedPath = input.assetPath
    ? projectRelativePath(root, await resolveProjectPath(root, input.assetPath, { mustExist: true }))
    : undefined;
  let asset;
  if (access) {
    const lookup = access.asset({ assetId: input.assetId, assetPath: expectedPath });
    if (lookup.status === "unique") asset = lookup.asset;
  } else {
    const matches = project.assets.filter(
      (candidate) =>
        (input.assetId === undefined || candidate.id === input.assetId) &&
        (expectedPath === undefined || candidate.resourcePath === expectedPath),
    );
    if (matches.length === 1) asset = matches[0];
  }
  if (!asset) {
    assetError("ASSET_NOT_FOUND", `Could not uniquely resolve native game asset ${input.assetId ?? input.assetPath}.`);
  }
  if (!asset.hasMetadata || asset.metadataPath === null) {
    assetError("ASSET_NOT_REGISTERED", `Asset ${asset.resourcePath} has no native resource metadata.`);
  }
  return {
    projectRoot: root,
    asset,
    assetPath: asset.resourcePath,
    metadataPath: asset.metadataPath,
    metadata: await readProjectJson(root, asset.metadataPath),
  };
}
