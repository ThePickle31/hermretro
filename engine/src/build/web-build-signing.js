// The key a web export's record is signed with: the process's own, or one the user keeps in a folder only they can
// write, checked before it is trusted.
// Project-local files cannot authenticate themselves. Durable signing material
// belongs only to a private toolchain directory outside the selected project.
import { randomBytes, createHash } from "node:crypto";
import { lstat, realpath, mkdir, open, link, unlink } from "node:fs/promises";
import { verifyWindowsPrivatePath, assertSafePlatformPath } from "../platform.js";
import { environmentValue, samePath, isInside, exists } from "./web-build-paths.js";
import path from "node:path";
import { isSystemError } from "../shared/files.js";
import { constants } from "node:fs";
export const PROCESS_WEB_BUILD_ATTESTATION_KEY = randomBytes(32);
const TRUSTED_WEB_BUILD_KEYS = new Map();
async function trustedOwnedDirectory(directory, uid, privateDirectory) {
  try {
    const metadata = await lstat(directory);
    return (
      !metadata.isSymbolicLink() &&
      metadata.isDirectory() &&
      metadata.uid === uid &&
      (metadata.mode & (privateDirectory ? 0o077 : 0o022)) === 0 &&
      (await realpath(directory)) === directory
    );
  } catch {
    return false;
  }
}
export async function windowsPrivatePath(candidate, runtime, purpose) {
  return verifyWindowsPrivatePath(candidate, {
    platform: runtime.platform,
    purpose,
    inspectAcl: runtime.inspectWindowsAcl,
  });
}
async function windowsSigningDirectory(toolchainRoot, projectRoot, runtime) {
  const configured = runtime.localAppData ?? environmentValue(process.env, "LOCALAPPDATA", runtime.platform);
  if (!configured) return null;
  let localDirectory;
  try {
    assertSafePlatformPath(configured, runtime.platform);
    const requested = path.resolve(configured);
    const requestedMetadata = await lstat(requested);
    if (requestedMetadata.isSymbolicLink() || !requestedMetadata.isDirectory()) return null;
    localDirectory = await realpath(requested);
    if (!samePath(localDirectory, requested, runtime.platform)) return null;
    if (!(await windowsPrivatePath(localDirectory, runtime, "secret"))) return null;
  } catch {
    return null;
  }
  const toolchainIdentity = createHash("sha256")
    .update(path.win32.normalize(toolchainRoot).toLowerCase())
    .digest("hex");
  let current = localDirectory;
  for (const segment of ["Codex", "GBStudio", "WebPreview", toolchainIdentity]) {
    current = path.join(current, segment);
    if (isInside(projectRoot, current, runtime.platform)) return null;
    try {
      try {
        await mkdir(current, { mode: 0o700 });
      } catch (error) {
        if (!isSystemError(error, "EEXIST")) return null;
      }
      const metadata = await lstat(current);
      if (
        metadata.isSymbolicLink() ||
        !metadata.isDirectory() ||
        !samePath(await realpath(current), current, runtime.platform) ||
        !(await windowsPrivatePath(current, runtime, "secret"))
      )
        return null;
    } catch {
      return null;
    }
  }
  return current;
}
async function loadTrustedSigningKey(toolchainRoot, projectRoot, runtime) {
  const windows = runtime.platform === "win32";
  const uid = !windows && typeof process.getuid === "function" ? process.getuid() : undefined;
  if (!windows && uid === undefined) return null;
  const localDirectory = windows ? undefined : path.join(toolchainRoot, ".local");
  if (!windows && !(await trustedOwnedDirectory(localDirectory, uid, false))) return null;
  const keyDirectory = windows
    ? await windowsSigningDirectory(toolchainRoot, projectRoot, runtime)
    : path.join(localDirectory, ".codex-web-cache");
  if (!keyDirectory) return null;
  const keyPath = path.join(keyDirectory, "attestation.key");
  try {
    if (!windows) {
      try {
        await mkdir(keyDirectory, { mode: 0o700 });
      } catch (error) {
        if (!isSystemError(error, "EEXIST")) return null;
      }
      if (!(await trustedOwnedDirectory(keyDirectory, uid, true))) return null;
    }
    if (!(await exists(keyPath))) {
      const temporaryPath = path.join(keyDirectory, `.attestation-${randomBytes(12).toString("hex")}`);
      let created;
      try {
        created = await open(
          temporaryPath,
          constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | (windows ? 0 : (constants.O_NOFOLLOW ?? 0)),
          0o600,
        );
        await created.writeFile(randomBytes(32));
        await created.sync();
      } finally {
        await created?.close();
      }
      try {
        // A hard link publishes a fully written private key atomically without
        // allowing simultaneous processes to replace one another's key.
        await link(temporaryPath, keyPath);
      } catch (error) {
        if (!isSystemError(error, "EEXIST")) throw error;
      } finally {
        await unlink(temporaryPath).catch(() => {});
      }
    }
    const before = await lstat(keyPath);
    if (
      before.isSymbolicLink() ||
      !before.isFile() ||
      !samePath(await realpath(keyPath), keyPath, runtime.platform) ||
      (windows && !(await windowsPrivatePath(keyPath, runtime, "secret")))
    )
      return null;
    const descriptor = await open(keyPath, constants.O_RDONLY | (windows ? 0 : (constants.O_NOFOLLOW ?? 0)));
    try {
      const metadata = await descriptor.stat();
      if (
        !metadata.isFile() ||
        metadata.size !== 32 ||
        (!windows && (metadata.uid !== uid || (metadata.mode & 0o777) !== 0o600))
      )
        return null;
      const bytes = Buffer.alloc(33);
      const result = await descriptor.read(bytes, 0, bytes.length, 0);
      if (result.bytesRead !== 32) return null;
      const named = await lstat(keyPath);
      if (
        named.isSymbolicLink() ||
        named.dev !== metadata.dev ||
        named.ino !== metadata.ino ||
        !samePath(await realpath(keyPath), keyPath, runtime.platform) ||
        (windows
          ? !(await windowsPrivatePath(keyDirectory, runtime, "secret")) ||
            !(await windowsPrivatePath(keyPath, runtime, "secret"))
          : !(await trustedOwnedDirectory(keyDirectory, uid, true)) ||
            !(await trustedOwnedDirectory(localDirectory, uid, false)))
      )
        return null;
      return Buffer.from(bytes.subarray(0, 32));
    } finally {
      await descriptor.close();
    }
  } catch {
    return null;
  }
}
export async function signingKey(projectRoot, toolchainRoot, runtime) {
  // A project-owned or overlapping toolchain can be modified through normal
  // project authoring, so it must never contain a trusted durable secret.
  if (
    isInside(projectRoot, toolchainRoot, runtime.platform) ||
    isInside(toolchainRoot, projectRoot, runtime.platform)
  ) {
    return PROCESS_WEB_BUILD_ATTESTATION_KEY;
  }
  const cacheKey =
    runtime.platform === "win32"
      ? `win32:${toolchainRoot.toLowerCase()}:${(runtime.localAppData ?? environmentValue(process.env, "LOCALAPPDATA", runtime.platform) ?? "").toLowerCase()}`
      : toolchainRoot;
  let trusted = TRUSTED_WEB_BUILD_KEYS.get(cacheKey);
  if (!trusted) {
    trusted = loadTrustedSigningKey(toolchainRoot, projectRoot, runtime);
    TRUSTED_WEB_BUILD_KEYS.set(cacheKey, trusted);
  }
  return (await trusted) ?? PROCESS_WEB_BUILD_ATTESTATION_KEY;
}
