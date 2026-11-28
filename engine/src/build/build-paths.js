// Where a build reads and writes: containment in the project, a path compared as its system compares it, and the
// build's settings from the environment.
import { isPathWithinRoot, readPlatformEnvironmentVariable, assertSafePlatformPath } from "../platform.js";
import path from "node:path";
import { realpath, access } from "node:fs/promises";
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
