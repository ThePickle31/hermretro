// A project's assets as its inventory lists them: each image, song and sound under assets/ and its plugins, with its
// metadata or what its file says, and the diagnostics of an asset without its record.
import { open, lstat } from "node:fs/promises";
import { PNG_SIGNATURE } from "../shared/bytes.js";
import path from "node:path";
import {
  walkFiles,
  toRelative,
  exists,
  readJson,
  ensureSafeExistingPath,
  assertWithinRoot,
  isSystemError,
} from "./project-io.js";
import { legacyPhysicalAssetMetadataLookup, legacyPluginAssetCandidates } from "./legacy-project-assets.js";
import { asString, asNumber } from "../shared/values.js";
import { GameStudioProjectError } from "./project-error.js";
const ASSET_EXTENSIONS = new Set([".png", ".wav", ".uge", ".mod", ".vgm", ".vgz"]);
async function pngDimensions(filename) {
  const handle = await open(filename, "r");
  try {
    const header = Buffer.alloc(24);
    const { bytesRead } = await handle.read(header, 0, header.length, 0);
    if (bytesRead < 24 || !header.subarray(0, 8).equals(PNG_SIGNATURE)) return null;
    return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
  } finally {
    await handle.close();
  }
}
function assetType(folder, metadata) {
  if (typeof metadata?._resourceType === "string") return metadata._resourceType;
  const lookup = {
    backgrounds: "background",
    sprites: "sprite",
    avatars: "avatar",
    emotes: "emote",
    fonts: "font",
    tilesets: "tileset",
    music: "music",
    sounds: "sound",
  };
  return lookup[folder] ?? folder;
}
export async function collectAssets(discovery, diagnostics) {
  const assetsRoot = path.join(discovery.projectRoot, "assets");
  const files = await walkFiles(discovery.projectRoot, assetsRoot);
  const physicalAssets = files.filter((file) => ASSET_EXTENSIONS.has(path.extname(file).toLowerCase()));
  const physicalSet = new Set(physicalAssets);
  const result = [];
  const physicalPngDimensions = new Map();
  const legacyRootFilenames = new Map(["backgrounds", "sprites"].map((folder) => [folder, new Set()]));
  for (const file of physicalAssets) {
    if (path.extname(file).toLowerCase() !== ".png") continue;
    const dimensions = await pngDimensions(file);
    physicalPngDimensions.set(file, dimensions);
    if (!dimensions || dimensions.width <= 0 || dimensions.height <= 0) continue;
    const [folder, ...filename] = path.relative(assetsRoot, file).split(path.sep);
    if (folder) legacyRootFilenames.get(folder)?.add(filename.join("/"));
  }
  const legacyRootMetadata = new Map(
    [...legacyRootFilenames].map(([folder, filenames]) => [
      folder,
      legacyPhysicalAssetMetadataLookup(discovery, folder, undefined, filenames),
    ]),
  );
  for (const file of physicalAssets) {
    const relative = toRelative(discovery.projectRoot, file);
    const relativeParts = relative.split("/");
    const metadataFile = `${file}.gbsres`;
    const metadata = (await exists(metadataFile)) ? await readJson(discovery.projectRoot, metadataFile) : null;
    const dimensions = physicalPngDimensions.get(file) ?? null;
    const nativeMetadata =
      metadata ??
      (dimensions && dimensions.width > 0 && dimensions.height > 0
        ? legacyRootMetadata.get(relativeParts[1] ?? "")?.(relativeParts.slice(2).join("/"))
        : null);
    // GB Studio's built-in UI frame/cursor files are intentionally plain PNGs;
    // they are not imported resources and never receive .gbsres sidecars.
    if (!metadata && discovery.format === "distributed" && relativeParts[1] !== "ui") {
      diagnostics.push({
        severity: "info",
        code: "ASSET_METADATA_MISSING",
        message: `Asset ${relative} has no .gbsres metadata yet; the game editor can import it on refresh`,
        resourcePath: relative,
      });
    }
    result.push({
      ...(nativeMetadata ?? {}),
      id: asString(nativeMetadata?.id),
      name: asString(nativeMetadata?.name, path.basename(file, path.extname(file))),
      type: assetType(relativeParts[1] ?? "asset", metadata),
      filename: asString(nativeMetadata?.filename, path.basename(file)),
      resourcePath: relative,
      metadataPath: metadata ? toRelative(discovery.projectRoot, metadataFile) : null,
      hasMetadata: metadata !== null,
      width: asNumber(nativeMetadata?.imageWidth) ?? dimensions?.width ?? asNumber(nativeMetadata?.width),
      height: asNumber(nativeMetadata?.imageHeight) ?? dimensions?.height ?? asNumber(nativeMetadata?.height),
    });
  }
  for (const candidate of legacyPluginAssetCandidates(discovery)) {
    const physical = path.join(discovery.projectRoot, candidate.relativePath);
    const folder = path.join(discovery.projectRoot, ...candidate.relativePath.split("/").slice(0, 3));
    let canonical;
    try {
      const entry = await lstat(physical);
      const canonicalFolder = await ensureSafeExistingPath(discovery.projectRoot, folder);
      canonical = await ensureSafeExistingPath(discovery.projectRoot, physical);
      assertWithinRoot(canonicalFolder, canonical);
      if (!entry.isFile() || canonicalFolder !== folder || canonical !== physical) continue;
    } catch (error) {
      if (
        isSystemError(error, "ENOENT") ||
        (error instanceof GameStudioProjectError && error.code === "RESOURCE_NOT_FOUND")
      )
        continue;
      throw error;
    }
    const dimensions = await pngDimensions(canonical);
    if (!dimensions || dimensions.width <= 0 || dimensions.height <= 0) continue;
    const metadata = candidate.metadata;
    result.push({
      ...metadata,
      id: asString(metadata.id),
      name: asString(metadata.name, path.basename(physical, path.extname(physical))),
      type: assetType(candidate.folder, null),
      filename: asString(metadata.filename, path.basename(physical)),
      resourcePath: candidate.relativePath,
      metadataPath: null,
      hasMetadata: false,
      width: asNumber(metadata.imageWidth) ?? dimensions.width,
      height: asNumber(metadata.imageHeight) ?? dimensions.height,
    });
  }
  for (const file of files.filter((candidate) => candidate.endsWith(".gbsres"))) {
    const expectedAsset = file.slice(0, -".gbsres".length);
    if (!physicalSet.has(expectedAsset)) {
      diagnostics.push({
        severity: "warning",
        code: "ASSET_FILE_MISSING",
        message: `Asset metadata ${toRelative(discovery.projectRoot, file)} has no corresponding asset file`,
        resourcePath: toRelative(discovery.projectRoot, file),
      });
    }
  }
  return result;
}
