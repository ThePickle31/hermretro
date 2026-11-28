// How project.js and its editing tools read and write a project's files: inside its root, with no link followed out of
// it, and each resource's keys kept safe.
import path from "node:path";
import { GameStudioProjectError } from "./project-error.js";
import { realpath, access, readFile, mkdir, lstat, open, rename, rm, readdir } from "node:fs/promises";
import { isObject } from "../shared/values.js";
import { createHash } from "node:crypto";
const FORBIDDEN_KEYS = new Set(["__proto__", "prototype", "constructor"]);
const IMMUTABLE_RESOURCE_KEYS = new Set(["id", "_resourceType", "_index"]);
export function assertWithinRoot(root, candidate) {
  const relative = path.relative(root, candidate);
  if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new GameStudioProjectError(
      "PATH_OUTSIDE_PROJECT",
      `Refusing to access a path outside the native game project: ${candidate}`,
      candidate,
    );
  }
}
export function toRelative(root, candidate) {
  assertWithinRoot(root, candidate);
  return path.relative(root, candidate).split(path.sep).join("/");
}
export async function ensureSafeExistingPath(root, candidate) {
  const absolute = path.resolve(candidate);
  assertWithinRoot(root, absolute);
  let canonical;
  try {
    canonical = await realpath(absolute);
  } catch (error) {
    if (isSystemError(error, "ENOENT")) {
      throw new GameStudioProjectError("RESOURCE_NOT_FOUND", `Resource does not exist: ${absolute}`, absolute);
    }
    throw error;
  }
  assertWithinRoot(root, canonical);
  return canonical;
}
export function isSystemError(error, code) {
  return isObject(error) && error.code === code;
}
export async function exists(candidate) {
  try {
    await access(candidate);
    return true;
  } catch (error) {
    if (isSystemError(error, "ENOENT")) return false;
    throw error;
  }
}
export async function readJson(root, candidate) {
  const safePath = await ensureSafeExistingPath(root, candidate);
  let parsed;
  try {
    parsed = JSON.parse(await readFile(safePath, "utf8"));
  } catch (error) {
    throw new GameStudioProjectError(
      "INVALID_RESOURCE",
      `Could not parse native project resource ${toRelative(root, safePath)}: ${error instanceof Error ? error.message : String(error)}`,
      safePath,
    );
  }
  if (!isObject(parsed)) {
    throw new GameStudioProjectError(
      "INVALID_RESOURCE",
      `Native project resource must contain a JSON object: ${safePath}`,
      safePath,
    );
  }
  return parsed;
}
export async function writeJsonAtomic(root, candidate, value) {
  const absolute = path.resolve(candidate);
  assertWithinRoot(root, absolute);
  const parent = path.dirname(absolute);
  let existingAncestor = parent;
  while (!(await exists(existingAncestor))) {
    existingAncestor = path.dirname(existingAncestor);
  }
  await ensureSafeExistingPath(root, existingAncestor);
  await mkdir(parent, { recursive: true });
  await ensureSafeExistingPath(root, parent);
  if (await exists(absolute)) {
    const targetStat = await lstat(absolute);
    if (targetStat.isSymbolicLink()) {
      throw new GameStudioProjectError("UNSAFE_SYMLINK", `Refusing to overwrite symbolic link ${absolute}`, absolute);
    }
    await ensureSafeExistingPath(root, absolute);
  }
  const temporary = path.join(parent, `.${path.basename(absolute)}.${process.pid}.${Date.now()}.tmp`);
  let handle;
  try {
    handle = await open(temporary, "wx", 0o600);
    await handle.writeFile(`${JSON.stringify(value, null, 2)}\n`, "utf8");
    await handle.sync();
    await handle.close();
    handle = undefined;
    await rename(temporary, absolute);
  } catch (error) {
    if (handle) await handle.close();
    await rm(temporary, { force: true });
    throw error;
  }
}
export function safeSlug(value, fallback) {
  const slug = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return slug || fallback;
}
export function stableId(...parts) {
  const bytes = createHash("sha256").update(parts.join("\u0000")).digest();
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x50;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  const hex = bytes.subarray(0, 16).toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}
export function assertSafeObject(value, label, disallowImmutable = false) {
  for (const [key, child] of Object.entries(value)) {
    if (FORBIDDEN_KEYS.has(key) || (disallowImmutable && IMMUTABLE_RESOURCE_KEYS.has(key))) {
      throw new GameStudioProjectError("INVALID_PROPERTY", `${label} cannot modify reserved property ${key}`);
    }
    if (isObject(child)) assertSafeObject(child, label);
  }
}
export function mergeObjects(existing, updates) {
  assertSafeObject(updates, "Project update");
  const result = { ...existing };
  for (const [key, value] of Object.entries(updates)) {
    const original = result[key];
    result[key] = isObject(original) && isObject(value) ? mergeObjects(original, value) : value;
  }
  return result;
}
export function validateName(value, label) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new GameStudioProjectError("INVALID_INPUT", `${label} must be a non-empty string`);
  }
  return value.trim();
}
export async function walkFiles(root, directory) {
  if (!(await exists(directory))) return [];
  await ensureSafeExistingPath(root, directory);
  const result = [];
  const entries = await readdir(directory, { withFileTypes: true });
  entries.sort((left, right) => left.name.localeCompare(right.name));
  for (const entry of entries) {
    const candidate = path.join(directory, entry.name);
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
      assertWithinRoot(root, destination);
      continue;
    }
    if (entry.isDirectory()) result.push(...(await walkFiles(root, candidate)));
    else if (entry.isFile()) result.push(candidate);
  }
  return result;
}
