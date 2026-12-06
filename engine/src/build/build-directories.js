// The folders a build runs in: an isolated one under a trusted temporary parent, or the shared one whose compiled
// engine objects later builds reuse, claimed by one build at a time.
import { assertSafePlatformPath, verifyWindowsPrivatePath } from "../platform.js";
import path from "node:path";
import { lstat, realpath, mkdtemp, rm, readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { isInside, configuredEnvironmentValue, samePlatformPath, exists } from "./build-paths.js";
import os from "node:os";
import { isSystemError } from "../shared/files.js";
import { createHash, randomUUID } from "node:crypto";
import { writeFileSync } from "node:fs";
async function trustedTemporaryParent(candidate, projectRoot) {
  try {
    assertSafePlatformPath(candidate);
    const absolute = path.resolve(candidate);
    const requested = await lstat(absolute);
    // macOS intentionally links /tmp to /private/tmp; other redirected roots
    // can place compiler intermediates in attacker-controlled locations.
    if (requested.isSymbolicLink() && (process.platform === "win32" || absolute !== path.resolve("/tmp"))) return null;
    const canonical = await realpath(absolute);
    if (isInside(projectRoot, canonical)) return null;
    const metadata = await lstat(canonical);
    if (metadata.isSymbolicLink() || !metadata.isDirectory()) return null;
    if (process.platform === "win32") {
      return (await verifyWindowsPrivatePath(canonical, { purpose: "temporary", platform: "win32" }))
        ? canonical
        : null;
    }
    const currentUid = typeof process.getuid === "function" ? process.getuid() : undefined;
    const privateOwner = currentUid !== undefined && metadata.uid === currentUid && (metadata.mode & 0o022) === 0;
    const stickySystem =
      (metadata.mode & 0o1000) !== 0 &&
      (metadata.uid === 0 || (currentUid !== undefined && metadata.uid === currentUid));
    return privateOwner || stickySystem ? canonical : null;
  } catch {
    return null;
  }
}
async function selectTrustedTemporaryParent(projectRoot) {
  const considered = new Set();
  const localApplicationData = process.platform === "win32" ? configuredEnvironmentValue("LOCALAPPDATA") : undefined;
  const candidates =
    process.platform === "win32"
      ? [...(localApplicationData ? [path.join(localApplicationData, "Temp")] : []), os.tmpdir()]
      : [os.tmpdir(), "/tmp"];
  for (const candidate of candidates) {
    const absolute = path.resolve(candidate);
    const deduplicated = process.platform === "win32" ? absolute.toLowerCase() : absolute;
    if (considered.has(deduplicated)) continue;
    considered.add(deduplicated);
    const trusted = await trustedTemporaryParent(absolute, projectRoot);
    if (trusted !== null) return trusted;
  }
  throw new Error("game compiler could not find a trusted temporary directory outside the selected project.");
}
export async function createIsolatedBuildDirectory(projectRoot) {
  // GBDK's linker silently fails with the long absolute paths common in nested projects.
  // A short, trusted OS parent preserves real compilation while mkdtemp isolates runs.
  const temporaryParent = await selectTrustedTemporaryParent(projectRoot);
  const temporaryDirectory = await mkdtemp(path.join(temporaryParent, "gbs-"));
  try {
    const existing = await lstat(temporaryDirectory);
    if (
      existing.isSymbolicLink() ||
      !existing.isDirectory() ||
      !samePlatformPath(await realpath(temporaryDirectory), temporaryDirectory) ||
      !samePlatformPath(path.dirname(temporaryDirectory), temporaryParent) ||
      isInside(projectRoot, temporaryDirectory)
    ) {
      throw new Error(
        `game-build temporary build directory is not a secure owned system directory: ${temporaryDirectory}`,
      );
    }
    return temporaryDirectory;
  } catch (error) {
    await rm(temporaryDirectory, { recursive: true, force: true }).catch(() => {});
    throw error;
  }
}
export async function removeIsolatedBuildDirectory(directory, projectRoot) {
  const expectedParent = path.dirname(directory);
  const trustedParent = await trustedTemporaryParent(expectedParent, projectRoot);
  if (
    trustedParent === null ||
    !samePlatformPath(trustedParent, expectedParent) ||
    !/^gbs-[A-Za-z0-9]{6}$/.test(path.basename(directory))
  ) {
    throw new Error(`Refusing to remove an unexpected game-build temporary directory: ${directory}`);
  }
  const existing = await lstat(directory);
  if (existing.isSymbolicLink() || !existing.isDirectory() || !samePlatformPath(await realpath(directory), directory)) {
    throw new Error(`Refusing to remove a relocated game-build temporary directory: ${directory}`);
  }
  await rm(directory, { recursive: true, force: true });
}
// A game's GB Studio builds share one compiler folder, so GB Studio's object cache (`_gbscache`, whose keys include the
// folder's path) lasts from one build to the next. Everything else in it is removed before and after each build.
// A build holds the folder through claim files: one for the engine and one for the compiler's process group, which
// can outlive the engine and starts only once its claim is written. Another build meanwhile gets a fresh folder.
const SHARED_BUILD_CACHE = "_gbscache";
const SHARED_BUILD_TOOLCHAIN = ".toolchain";
const SHARED_BUILD_UNFINISHED = ".unfinished";
const SHARED_BUILD_CLAIM = /^\.claim-(\d+)-[0-9a-f-]{36}$/;
function sharedBuildKeeps(entry) {
  return entry === SHARED_BUILD_CACHE || entry === SHARED_BUILD_TOOLCHAIN || SHARED_BUILD_CLAIM.test(entry);
}
function signalReaches(target) {
  try {
    process.kill(target, 0);
    return true;
  } catch (error) {
    return !isSystemError(error, "ESRCH");
  }
}
// A claim's process, or the process group it leads: the compiler's group outlives its first process. A process that
// took over a dead claim's id keeps it alive too, which only means fresh folders until it exits.
function claimIsAlive(pid) {
  return pid > 0 && (signalReaches(pid) || signalReaches(-pid));
}
async function clearSharedBuildDirectory(directory) {
  for (const entry of await readdir(directory)) {
    if (!sharedBuildKeeps(entry)) await rm(path.join(directory, entry), { recursive: true, force: true });
  }
}
// GB Studio's cache keys follow only `include "..."` lines into the build's include folder, so a game that brings
// compiler input of its own could leave a stale engine object: its own engine code (`assets/engine`) or any plugin
// (an engine overlay, or an event that writes a header an engine file reads). Such a game builds in a fresh folder.
// A plugin is a folder in `plugins`; GB Studio's own `plugins/README.md` is not one.
export async function gameBringsCompilerInput(projectDirectory) {
  try {
    await lstat(path.join(projectDirectory, "assets", "engine"));
    return true;
  } catch (error) {
    if (!isSystemError(error, "ENOENT")) throw error;
  }
  try {
    return (await readdir(path.join(projectDirectory, "plugins"), { withFileTypes: true })).some(
      (entry) => !entry.isFile(),
    );
  } catch (error) {
    if (isSystemError(error, "ENOENT")) return false;
    throw error;
  }
}
// The compiler, by content: the CLI, its build worker, GB Studio's engine and this computer's GBDK. A different one
// drops the cache. Undefined when GB Studio is not laid out as expected or holds a link (its target could change).
async function sharedBuildToolchain(gbStudioCli) {
  const studio = path.resolve(path.dirname(gbStudioCli), "..", "..");
  const parts = [
    gbStudioCli,
    path.join(path.dirname(gbStudioCli), "buildWorker.js"),
    path.join(studio, "appData", "engine"),
    path.join(studio, "buildTools", `${process.platform}-${process.arch}`),
  ];
  const hash = createHash("sha256");
  const add = async (candidate) => {
    const metadata = await lstat(candidate);
    hash.update(`${candidate}\0`);
    if (metadata.isSymbolicLink()) return false;
    if (metadata.isDirectory()) {
      const entries = (await readdir(candidate)).sort((left, right) => (left < right ? -1 : left > right ? 1 : 0));
      for (const entry of entries) {
        if (!(await add(path.join(candidate, entry)))) return false;
      }
    } else if (metadata.isFile()) {
      hash.update(await readFile(candidate)).update("\0");
    }
    return true;
  };
  try {
    for (const part of parts) {
      if ((await realpath(part)) !== part || !(await add(part))) return undefined;
    }
  } catch (error) {
    if (isSystemError(error, "ENOENT")) return undefined;
    throw error;
  }
  return hash.digest("hex");
}
async function sharedCacheState(directory, state = new Map()) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (isSystemError(error, "ENOENT")) return state;
    throw error;
  }
  for (const entry of entries) {
    const candidate = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await sharedCacheState(candidate, state);
    } else {
      const metadata = await lstat(candidate);
      state.set(candidate, `${metadata.ino}:${metadata.size}:${metadata.mtimeMs}:${metadata.ctimeMs}`);
    }
  }
  return state;
}
export async function claimSharedBuildDirectory(projectRoot, projectFile, gbStudioCli) {
  if (
    process.platform === "win32" ||
    typeof process.getuid !== "function" ||
    (await gameBringsCompilerInput(path.dirname(projectFile)))
  )
    return undefined;
  const toolchain = await sharedBuildToolchain(gbStudioCli);
  if (toolchain === undefined) return undefined;
  const uid = process.getuid();
  const temporaryParent = await selectTrustedTemporaryParent(projectRoot);
  const name = createHash("sha256").update(`${uid}\0${projectFile}`).digest("hex").slice(0, 6);
  const directory = path.join(temporaryParent, `gbs_${name}`);
  try {
    await mkdir(directory, { mode: 0o700 });
  } catch (error) {
    if (!isSystemError(error, "EEXIST")) throw error;
  }
  const existing = await lstat(directory);
  if (
    existing.isSymbolicLink() ||
    !existing.isDirectory() ||
    existing.uid !== uid ||
    (existing.mode & 0o077) !== 0 ||
    !samePlatformPath(await realpath(directory), directory) ||
    isInside(projectRoot, directory)
  ) {
    return undefined;
  }
  const claim = path.join(directory, `.claim-${process.pid}-${randomUUID()}`);
  await writeFile(claim, "", { flag: "wx", mode: 0o600 });
  try {
    // Until a listing shows no other claim: one written after a listing belongs to a process alive at that listing.
    for (let others = true; others;) {
      others = false;
      for (const entry of await readdir(directory)) {
        const owner = SHARED_BUILD_CLAIM.exec(entry);
        const other = path.join(directory, entry);
        if (!owner || other === claim) continue;
        others = true;
        if (claimIsAlive(Number(owner[1]))) {
          await rm(claim, { force: true });
          return undefined;
        }
        await rm(other, { force: true });
      }
    }
    const cache = path.join(directory, SHARED_BUILD_CACHE);
    // A build that never finished (its engine or compiler stopped first) may have left a cached object half written.
    const unfinished = await exists(path.join(directory, SHARED_BUILD_UNFINISHED));
    const recorded = await readFile(path.join(directory, SHARED_BUILD_TOOLCHAIN), "utf8").catch(() => "");
    if (unfinished || recorded !== toolchain) await rm(cache, { recursive: true, force: true });
    await clearSharedBuildDirectory(directory);
    await writeFile(path.join(directory, SHARED_BUILD_TOOLCHAIN), toolchain, { mode: 0o600 });
    await writeFile(path.join(directory, SHARED_BUILD_UNFINISHED), "", { mode: 0o600 });
    const engineSources = path.join(path.dirname(gbStudioCli), "..", "..", "appData", "engine", "gbvm", "src");
    return {
      directory,
      claim,
      projectDirectory: path.dirname(projectFile),
      engineSources,
      cacheBefore: await sharedCacheState(cache),
    };
  } catch (error) {
    await rm(claim, { force: true }).catch(() => {});
    throw error;
  }
}
// The compiler's own claim, written before it is let start; a failure here stops it from starting.
export function claimSharedBuildForCompiler(shared, pid) {
  const claim = path.join(shared.directory, `.claim-${pid}-${randomUUID()}`);
  writeFileSync(claim, "", { flag: "wx", mode: 0o600 });
  shared.compilerClaim = { claim, pid };
}
// GB Studio's keys see a file's quoted includes and only the values it uses from data/game_globals.i, without their
// names: enough for its engine's own files, whose other includes are GBDK's, but not for the game's generated ones
// (scripts with swapped constant names, a raw `.include`, a plugin's output). So only the objects of GB Studio's own
// engine files (in its `appData/engine/gbvm/src`, outside `src/data`) are kept after each build; the rest compile
// on every build.
async function keepOnlyEngineObjects(shared) {
  const build = path.join(shared.directory, "_gbsbuild");
  const engineObjects = new Set();
  const collect = async (relative) => {
    let entries;
    try {
      entries = await readdir(path.join(build, "src", relative), { withFileTypes: true });
    } catch (error) {
      if (isSystemError(error, "ENOENT")) return;
      throw error;
    }
    for (const entry of entries) {
      const name = path.join(relative, entry.name);
      if (entry.isDirectory()) {
        if (name !== "data") await collect(name);
      } else if (/\.[cs]$/.test(entry.name) && (await exists(path.join(shared.engineSources, name)))) {
        const object = await readFile(path.join(build, "obj", `${entry.name.slice(0, -2)}.o`)).catch(() => undefined);
        if (object) engineObjects.add(object.toString("base64"));
      }
    }
  };
  await collect("");
  for (const file of (await sharedCacheState(path.join(shared.directory, SHARED_BUILD_CACHE))).keys()) {
    if (!engineObjects.has((await readFile(file)).toString("base64"))) await rm(file, { force: true });
  }
}
// GB Studio sets these only when a project setting asks for one, and its keys include the whole environment: an
// inherited one would make builds with and without that setting look alike.
const GB_STUDIO_BUILD_MODES = ["COLOR", "SGB", "BATTERYLESS", "DEBUG"];
export function sharedBuildEnvironment(environment) {
  const output = { ...environment };
  for (const name of GB_STUDIO_BUILD_MODES) delete output[name];
  return output;
}
export async function releaseSharedBuildDirectory(shared, compilerSucceeded) {
  try {
    // A compiler group that is still running keeps the folder, and its unfinished mark drops the cache once it is gone.
    if (shared.compilerClaim && claimIsAlive(shared.compilerClaim.pid)) return;
    // GB Studio writes its cache only after compiling, without replacing files atomically: what a compiler that
    // was stopped or failed changed there is forgotten.
    if (compilerSucceeded && (await gameBringsCompilerInput(shared.projectDirectory))) {
      // A plugin or engine code that arrived during the build: what it compiled is not kept.
      await rm(path.join(shared.directory, SHARED_BUILD_CACHE), { recursive: true, force: true });
    } else if (compilerSucceeded) {
      await keepOnlyEngineObjects(shared);
    } else {
      const cacheAfter = await sharedCacheState(path.join(shared.directory, SHARED_BUILD_CACHE));
      for (const [file, state] of cacheAfter) {
        if (shared.cacheBefore.get(file) !== state) await rm(file, { force: true });
      }
    }
    await clearSharedBuildDirectory(shared.directory);
    if (shared.compilerClaim) await rm(shared.compilerClaim.claim, { force: true });
  } finally {
    await rm(shared.claim, { force: true });
  }
}
