import { createHash } from "node:crypto";
import { lstat, mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";
import { isMissing } from "../project/project-creation.js";
import { readRegularBytes } from "./build-paths.js";

export const C_SOURCE_LIMITS = Object.freeze({
  files: 5_000,
  fileBytes: 20 * 1024 * 1024,
  totalBytes: 50 * 1024 * 1024,
});
const DIGEST_PREFIX = "hermretro\0export-sources\0v1\0";

function invalidSources(message, resourcePath) {
  return new GameStudioProjectError("INVALID_C_SOURCES", message, resourcePath);
}
const skippedFolder = (name) => name.startsWith(".") || name === "__pycache__";
const skippedFile = (name) => name.startsWith(".") || name.endsWith(".bak") || name.endsWith(".new");
const byUtf8 = (left, right) => Buffer.compare(Buffer.from(left), Buffer.from(right));
const slashed = (relative) => relative.split(path.sep).join("/");

/** The game's paths a C build reads, from the game's folder: its project file, then src/ and assets/ as they stand. */
async function sourcePaths(root, descriptor) {
  const found = [];
  const visit = async (relative) => {
    let details;
    try {
      details = await lstat(path.join(root, relative));
    } catch (error) {
      if (isMissing(error)) return;
      throw error;
    }
    const name = slashed(relative);
    if (details.isSymbolicLink()) throw invalidSources(`${name} is a link: a C build reads regular files only.`, name);
    if (details.isFile()) {
      found.push({ relative, name, size: details.size });
    } else if (details.isDirectory()) {
      const entries = (await readdir(path.join(root, relative), { withFileTypes: true })).sort((left, right) =>
        byUtf8(left.name, right.name),
      );
      for (const entry of entries) {
        if (!(entry.isDirectory() ? skippedFolder(entry.name) : skippedFile(entry.name))) {
          await visit(path.join(relative, entry.name));
        }
      }
    } else {
      throw invalidSources(`${name} is not a regular file or folder: a C build reads regular files only.`, name);
    }
    if (found.length > C_SOURCE_LIMITS.files) {
      throw invalidSources(`A C build reads at most ${C_SOURCE_LIMITS.files} files from gbdk.json, src/ and assets/.`);
    }
  };
  for (const input of [descriptor, "src", "assets"]) await visit(input);
  return found;
}

/** Copies what the build reads into `staging`, hashing each file as it is copied: their paths with / and SHA-256.
 * `descriptor` is the project file's name in the game's folder, which the copy keeps. */
export async function stageCSources(root, staging, descriptor) {
  const files = [];
  let total = 0;
  for (const { relative, name, size } of await sourcePaths(root, descriptor)) {
    if (size > C_SOURCE_LIMITS.fileBytes) {
      throw invalidSources(
        `${name} is larger than ${C_SOURCE_LIMITS.fileBytes} bytes, a C build's limit for one file.`,
        name,
      );
    }
    const bytes = await readRegularBytes(path.join(root, relative), C_SOURCE_LIMITS.fileBytes, name);
    total += bytes.length;
    if (total > C_SOURCE_LIMITS.totalBytes) {
      throw invalidSources(
        `gbdk.json, src/ and assets/ hold more than ${C_SOURCE_LIMITS.totalBytes} bytes, a C build's limit.`,
      );
    }
    const destination = path.join(staging, relative);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, bytes, { flag: "wx" });
    files.push({ path: name, sha256: createHash("sha256").update(bytes).digest("hex") });
  }
  return files.sort((left, right) => byUtf8(left.path, right.path));
}

/** The digest of a game's sources, as hermretro's library computes it (`freshness.digest_from`). */
export function sourcesDigest(files) {
  const digest = createHash("sha256").update(DIGEST_PREFIX);
  for (const file of [...files].sort((left, right) => byUtf8(left.path, right.path))) {
    digest.update(`${file.path}\0${file.sha256}\0`);
  }
  return digest.digest("hex");
}
