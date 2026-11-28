// A scene batch's files staged and committed: each written beside its original under the resources' write locks,
// checked against the image it was read as, and put in place all together, or each original put back.
import {
  rollbackNativeReplacement,
  rollbackNativeImportFile,
  readNativeImportSnapshot,
  publishNativeImportFile,
  replaceNativeImportFile,
  finalizeNativeReplacement,
  NativeRecoveryConflict,
  NativeImportFileError,
} from "../project/native-import-files.js";
import { projectPathExists, writeProjectBytesAtomic, resolveProjectPath } from "../project/project-files.js";
import {
  projectError,
  assertCompleteDestructiveCoverage,
  stagedBytes,
  ProjectTransactionError,
  requiredString,
} from "./scene-batch-common.js";
import { readFile, unlink, lstat } from "node:fs/promises";
import { sha256Hex } from "../shared/bytes.js";
import path from "node:path";
import { projectRevision, projectRevisionBeforeAdditions } from "../project/project-snapshot.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { isObject } from "../shared/values.js";
import { withProjectResourceWriteLock } from "../project/project-locks.js";
async function restoreOriginalFile(projectRoot, staged) {
  if (staged.replacement) {
    await rollbackNativeReplacement(projectRoot, staged.relativePath, staged.replacement);
    return;
  }
  if (staged.createOnly && staged.createdIdentity) {
    await rollbackNativeImportFile(projectRoot, staged.relativePath, staged.createdIdentity);
    return;
  }
  if (staged.strictPath) await preparedPath(projectRoot, staged.relativePath);
  const currentlyExists = await projectPathExists(projectRoot, staged.absolutePath);
  if (staged.appliedDigest === null) {
    if (currentlyExists)
      projectError(
        "TRANSACTION_RECOVERY_CONFLICT",
        `An external editor recreated ${staged.relativePath} during transaction rollback`,
      );
  } else {
    if (!currentlyExists)
      projectError(
        "TRANSACTION_RECOVERY_CONFLICT",
        `An external editor removed ${staged.relativePath} during transaction rollback`,
      );
    const current = await readFile(staged.absolutePath);
    if (sha256Hex(current) !== staged.appliedDigest) {
      projectError(
        "TRANSACTION_RECOVERY_CONFLICT",
        `An external editor changed ${staged.relativePath} during transaction rollback`,
      );
    }
  }
  if (staged.before === null) {
    if (currentlyExists) await unlink(staged.absolutePath);
    return;
  }
  await writeProjectBytesAtomic(projectRoot, staged.absolutePath, staged.before);
}
async function verifyStagedBeforeImage(projectRoot, staged) {
  if (staged.beforeIdentity && staged.before) {
    const current = await readNativeImportSnapshot(projectRoot, staged.relativePath, staged.before.length);
    if (
      current.identity.dev !== staged.beforeIdentity.dev ||
      current.identity.ino !== staged.beforeIdentity.ino ||
      current.identity.sha256 !== staged.beforeIdentity.sha256 ||
      current.identity.mode !== staged.beforeIdentity.mode ||
      !current.bytes.equals(staged.before)
    ) {
      projectError("STALE_PROJECT_REVISION", `Native import source changed: ${staged.relativePath}`);
    }
    return;
  }
  if (staged.strictPath) await preparedPath(projectRoot, staged.relativePath);
  const currentlyExists = await projectPathExists(projectRoot, staged.absolutePath);
  if (staged.before === null) {
    if (currentlyExists) {
      projectError(
        "STALE_PROJECT_REVISION",
        `An external editor created ${staged.relativePath} during this scene transaction`,
      );
    }
    return;
  }
  if (!currentlyExists) {
    projectError(
      "STALE_PROJECT_REVISION",
      `An external editor removed ${staged.relativePath} during this scene transaction`,
    );
  }
  await resolveProjectPath(projectRoot, staged.absolutePath, { mustExist: true });
  const current = await readFile(staged.absolutePath);
  if (!current.equals(staged.before)) {
    projectError(
      "STALE_PROJECT_REVISION",
      `An external editor changed ${staged.relativePath} during this scene transaction`,
    );
  }
}
async function withStagedResourceWriteLocks(projectRoot, staged, action) {
  const candidates = new Set();
  for (const entry of staged) {
    if (entry.before !== null) {
      await verifyStagedBeforeImage(projectRoot, entry);
      candidates.add(entry.absolutePath);
    } else if (/^project\/scenes\/[^/]+\/(?:actors|triggers)\//u.test(entry.relativePath)) {
      // New child files do not exist to lock; their existing scene owner coordinates direct creators.
      const sceneOwner = path.join(path.dirname(path.dirname(entry.absolutePath)), "scene.gbsres");
      if (await projectPathExists(projectRoot, sceneOwner)) candidates.add(sceneOwner);
    }
  }
  const canonical = new Map();
  for (const candidate of candidates) {
    const identity = await resolveProjectPath(projectRoot, candidate, { mustExist: true });
    canonical.set(identity, candidate);
  }
  const owners = [...canonical.keys()].sort((left, right) => (left < right ? -1 : left > right ? 1 : 0));
  const acquire = (index) =>
    index === owners.length
      ? action()
      : withProjectResourceWriteLock(projectRoot, canonical.get(owners[index]), () => acquire(index + 1));
  return acquire(0);
}
export async function commitStagedFiles(
  snapshot,
  staged,
  indexedAccess,
  verifySemanticFreshness = false,
  dryRun = false,
  expectedSemanticGeneration,
) {
  const ordered = [...staged.values()].sort((left, right) => left.relativePath.localeCompare(right.relativePath));
  return withStagedResourceWriteLocks(snapshot.projectRoot, ordered, () =>
    commitLockedStagedFiles(
      snapshot,
      ordered,
      indexedAccess,
      verifySemanticFreshness,
      dryRun,
      expectedSemanticGeneration,
    ),
  );
}
async function commitLockedStagedFiles(
  snapshot,
  ordered,
  indexedAccess,
  verifySemanticFreshness,
  dryRun,
  expectedSemanticGeneration,
) {
  const semanticGeneration = expectedSemanticGeneration ?? indexedAccess?.semanticGeneration;
  if (indexedAccess) await indexedAccess.strongRefresh();
  const verifiedRevision = indexedAccess?.revision ?? (await projectRevision(snapshot.projectPath));
  if (verifiedRevision !== snapshot.revision) {
    projectError("STALE_PROJECT_REVISION", "The project changed while this scene transaction was being prepared");
  }
  if (
    (verifySemanticFreshness || expectedSemanticGeneration !== undefined) &&
    indexedAccess &&
    indexedAccess.semanticGeneration !== semanticGeneration
  ) {
    projectError(
      "STALE_PROJECT_REVISION",
      "Project event semantics changed while this native transaction was being prepared",
    );
  }
  if (verifySemanticFreshness) assertCompleteDestructiveCoverage(indexedAccess);
  const applied = [];
  try {
    for (const entry of ordered) {
      await verifyStagedBeforeImage(snapshot.projectRoot, entry);
      if (dryRun) continue;
      if (entry.after === null) {
        if (entry.before === null) continue;
        await resolveProjectPath(snapshot.projectRoot, entry.absolutePath, { mustExist: true });
        const status = await lstat(entry.absolutePath);
        if (status.isSymbolicLink())
          projectError("UNSAFE_SYMLINK", `Refusing to remove symbolic link ${entry.relativePath}`);
        await unlink(entry.absolutePath);
        entry.appliedDigest = null;
      } else {
        const bytes = stagedBytes(entry.after);
        if (entry.before?.equals(bytes)) continue;
        if (entry.createOnly) {
          await publishNativeImportFile(snapshot.projectRoot, entry.relativePath, bytes, (identity) => {
            entry.createdIdentity = identity;
            entry.appliedDigest = identity.sha256;
            applied.push(entry);
          });
        } else if (entry.preserveMode) {
          await replaceNativeImportFile(
            snapshot.projectRoot,
            entry.relativePath,
            entry.before,
            entry.beforeIdentity,
            bytes,
            (receipt) => {
              entry.replacement = receipt;
              entry.appliedDigest = receipt.published.sha256;
              applied.push(entry);
            },
          );
        } else {
          await writeProjectBytesAtomic(snapshot.projectRoot, entry.absolutePath, bytes);
          entry.appliedDigest = sha256Hex(bytes);
        }
      }
      if (!entry.createOnly && !entry.preserveMode) applied.push(entry);
    }
    if (!dryRun && indexedAccess && ordered.some((entry) => entry.createOnly || entry.preserveMode)) {
      await indexedAccess.noteCommittedPaths(applied.map((entry) => entry.absolutePath));
    }
    if (ordered.some((entry) => entry.createOnly)) {
      const additions = applied.filter((entry) => entry.createOnly).map((entry) => entry.relativePath);
      const additiveOnly = ordered.every(
        (entry) =>
          entry.createOnly ||
          (entry.before !== null && entry.after !== null && entry.before.equals(stagedBytes(entry.after))),
      );
      if (
        additiveOnly &&
        (await projectRevisionBeforeAdditions(snapshot.projectPath, additions)) !== snapshot.revision
      ) {
        projectError("STALE_PROJECT_REVISION", "The authored project changed during native import publication");
      }
      for (const entry of applied)
        if (entry.createdIdentity) {
          const current = await readNativeImportSnapshot(
            snapshot.projectRoot,
            entry.relativePath,
            entry.createdIdentity.size,
          );
          if (
            current.identity.dev !== entry.createdIdentity.dev ||
            current.identity.ino !== entry.createdIdentity.ino ||
            current.identity.sha256 !== entry.createdIdentity.sha256
          ) {
            projectError("STALE_PROJECT_REVISION", `A published native import output changed: ${entry.relativePath}`);
          }
        }
    }
    // Paired source files may live outside the normal authored revision tree.
    for (const entry of ordered)
      if (
        entry.beforeIdentity &&
        entry.before !== null &&
        entry.after !== null &&
        entry.before.equals(stagedBytes(entry.after))
      )
        await verifyStagedBeforeImage(snapshot.projectRoot, entry);
    for (const entry of applied)
      if (entry.preserveMode && entry.after !== null) {
        const bytes = stagedBytes(entry.after);
        const current = await readNativeImportSnapshot(snapshot.projectRoot, entry.relativePath, bytes.length);
        if (
          !entry.replacement ||
          !current.bytes.equals(bytes) ||
          current.identity.mode !== entry.replacement.published.mode ||
          current.identity.dev !== entry.replacement.published.dev ||
          current.identity.ino !== entry.replacement.published.ino
        ) {
          projectError("STALE_PROJECT_REVISION", `A native update changed during publication: ${entry.relativePath}`);
        }
      }
    for (const entry of applied)
      if (entry.replacement) await finalizeNativeReplacement(snapshot.projectRoot, entry.replacement);
  } catch (error) {
    const publishedPaths = applied.map((entry) => entry.relativePath);
    const rolledBackPaths = [],
      conflictedPaths = [],
      retainedPaths = [];
    const recoveryFailures = [];
    for (const entry of applied.reverse()) {
      try {
        await restoreOriginalFile(snapshot.projectRoot, entry);
        rolledBackPaths.push(entry.relativePath);
      } catch (recoveryError) {
        conflictedPaths.push(entry.relativePath);
        if (recoveryError instanceof NativeRecoveryConflict) retainedPaths.push(...recoveryError.retainedPaths);
        recoveryFailures.push(
          `${entry.relativePath}: ${recoveryError instanceof Error ? recoveryError.message : String(recoveryError)}`,
        );
      }
    }
    if (ordered.some((entry) => entry.createOnly || entry.preserveMode)) {
      if (recoveryFailures.length || error instanceof NativeRecoveryConflict)
        indexedAccess?.invalidate("Native import rollback conflicted with external changes");
      else if (indexedAccess && applied.length) {
        try {
          await indexedAccess.noteCommittedPaths(applied.map((entry) => entry.absolutePath));
        } catch {
          indexedAccess.invalidate("Native import rollback could not refresh the index");
        }
      }
      const original = error instanceof NativeImportFileError ? error.originalCause : error;
      if (error instanceof NativeImportFileError) retainedPaths.push(...error.retainedPaths);
      if (error instanceof NativeRecoveryConflict) {
        retainedPaths.push(...error.retainedPaths);
        for (const entry of ordered)
          if (entry.preserveMode && !conflictedPaths.includes(entry.relativePath))
            conflictedPaths.push(entry.relativePath);
      }
      for (const entry of applied)
        if (entry.createdIdentity?.temporaryDirectory)
          retainedPaths.push(
            path.relative(snapshot.projectRoot, entry.createdIdentity.temporaryDirectory).split(path.sep).join("/"),
          );
      throw new ProjectTransactionError(
        recoveryFailures.length || error instanceof NativeRecoveryConflict
          ? "TRANSACTION_RECOVERY_CONFLICT"
          : original instanceof GameStudioProjectError
            ? original.code
            : "TRANSACTION_COMMIT_FAILED",
        original,
        {
          originalCause: {
            message: original instanceof Error ? original.message : String(original),
            ...(original instanceof GameStudioProjectError ? { code: original.code } : {}),
          },
          publishedPaths,
          rolledBackPaths,
          conflictedPaths,
          retainedPaths: [...new Set(retainedPaths)],
          ...(error instanceof NativeImportFileError ? { cleanupFailures: error.cleanupFailures } : {}),
        },
      );
    }
    if (recoveryFailures.length > 0) {
      indexedAccess?.invalidate("Scene transaction rollback conflicted with external authored changes");
      projectError(
        "TRANSACTION_RECOVERY_CONFLICT",
        `Scene transaction could not be safely rolled back: ${recoveryFailures.join("; ")}`,
      );
    }
    if (indexedAccess && applied.length > 0) {
      try {
        await indexedAccess.noteCommittedPaths(applied.map((entry) => entry.absolutePath));
      } catch {
        indexedAccess.invalidate("Scene transaction rollback could not refresh touched authored resources");
      }
    }
    if (error instanceof GameStudioProjectError) throw error;
    projectError(
      "TRANSACTION_COMMIT_FAILED",
      `Scene transaction was rolled back after a write failed: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}
function normalizedPreparedPath(relativePath) {
  if (
    typeof relativePath !== "string" ||
    relativePath.length === 0 ||
    relativePath.includes("\u0000") ||
    relativePath.includes("\\") ||
    path.posix.isAbsolute(relativePath) ||
    path.posix.normalize(relativePath) !== relativePath ||
    relativePath === "." ||
    relativePath === ".." ||
    relativePath.startsWith("../")
  ) {
    projectError("INVALID_RESOURCE_PATH", "Prepared file paths must be normalized, project-relative POSIX paths");
  }
  return relativePath;
}
/** A prepared output names one real path, never an alias through a project symlink. */
async function preparedPath(projectRoot, relativePath) {
  const normalized = normalizedPreparedPath(relativePath);
  const absolutePath = path.join(projectRoot, normalized);
  const resolved = await resolveProjectPath(projectRoot, absolutePath, { allowRoot: false });
  if (resolved !== absolutePath) {
    projectError("UNSAFE_SYMLINK", `Prepared resource ${relativePath} resolves through an aliased project path`);
  }
  let ancestor = projectRoot;
  const components = normalized.split("/");
  for (let index = 0; index < components.length; index++) {
    ancestor = path.join(ancestor, components[index]);
    let entry;
    try {
      entry = await lstat(ancestor);
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT") break;
      throw error;
    }
    if (entry.isSymbolicLink())
      projectError("UNSAFE_SYMLINK", `Prepared resource ${relativePath} uses a symbolic link`);
    const final = index === components.length - 1;
    if (final ? !entry.isFile() : !entry.isDirectory()) {
      projectError(
        "INVALID_RESOURCE_PATH",
        `Prepared resource ${relativePath} does not name a regular file or a new descendant`,
      );
    }
    if (final) return { absolutePath, identity: `${entry.dev}:${entry.ino}` };
  }
  return { absolutePath };
}
export async function addPreparedFile(snapshot, staged, identities, file) {
  if (
    !isObject(file) ||
    (file.before !== null && !Buffer.isBuffer(file.before)) ||
    (file.after !== null && !Buffer.isBuffer(file.after) && !isObject(file.after))
  ) {
    projectError("INVALID_INPUT", "Prepared files require exact before bytes and JSON, byte, or deleted after images");
  }
  if (file.createOnly !== undefined && (file.createOnly !== true || file.before !== null || file.after === null)) {
    projectError("INVALID_INPUT", "createOnly requires a new nonempty after image and no before image");
  }
  if (
    file.beforeIdentity &&
    (file.before === null ||
      !Buffer.isBuffer(file.after) ||
      (!file.before.equals(file.after) && !file.preserveMode) ||
      file.beforeIdentity.size !== file.before.length ||
      file.beforeIdentity.sha256 !== sha256Hex(file.before))
  ) {
    projectError("INVALID_INPUT", "A guarded native source must match its snapshot identity");
  }
  if (
    file.preserveMode &&
    (!file.beforeIdentity ||
      ![0o600, 0o644].includes(file.beforeIdentity.mode ?? -1) ||
      file.before === null ||
      !Buffer.isBuffer(file.after))
  ) {
    projectError("INVALID_INPUT", "A mode-preserving native update requires a bound 0600 or 0644 regular file");
  }
  const relativePath = normalizedPreparedPath(file.relativePath);
  // Conservative case/Unicode alias rejection also keeps prepared output portable.
  const key = relativePath.normalize("NFC").toLowerCase();
  for (const existing of staged.keys()) {
    const other = existing.normalize("NFC").toLowerCase();
    if (key === other || key.startsWith(`${other}/`) || other.startsWith(`${key}/`)) {
      projectError("DUPLICATE_TRANSACTION_PATH", `Prepared resource ${relativePath} overlaps ${existing}`);
    }
  }
  const { absolutePath, identity } = await preparedPath(snapshot.projectRoot, relativePath);
  if (identity !== undefined) {
    if (identities.has(identity))
      projectError("DUPLICATE_TRANSACTION_PATH", `Prepared resource ${relativePath} aliases another output file`);
    identities.add(identity);
  }
  staged.set(relativePath, {
    relativePath,
    absolutePath,
    before: file.before === null ? null : Buffer.from(file.before),
    after: file.after === null ? null : stagedBytes(file.after),
    strictPath: true,
    ...(file.createOnly ? { createOnly: true } : {}),
    ...(file.beforeIdentity ? { beforeIdentity: { ...file.beforeIdentity } } : {}),
    ...(file.preserveMode ? { preserveMode: true } : {}),
  });
}
export function withPreparedAssets(snapshot, newAssets, staged) {
  if (newAssets.length === 0) return snapshot;
  const assets = [...snapshot.inventory.assets];
  const assetsById = new Map(snapshot.assetsById);
  for (const asset of newAssets) {
    const id = requiredString(asset.id, "Prepared asset id");
    const resourcePath = normalizedPreparedPath(asset.resourcePath);
    const metadataPath = asset.metadataPath === null ? "" : normalizedPreparedPath(asset.metadataPath);
    if (
      assetsById.has(id) ||
      assets.some((existing) => existing.resourcePath === resourcePath || existing.metadataPath === metadataPath)
    ) {
      projectError("DUPLICATE_RESOURCE_ID", `Prepared asset ${id} must be a new additive native asset`);
    }
    const image = staged.get(resourcePath);
    const sidecar = staged.get(metadataPath);
    if (
      !image ||
      !sidecar ||
      image.before !== null ||
      sidecar.before !== null ||
      !Buffer.isBuffer(image.after) ||
      !Buffer.isBuffer(sidecar.after) ||
      metadataPath !== `${resourcePath}.gbsres` ||
      !asset.hasMetadata
    ) {
      projectError(
        "INVALID_RESOURCE",
        `Prepared asset ${id} requires a new image and its native sidecar in this transaction`,
      );
    }
    let metadata;
    try {
      metadata = JSON.parse(sidecar.after.toString("utf8"));
    } catch {
      projectError("INVALID_RESOURCE", `Prepared asset ${id} has invalid native sidecar JSON`);
    }
    if (
      !isObject(metadata) ||
      metadata.id !== id ||
      metadata._resourceType !== asset.type ||
      metadata.filename !== asset.filename
    ) {
      projectError("INVALID_RESOURCE", `Prepared asset ${id} does not match its native sidecar identity`);
    }
    const copied = structuredClone(asset);
    assets.push(copied);
    assetsById.set(id, copied);
  }
  return {
    ...snapshot,
    assetsById,
    counts: { ...snapshot.counts, assets: assets.length },
    inventory: { ...snapshot.inventory, assets, counts: { ...snapshot.inventory.counts, assets: assets.length } },
  };
}
