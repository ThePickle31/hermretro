// Where a live session's battery saves are kept: a folder under the authorized project for the exact ROM (by its
// SHA-256), marked with its owner, schema and ROM, kept apart from every other save and checked to be the same folder
// each time. A later session of the same ROM from the same project plays on with those saves.
import { lstat, realpath, open, mkdir, opendir } from "node:fs/promises";
import path from "node:path";
import { constants } from "node:fs";
import { canonical } from "./chromatic-values.js";
import { ChromaticDeviceError } from "./chromatic-errors.js";
const SAVE_OWNER = "codex-gb-studio-live-demo-saves-v1";
const SAVE_MARKER = ".codex-live-demo.json";
function saveOwned(info, directory) {
  if (
    info.isSymbolicLink() ||
    (directory ? !info.isDirectory() : !info.isFile() || info.nlink !== 1) ||
    (typeof process.getuid === "function" && info.uid !== process.getuid()) ||
    (process.platform !== "win32" && info.mode & 0o022)
  ) {
    throw new Error("Live-demo saves require owned, unredirected directories and regular files.");
  }
}
function sameSaveIdentity(a, b) {
  // Creating a child legitimately changes a POSIX directory's link count.
  const keys = ["dev", "ino", "uid", "gid", "mode", ...(a.isDirectory() && b.isDirectory() ? [] : ["nlink"])];
  return keys.every((key) => a[key] === b[key]);
}
async function saveDirectory(filename) {
  const info = await lstat(filename);
  saveOwned(info, true);
  if ((await realpath(filename)) !== filename) throw new Error("Live-demo save path is redirected.");
  return info;
}
async function saveMarker(directory, expected, create) {
  const filename = path.join(directory, SAVE_MARKER);
  if (create) {
    const handle = await open(filename, "wx", 0o600);
    try {
      await handle.writeFile(JSON.stringify(expected) + "\n");
      await handle.sync();
    } finally {
      await handle.close();
    }
  }
  const before = await lstat(filename);
  saveOwned(before, false);
  if (before.size > 4096) throw new Error("Live-demo save marker is too large.");
  const handle = await open(filename, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0));
  try {
    const opened = await handle.stat();
    saveOwned(opened, false);
    if (!sameSaveIdentity(before, opened) || opened.size !== before.size)
      throw new Error("Live-demo save marker changed while opening.");
    const bytes = Buffer.alloc(opened.size);
    const { bytesRead } = await handle.read(bytes, 0, bytes.length, 0);
    const after = await handle.stat();
    if (
      bytesRead !== bytes.length ||
      !sameSaveIdentity(opened, after) ||
      after.size !== opened.size ||
      after.mtimeMs !== opened.mtimeMs ||
      after.ctimeMs !== opened.ctimeMs ||
      !sameSaveIdentity(after, await lstat(filename)) ||
      (await realpath(filename)) !== filename ||
      canonical(JSON.parse(bytes.toString("utf8"))) !== canonical(expected)
    ) {
      throw new Error("Live-demo save marker does not match this owner and ROM.");
    }
  } finally {
    await handle.close();
  }
}
export async function isolatedLiveSaves(root, sha256, create) {
  try {
    let current = path.resolve(root);
    await saveDirectory(current);
    for (const segment of ["artifacts", "chromatic-live-saves", sha256]) {
      const parent = current;
      const parentInfo = await saveDirectory(parent);
      current = path.join(parent, segment);
      let created = false;
      if (create) {
        try {
          await mkdir(current, { mode: 0o700 });
          created = true;
        } catch (error) {
          if (error.code !== "EEXIST") throw error;
        }
      }
      await saveDirectory(current);
      if (!sameSaveIdentity(parentInfo, await saveDirectory(parent))) throw new Error("Live-demo save parent changed.");
      if (segment !== "artifacts")
        await saveMarker(
          current,
          {
            owner: SAVE_OWNER,
            schemaVersion: 1,
            ...(segment === sha256 ? { romSha256: sha256 } : {}),
          },
          created,
        );
    }
    let entries = 0;
    let totalBytes = 0;
    async function inspectTree(directory, depth) {
      if (depth > 4) throw new Error("Live-demo save directory exceeds its depth limit.");
      const before = await saveDirectory(directory);
      for await (const entry of await opendir(directory)) {
        if (++entries > 256) throw new Error("Live-demo save directory exceeds its entry limit.");
        const filename = path.join(directory, entry.name);
        const info = await lstat(filename);
        saveOwned(info, info.isDirectory());
        if ((await realpath(filename)) !== filename) throw new Error("Live-demo save member is redirected.");
        if (info.isDirectory()) await inspectTree(filename, depth + 1);
        else {
          totalBytes += info.size;
          if (info.size > 8 * 1024 * 1024 || totalBytes > 32 * 1024 * 1024)
            throw new Error("Live-demo saves exceed their byte limit.");
        }
      }
      const after = await saveDirectory(directory);
      if (
        !sameSaveIdentity(before, after) ||
        before.nlink !== after.nlink ||
        before.mtimeMs !== after.mtimeMs ||
        before.ctimeMs !== after.ctimeMs
      ) {
        throw new Error("Live-demo save directory changed during inspection.");
      }
    }
    await inspectTree(current, 0);
    return current;
  } catch (error) {
    throw new ChromaticDeviceError("CHROMATIC_SAVE_UNSAFE", error instanceof Error ? error.message : String(error));
  }
}
