import { lstat, mkdir, mkdtemp, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";
import { isMissing } from "../project/project-creation.js";
import { runtimeExecutablePaths, sanitizeSubprocessEnvironment } from "../platform.js";
import { resolveToolchainRoot } from "./compiler-selection.js";
import { exists, resolveExistingWithinRoot, resolveOutputWithinRoot } from "./build-paths.js";
import { runBuildCommand } from "./build-command.js";
import {
  readCommandFailure,
  successfulBuildOutput,
  summarizeBuildDiagnostics,
  writeBuildLog,
} from "./build-diagnostics.js";
import { sourcesDigest, stageCSources } from "./c-sources.js";
import { compileArguments, expectedCartridge, linkArguments, readCGameSettings } from "./c-game-settings.js";
import { cartridgeProblems } from "./c-cartridge.js";

const DEFAULT_OUTPUT = path.join("build", "game.gbc");
const DEFAULT_TIMEOUT_MS = 120_000;
// GBDK 4.5.0's lcc aborts with a buffer overflow when the folder it runs from is longer than this (measured).
export const LCC_FOLDER_MAX_BYTES = 115;
const STAGED_ROM = "build/game.gbc";
const DEBUG_FILES = ["game.map", "game.noi", "game.sym"];

async function outputWithinGame(root, requested = DEFAULT_OUTPUT) {
  const output = await resolveOutputWithinRoot(root, requested);
  if (path.extname(output).toLowerCase() !== ".gbc") {
    throw new GameStudioProjectError("INVALID_INPUT", "A game written in C builds a .gbc ROM inside the game.");
  }
  await mkdir(path.dirname(output), { recursive: true });
  await resolveOutputWithinRoot(root, output);
  try {
    if ((await lstat(output)).isSymbolicLink()) throw new Error(`ROM output must not be a symbolic link: ${output}`);
  } catch (error) {
    if (!isMissing(error)) throw error;
  }
  return output;
}

async function findLcc(root, configuredRoot) {
  const toolchainRoot = await resolveToolchainRoot(root, configuredRoot);
  const compiler = runtimeExecutablePaths(toolchainRoot).gbdkCompiler;
  if (!(await exists(compiler))) {
    throw new GameStudioProjectError(
      "TOOLCHAIN_UNAVAILABLE",
      'GBDK-2020 lcc is unavailable in the selected toolchain. Use toolchain_doctor with tasks:["cBuild"] to inspect setup before building a C game.',
    );
  }
  const lcc = await resolveExistingWithinRoot(toolchainRoot, compiler);
  if (Buffer.byteLength(path.dirname(lcc)) > LCC_FOLDER_MAX_BYTES) {
    throw new GameStudioProjectError(
      "TOOLCHAIN_PATH_TOO_LONG",
      `GBDK's lcc aborts when its folder's path is longer than ${LCC_FOLDER_MAX_BYTES} bytes, and this one is longer: ${path.dirname(lcc)}. Prepare the toolchain in a folder with a shorter path, then build again.`,
    );
  }
  return lcc;
}

export function compilerEnvironment(temporary) {
  const environment = sanitizeSubprocessEnvironment(process.env, process.platform, temporary, {
    preserveCertificateAuthority: true,
  });
  for (const key of Object.keys(environment)) if (key.toUpperCase() === "GBDKDIR") delete environment[key];
  return environment;
}

/** Runs lcc in the staged copy within one deadline for every command; the outcome of each, never a throw. */
function commandRunner(lcc, cwd, environment, deadline, signal) {
  return async (args) => {
    const timeoutMs = Math.ceil(deadline - performance.now());
    if (timeoutMs <= 0) return { ok: false, timedOut: true, exitCode: null, stdout: "", stderr: "" };
    try {
      return { ok: true, exitCode: 0, ...(await runBuildCommand(lcc, args, { cwd, timeoutMs, signal, environment })) };
    } catch (error) {
      return {
        ok: false,
        ...readCommandFailure(error),
        cancelled: error.buildCancelled === true || signal?.aborted === true,
        timedOut: error.buildTimedOut === true,
        outputLimit: error.buildOutputLimit === true,
        cleanupWarning: error.buildCleanupWarning,
      };
    }
  };
}

const stopped = (outcome) => outcome.cancelled || outcome.timedOut || outcome.outputLimit;

/** Each source compiled, even after one fails, then one link when all compiled; stops at a timeout or a cancel. */
async function compileAndLink(run, sources, objects, linkArgs) {
  const outcomes = [];
  for (const [index, source] of sources.entries()) {
    await mkdir(path.dirname(objects[index].absolute), { recursive: true });
    outcomes.push(await run(compileArguments(source, objects[index].relative)));
    if (stopped(outcomes.at(-1))) return outcomes;
  }
  if (outcomes.every((outcome) => outcome.ok)) outcomes.push(await run(linkArgs));
  return outcomes;
}

function combined(outcomes) {
  const failed = outcomes.find((outcome) => !outcome.ok);
  return {
    failed,
    exitCode: failed ? failed.exitCode : 0,
    stdout: outcomes
      .map((outcome) => outcome.stdout)
      .filter(Boolean)
      .join("\n"),
    stderr: [...outcomes.map((outcome) => outcome.stderr), failed?.cleanupWarning].filter(Boolean).join("\n"),
  };
}

async function commitBuild(staging, output, sha256) {
  const debug = path.join(staging, "debug");
  await mkdir(debug);
  for (const file of DEBUG_FILES) await rename(path.join(staging, "build", file), path.join(debug, file));
  await writeFile(path.join(debug, "build.json"), `${JSON.stringify({ romSha256: sha256 }, null, 2)}\n`);
  const destination = `${output}.debug`;
  await rm(destination, { recursive: true, force: true });
  await rename(debug, destination);
  await rename(path.join(staging, STAGED_ROM), output);
  return realpath(output);
}

function refuseOtherArguments(project, { colorMode, captureDebugArtifacts, projectPath }) {
  if (colorMode !== undefined) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "A game written in C sets its color mode in gbdk.json (colorMode), not in rom_build.",
    );
  }
  if (captureDebugArtifacts !== undefined) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "A game written in C always keeps its symbols beside its ROM (build/game.gbc.debug), so captureDebugArtifacts does not apply.",
    );
  }
  if (projectPath !== undefined && path.resolve(project.projectRoot, projectPath) !== project.projectPath) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "A game written in C builds only its selected project: omit projectPath or name its gbdk.json.",
      projectPath,
    );
  }
}

/** Builds a C game from a staged copy of gbdk.json, src/ and assets/: the result and the staged sources' digest. */
export async function buildCGame(project, options) {
  refuseOtherArguments(project, options);
  const { outputPath, timeoutMs = DEFAULT_TIMEOUT_MS, toolchainRoot, signal } = options;
  const root = await realpath(project.projectRoot);
  const output = await outputWithinGame(root, outputPath);
  const lcc = await findLcc(root, toolchainRoot);
  const startedAt = performance.now();
  const build = await resolveOutputWithinRoot(root, "build");
  await mkdir(build, { recursive: true });
  await resolveOutputWithinRoot(root, build);
  const staging = await mkdtemp(path.join(build, ".c-build-"));
  try {
    const files = await stageCSources(root, staging);
    const settings = readCGameSettings(await readFile(path.join(staging, "gbdk.json")));
    const sources = files.map((file) => file.path).filter((file) => /^src\/.+\.[cs]$/.test(file));
    if (sources.length === 0) {
      throw new GameStudioProjectError(
        "INVALID_C_SOURCES",
        "A C game needs at least one .c or .s file under src/.",
        "src",
      );
    }
    const objects = sources.map((source) => {
      const relative = `build/obj/${source}.o`;
      return { relative, absolute: path.join(staging, relative) };
    });
    const linkArgs = linkArguments(
      settings,
      objects.map((object) => object.relative),
      STAGED_ROM,
    );
    await mkdir(path.join(staging, "tmp"));
    const run = commandRunner(
      lcc,
      staging,
      compilerEnvironment(path.join(staging, "tmp")),
      startedAt + timeoutMs,
      signal,
    );
    const { failed, exitCode, stdout, stderr } = combined(await compileAndLink(run, sources, objects, linkArgs));
    const checked = failed
      ? undefined
      : await cartridgeProblems(path.join(staging, STAGED_ROM), expectedCartridge(settings));
    const cancelled = failed?.cancelled === true || signal?.aborted === true;
    const cartridge = checked?.problems.length
      ? [
          {
            severity: "error",
            code: "CARTRIDGE_CHECK_FAILED",
            message: `The built ROM failed its cartridge check: ${checked.problems.join(" ")}`,
            suggestedAction:
              "Nothing was replaced. Read the build log; a ROM that fails these checks would not run on a Chromatic.",
          },
        ]
      : [];
    const success = !failed && !cancelled && cartridge.length === 0;
    const rom = success ? { ...checked.rom, path: await commitBuild(staging, output, checked.rom.sha256) } : null;
    const log = await writeBuildLog(root, output, { command: lcc, args: linkArgs, exitCode, stdout, stderr });
    return {
      result: {
        success,
        builder: "gbdk",
        command: lcc,
        args: linkArgs,
        exitCode,
        ...(success ? successfulBuildOutput(stdout, stderr, log.logPath !== undefined) : { stdout, stderr }),
        ...(cancelled ? { cancelled: true } : {}),
        ...(failed?.outputLimit ? { outputTruncated: true } : {}),
        ...summarizeBuildDiagnostics({
          builder: "gbdk",
          stdout,
          stderr,
          success,
          exitCode,
          timedOut: failed?.timedOut,
          cancelled,
          outputLimit: failed?.outputLimit,
          authoring: cartridge,
        }),
        durationMs: Math.round(performance.now() - startedAt),
        outputPath: output,
        ...log,
        rom,
      },
      sourcesDigest: sourcesDigest(files),
    };
  } finally {
    await rm(staging, { recursive: true, force: true }).catch(() => {});
  }
}
