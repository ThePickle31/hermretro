import { readdir, open } from "node:fs/promises";
import path from "node:path";
import {
  projectRelativePath,
  resolveProjectPath,
  projectPathExists,
  readProjectJson,
  stableResourceId,
  resourceSlug,
} from "../project/project-files.js";
import { inventoryProject } from "../project/project.js";
import { enginePath } from "../engine-root.js";
import { isSystemError } from "../shared/files.js";
import { RESOURCE_ID, assetError, ensureName } from "./asset-common.js";
import { inspectAudio, MAX_AUDIO_BYTES } from "./audio-inspect.js";

const AUDIO_FORMATS = {
  // The spellings GB Studio's loaders find (loadMusicData, loadSoundData): their globs match an all-lowercase or
  // all-uppercase extension and skip dot names; a .UGE is typed as a module, so it is not importable.
  music: {
    folder: "music",
    prefix: "song",
    extensions: [".uge", ".mod", ".MOD"],
    discovered: [".uge", ".UGE", ".mod", ".MOD"],
  },
  sound: {
    folder: "sounds",
    prefix: "sound",
    extensions: [".wav", ".WAV", ".vgm", ".VGM", ".vgz", ".VGZ"],
    discovered: [".wav", ".WAV", ".vgm", ".VGM", ".vgz", ".VGZ", ".sav", ".SAV"],
  },
};
const AUDIO_TYPES = new Map([
  [".uge", "uge"],
  [".mod", "mod"],
  [".wav", "wav"],
  [".vgm", "vgm"],
  [".vgz", "vgm"],
]);
export const GB_FRAMES_PER_SECOND = 4194304 / 70224;
export const BUNDLED_TRACKS = ["bright-start", "meadow-walk", "cave-echo", "victory-lap"];
export const BUNDLED_MUSIC = enginePath("assets/music/");
export function isAudioKind(kind) {
  return kind === "music" || kind === "sound";
}
export function audioDestination(root, assetPath, kind) {
  const format = AUDIO_FORMATS[kind];
  if (!assetPath || !format.extensions.includes(path.extname(assetPath))) {
    assetError(
      "INVALID_ASSET_PATH",
      `A ${kind} destination must name a ${format.extensions.join(", ")} file; GB Studio skips or misreads other spellings.`,
    );
  }
  const folder = path.join(root, "assets", format.folder);
  const destination = path.resolve(root, assetPath);
  const relative = path.relative(folder, destination);
  if (!relative || relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    assetError("INVALID_ASSET_PATH", `A ${kind} destination must remain inside assets/${format.folder}.`, destination);
  }
  if (relative.split(path.sep).some((part) => part.startsWith("."))) {
    assetError(
      "INVALID_ASSET_PATH",
      `GB Studio does not load a file or folder whose name starts with a dot (${relative}).`,
      destination,
    );
  }
  return { folder, destination, type: AUDIO_TYPES.get(path.extname(assetPath).toLowerCase()) };
}
// The destination as the disk spells it. On a case-insensitive disk an existing file or folder answers to any
// spelling, and the sidecar must name the one GB Studio finds on a case-sensitive one.
export async function onDiskSpelling(root, folder, destination) {
  const parts = path.relative(folder, destination).split(path.sep);
  let current = folder;
  for (const [index, part] of parts.entries()) {
    const entries = await readdir(current).catch((error) => {
      if (isSystemError(error, "ENOENT")) return undefined;
      throw error;
    });
    if (
      entries === undefined ||
      (!entries.includes(part) && !(await projectPathExists(root, path.join(current, part))))
    ) {
      return path.join(current, ...parts.slice(index));
    }
    const folded = part.normalize("NFC").toLowerCase();
    current = path.join(
      current,
      entries.includes(part)
        ? part
        : (entries.find((entry) => entry.normalize("NFC").toLowerCase() === folded) ?? part),
    );
  }
  return current;
}
export async function readBoundedAudio(root, filename) {
  const safePath = await resolveProjectPath(root, filename, { mustExist: true });
  const handle = await open(safePath, "r");
  try {
    const info = await handle.stat();
    if (!info.isFile()) assetError("INVALID_ASSET", "An audio asset must be a regular file.", safePath);
    if (info.size > MAX_AUDIO_BYTES)
      assetError("ASSET_TOO_LARGE", `Audio files are limited to ${MAX_AUDIO_BYTES} bytes.`, safePath);
    return await handle.readFile();
  } finally {
    await handle.close();
  }
}
// GB Studio's toValidSymbol: the symbol its loader gives a file without a sidecar.
function gbStudioSymbol(value) {
  const symbol = String(value || "symbol")
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "_")
    .replace(/_+/g, "_")
    .substring(0, 27);
  return /^\d/.test(symbol) ? `_${symbol}` : symbol;
}
// Every audio file the compiler sees, as GB Studio's loaders find them, with the sidecar's ID and symbol, or the
// symbol the loader derives for a file without one (which gets a new random ID on every load).
async function discoveredAudio(root) {
  const found = [];
  for (const format of Object.values(AUDIO_FORMATS)) {
    const folder = path.join(root, "assets", format.folder);
    const walk = async (directory) => {
      const entries = await readdir(directory, { withFileTypes: true }).catch((error) => {
        if (isSystemError(error, "ENOENT") || isSystemError(error, "ENOTDIR")) return [];
        throw error;
      });
      for (const entry of entries) {
        const file = path.join(directory, entry.name);
        if (entry.name.startsWith(".")) continue;
        if (entry.isDirectory()) {
          await walk(file);
        } else if (entry.isFile() && format.discovered.includes(path.extname(entry.name))) {
          const name = path.relative(folder, file).split(path.sep).join("/");
          const metadata = (await projectPathExists(root, `${file}.gbsres`))
            ? await readProjectJson(root, `${file}.gbsres`).catch(() => undefined)
            : undefined;
          found.push({
            path: file,
            id: typeof metadata?.id === "string" ? metadata.id : undefined,
            symbol:
              typeof metadata?.symbol === "string"
                ? metadata.symbol
                : gbStudioSymbol(
                    `${format.prefix}_${format.folder === "music" ? name.replace(/(.mod|.uge)$/i, "") : name}`,
                  ),
            registered: metadata !== undefined,
          });
        }
      }
    };
    await walk(folder);
  }
  return found;
}
async function audioRegistry(root, access) {
  const inventory = access ? await access.legacyInventory() : await inventoryProject(root);
  const registry = {
    ids: new Set(inventory.assets.map((asset) => asset.id).filter((id) => typeof id === "string" && id)),
    symbols: new Set(inventory.assets.map((asset) => asset.symbol).filter((symbol) => typeof symbol === "string")),
    unregistered: new Map(),
  };
  for (const file of await discoveredAudio(root)) {
    if (file.id) registry.ids.add(file.id);
    if (file.registered) registry.symbols.add(file.symbol);
    else registry.unregistered.set(file.path, file.symbol);
  }
  return registry;
}
// Claims an ID and a unique song_/sound_ symbol for an audio file against every asset the compiler sees.
export async function claimAudio(root, access, context, { kind, destination, id, name }) {
  context.audio ??= await audioRegistry(root, access);
  const { ids, symbols, unregistered } = context.audio;
  if (context.claimedIds.has(id) || ids.has(id)) {
    assetError("DUPLICATE_RESOURCE_ID", `The asset ID ${id} is already used by this native game project.`);
  }
  unregistered.delete(destination);
  const taken = new Set([...symbols, ...unregistered.values()]);
  const base = `${AUDIO_FORMATS[kind].prefix}_${resourceSlug(name, "track")}`.slice(0, 27).replace(/_+$/, "");
  let symbol = base;
  for (let count = 0; taken.has(symbol); count++) symbol = `${base}_${count}`;
  symbols.add(symbol);
  ids.add(id);
  context.claimedIds.add(id);
  context.claimedPaths.add(destination);
  return symbol;
}
export function audioMetadata(kind, fields) {
  const { id, name, symbol, filename, type } = fields;
  return kind === "music"
    ? { _resourceType: "music", id, name, symbol, settings: {}, filename, type }
    : { _resourceType: "sound", id, name, symbol, filename, type };
}
export function audioResult(metadata, assetPath, details) {
  const kind = metadata._resourceType;
  return {
    id: metadata.id,
    kind,
    name: metadata.name,
    assetPath,
    metadataPath: `${assetPath}.gbsres`,
    symbol: metadata.symbol,
    type: metadata.type,
    ...details,
    playEvent:
      kind === "music"
        ? { command: "EVENT_MUSIC_PLAY", args: { musicId: metadata.id } }
        : { command: "EVENT_SOUND_PLAY_EFFECT", args: { type: metadata.id, priority: "medium" } },
  };
}
export async function prepareAudioImport(root, input, context, access) {
  if (input.background !== undefined || input.sprite !== undefined) {
    assetError("INVALID_INPUT", "background and sprite options apply only to image assets.");
  }
  if (input.id !== undefined && !RESOURCE_ID.test(input.id)) {
    assetError("INVALID_RESOURCE_ID", "An imported native game asset ID must be a valid UUID.");
  }
  const target = audioDestination(root, input.assetPath, input.kind);
  const destination = await onDiskSpelling(root, target.folder, target.destination);
  const relativeDestination = projectRelativePath(root, destination);
  if (context.claimedPaths.has(destination)) {
    assetError("ASSET_ALREADY_EXISTS", `${relativeDestination} appears twice in this import.`, destination);
  }
  const source = await resolveProjectPath(root, input.sourcePath ?? destination, { mustExist: true });
  if (path.extname(source).toLowerCase() !== path.extname(destination).toLowerCase()) {
    assetError("INVALID_ASSET_PATH", "The source and destination must have the same file extension.", source);
  }
  await resolveProjectPath(root, destination);
  const sidecar = `${destination}.gbsres`;
  await resolveProjectPath(root, sidecar);
  if (input.sourcePath && (await projectPathExists(root, destination))) {
    assetError("ASSET_ALREADY_EXISTS", `Refusing to overwrite existing ${relativeDestination}.`, destination);
  }
  if (await projectPathExists(root, sidecar)) {
    assetError(
      "ASSET_ALREADY_EXISTS",
      `${relativeDestination} is already registered (${relativeDestination}.gbsres).`,
      sidecar,
    );
  }
  const bytes = await readBoundedAudio(root, source);
  const details = inspectAudio(target.type, path.extname(destination).toLowerCase(), bytes);
  // GB Studio matches a sidecar to its file by the path under assets/music or assets/sounds.
  const filename = path.relative(target.folder, destination).split(path.sep).join("/");
  const name = ensureName(input.name ?? path.basename(filename, path.extname(filename)));
  const id = input.id ?? stableResourceId("asset", input.kind, relativeDestination);
  const symbol = await claimAudio(root, access, context, { kind: input.kind, destination, id, name });
  const metadata = audioMetadata(input.kind, { id, name, symbol, filename, type: target.type });
  return {
    root,
    destination,
    sidecar,
    bytes,
    copiesSource: input.sourcePath !== undefined,
    metadata,
    result: audioResult(metadata, relativeDestination, details),
  };
}
export async function inspectAudioAsset(loaded) {
  const extension = path.extname(loaded.assetPath).toLowerCase();
  const type = AUDIO_TYPES.get(extension);
  if (type === undefined)
    assetError("UNSUPPORTED_ASSET_KIND", `${loaded.assetPath} is not a .uge, .mod, .wav, .vgm or .vgz file.`);
  const bytes = await readBoundedAudio(loaded.projectRoot, loaded.assetPath);
  return audioResult(loaded.metadata, loaded.assetPath, inspectAudio(type, extension, bytes));
}
