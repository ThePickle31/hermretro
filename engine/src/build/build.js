import { lstat, mkdir, mkdtemp, realpath, rename, rm, stat } from "node:fs/promises";
import path from "node:path";
import { detectDependencies, probeDependencies } from "../../scripts/dependency-doctor.mjs";
export { detectDependencies, probeDependencies } from "../../scripts/dependency-doctor.mjs";
import { findGbStudioCli, resolveToolchainRoot } from "./compiler-selection.js";
import {
  captureBuildSourceProvenance,
  rememberAuthenticatedSourceBuild,
  sameBuildSourceObservation,
} from "./build-provenance.js";
import { runtimeExecutablePaths, sanitizeSubprocessEnvironment } from "../platform.js";
import { samePlatformPath, resolveExistingWithinRoot, resolveOutputWithinRoot, exists } from "./build-paths.js";
import { inspectRom } from "./rom-header.js";
import {
  createIsolatedBuildDirectory,
  removeIsolatedBuildDirectory,
  claimSharedBuildDirectory,
  claimSharedBuildForCompiler,
  sharedBuildEnvironment,
  releaseSharedBuildDirectory,
} from "./build-directories.js";
import { captureSameBuildDebugArtifacts } from "./build-debug-artifacts.js";
import {
  readCommandFailure,
  droppedGbStudioEvent,
  withoutNodeDeprecationNotice,
  successfulBuildOutput,
  writeBuildLog,
  summarizeBuildDiagnostics,
} from "./build-diagnostics.js";
import { runBuildCommand } from "./build-command.js";
const MAX_TIMEOUT_MS = 600_000;
const DEFAULT_TIMEOUT_MS = 120_000;
export async function resolveProjectBuildInput(projectRoot, projectPath) {
  const project = await resolveExistingWithinRoot(await realpath(path.resolve(projectRoot)), projectPath);
  if (path.extname(project).toLowerCase() !== ".gbsproj") {
    throw new Error("Input must be a .gbsproj file.");
  }
  return project;
}
function isolatedCompilerEnvironment(temporaryDirectory) {
  return sanitizeSubprocessEnvironment(process.env, process.platform, temporaryDirectory, {
    preserveCertificateAuthority: true,
  });
}
/** Passive metadata readiness unless the caller explicitly names health probes. */
export async function doctor(projectRoot, options = {}) {
  options.signal?.throwIfAborted();
  const root = await realpath(path.resolve(projectRoot));
  const report = Object.assign(await detectDependencies(options), { projectRoot: root });
  options.signal?.throwIfAborted();
  return options.probes?.length
    ? probeDependencies(report, { probes: options.probes, signal: options.signal })
    : report;
}
/** Compile an existing bounded C source or an actual native game project, without a shell. */
export async function buildRom(options) {
  const root = await realpath(path.resolve(options.projectRoot));
  if (options.projectPath && options.sourcePath) {
    throw new Error("Provide either projectPath or sourcePath, not both.");
  }
  if (!options.projectPath && !options.sourcePath) {
    throw new Error("A .gbsproj projectPath or a C sourcePath is required.");
  }
  if (options.captureDebugArtifacts !== undefined && typeof options.captureDebugArtifacts !== "boolean") {
    throw new Error("captureDebugArtifacts must be a boolean");
  }
  if (options.captureDebugArtifacts && !options.projectPath) {
    throw new Error("Debug artifact capture requires an official game compiler .gbsproj build");
  }
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1_000 || timeoutMs > MAX_TIMEOUT_MS) {
    throw new Error(`timeoutMs must be an integer between 1000 and ${MAX_TIMEOUT_MS}.`);
  }
  const colorMode = options.colorMode ?? "dmg";
  if (colorMode !== "dmg" && colorMode !== "gbc" && colorMode !== "gbc-only") {
    throw new Error(`Unsupported Game Boy color mode: ${String(colorMode)}`);
  }
  const source = await resolveExistingWithinRoot(root, options.projectPath ?? options.sourcePath);
  const expectedInputExtension = options.projectPath ? ".gbsproj" : ".c";
  if (path.extname(source).toLowerCase() !== expectedInputExtension) {
    throw new Error(`Input must be a ${expectedInputExtension} file.`);
  }
  if (!(await stat(source)).isFile()) {
    throw new Error(`Input is not a regular file: ${source}`);
  }
  const defaultExtension = colorMode === "dmg" ? ".gb" : ".gbc";
  const defaultOutput = path.join("build", `${path.basename(source, expectedInputExtension)}${defaultExtension}`);
  const outputPath = await resolveOutputWithinRoot(root, options.outputPath ?? defaultOutput);
  if (![".gb", ".gbc"].includes(path.extname(outputPath).toLowerCase())) {
    throw new Error("ROM output must have a .gb or .gbc extension.");
  }
  if (samePlatformPath(source, outputPath)) {
    throw new Error("ROM output cannot overwrite its input.");
  }
  let command;
  let romArguments;
  let builder;
  let gbStudioCli;
  const toolchainRoot = await resolveToolchainRoot(root, options.toolchainRoot);
  if (options.projectPath) {
    const cli = await findGbStudioCli(toolchainRoot);
    gbStudioCli = cli;
    if (!cli) {
      throw new Error(
        'The official GB Studio CLI is unavailable in the selected toolchain. Use the packaged setup skill to prepare runtime,build and bind the resulting toolchain before building. toolchain_doctor with tasks:["projectBuild"] checks readiness; it does not install dependencies.',
      );
    }
    command = process.execPath;
    // The official CLI otherwise suppresses compiler and linker diagnostics.
    romArguments = (rom) => [cli, "make:rom", source, rom, "--verbose"];
    builder = "gb-studio-cli";
  } else {
    const compiler = runtimeExecutablePaths(toolchainRoot).gbdkCompiler;
    if (!(await exists(compiler))) {
      throw new Error(
        'GBDK-2020 lcc is unavailable in the selected toolchain. Use toolchain_doctor with tasks:["cBuild"] to inspect setup before compiling C source.',
      );
    }
    command = await resolveExistingWithinRoot(toolchainRoot, compiler);
    const colorFlags = colorMode === "gbc-only" ? ["-Wm-yC"] : colorMode === "gbc" ? ["-Wm-yc"] : [];
    romArguments = (rom) => [...colorFlags, "-o", rom, source];
    builder = "gbdk";
  }
  await mkdir(path.dirname(outputPath), { recursive: true });
  // Recheck after creating directories to avoid traversing a concurrently inserted symlink.
  await resolveOutputWithinRoot(root, outputPath);
  try {
    const existing = await lstat(outputPath);
    if (existing.isSymbolicLink()) {
      throw new Error(`ROM output must not be a symbolic link: ${outputPath}`);
    }
  } catch (error) {
    if (!(error instanceof Error) || !("code" in error) || error.code !== "ENOENT") {
      throw error;
    }
  }
  const startedAt = performance.now();
  const sharedBuild =
    builder === "gb-studio-cli"
      ? await claimSharedBuildDirectory(root, source, gbStudioCli).catch(() => undefined)
      : undefined;
  const temporaryDirectory =
    builder === "gb-studio-cli" ? (sharedBuild?.directory ?? (await createIsolatedBuildDirectory(root))) : undefined;
  let compilerSucceeded = false;
  let exitCode = 0;
  let stdout = "";
  let stderr = "";
  let compilerStderr = "";
  let buildFailed = false;
  let sourceProvenance;
  let debugSkipped;
  const debugOptional = () => options.debugArtifactsOptional === true && options.signal?.aborted !== true;
  let stagingDirectory;
  try {
    // The compiler writes into a folder beside the ROM; only a build that succeeds replaces the ROM.
    stagingDirectory = await mkdtemp(path.join(path.dirname(outputPath), ".rom-build-"));
    const builtRom = path.join(stagingDirectory, path.basename(outputPath));
    const args = romArguments(builtRom);
    try {
      if (options.captureDebugArtifacts) {
        try {
          sourceProvenance = await captureBuildSourceProvenance(source, args[0], options.signal);
        } catch (error) {
          if (!debugOptional()) throw error;
          debugSkipped = error instanceof Error ? error.message : String(error);
        }
      }
      const result = await runBuildCommand(command, args, {
        cwd: root,
        timeoutMs,
        signal: options.signal,
        ...(sharedBuild
          ? {
              environment: sharedBuildEnvironment(isolatedCompilerEnvironment(temporaryDirectory)),
              started: (pid) => claimSharedBuildForCompiler(sharedBuild, pid),
            }
          : { environment: isolatedCompilerEnvironment(temporaryDirectory) }),
      });
      compilerSucceeded = true;
      stdout = result.stdout;
      stderr = withoutNodeDeprecationNotice(result.stderr);
      compilerStderr = stderr;
    } catch (error) {
      buildFailed = true;
      ({ exitCode, stdout, stderr, compilerStderr } = readCommandFailure(error));
      const failure = error instanceof Error ? error : new Error(String(error));
      const cancelled = failure.buildCancelled || options.signal?.aborted === true;
      if (failure.buildCleanupWarning) stderr = [stderr, failure.buildCleanupWarning].filter(Boolean).join("\n");
      const log = await writeBuildLog(root, outputPath, { command, args, exitCode, stdout, stderr });
      return {
        success: false,
        builder,
        command,
        args,
        exitCode,
        stdout,
        stderr,
        ...(compilerStderr === stderr ? {} : { compilerStderr }),
        ...(cancelled ? { cancelled: true } : {}),
        ...(failure.buildOutputLimit ? { outputTruncated: true } : {}),
        ...summarizeBuildDiagnostics({
          builder,
          stdout,
          stderr,
          success: false,
          exitCode,
          timedOut: failure.buildTimedOut,
          cancelled,
          outputLimit: failure.buildOutputLimit,
          authoring: options.authoringWarnings,
        }),
        durationMs: Math.round(performance.now() - startedAt),
        outputPath,
        ...log,
        rom: null,
      };
    }
    let rom = null;
    try {
      rom = await inspectRom(builtRom, root);
    } catch (error) {
      stderr = [stderr, error instanceof Error ? error.message : String(error)].filter(Boolean).join("\n");
    }
    let debugArtifacts;
    buildFailed = rom?.valid !== true || droppedGbStudioEvent(builder, stdout, stderr);
    if (!buildFailed && options.captureDebugArtifacts && debugSkipped === undefined && temporaryDirectory) {
      try {
        debugArtifacts = await captureSameBuildDebugArtifacts(root, temporaryDirectory, outputPath, builtRom);
        const after = await captureBuildSourceProvenance(source, args[0], options.signal);
        if (!sourceProvenance || !sameBuildSourceObservation(sourceProvenance, after)) {
          throw new Error(
            "game compiler source changed during the build; source-debug artifacts are stale. Rebuild after finishing external edits.",
          );
        }
        debugArtifacts.sourceProvenance = sourceProvenance;
      } catch (error) {
        debugArtifacts = undefined;
        const reason = error instanceof Error ? error.message : String(error);
        if (debugOptional()) {
          debugSkipped = reason;
        } else {
          buildFailed = true;
          stderr = [stderr, reason].filter(Boolean).join("\n");
        }
      }
    }
    const cancelled = options.signal?.aborted === true;
    if (cancelled) {
      buildFailed = true;
      debugArtifacts = undefined;
      stderr = [stderr, "The build was cancelled."].filter(Boolean).join("\n");
    }
    if (buildFailed) {
      rom = null;
    } else {
      await rename(builtRom, outputPath);
      rom = { ...rom, path: await realpath(outputPath) };
    }
    const log = await writeBuildLog(root, outputPath, { command, args, exitCode, stdout, stderr });
    const result = {
      success: !buildFailed,
      builder,
      command,
      args,
      exitCode,
      ...(buildFailed ? { stdout, stderr } : successfulBuildOutput(stdout, stderr, log.logPath !== undefined)),
      ...(compilerStderr === stderr ? {} : { compilerStderr }),
      ...(cancelled ? { cancelled: true } : {}),
      ...summarizeBuildDiagnostics({
        builder,
        stdout,
        stderr,
        success: !buildFailed,
        exitCode,
        cancelled,
        authoring: options.authoringWarnings,
      }),
      durationMs: Math.round(performance.now() - startedAt),
      outputPath,
      ...log,
      rom,
      ...(debugArtifacts ? { debugArtifacts } : {}),
      ...(!buildFailed && debugSkipped !== undefined
        ? {
            sourceDebug: {
              available: false,
              code: "SOURCE_DEBUG_UNAVAILABLE",
              reason: `No debug artifacts were captured: ${debugSkipped}`,
            },
          }
        : {}),
    };
    if (sourceProvenance)
      rememberAuthenticatedSourceBuild(result, args[0], sourceProvenance, debugArtifacts?.sourceDebugAbi);
    return result;
  } catch (error) {
    buildFailed = true;
    throw error;
  } finally {
    if (stagingDirectory) await rm(stagingDirectory, { recursive: true, force: true }).catch(() => {});
    if (temporaryDirectory) {
      try {
        if (sharedBuild) await releaseSharedBuildDirectory(sharedBuild, compilerSucceeded);
        else await removeIsolatedBuildDirectory(temporaryDirectory, root);
      } catch (error) {
        if (!buildFailed) {
          // hermretro: allow no-unsafe-finally — a cleanup failure is the build's error only when the build itself succeeded
          throw error;
        }
      }
    }
  }
}
