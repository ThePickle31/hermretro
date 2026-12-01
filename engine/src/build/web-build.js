import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { mkdir, mkdtemp, realpath, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { assertSafePlatformPath, sanitizeSubprocessEnvironment } from "../platform.js";
import { runBuildCommand } from "./build-command.js";
import { readRegularBytes } from "./build-paths.js";
import { readRomBytes } from "./rom-header.js";
import { readResource, RESOURCE_TOPS, settingsResources } from "./gb-studio-settings.js";
import {
  isInside,
  exists,
  resolveExistingFile,
  resolveExistingAncestor,
  resolveOutput,
  findOfficialCli,
} from "./web-build-paths.js";
import { PROCESS_WEB_BUILD_ATTESTATION_KEY, signingKey } from "./web-build-signing.js";
import {
  MANIFEST_FILENAME,
  compilerBoundKey,
  sourceFingerprint,
  collectArtifacts,
  validateArtifacts,
  readCachedManifest,
} from "./web-build-artifacts.js";
import {
  createIsolatedCompilerDirectory,
  removeIsolatedCompilerDirectory,
  resourceIdentity,
  verifyResource,
  sampleResource,
  replaceOutput,
  withOutputLock,
} from "./web-build-output.js";
const DEFAULT_TIMEOUT_MS = 120_000;
const MAX_TIMEOUT_MS = 600_000;
function runtimeOptions(options) {
  const platform = options.platform ?? process.platform;
  const delay = options.retryDelayMs ?? 20;
  if (!Number.isInteger(delay) || delay < 0 || delay > 1_000) {
    throw new Error("Web build retryDelayMs must be an integer between 0 and 1000.");
  }
  return {
    platform,
    localAppData: options.localAppData,
    inspectWindowsAcl: options.inspectWindowsAcl,
    rename: options.rename ?? rename,
    retryDelayMs: delay,
  };
}
function exportIdentity(manifest) {
  return {
    rom: { ...manifest.files.find((entry) => entry.path === manifest.romPath) },
    index: { ...manifest.files.find((entry) => entry.path === manifest.indexPath) },
    inventorySha256: createHash("sha256").update(JSON.stringify(manifest.files)).digest("hex"),
    files: manifest.files.length,
    logicalBytes: manifest.files.reduce((sum, entry) => sum + entry.sizeBytes, 0),
  };
}
/** Preserve resource outcomes for public callers while keeping thrown validation errors. */
export function webBuildFailureResult(error) {
  return error instanceof Error && "webBuildResult" in error ? error.webBuildResult : undefined;
}
function compilerEnvironment(temporaryDirectory, runtime) {
  const result = sanitizeSubprocessEnvironment(process.env, runtime.platform, temporaryDirectory);
  const disallowed = new Set([
    "NODE_OPTIONS",
    "NODE_PATH",
    "NODE_EXTRA_CA_CERTS",
    "NODE_REPL_HISTORY",
    "BASH_ENV",
    "ENV",
    "PYTHONPATH",
    "PYTHONHOME",
    "PYTHONSTARTUP",
    "PYTHONUSERBASE",
    "PYTHONWARNINGS",
    "VIRTUAL_ENV",
  ]);
  for (const name of Object.keys(result)) {
    const normalized = name.toUpperCase();
    if (
      disallowed.has(normalized) ||
      normalized.startsWith("UV_") ||
      normalized === "TMPDIR" ||
      normalized === "TMP" ||
      normalized === "TEMP"
    )
      delete result[name];
  }
  result.TMPDIR = temporaryDirectory;
  result.TMP = temporaryDirectory;
  result.TEMP = temporaryDirectory;
  return result;
}
function commandFailure(error) {
  if (!(error instanceof Error)) return { exitCode: null, stdout: "", stderr: String(error) };
  const failure = error;
  return {
    exitCode: typeof failure.code === "number" ? failure.code : null,
    stdout: failure.stdout?.toString() ?? "",
    stderr: failure.stderr?.toString() || failure.message,
  };
}
const NATIVE_ROM_RECEIPT = path.join("build", ".codex-rom-build.json");
export async function nativeRomRevision(projectRoot, projectPath) {
  const root = await realpath(path.resolve(projectRoot));
  return { root, revision: await sourceFingerprint(root, await realpath(projectPath)) };
}
function nativeRomSignature(attestationKey, receipt) {
  return createHmac("sha256", attestationKey)
    .update("codex-gb-studio\0native-rom-receipt\0v1\0")
    .update(JSON.stringify(receipt))
    .digest("hex");
}
async function batterylessProject(root, source) {
  // Even a split or ambiguous settings resource can enable batteryless. The official
  // web compiler decides the effective value when any resource requests it.
  for (const top of RESOURCE_TOPS) {
    for await (const settings of settingsResources(path.join(root, top))) {
      if (settings.batterylessEnabled === true) return true;
    }
  }
  const project = await readResource(source);
  return project?._resourceType !== "project" && project?.settings?.batterylessEnabled === true;
}
export async function rememberNativeRom(before, projectPath, rom, toolchainRoot) {
  const receiptPath = path.join(before.root, NATIVE_ROM_RECEIPT);
  await rm(receiptPath, { force: true });
  const romPath = path.relative(before.root, rom.path).split(path.sep).join("/");
  if (romPath.startsWith("../") || path.isAbsolute(romPath) || !/^[a-f\d]{64}$/u.test(rom.sha256 ?? "")) return;
  if ((await nativeRomRevision(before.root, projectPath)).revision !== before.revision) return;
  const runtime = runtimeOptions({});
  const official = await findOfficialCli(before.root, runtime, toolchainRoot);
  const receipt = { version: 1, sourceRevision: before.revision, romPath, sha256: rom.sha256 };
  const key = await compilerBoundKey(await signingKey(before.root, official.toolchainRoot, runtime), official.cliPath);
  const signature = nativeRomSignature(key, receipt);
  await mkdir(path.dirname(receiptPath), { recursive: true });
  const temporary = `${receiptPath}.${process.pid}-${Date.now()}`;
  await writeFile(temporary, JSON.stringify({ ...receipt, signature }) + "\n", { flag: "wx", mode: 0o600 });
  await rename(temporary, receiptPath);
  return true;
}
async function nativeReceiptFor(root, sourceRevision, attestationKey) {
  try {
    const raw = await readRegularBytes(path.join(root, NATIVE_ROM_RECEIPT), 32 * 1024, "Build receipt");
    const { signature, ...receipt } = JSON.parse(raw);
    if (
      receipt.version !== 1 ||
      receipt.sourceRevision !== sourceRevision ||
      typeof receipt.romPath !== "string" ||
      typeof receipt.sha256 !== "string" ||
      !/^[a-f\d]{64}$/u.test(receipt.sha256) ||
      typeof signature !== "string" ||
      !/^[a-f\d]{64}$/u.test(signature)
    )
      return null;
    if (
      !timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(nativeRomSignature(attestationKey, receipt), "hex"))
    )
      return null;
    return receipt;
  } catch {
    return null;
  }
}
async function nativeRomFor(root, receipt) {
  try {
    const romPath = path.resolve(root, receipt.romPath);
    if (!isInside(root, romPath)) return null;
    const bytes = await readRomBytes(romPath);
    return createHash("sha256").update(bytes).digest("hex") === receipt.sha256
      ? { sha256: receipt.sha256, bytes }
      : null;
  } catch {
    return null;
  }
}
async function adoptNativeRom(staging, native) {
  const roms = (await collectArtifacts(staging)).filter((entry) => /\.(?:gb|gbc)$/iu.test(entry.path));
  if (roms.length !== 1) throw new Error("Official game web export must contain exactly one genuine Game Boy ROM.");
  await writeFile(path.join(staging, roms[0].path), native.bytes);
}
/** Export the real, official game/Binjgb web player without inventing an HTML wrapper. */
export async function buildWeb(options, platformOptions = {}) {
  const runtime = runtimeOptions(platformOptions);
  assertSafePlatformPath(options.projectRoot, runtime.platform);
  const root = await realpath(path.resolve(options.projectRoot));
  if (!(await stat(root)).isDirectory()) throw new Error("The selected project root must be a real directory.");
  if (options.force !== undefined && typeof options.force !== "boolean") {
    throw new Error("force must be a boolean.");
  }
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1_000 || timeoutMs > MAX_TIMEOUT_MS) {
    throw new Error(`timeoutMs must be an integer between 1000 and ${MAX_TIMEOUT_MS}.`);
  }
  const source = await resolveExistingFile(root, options.projectPath, runtime);
  if (path.extname(source).toLowerCase() !== ".gbsproj") {
    throw new Error("The official game web exporter requires a .gbsproj project file.");
  }
  const outputPath = await resolveOutput(root, options.outputPath ?? path.join("build", "web"), runtime);
  return withOutputLock(outputPath, async () => {
    const sourceRevision = await sourceFingerprint(root, source, options.revision);
    const official = await findOfficialCli(root, runtime, options.toolchainRoot);
    const cli = official.cliPath;
    const signing = await signingKey(root, official.toolchainRoot, runtime);
    const attestationKey = await compilerBoundKey(signing, cli);
    const command = process.execPath;
    const publishedArgs = [cli, "make:web", source, outputPath];
    const startedAt = performance.now();
    const resources = {
      allocations: [],
      attestation: {
        storage: signing === PROCESS_WEB_BUILD_ATTESTATION_KEY ? "process-only" : "trusted-key-reused-or-created",
        // A process-local fallback does not prove that no durable allocation was attempted.
        persistentKeyBytes: signing === PROCESS_WEB_BUILD_ATTESTATION_KEY ? null : 32,
        allocationObserved: false,
      },
      measurementScope: "bounded post-compiler samples, not peak usage; attestation directory allocation unobserved",
      cleanupErrors: [],
    };
    const result = {
      success: false,
      builder: "gb-studio-cli",
      command,
      args: publishedArgs,
      exitCode: null,
      stdout: "",
      stderr: "",
      durationMs: 0,
      outputPath,
      indexPath: null,
      romPath: null,
      cached: false,
      sourceRevision,
      sourceIdentityScope:
        options.revision === undefined
          ? "descriptor, project, assets and plugin contents"
          : "selected indexed revision plus plugin contents",
      execution: { status: "unrun" },
      resources,
    };
    let failure;
    let temporary;
    try {
      if (options.signal?.aborted)
        throw Object.assign(new Error("The web build was cancelled before compilation."), { name: "AbortError" });
      const batteryless = await batterylessProject(root, source).catch(() => undefined);
      if (batteryless === true) result.compilerOwnRom = true;
      const receipt =
        options.revision === undefined ? await nativeReceiptFor(root, sourceRevision, attestationKey) : null;
      const native = batteryless === false && receipt ? await nativeRomFor(root, receipt) : null;
      const nativeSha = batteryless === true ? receipt?.sha256 : native?.sha256;
      if (!options.force && (await exists(outputPath))) {
        const cached = await readCachedManifest(outputPath, sourceRevision, attestationKey);
        const matchesNative = nativeSha && cached ? exportIdentity(cached).rom.sha256 === nativeSha : null;
        // A previous exporter could have adopted a cartridge ROM when a split settings resource requested
        // batteryless. Recompile once if the cached ROM is that cartridge ROM.
        const replacedRom =
          batteryless === true ? matchesNative === true : batteryless === false && matchesNative === false;
        if (cached && !replacedRom) {
          if ((await sourceFingerprint(root, source, options.revision)) !== sourceRevision) {
            throw new Error("Selected web-build source revision or plugin contents changed during cache validation.");
          }
          result.success = true;
          result.cached = true;
          result.indexPath = path.join(outputPath, cached.indexPath);
          result.romPath = path.join(outputPath, cached.romPath);
          result.exportIdentity = exportIdentity(cached);
          return result;
        }
      }
      if (options.cacheOnly)
        throw new Error(
          "No unchanged, verified web export is available. Cache-only preview will not compile or replace it.",
        );
      await mkdir(path.dirname(outputPath), { recursive: true });
      await resolveExistingAncestor(root, path.dirname(outputPath), runtime);
      const staging = await mkdtemp(path.join(path.dirname(outputPath), ".web-stage-"));
      resources.allocations.push({ kind: "staging", path: staging, returnedAt: new Date().toISOString() });
      resources.staging = await resourceIdentity(staging);
      temporary = await createIsolatedCompilerDirectory(root, runtime, resources);
      const actualArgs = [cli, "make:web", source, staging];
      const child = { descendants: "unobserved" };
      result.execution = { status: "attempted", args: actualArgs, cwd: root, child };
      try {
        const output = await runBuildCommand(command, actualArgs, {
          cwd: root,
          timeoutMs,
          environment: compilerEnvironment(temporary.directory, runtime),
          signal: options.signal,
          evidence: child,
        });
        result.stdout = output.stdout;
        result.stderr = output.stderr;
        result.exitCode = child.close?.code ?? null;
      } catch (error) {
        Object.assign(result, commandFailure(error));
        result.error = error instanceof Error ? error.message : String(error);
        return result;
      }
      // This is a second selected-input fingerprint, not a continuous source lock.
      if ((await sourceFingerprint(root, source, options.revision)) !== sourceRevision) {
        throw new Error("Selected web-build source revision or plugin contents changed during compilation.");
      }
      if (native) await adoptNativeRom(staging, native);
      const manifest = await validateArtifacts(staging, sourceRevision, attestationKey);
      await writeFile(path.join(staging, MANIFEST_FILENAME), JSON.stringify(manifest, null, 2) + "\n", {
        encoding: "utf8",
        flag: "wx",
        mode: 0o600,
      });
      await sampleResource(resources.staging);
      await replaceOutput(root, staging, outputPath, runtime, resources);
      result.success = true;
      result.indexPath = path.join(outputPath, manifest.indexPath);
      result.romPath = path.join(outputPath, manifest.romPath);
      result.exportIdentity = exportIdentity(manifest);
      return result;
    } catch (error) {
      failure = error;
      result.error = error instanceof Error ? error.message : String(error);
      throw error;
    } finally {
      const child = result.execution.child;
      if (child?.spawnedAt) result.execution.status = "started";
      const unsettled =
        child?.cleanupWarning ?? (child?.startedAt && !child.close ? "Compiler close was not observed." : undefined);
      // One cleanup failure must neither hide the original error nor skip the other allocation.
      for (const [kind, resource] of [
        ["staging", resources.staging],
        ["temporary", resources.temporary],
      ]) {
        if (!resource || resource.cleanup === "published") continue;
        if (unsettled) {
          resource.cleanup = "unresolved";
          resource.error = unsettled;
          resources.cleanupErrors.push(kind + ": " + unsettled);
          continue;
        }
        try {
          await sampleResource(resource);
          await verifyResource(resource);
          if (kind === "temporary") {
            await removeIsolatedCompilerDirectory(
              resource.path,
              temporary?.parent ?? path.dirname(resource.path),
              runtime,
              resource,
            );
          } else await rm(resource.path, { recursive: true, force: true });
          resource.cleanup = "removed";
        } catch (error) {
          resource.cleanup = "unresolved";
          resource.error = error instanceof Error ? error.message : String(error);
          resources.cleanupErrors.push(kind + ": " + resource.error);
        }
      }
      if (resources.cleanupErrors.length) {
        result.success = false;
        result.error ??= "Web-build resource cleanup was not confirmed.";
      }
      result.durationMs = Math.round(performance.now() - startedAt);
      if (failure instanceof Error) Object.assign(failure, { webBuildResult: result });
    }
  });
}
