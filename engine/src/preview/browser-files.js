// The engine's browser scripts as this process read them. Each page's list (the player's ANNOTATION_FILES, the capture
// page's ASSETS) is read once, when its service is made as the server starts, and served from memory for the life of
// the process: once that read has completed, an engine tree updated in place under a running worker no longer reaches
// its pages (a tree updated while the read runs, file by file, can still give it mixed scripts). readAnnotationFile
// reads one trusted file: canonical, regular, bounded and unchanged while it is read.
import { open, realpath, lstat } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import { isPathWithinRoot, assertSafePlatformPath } from "../platform.js";
import { verifyAssetPath, pathsMatch } from "./web-preview-common.js";
const MAX_ANNOTATION_FILE_BYTES = 1024 * 1024;
/**
 * `names` (slash-separated, relative to `root`) read from `root`, as a promise of a `Map` from each name to its bytes.
 * The promise's rejection is handled here: each page that awaits it when it opens gets the error.
 */
export function readBrowserFiles(root, names, platform) {
  const reading = (async () => {
    const resolved = path.resolve(root);
    if (platform === "win32") assertSafePlatformPath(resolved, platform);
    const directory = await lstat(resolved);
    if (
      !directory.isDirectory() ||
      directory.isSymbolicLink() ||
      !pathsMatch(await realpath(resolved), resolved, platform)
    ) {
      throw new Error("Annotation assets must use a canonical directory without links or reparse points.");
    }
    const files = new Map();
    for (const name of names)
      files.set(name, await readAnnotationFile(resolved, name.split("/").join(path.sep), platform));
    return files;
  })();
  reading.catch(() => {});
  return reading;
}
export async function readAnnotationFile(root, relative, platform, maximum = MAX_ANNOTATION_FILE_BYTES) {
  const filename = await verifyAssetPath(root, relative, platform);
  if (filename === null) throw new Error(`Annotation input must be a canonical regular file: ${relative}`);
  // Nonblocking open also prevents a regular file swapped for a FIFO from
  // holding startup before the descriptor's type can be checked.
  const handle = await open(
    filename,
    constants.O_RDONLY | (platform === "win32" ? 0 : constants.O_NOFOLLOW | constants.O_NONBLOCK),
  );
  try {
    const before = await handle.stat();
    if (!before.isFile() || !Number.isSafeInteger(before.size) || before.size < 1 || before.size > maximum) {
      throw new Error(`Annotation input must contain 1–${maximum} bytes: ${relative}`);
    }
    // The extra byte detects growth without allowing a replaced or growing file
    // to turn this bounded startup read into an unbounded allocation.
    const bytes = Buffer.alloc(before.size + 1);
    let offset = 0;
    while (offset < bytes.length) {
      const { bytesRead } = await handle.read(bytes, offset, bytes.length - offset, offset);
      if (bytesRead === 0) break;
      offset += bytesRead;
    }
    const after = await handle.stat();
    const canonical = await realpath(filename);
    const named = await lstat(filename);
    if (
      !pathsMatch(canonical, filename, platform) ||
      !isPathWithinRoot(root, canonical, platform) ||
      named.isSymbolicLink() ||
      !named.isFile() ||
      before.dev !== named.dev ||
      before.ino !== named.ino ||
      offset !== before.size ||
      after.size !== before.size ||
      named.size !== before.size ||
      after.mtimeMs !== before.mtimeMs ||
      after.ctimeMs !== before.ctimeMs ||
      named.mtimeMs !== after.mtimeMs ||
      named.ctimeMs !== after.ctimeMs
    ) {
      throw new Error(`Annotation input changed while reading it: ${relative}`);
    }
    return bytes.subarray(0, offset);
  } finally {
    await handle.close();
  }
}
