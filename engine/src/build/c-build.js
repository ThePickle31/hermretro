import { lstat, mkdir, mkdtemp, readdir, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";
import { isMissing } from "../project/project-creation.js";
import { runtimeExecutablePaths } from "../platform.js";
import { resolveToolchainRoot } from "./compiler-selection.js";
import { exists, resolveExistingWithinRoot, resolveOutputWithinRoot } from "./build-paths.js";
import {
  stopDiagnostics,
  successfulBuildOutput,
  summarizeBuildDiagnostics,
  writeBuildLog,
} from "./build-diagnostics.js";
import { sourcesDigest, stageCSources } from "./c-sources.js";
import { expectedCartridge, linkArguments, readCGameSettings } from "./c-game-settings.js";
import { cartridgeProblems } from "./c-cartridge.js";
import { combined, compileAndLink } from "./c-commands.js";
import { outsideGameDiagnostic } from "./c-dependencies.js";
import { cOutputDiagnostics } from "./c-diagnostics.js";
import { mapDiagnostics } from "./c-memory.js";

const DEFAULT_OUTPUT = path.join("build", "game.gbc");
const DEFAULT_TIMEOUT_MS = 120_000;
// GBDK 4.5.0's lcc aborts with a buffer overflow when the folder it runs from is longer than this (measured).
export const LCC_FOLDER_MAX_BYTES = 115;
const STAGED_ROM = "build/game.gbc";
const STAGED_MAP = "build/game.map";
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

async function commitBuild(staging, output, sha256) {
  const debug = path.join(staging, "debug");
  await mkdir(debug);
  for (const file of DEBUG_FILES) await rename(path.join(staging, "build", file), path.join(debug, file));
  await writeFile(path.join(debug, "build.json"), `${JSON.stringify({ romSha256: sha256 }, null, 2)}\n`);
  const destination = `${output}.debug`;
  const previous = path.join(staging, "previous-debug");
  let kept = true;
  await rename(destination, previous).catch((error) => {
    if (!isMissing(error)) throw error;
    kept = false;
  });
  let installed = false;
  try {
    await rename(debug, destination);
    installed = true;
    await rename(path.join(staging, STAGED_ROM), output);
  } catch (error) {
    if (installed) await rm(destination, { recursive: true, force: true });
    if (kept) await rename(previous, destination);
    throw error;
  }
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

/** The project file's name as the disk holds it: on a disk that ignores letter case `gbdk.json` opens a file named
 * `GBDK.JSON`, which the build reads by its own name, the folder entry that is the very file the selected name opens
 * (neither followed if a link). A missing file keeps the name given. */
async function onDiskName(file) {
  const name = path.basename(file);
  let selected;
  try {
    selected = await lstat(file);
  } catch (error) {
    if (isMissing(error)) return name;
    throw error;
  }
  const folder = path.dirname(file);
  const entries = await readdir(folder);
  if (entries.includes(name)) return name;
  for (const entry of entries.filter((entry) => entry.toLowerCase() === name.toLowerCase())) {
    const found = await lstat(path.join(folder, entry));
    if (found.dev === selected.dev && found.ino === selected.ino) return entry;
  }
  return name;
}

/** Builds a C game from a staged copy of its project file, src/ and assets/: the result and the staged sources'
 * digest. */
export async function buildCGame(project, options) {
  refuseOtherArguments(project, options);
  const { outputPath, timeoutMs = DEFAULT_TIMEOUT_MS, toolchainRoot, signal } = options;
  const root = await realpath(project.projectRoot);
  const output = await outputWithinGame(root, outputPath);
  const lcc = await findLcc(root, toolchainRoot);
  const startedAt = performance.now();
  const deadline = startedAt + timeoutMs;
  const build = await resolveOutputWithinRoot(root, "build");
  await mkdir(build, { recursive: true });
  await resolveOutputWithinRoot(root, build);
  const staging = await realpath(await mkdtemp(path.join(build, ".c-build-")));
  try {
    const descriptor = await onDiskName(project.projectPath);
    const files = await stageCSources(root, staging, descriptor);
    if (!files.some((file) => file.path === descriptor)) {
      throw new GameStudioProjectError(
        "PROJECT_NOT_FOUND",
        `The selected project does not exist: ${project.projectPath}`,
        project.projectPath,
      );
    }
    const settings = readCGameSettings(await readFile(path.join(staging, descriptor)));
    const sources = files.map((file) => file.path).filter((file) => /^src\/.+\.[cs]$/.test(file));
    if (sources.length === 0) {
      throw new GameStudioProjectError(
        "INVALID_C_SOURCES",
        "A C game needs at least one .c or .s file under src/.",
        "src",
      );
    }
    const objects = sources.map((source) => `build/obj/${source}.o`);
    const linkArgs = linkArguments(settings, objects, STAGED_ROM);
    const roots = { staging, gbdk: path.dirname(path.dirname(lcc)) };
    const compiled = await compileAndLink({ lcc, roots, deadline, signal, sources, objects, linkArgs });
    const { error, stop, exitCode, stdout, stderr } = combined(compiled.outcomes);
    const linked = !error && !stop && !compiled.outside;
    const checked = linked
      ? await cartridgeProblems(path.join(staging, STAGED_ROM), expectedCartridge(settings))
      : undefined;
    const overfilled = linked ? await mapDiagnostics(path.join(staging, STAGED_MAP), compiled.placed) : [];
    const cancelled = stop?.cancelled === true || signal?.aborted === true;
    const timedOut = stop?.timedOut === true || (linked && performance.now() > deadline);
    const ended = [
      ...stopDiagnostics({ cancelled, timedOut, outputLimit: stop?.outputLimit, cProject: true }),
      ...(compiled.outside ? [outsideGameDiagnostic(compiled.outside)] : []),
      ...overfilled,
      ...(checked?.problems.length
        ? [
            {
              severity: "error",
              code: "CARTRIDGE_CHECK_FAILED",
              message: `The built ROM failed its cartridge check: ${checked.problems.join(" ")}`,
              suggestedAction:
                "Nothing was replaced. Read the build log; a ROM that fails these checks would not run on a Chromatic.",
            },
          ]
        : []),
    ];
    const success = linked && ended.length === 0;
    const rom = success ? { ...checked.rom, path: await commitBuild(staging, output, checked.rom.sha256) } : null;
    const log = await writeBuildLog(root, output, {
      command: lcc,
      args: linkArgs,
      exitCode,
      stdout,
      stderr,
      stopped: ended,
    });
    return {
      result: {
        success,
        builder: "gbdk",
        command: lcc,
        args: linkArgs,
        exitCode,
        ...(success ? successfulBuildOutput(stdout, stderr, log.logPath !== undefined) : { stdout, stderr }),
        ...(cancelled ? { cancelled: true } : {}),
        ...(stop?.outputLimit ? { outputTruncated: true } : {}),
        ...summarizeBuildDiagnostics({
          builder: "gbdk",
          cProject: true,
          stdout,
          stderr,
          success,
          exitCode,
          authoring: [
            ...ended,
            ...(await cOutputDiagnostics({
              stdout,
              stderr,
              success,
              staged: files.map((file) => file.path),
              onDisk: (name) => exists(path.join(staging, name)),
            })),
          ],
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
