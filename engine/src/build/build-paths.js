// Where a build reads and writes: containment in the project, a path compared as its system compares it, and the
// build's settings from the environment.
import { isPathWithinRoot, readPlatformEnvironmentVariable, assertSafePlatformPath } from "../platform.js";
import path from "node:path";
import { constants } from "node:fs";
import { realpath, access, lstat, open } from "node:fs/promises";
export function isInside(root, candidate) {
  return isPathWithinRoot(root, candidate);
}
export function samePlatformPath(first, second) {
  if (process.platform !== "win32") {
    return first === second;
  }
  return isPathWithinRoot(first, second, "win32") && isPathWithinRoot(second, first, "win32");
}
export function configuredEnvironmentValue(name) {
  return readPlatformEnvironmentVariable(process.env, name);
}
export async function resolveExistingWithinRoot(root, input) {
  assertSafePlatformPath(input);
  const absolute = path.resolve(root, input);
  if (!isInside(root, absolute)) {
    throw new Error(`Path escapes the project root: ${input}`);
  }
  const canonical = await realpath(absolute);
  if (!isInside(root, canonical)) {
    throw new Error(`Path resolves outside the project root: ${input}`);
  }
  return canonical;
}
export async function resolveOutputWithinRoot(root, input) {
  assertSafePlatformPath(input);
  const absolute = path.resolve(root, input);
  if (!isInside(root, absolute)) {
    throw new Error(`Output path escapes the project root: ${input}`);
  }
  let ancestor = absolute;
  while (true) {
    try {
      const canonicalAncestor = await realpath(ancestor);
      if (!isInside(root, canonicalAncestor)) {
        throw new Error(`Output path resolves outside the project root: ${input}`);
      }
      return absolute;
    } catch (error) {
      if (!(error instanceof Error) || !("code" in error) || error.code !== "ENOENT") {
        throw error;
      }
      const parent = path.dirname(ancestor);
      if (parent === ancestor || !isInside(root, parent)) {
        throw new Error(`Output path escapes the project root: ${input}`);
      }
      ancestor = parent;
    }
  }
}
export async function exists(candidate) {
  try {
    await access(candidate);
    return true;
  } catch {
    return false;
  }
}

/** Read a bounded file at its canonical path, rejecting changes while it is open. */
export async function readRegularBytes(absolute, limit, label) {
  const before = await lstat(absolute);
  if (!before.isFile() || before.size > limit || !samePlatformPath(await realpath(absolute), absolute)) {
    throw new Error(`${label} must be a real regular file no larger than ${limit} bytes`);
  }
  const sameFile = (a, b) =>
    ["dev", "ino", "size", "mode", "nlink", "uid", "gid", "mtimeMs", "ctimeMs"].every((key) => a[key] === b[key]);
  const handle = await open(absolute, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0));
  let bytes;
  try {
    const opened = await handle.stat();
    if (!opened.isFile() || !sameFile(before, opened)) throw new Error(`${label} changed while opening`);
    bytes = Buffer.alloc(before.size);
    let offset = 0;
    while (offset < bytes.length) {
      const read = await handle.read(bytes, offset, bytes.length - offset, offset);
      if (read.bytesRead === 0) throw new Error(`${label} changed while reading`);
      offset += read.bytesRead;
    }
    const extra = await handle.read(Buffer.alloc(1), 0, 1, offset);
    if (
      extra.bytesRead !== 0 ||
      !sameFile(opened, await handle.stat()) ||
      !sameFile(opened, await lstat(absolute)) ||
      !samePlatformPath(await realpath(absolute), absolute)
    ) {
      throw new Error(`${label} changed while reading`);
    }
  } finally {
    await handle.close();
  }
  return bytes;
}
