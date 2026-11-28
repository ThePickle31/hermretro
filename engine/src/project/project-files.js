import { createHash, randomUUID } from "node:crypto";
import { lstat, mkdir, open, readFile, realpath, rename, rm } from "node:fs/promises";
import path from "node:path";
import { assertSafePlatformPath, isPathWithinRoot, platformPath } from "../platform.js";
import { GameStudioProjectError } from "./project-error.js";
import { isSystemError } from "../shared/files.js";
function validateProjectPath(candidate, platform) {
  try {
    assertSafePlatformPath(candidate, platform);
  } catch (error) {
    throw new GameStudioProjectError(
      "INVALID_RESOURCE_PATH",
      `Invalid native game project resource path: ${error instanceof Error ? error.message : String(error)}`,
      candidate,
    );
  }
}
function platformCandidate(candidate, operations, platform) {
  // Simulated Windows fixtures live on the host's real POSIX filesystem. Still
  // honor both Windows separators so their confinement checks remain genuine.
  return platform === "win32" && operations === path.posix ? candidate.replace(/\\/g, "/") : candidate;
}
function absoluteProjectPath(root, candidate, platform = process.platform) {
  const operations = platformPath(root, platform);
  const normalizedRoot = platformCandidate(root, operations, platform);
  const normalizedCandidate = platformCandidate(candidate, operations, platform);
  return operations.isAbsolute(normalizedCandidate)
    ? operations.resolve(normalizedCandidate)
    : operations.resolve(normalizedRoot, normalizedCandidate);
}
/** Reject lexical traversal before following or creating any filesystem entry. */
export function assertWithinProject(root, candidate, platform = process.platform) {
  validateProjectPath(root, platform);
  validateProjectPath(candidate, platform);
  const operations = platformPath(root, platform);
  const absoluteRoot = operations.resolve(platformCandidate(root, operations, platform));
  const absoluteCandidate = absoluteProjectPath(absoluteRoot, candidate, platform);
  if (!isPathWithinRoot(absoluteRoot, absoluteCandidate, platform)) {
    throw new GameStudioProjectError(
      "PATH_OUTSIDE_PROJECT",
      `Refusing to access a path outside the native game project: ${absoluteCandidate}`,
      absoluteCandidate,
    );
  }
}
export function projectRelativePath(root, candidate, platform = process.platform) {
  assertWithinProject(root, candidate, platform);
  const operations = platformPath(root, platform);
  return operations
    .relative(
      operations.resolve(platformCandidate(root, operations, platform)),
      absoluteProjectPath(root, candidate, platform),
    )
    .split(operations.sep)
    .join("/");
}
async function assertExistingWindowsAncestorsStayInside(
  absoluteRoot,
  absoluteCandidate,
  canonicalRoot,
  operations,
  platform,
) {
  if (platform !== "win32") return;
  const relative = operations.relative(absoluteRoot, absoluteCandidate);
  if (relative === "") return;
  let ancestor = absoluteRoot;
  for (const component of relative.split(operations.sep)) {
    ancestor = operations.join(ancestor, component);
    try {
      assertWithinProject(canonicalRoot, await realpath(ancestor), platform);
    } catch (error) {
      if (isSystemError(error, "ENOENT")) return;
      throw error;
    }
  }
}
/** Resolve existing resources or proposed descendants without trusting escaping symlinks. */
export async function resolveProjectPath(root, candidate, options = {}) {
  const platform = options.platform ?? process.platform;
  validateProjectPath(root, platform);
  validateProjectPath(candidate, platform);
  const operations = platformPath(root, platform);
  const absoluteRoot = operations.resolve(platformCandidate(root, operations, platform));
  const absoluteCandidate = absoluteProjectPath(absoluteRoot, candidate, platform);
  assertWithinProject(absoluteRoot, absoluteCandidate, platform);
  let canonicalRoot;
  try {
    canonicalRoot = await realpath(absoluteRoot);
  } catch (error) {
    if (isSystemError(error, "ENOENT")) {
      throw new GameStudioProjectError(
        "RESOURCE_NOT_FOUND",
        `Native game project root does not exist: ${absoluteRoot}`,
        absoluteRoot,
      );
    }
    throw error;
  }
  // Windows junctions and other reparse points need not advertise themselves
  // as symbolic links. Check every existing component, not just its endpoint.
  await assertExistingWindowsAncestorsStayInside(absoluteRoot, absoluteCandidate, canonicalRoot, operations, platform);
  let existingAncestor = absoluteCandidate;
  let canonicalAncestor;
  while (true) {
    try {
      canonicalAncestor = await realpath(existingAncestor);
      break;
    } catch (error) {
      if (!isSystemError(error, "ENOENT")) throw error;
      try {
        const entry = await lstat(existingAncestor);
        if (entry.isSymbolicLink()) {
          throw new GameStudioProjectError(
            "UNSAFE_SYMLINK",
            `Refusing to access a dangling symbolic link: ${existingAncestor}`,
            existingAncestor,
          );
        }
      } catch (entryError) {
        if (!isSystemError(entryError, "ENOENT")) throw entryError;
      }
      if (options.mustExist) {
        throw new GameStudioProjectError(
          "RESOURCE_NOT_FOUND",
          `Resource does not exist: ${absoluteCandidate}`,
          absoluteCandidate,
        );
      }
      existingAncestor = operations.dirname(existingAncestor);
    }
  }
  assertWithinProject(canonicalRoot, canonicalAncestor, platform);
  const resolved = operations.resolve(canonicalAncestor, operations.relative(existingAncestor, absoluteCandidate));
  assertWithinProject(canonicalRoot, resolved, platform);
  if (options.allowRoot === false && operations.relative(canonicalRoot, resolved) === "") {
    throw new GameStudioProjectError(
      "INVALID_RESOURCE_PATH",
      "A native project resource path must identify a descendant of the project root",
      absoluteCandidate,
    );
  }
  return resolved;
}
export async function projectPathExists(root, candidate) {
  try {
    await resolveProjectPath(root, candidate, { mustExist: true });
    return true;
  } catch (error) {
    if (error instanceof GameStudioProjectError && error.code === "RESOURCE_NOT_FOUND") return false;
    throw error;
  }
}
/** Parse and hash one confined resource from exactly the same filesystem read. */
export async function readProjectJsonWithRevision(root, candidate) {
  const resourcePath = await resolveProjectPath(root, candidate, { mustExist: true, allowRoot: false });
  let parsed;
  let content;
  try {
    content = await readFile(resourcePath);
    parsed = JSON.parse(content.toString("utf8"));
  } catch (error) {
    throw new GameStudioProjectError(
      "INVALID_RESOURCE",
      `Could not parse native project resource ${projectRelativePath(await realpath(root), resourcePath)}: ${error instanceof Error ? error.message : String(error)}`,
      resourcePath,
    );
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new GameStudioProjectError(
      "INVALID_RESOURCE",
      `Native project resource must contain a JSON object: ${resourcePath}`,
      resourcePath,
    );
  }
  return {
    resourcePath,
    json: parsed,
    revision: createHash("sha256").update(content).digest("hex"),
  };
}
export async function readProjectJson(root, candidate) {
  return (await readProjectJsonWithRevision(root, candidate)).json;
}
/** Replace exact resource bytes without following its target symlink or leaking temporary files. */
export async function writeProjectBytesAtomic(root, candidate, value) {
  const absoluteCandidate = absoluteProjectPath(root, candidate);
  const resourcePath = await resolveProjectPath(root, absoluteCandidate, { allowRoot: false });
  const parentPath = path.dirname(resourcePath);
  await mkdir(parentPath, { recursive: true });
  const safeParent = await resolveProjectPath(root, parentPath, { mustExist: true });
  try {
    const entry = await lstat(absoluteCandidate);
    if (entry.isSymbolicLink()) {
      throw new GameStudioProjectError(
        "UNSAFE_SYMLINK",
        `Refusing to overwrite symbolic link ${absoluteCandidate}`,
        absoluteCandidate,
      );
    }
  } catch (error) {
    if (!isSystemError(error, "ENOENT")) throw error;
  }
  // Recheck after creating parents so an exchanged ancestor cannot escape the root.
  const confirmedTarget = await resolveProjectPath(root, absoluteCandidate, { allowRoot: false });
  if (path.dirname(confirmedTarget) !== safeParent || confirmedTarget !== resourcePath) {
    throw new GameStudioProjectError(
      "UNSAFE_SYMLINK",
      `The native project resource location changed while preparing ${absoluteCandidate}`,
      absoluteCandidate,
    );
  }
  const temporaryPath = path.join(safeParent, `.${path.basename(resourcePath)}.${process.pid}.${randomUUID()}.tmp`);
  let handle;
  try {
    handle = await open(temporaryPath, "wx", 0o600);
    await handle.writeFile(value);
    await handle.sync();
    await handle.close();
    handle = undefined;
    await rename(temporaryPath, resourcePath);
  } catch (error) {
    if (handle) await handle.close();
    await rm(temporaryPath, { force: true });
    throw error;
  }
}
/** Preserve the native, indented JSON resource encoding and trailing newline. */
export async function writeProjectJsonAtomic(root, candidate, value) {
  await writeProjectBytesAtomic(root, candidate, Buffer.from(`${JSON.stringify(value, null, 2)}\n`, "utf8"));
}
export async function resourceRevision(root, candidate) {
  const resourcePath = await resolveProjectPath(root, candidate, { mustExist: true, allowRoot: false });
  return createHash("sha256")
    .update(await readFile(resourcePath))
    .digest("hex");
}
/** Preserve the UUID-v5-compatible IDs used by existing scene and actor authoring. */
export function stableResourceId(...parts) {
  const bytes = createHash("sha256").update(parts.join("\u0000")).digest();
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x50;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  const hexadecimal = bytes.subarray(0, 16).toString("hex");
  return `${hexadecimal.slice(0, 8)}-${hexadecimal.slice(8, 12)}-${hexadecimal.slice(12, 16)}-${hexadecimal.slice(16, 20)}-${hexadecimal.slice(20, 32)}`;
}
export function resourceSlug(value, fallback = "resource") {
  const slug = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return slug || fallback;
}
export function nextResourceIndex(resources) {
  return (
    resources.reduce((highest, resource) => {
      const index = resource._index;
      return typeof index === "number" && Number.isFinite(index) ? Math.max(highest, index) : highest;
    }, -1) + 1
  );
}
