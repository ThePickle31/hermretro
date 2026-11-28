// Where a web export is compiled and published: an isolated folder under a trusted parent, and the output replaced
// as a whole under its lock, each file checked to be the one written.
import { environmentValue, isInside, samePath, exists, resolveExistingAncestor } from "./web-build-paths.js";
import path from "node:path";
import os from "node:os";
import { assertSafePlatformPath } from "../platform.js";
import { lstat, realpath, stat, mkdtemp, rm, readdir } from "node:fs/promises";
import { windowsPrivatePath } from "./web-build-signing.js";
import { MAX_ARTIFACT_BYTES } from "./web-build-artifacts.js";
import { isSystemError } from "../shared/files.js";
const BUILD_LOCKS = new Map();
const MAX_WINDOWS_PUBLISH_RETRIES = 6;
async function trustedCompilerTemporaryParent(projectRoot, runtime) {
  const uid = typeof process.getuid === "function" ? process.getuid() : undefined;
  const localData = runtime.localAppData ?? environmentValue(process.env, "LOCALAPPDATA", runtime.platform);
  const candidates =
    runtime.platform === "win32"
      ? [...(localData ? [path.join(localData, "Temp")] : []), os.tmpdir()]
      : [os.tmpdir(), "/tmp"];
  const inspected = new Set();
  for (const candidate of candidates) {
    try {
      assertSafePlatformPath(candidate, runtime.platform);
      const provided = path.resolve(candidate);
      const entry = await lstat(provided);
      // /tmp is a system alias for /private/tmp on macOS; arbitrary
      // environment-selected symbolic links are never trusted.
      if (entry.isSymbolicLink() && (runtime.platform === "win32" || provided !== "/tmp")) continue;
      const canonical = await realpath(provided);
      const identity = runtime.platform === "win32" ? canonical.toLowerCase() : canonical;
      if (inspected.has(identity) || isInside(projectRoot, canonical, runtime.platform)) continue;
      inspected.add(identity);
      const metadata = await stat(canonical);
      if (!metadata.isDirectory()) continue;
      if (runtime.platform === "win32") {
        if (await windowsPrivatePath(canonical, runtime, "temporary")) return canonical;
        continue;
      }
      const privateOwned = uid !== undefined && metadata.uid === uid && (metadata.mode & 0o022) === 0;
      const stickySystem =
        (metadata.mode & 0o1000) !== 0 && (metadata.uid === 0 || (uid !== undefined && metadata.uid === uid));
      if (privateOwned || stickySystem) return canonical;
    } catch {
      // Reject hostile, missing, and inaccessible environment candidates.
    }
  }
  throw new Error("No trusted system temporary directory exists outside the selected native game project.");
}
export async function createIsolatedCompilerDirectory(projectRoot, runtime, resources) {
  const parent = await trustedCompilerTemporaryParent(projectRoot, runtime);
  const directory = await mkdtemp(path.join(parent, "gbs-web-"));
  resources.allocations.push({ kind: "temporary", path: directory, returnedAt: new Date().toISOString() });
  resources.temporary = await resourceIdentity(directory);
  // On a throw the caller independently closes both allocations and preserves the error.
  const metadata = await lstat(directory);
  if (
    metadata.isSymbolicLink() ||
    !metadata.isDirectory() ||
    !samePath(await realpath(directory), directory, runtime.platform) ||
    !samePath(path.dirname(directory), parent, runtime.platform) ||
    isInside(projectRoot, directory, runtime.platform) ||
    (runtime.platform === "win32" && !(await windowsPrivatePath(directory, runtime, "temporary")))
  ) {
    throw new Error("The official game web compiler temporary directory is unsafe.");
  }
  return { directory, parent };
}
export async function removeIsolatedCompilerDirectory(directory, parent, runtime, expected) {
  if (!samePath(await realpath(parent), parent, runtime.platform)) {
    throw new Error("Refusing to remove a game web compiler directory from an altered temporary parent.");
  }
  if (
    !samePath(path.dirname(directory), parent, runtime.platform) ||
    !/^gbs-web-[A-Za-z\d]{6}$/u.test(path.basename(directory))
  ) {
    throw new Error("Refusing to remove an unexpected game web compiler temporary directory.");
  }
  const metadata = await lstat(directory);
  if (
    metadata.isSymbolicLink() ||
    !metadata.isDirectory() ||
    metadata.dev !== expected.identity.dev ||
    metadata.ino !== expected.identity.ino ||
    !samePath(await realpath(directory), directory, runtime.platform) ||
    (runtime.platform === "win32" && !(await windowsPrivatePath(directory, runtime, "temporary")))
  ) {
    throw new Error("Refusing to remove a relocated game web compiler temporary directory.");
  }
  await rm(directory, { recursive: true, force: true });
}
export async function resourceIdentity(directory) {
  const entry = await lstat(directory);
  if (!entry.isDirectory() || entry.isSymbolicLink() || (await realpath(directory)) !== directory) {
    throw new Error("Refusing an unsafe web-build resource directory.");
  }
  return {
    path: directory,
    identity: { dev: entry.dev, ino: entry.ino, uid: entry.uid, mode: entry.mode },
    cleanup: "pending",
  };
}
export async function verifyResource(resource) {
  const actual = await resourceIdentity(resource.path);
  if (JSON.stringify(actual.identity) !== JSON.stringify(resource.identity)) {
    throw new Error("Refusing to remove a replaced web-build resource directory.");
  }
}
export async function sampleResource(resource) {
  const sample = {
    at: new Date().toISOString(),
    entries: 0,
    logicalBytes: 0,
    allocatedBytes: 0,
    complete: false,
  };
  resource.snapshot = sample;
  try {
    await verifyResource(resource);
    const visit = async (candidate) => {
      const entry = await lstat(candidate);
      if (++sample.entries > 32_768) throw new Error("Resource sample entry limit reached.");
      sample.logicalBytes += entry.size;
      sample.allocatedBytes += entry.blocks * 512;
      if (sample.logicalBytes > MAX_ARTIFACT_BYTES) throw new Error("Resource sample byte limit reached.");
      if (entry.isDirectory() && !entry.isSymbolicLink()) {
        for (const name of await readdir(candidate)) await visit(path.join(candidate, name));
      }
    };
    await visit(resource.path);
    await verifyResource(resource);
    sample.complete = true;
  } catch (error) {
    sample.error = error instanceof Error ? error.message : String(error);
  }
}
async function retryPlatformRename(projectRoot, source, destination, runtime, expectedSource) {
  const attempts = runtime.platform === "win32" ? MAX_WINDOWS_PUBLISH_RETRIES : 1;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    if (runtime.platform === "win32") {
      for (const candidate of [source, destination]) {
        assertSafePlatformPath(candidate, runtime.platform);
        if (!isInside(projectRoot, candidate, runtime.platform)) {
          throw new Error("Refusing to publish a web export outside the selected project.");
        }
        const parent = path.dirname(candidate);
        const parentMetadata = await lstat(parent);
        if (
          parentMetadata.isSymbolicLink() ||
          !parentMetadata.isDirectory() ||
          !samePath(await realpath(parent), parent, runtime.platform) ||
          !isInside(projectRoot, parent, runtime.platform)
        ) {
          throw new Error("Refusing to publish through a relocated or reparse-point web output parent.");
        }
      }
      const sourceMetadata = await lstat(source);
      if (
        sourceMetadata.isSymbolicLink() ||
        !sourceMetadata.isDirectory() ||
        !samePath(await realpath(source), source, runtime.platform)
      ) {
        throw new Error("Refusing to publish a relocated or reparse-point web output directory.");
      }
      if (await exists(destination)) {
        throw new Error("Refusing to overwrite an unexpected web output inserted during publication.");
      }
    }
    try {
      // Sampling is best effort; publication must authenticate the allocation
      // immediately before each rename, including a platform retry.
      if (expectedSource) await verifyResource(expectedSource);
      await runtime.rename(source, destination);
      return;
    } catch (error) {
      const retryable =
        isSystemError(error, "EPERM") ||
        isSystemError(error, "EBUSY") ||
        isSystemError(error, "EACCES") ||
        isSystemError(error, "ENOTEMPTY");
      if (runtime.platform !== "win32" || !retryable || attempt + 1 >= attempts) throw error;
      const delay = runtime.retryDelayMs * (attempt + 1);
      if (delay > 0) await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}
export async function replaceOutput(root, staged, output, runtime, resources) {
  await resolveExistingAncestor(root, path.dirname(output), runtime);
  const staging = resources.staging;
  if (!staging || staging.path !== staged) throw new Error("Web publication has no matching staging allocation.");
  // Refuse before moving an existing export aside as well as at the rename.
  await verifyResource(staging);
  if (!(await exists(output))) {
    await retryPlatformRename(root, staged, output, runtime, staging);
    resources.staging.cleanup = "published";
    return;
  }
  const metadata = await lstat(output);
  if (
    metadata.isSymbolicLink() ||
    !metadata.isDirectory() ||
    !samePath(await realpath(output), output, runtime.platform)
  ) {
    throw new Error("Refusing to replace a relocated or symbolic-link game web output.");
  }
  const backup = await mkdtemp(path.join(path.dirname(output), ".web-previous-"));
  resources.allocations.push({ kind: "previous", path: backup, returnedAt: new Date().toISOString() });
  resources.previous = await resourceIdentity(backup);
  await verifyResource(resources.previous);
  await rm(backup, { recursive: true, force: true });
  resources.previous.cleanup = "removed";
  await retryPlatformRename(root, output, backup, runtime);
  resources.previous = await resourceIdentity(backup);
  resources.previous.cleanup = "retained";
  await sampleResource(resources.previous);
  try {
    await retryPlatformRename(root, staged, output, runtime, staging);
    resources.staging.cleanup = "published";
  } catch (error) {
    try {
      await verifyResource(resources.previous);
      await retryPlatformRename(root, backup, output, runtime);
      resources.previous.cleanup = "restored";
    } catch (rollbackError) {
      resources.previous.error = rollbackError instanceof Error ? rollbackError.message : String(rollbackError);
      resources.cleanupErrors.push(`Previous export rollback: ${resources.previous.error}`);
    }
    throw error;
  }
  await verifyResource(resources.previous);
  await rm(backup, { recursive: true, force: true });
  resources.previous.cleanup = "removed";
}
export async function withOutputLock(output, operation) {
  const previous = BUILD_LOCKS.get(output) ?? Promise.resolve();
  const current = previous.catch(() => {}).then(operation);
  const cleanup = current.then(
    () => {},
    () => {},
  );
  BUILD_LOCKS.set(output, cleanup);
  try {
    return await current;
  } finally {
    if (BUILD_LOCKS.get(output) === cleanup) BUILD_LOCKS.delete(output);
  }
}
