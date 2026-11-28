// The debug artifacts a build keeps beside its ROM (its symbols and the live state's layout), copied from the build's
// own files and checked.
import path from "node:path";
import { lstat, realpath, readFile, mkdir, readdir, mkdtemp, writeFile, rename, rm } from "node:fs/promises";
import { samePlatformPath, resolveOutputWithinRoot } from "./build-paths.js";
import { LIVE_STATE_ENGINE_SHA256, LIVE_STATE_LAYOUT, verifyBuildDebugAbi } from "./build-provenance.js";
import { createHash } from "node:crypto";
import { hashDebugRom, parseNoiDefinitions, parseGlobalsDefinitions } from "../debug/debug-symbols.js";
async function secureInternalBuildFile(directory, filename) {
  const candidate = path.join(directory, filename);
  let metadata;
  try {
    metadata = await lstat(candidate);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      throw new Error(`Required same-build debug artifact is unavailable: ${filename}`);
    }
    throw error;
  }
  if (metadata.isSymbolicLink() || !metadata.isFile() || !samePlatformPath(await realpath(candidate), candidate)) {
    throw new Error(`Same-build debug artifact must be a real internal file: ${filename}`);
  }
  return readFile(candidate);
}
async function secureDebugArtifactDirectory(root, outputPath) {
  const directory = await resolveOutputWithinRoot(root, `${outputPath}.debug`);
  try {
    await mkdir(directory, { mode: 0o700 });
  } catch (error) {
    if (!(error instanceof Error) || !("code" in error) || error.code !== "EEXIST") throw error;
  }
  const metadata = await lstat(directory);
  if (metadata.isSymbolicLink() || !metadata.isDirectory() || !samePlatformPath(await realpath(directory), directory)) {
    throw new Error(`Debug artifact directory must be a real project-local directory: ${directory}`);
  }
  return directory;
}
async function assertSafeDebugArtifactDestination(destination) {
  try {
    const metadata = await lstat(destination);
    if (metadata.isSymbolicLink() || !metadata.isFile()) {
      throw new Error(`Debug artifact destination must not be a symbolic link or non-file: ${destination}`);
    }
  } catch (error) {
    if (!(error instanceof Error) || !("code" in error) || error.code !== "ENOENT") throw error;
  }
}
async function sameBuildLiveStateLayout(buildRoot) {
  try {
    for (const [file, sha256] of Object.entries(LIVE_STATE_ENGINE_SHA256)) {
      if (file.startsWith("src/states/")) {
        try {
          await lstat(path.join(buildRoot, file));
        } catch (error) {
          if (error instanceof Error && "code" in error && error.code === "ENOENT") continue;
          throw error;
        }
      }
      if (
        createHash("sha256")
          .update(await secureInternalBuildFile(buildRoot, file))
          .digest("hex") !== sha256
      )
        return undefined;
    }
    return LIVE_STATE_LAYOUT;
  } catch {
    return undefined;
  }
}
export async function captureSameBuildDebugArtifacts(root, temporaryDirectory, outputPath, builtRom = outputPath) {
  const directory = path.join(temporaryDirectory, "_gbsbuild", "build", "rom");
  let metadata;
  try {
    metadata = await lstat(directory);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      throw new Error("Official game compiler CLI did not preserve its same-build internal ROM directory");
    }
    throw error;
  }
  if (metadata.isSymbolicLink() || !metadata.isDirectory() || !samePlatformPath(await realpath(directory), directory)) {
    throw new Error("Official game compiler internal ROM directory must be a real isolated directory");
  }
  const candidates = (await readdir(directory, { withFileTypes: true })).filter((entry) =>
    /\.(?:gb|gbc)$/i.test(entry.name),
  );
  if (candidates.length !== 1 || !candidates[0].isFile()) {
    throw new Error("Official game compiler debug capture requires exactly one regular same-build internal ROM");
  }
  const internalRomFilename = candidates[0].name;
  const stem = path.basename(internalRomFilename, path.extname(internalRomFilename));
  const [internalRom, finalRom, noi, globals] = await Promise.all([
    secureInternalBuildFile(directory, internalRomFilename),
    readFile(builtRom),
    secureInternalBuildFile(directory, `${stem}.noi`),
    secureInternalBuildFile(directory, "globals.i"),
  ]);
  const romSha256 = hashDebugRom(internalRom);
  if (romSha256 !== hashDebugRom(finalRom)) {
    throw new Error("Same-build internal ROM SHA-256 does not match the final output ROM");
  }
  parseNoiDefinitions(noi.toString("utf8"));
  parseGlobalsDefinitions(globals.toString("utf8"));
  const artifactDirectory = await secureDebugArtifactDirectory(root, outputPath);
  const noiPath = path.join(artifactDirectory, "symbols.noi");
  const globalsPath = path.join(artifactDirectory, "globals.i");
  await Promise.all([assertSafeDebugArtifactDestination(noiPath), assertSafeDebugArtifactDestination(globalsPath)]);
  const stagingDirectory = await mkdtemp(path.join(artifactDirectory, ".capture-"));
  try {
    const stagedNoi = path.join(stagingDirectory, "symbols.noi");
    const stagedGlobals = path.join(stagingDirectory, "globals.i");
    await Promise.all([
      writeFile(stagedNoi, noi, { flag: "wx", mode: 0o600 }),
      writeFile(stagedGlobals, globals, { flag: "wx", mode: 0o600 }),
    ]);
    await Promise.all([rename(stagedNoi, noiPath), rename(stagedGlobals, globalsPath)]);
  } finally {
    await rm(stagingDirectory, { recursive: true, force: true });
  }
  let sourceDebugAbi;
  let sourceDebugUnavailableReason;
  let liveStateLayout;
  try {
    const include = path.join(temporaryDirectory, "_gbsbuild", "include");
    const [bankdata, dataManager, vm] = await Promise.all([
      secureInternalBuildFile(include, "bankdata.h"),
      secureInternalBuildFile(include, "data_manager.h"),
      secureInternalBuildFile(include, "vm.h"),
    ]);
    sourceDebugAbi = verifyBuildDebugAbi({ bankdata, dataManager, vm });
    if (!sourceDebugAbi)
      sourceDebugUnavailableReason =
        "The same-build engine headers do not match a supported scene-pointer and global-variable layout.";
    else liveStateLayout = await sameBuildLiveStateLayout(path.join(temporaryDirectory, "_gbsbuild"));
  } catch {
    sourceDebugUnavailableReason =
      "The official build did not preserve the engine headers needed to authenticate source-debug memory layouts.";
  }
  return {
    directory: artifactDirectory,
    noiPath,
    globalsPath,
    romSha256,
    noiSha256: hashDebugRom(noi),
    globalsSha256: hashDebugRom(globals),
    internalRomFilename,
    ...(sourceDebugAbi
      ? { sourceDebugAbi, ...(liveStateLayout ? { liveStateLayout } : {}) }
      : { sourceDebugUnavailableReason }),
  };
}
