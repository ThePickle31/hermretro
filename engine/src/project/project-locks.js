// A project's write locks: one per resource, and the project's own, each a record of its owner. The project's lock,
// when its owner has died, is recovered, the recovery itself held by one process at a time.
import { GameStudioProjectError } from "./project-error.js";
import { userInfo, hostname } from "node:os";
import { createHash, randomUUID } from "node:crypto";
import path from "node:path";
import { realpath, mkdir, lstat, open, link, unlink } from "node:fs/promises";
import { isSystemError, sameFile } from "../shared/files.js";
import { constants } from "node:fs";
import { resolveProjectPath } from "./project-files.js";
import { setTimeout as delay } from "node:timers/promises";
const RESOURCE_LOCK_TIMEOUT_MS = 5_000;
const RESOURCE_LOCK_POLL_MS = 25;
const PROJECT_LOCK_RECORD_MAX_BYTES = 1_024;
const PROJECT_RECOVERY_MAX_DEPTH = 8;
function resourceLockError(resourcePath, detail) {
  return new GameStudioProjectError(
    "RESOURCE_WRITE_LOCKED",
    `${detail} No unverified lock was removed; retry only after the blocking owner is known to have released it.`,
    resourcePath,
  );
}
function resourceLockOwner() {
  if (process.platform === "win32") {
    const user = userInfo();
    const identity = createHash("sha256")
      .update(`${user.homedir.toLowerCase()}\0${user.username.toLowerCase()}`)
      .digest("hex");
    // os.tmpdir() honors caller-controlled TEMP; independent plugin processes must choose the same root.
    return { key: identity, temporaryBase: path.join(user.homedir, "AppData", "Local", "Temp") };
  }
  const uid = BigInt(process.geteuid?.() ?? process.getuid?.() ?? userInfo().uid);
  // /tmp is the host-owned shared namespace; on macOS realpath resolves it to /private/tmp.
  return { uid, key: String(uid), temporaryBase: "/tmp" };
}
function privateResourceLockEntry(entry, uid) {
  return uid === undefined || (entry.uid === uid && (entry.mode & 63n) === 0n);
}
async function resourceLockDirectory(resourcePath) {
  try {
    const owner = resourceLockOwner();
    const temporaryBase = await realpath(owner.temporaryBase);
    const directory = path.join(temporaryBase, `codex-gb-studio-resource-locks-v1-${owner.key}`);
    try {
      await mkdir(directory, { mode: 0o700 });
    } catch (error) {
      if (!isSystemError(error, "EEXIST")) throw error;
    }
    const entry = await lstat(directory, { bigint: true });
    if (
      !entry.isDirectory() ||
      entry.isSymbolicLink() ||
      !privateResourceLockEntry(entry, owner.uid) ||
      (await realpath(directory)) !== directory
    ) {
      throw new Error("the per-user lock directory is not a private canonical directory");
    }
    return { directory, uid: owner.uid };
  } catch (error) {
    throw resourceLockError(
      resourcePath,
      `Cannot establish the private project-resource lock directory: ${error instanceof Error ? error.message : String(error)}.`,
    );
  }
}
async function resourceLockFile(lockPath, resourcePath, uid, maximumLinks = 1n) {
  try {
    const entry = await lstat(lockPath, { bigint: true });
    if (
      !entry.isFile() ||
      entry.isSymbolicLink() ||
      entry.nlink < 1n ||
      entry.nlink > maximumLinks ||
      !privateResourceLockEntry(entry, uid)
    ) {
      throw resourceLockError(resourcePath, "The existing project-resource lock is not a private regular file.");
    }
    return entry;
  } catch (error) {
    if (isSystemError(error, "ENOENT")) return undefined;
    throw error;
  }
}
function projectLockRecord(scope, token) {
  return { version: 2, scope, token, pid: process.pid, hostname: hostname(), acquiredAt: new Date().toISOString() };
}
function parseRecoverableProjectLockRecord(content, scope) {
  try {
    const value = JSON.parse(content.toString("utf8"));
    if (typeof value !== "object" || value === null || Array.isArray(value)) return undefined;
    const record = value;
    if (
      record.version !== 2 ||
      record.scope !== scope ||
      typeof record.token !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(record.token) ||
      typeof record.pid !== "number" ||
      !Number.isSafeInteger(record.pid) ||
      record.pid < 1 ||
      record.pid > 2_147_483_647 ||
      typeof record.hostname !== "string" ||
      record.hostname.length < 1 ||
      record.hostname !== hostname() ||
      typeof record.acquiredAt !== "string" ||
      !Number.isFinite(Date.parse(record.acquiredAt)) ||
      new Date(record.acquiredAt).toISOString() !== record.acquiredAt
    )
      return undefined;
    return record;
  } catch {
    return undefined;
  }
}
async function readRecoverableProjectLock(lockPath, resourcePath, uid, scope) {
  const maximumLinks = 2n;
  const initial = await resourceLockFile(lockPath, resourcePath, uid, maximumLinks);
  if (!initial || initial.size < 1n || initial.size > BigInt(PROJECT_LOCK_RECORD_MAX_BYTES)) return undefined;
  let handle;
  try {
    handle = await open(lockPath, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  } catch (error) {
    if (isSystemError(error, "ENOENT")) return undefined;
    throw resourceLockError(
      resourcePath,
      `Cannot inspect a project lock owner: ${error instanceof Error ? error.message : String(error)}.`,
    );
  }
  try {
    const opened = await handle.stat({ bigint: true });
    if (
      !sameFile(initial, opened) ||
      opened.size !== initial.size ||
      opened.mtimeNs !== initial.mtimeNs ||
      opened.ctimeNs !== initial.ctimeNs
    )
      return undefined;
    const content = Buffer.alloc(PROJECT_LOCK_RECORD_MAX_BYTES + 1);
    const { bytesRead } = await handle.read(content, 0, content.length, 0);
    const closed = await handle.stat({ bigint: true });
    if (
      !sameFile(opened, closed) ||
      closed.size !== BigInt(bytesRead) ||
      opened.mtimeNs !== closed.mtimeNs ||
      opened.ctimeNs !== closed.ctimeNs
    )
      return undefined;
    const record = parseRecoverableProjectLockRecord(content.subarray(0, bytesRead), scope);
    if (!record) return undefined;
    const current = await resourceLockFile(lockPath, resourcePath, uid, maximumLinks);
    if (
      !current ||
      !sameFile(closed, current) ||
      current.size !== closed.size ||
      current.mtimeNs !== closed.mtimeNs ||
      current.ctimeNs !== closed.ctimeNs
    )
      return undefined;
    if (current.nlink === 2n) {
      const staging = await resourceLockFile(
        projectRecoveryPendingPath(lockPath, record.token),
        resourcePath,
        uid,
        maximumLinks,
      );
      if (!staging || !sameFile(current, staging)) return undefined;
    }
    return { entry: current, record };
  } finally {
    await handle.close();
  }
}
function sameRecoverableProjectLock(left, right) {
  return (
    sameFile(left.entry, right.entry) &&
    left.record.scope === right.record.scope &&
    left.record.token === right.record.token &&
    left.record.pid === right.record.pid &&
    left.record.hostname === right.record.hostname &&
    left.record.acquiredAt === right.record.acquiredAt
  );
}
function projectLockOwnerIsDead(record) {
  if (record.hostname !== hostname() || record.pid === process.pid) return false;
  try {
    process.kill(record.pid, 0);
    return false;
  } catch (error) {
    return isSystemError(error, "ESRCH");
  }
}
function projectRecoveryPath(lockPath, token) {
  const key = createHash("sha256").update(`project-recovery\0${lockPath}\0${token}`).digest("hex");
  return path.join(path.dirname(lockPath), `${key}.recovery`);
}
function projectRecoveryPendingPath(electionPath, token) {
  return `${electionPath}.${token}.pending`;
}
/** Atomically publish already-complete project/election metadata so death cannot strand an empty lock. */
async function publishRecoverableProjectLock(lockPath, resourcePath, scope) {
  const token = randomUUID();
  const pendingPath = projectRecoveryPendingPath(lockPath, token);
  let pending;
  let published = false;
  try {
    pending = await open(pendingPath, "wx", 0o600);
    await pending.writeFile(JSON.stringify(projectLockRecord(scope, token)));
    await pending.sync();
    try {
      await link(pendingPath, lockPath);
      published = true;
    } catch (error) {
      if (isSystemError(error, "EEXIST")) return undefined;
      throw resourceLockError(
        resourcePath,
        `Cannot publish private ${scope} lock metadata: ${error instanceof Error ? error.message : String(error)}.`,
      );
    }
  } finally {
    let stagingRemoved = false;
    try {
      try {
        await unlink(pendingPath);
      } catch (error) {
        if (!isSystemError(error, "ENOENT"))
          // hermretro: allow no-unsafe-finally — caught by the try around it, which reports it as the staging file's lock error
          throw error;
      }
      stagingRemoved = true;
    } catch (error) {
      if (published && pending) {
        const held = await pending.stat({ bigint: true });
        const current = await readRecoverableProjectLock(lockPath, resourcePath, resourceLockOwner().uid, scope);
        if (current?.record.token === token && sameFile(held, current.entry)) {
          try {
            await unlink(lockPath);
          } catch (releaseError) {
            if (!isSystemError(releaseError, "ENOENT"))
              // hermretro: allow no-unsafe-finally — a lock this operation published and cannot remove outranks the staging file's error
              throw releaseError;
          }
        }
      }
      // hermretro: allow no-unsafe-finally — a staging file that cannot be removed stops the operation; the error before it is in its message
      throw resourceLockError(
        resourcePath,
        `Cannot remove a ${scope} lock staging file: ${error instanceof Error ? error.message : String(error)}.`,
      );
    } finally {
      if ((!published || !stagingRemoved) && pending) await pending.close();
    }
  }
  return pending ? { token, handle: pending } : undefined;
}
async function publishProjectRecoveryElection(electionPath, resourcePath) {
  const published = await publishRecoverableProjectLock(electionPath, resourcePath, "project-recovery");
  if (!published) return undefined;
  await published.handle.close();
  return published.token;
}
async function releaseProjectRecoveryElection(electionPath, resourcePath, uid, token) {
  let handle;
  try {
    handle = await open(electionPath, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  } catch (error) {
    throw resourceLockError(
      resourcePath,
      `Cannot release a project lock recovery election: ${error instanceof Error ? error.message : String(error)}.`,
    );
  }
  await releaseResourceLock(handle, electionPath, resourcePath, uid, token);
}
/** Caller holds the token-specific election, so cooperating successors cannot be mistaken for this owner. */
async function removeVerifiedDeadProjectLock(lockPath, resourcePath, uid, stale) {
  const current = await readRecoverableProjectLock(lockPath, resourcePath, uid, stale.record.scope);
  if (!current || !sameRecoverableProjectLock(stale, current) || !projectLockOwnerIsDead(current.record)) return false;
  const confirmed = await readRecoverableProjectLock(lockPath, resourcePath, uid, stale.record.scope);
  if (!confirmed || !sameRecoverableProjectLock(current, confirmed) || !projectLockOwnerIsDead(confirmed.record))
    return false;
  try {
    await unlink(lockPath);
  } catch (error) {
    if (isSystemError(error, "ENOENT")) return false;
    throw resourceLockError(
      resourcePath,
      `Cannot remove a verified dead project lock owner: ${error instanceof Error ? error.message : String(error)}.`,
    );
  }
  // Any publisher can die between publishing its hard link and removing the unique staging link.
  const pendingPath = projectRecoveryPendingPath(lockPath, stale.record.token);
  const pending = await resourceLockFile(pendingPath, resourcePath, uid);
  if (pending && sameFile(pending, confirmed.entry)) {
    try {
      await unlink(pendingPath);
    } catch (error) {
      if (!isSystemError(error, "ENOENT")) throw error;
    }
  }
  return true;
}
async function acquireProjectRecoveryElection(electionPath, resourcePath, uid, depth = 0) {
  const existing = await resourceLockFile(electionPath, resourcePath, uid, 2n);
  const token = existing ? undefined : await publishProjectRecoveryElection(electionPath, resourcePath);
  if (token) return token;
  if (depth >= PROJECT_RECOVERY_MAX_DEPTH) return undefined;
  const stale = await readRecoverableProjectLock(electionPath, resourcePath, uid, "project-recovery");
  if (!stale || !projectLockOwnerIsDead(stale.record)) return undefined;
  const nextPath = projectRecoveryPath(electionPath, stale.record.token);
  const nextToken = await acquireProjectRecoveryElection(nextPath, resourcePath, uid, depth + 1);
  if (!nextToken) return undefined;
  try {
    await removeVerifiedDeadProjectLock(electionPath, resourcePath, uid, stale);
  } finally {
    await releaseProjectRecoveryElection(nextPath, resourcePath, uid, nextToken);
  }
  return publishProjectRecoveryElection(electionPath, resourcePath);
}
async function recoverDeadProjectWriteLock(lockPath, resourcePath, uid) {
  const stale = await readRecoverableProjectLock(lockPath, resourcePath, uid, "project");
  if (!stale || !projectLockOwnerIsDead(stale.record)) return false;
  const electionPath = projectRecoveryPath(lockPath, stale.record.token);
  const electionToken = await acquireProjectRecoveryElection(electionPath, resourcePath, uid);
  if (!electionToken) return false;
  try {
    return await removeVerifiedDeadProjectLock(lockPath, resourcePath, uid, stale);
  } finally {
    await releaseProjectRecoveryElection(electionPath, resourcePath, uid, electionToken);
  }
}
async function releaseResourceLock(handle, lockPath, resourcePath, uid, token) {
  let held;
  try {
    held = await handle.stat({ bigint: true });
  } finally {
    await handle.close();
  } // Do not depend on the operating system's open-file deletion semantics.
  const current = await resourceLockFile(lockPath, resourcePath, uid);
  if (!current || !sameFile(held, current)) {
    throw resourceLockError(resourcePath, "The project-resource lock changed before this writer could release it.");
  }
  if (token !== undefined) {
    let disk;
    try {
      disk = await open(lockPath, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
    } catch (error) {
      throw resourceLockError(
        resourcePath,
        `Cannot reopen the project-resource lock to verify ownership: ${error instanceof Error ? error.message : String(error)}.`,
      );
    }
    try {
      const observed = await disk.stat({ bigint: true });
      if (!sameFile(held, observed) || JSON.parse(await disk.readFile("utf8")).token !== token) {
        throw resourceLockError(resourcePath, "The project-resource lock ownership changed before release.");
      }
    } catch (error) {
      if (error instanceof GameStudioProjectError) throw error;
      throw resourceLockError(
        resourcePath,
        `Cannot verify ownership of the project-resource lock: ${error instanceof Error ? error.message : String(error)}.`,
      );
    } finally {
      await disk.close();
    }
    const rechecked = await resourceLockFile(lockPath, resourcePath, uid);
    if (!rechecked || !sameFile(held, rechecked)) {
      throw resourceLockError(resourcePath, "The project-resource lock changed while this writer was releasing it.");
    }
  }
  try {
    await unlink(lockPath);
  } catch (error) {
    throw resourceLockError(
      resourcePath,
      `Cannot release the verified project-resource lock: ${error instanceof Error ? error.message : String(error)}.`,
    );
  }
}
/**
 * Serialize cooperating plugin writers on one existing canonical owner path in the same host filesystem namespace.
 * The lock lives outside the authored project and never takes over an abandoned/unknown owner. Editors and tools that
 * do not use this helper are not locked; read the fresh owner and recheck its revision just before replacing it.
 */
export async function withProjectResourceWriteLock(root, candidate, operation, options = {}) {
  return withCanonicalProjectWriteLock(root, candidate, "resource", operation, options);
}
/** Gate public mutations; only a positively dead local owner with unchanged private metadata can be recovered. */
export async function withProjectWriteLock(root, operation, options = {}) {
  return withCanonicalProjectWriteLock(root, root, "project", operation, options);
}
async function withCanonicalProjectWriteLock(root, candidate, scope, operation, options) {
  const timeoutMs = options.timeoutMs ?? (scope === "project" ? 30_000 : RESOURCE_LOCK_TIMEOUT_MS);
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 0 || timeoutMs > 30_000) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "A project-resource write lock timeout must be an integer between 0 and 30000 milliseconds",
      candidate,
    );
  }
  const pathOptions = { mustExist: true, allowRoot: scope === "project" };
  const resourcePath = await resolveProjectPath(root, candidate, pathOptions);
  const entry = await lstat(resourcePath);
  if (scope === "project" ? !entry.isDirectory() : !entry.isFile()) {
    throw new GameStudioProjectError(
      "INVALID_RESOURCE",
      `A project-${scope} write lock requires an existing ${scope === "project" ? "directory" : "regular file"}`,
      resourcePath,
    );
  }
  const { directory, uid } = await resourceLockDirectory(resourcePath);
  // Preserve the existing resource key so older participating writers still exclude one another.
  const key = createHash("sha256")
    .update(scope === "project" ? `project-root\0${resourcePath}` : resourcePath)
    .digest("hex");
  const lockPath = path.join(directory, `${key}.lock`);
  const deadline = performance.now() + timeoutMs;
  while (true) {
    let handle;
    let token;
    if (scope === "project") {
      const existing = await resourceLockFile(lockPath, resourcePath, uid, 2n);
      const published = existing ? undefined : await publishRecoverableProjectLock(lockPath, resourcePath, "project");
      handle = published?.handle;
      token = published?.token;
    } else {
      try {
        handle = await open(lockPath, "wx", 0o600);
        token = randomUUID();
      } catch (error) {
        if (!isSystemError(error, "EEXIST")) {
          throw resourceLockError(
            resourcePath,
            `Cannot acquire the project-resource lock: ${error instanceof Error ? error.message : String(error)}.`,
          );
        }
      }
    }
    if (!handle || !token) {
      await resourceLockFile(lockPath, resourcePath, uid, scope === "project" ? 2n : 1n);
      if (scope === "project" && (await recoverDeadProjectWriteLock(lockPath, resourcePath, uid))) continue;
      const remaining = deadline - performance.now();
      if (remaining <= 0)
        throw resourceLockError(resourcePath, "Timed out waiting for another writer of this project resource.");
      await delay(Math.min(RESOURCE_LOCK_POLL_MS, remaining));
      continue;
    }
    let recorded = scope === "project";
    let callbackFailed = false;
    let callbackError;
    try {
      if (scope === "resource") {
        await handle.writeFile(
          JSON.stringify({ version: 1, token, pid: process.pid, acquiredAt: new Date().toISOString() }),
        );
        await handle.sync();
        recorded = true;
      }
      if ((await resolveProjectPath(root, candidate, pathOptions)) !== resourcePath) {
        throw resourceLockError(
          resourcePath,
          "The authored resource resolved to a different canonical path while waiting for its lock.",
        );
      }
      return await operation();
    } catch (error) {
      callbackFailed = true;
      callbackError = error;
      throw error;
    } finally {
      try {
        await releaseResourceLock(handle, lockPath, resourcePath, uid, recorded ? token : undefined);
      } catch (error) {
        if (callbackFailed)
          // hermretro: allow no-unsafe-finally — a lock that cannot be released is reported together with the operation's own error
          throw new AggregateError(
            [callbackError, error],
            "The project-resource operation failed and its lock could not be safely released.",
          );
        // hermretro: allow no-unsafe-finally — a lock that cannot be released must stop the operation
        throw error;
      }
    }
  }
}
