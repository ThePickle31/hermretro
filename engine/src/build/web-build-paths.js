// Where the web build reads and writes, as its system compares paths, and GB Studio's command-line tool it runs:
// the one the toolchain root holds.
import {
  isPathWithinRoot,
  readPlatformEnvironmentVariable,
  assertSafePlatformPath,
  runtimeExecutablePaths,
} from "../platform.js";
import path from "node:path";
import { lstat, realpath, stat } from "node:fs/promises";
import { isSystemError } from "../shared/files.js";
import { ENGINE_ROOT } from "../engine-root.js";
export function isInside(root, candidate, platform = process.platform) {
  return isPathWithinRoot(root, candidate, platform);
}
export function samePath(left, right, platform = process.platform) {
  if (platform === "win32") {
    return path.win32.normalize(left).toLowerCase() === path.win32.normalize(right).toLowerCase();
  }
  return left === right;
}
export function environmentValue(environment, name, platform) {
  const value = readPlatformEnvironmentVariable(environment, name, platform);
  return typeof value === "string" && value.trim() ? value : undefined;
}
export async function exists(candidate) {
  try {
    await lstat(candidate);
    return true;
  } catch (error) {
    if (isSystemError(error, "ENOENT")) return false;
    throw error;
  }
}
export async function resolveExistingFile(root, input, runtime) {
  assertSafePlatformPath(input, runtime.platform);
  const candidate = path.resolve(root, input);
  if (!isInside(root, candidate, runtime.platform)) throw new Error(`Project input escapes the project root: ${input}`);
  const metadata = await lstat(candidate);
  if (metadata.isSymbolicLink() || !metadata.isFile()) {
    throw new Error(`Project input must be a real regular file: ${input}`);
  }
  const canonical = await realpath(candidate);
  if (!samePath(canonical, candidate, runtime.platform) || !isInside(root, canonical, runtime.platform)) {
    throw new Error(`Project input resolves through a symbolic link or outside the project root: ${input}`);
  }
  return canonical;
}
export async function resolveExistingAncestor(root, candidate, runtime) {
  let ancestor = candidate;
  while (true) {
    try {
      const canonical = await realpath(ancestor);
      if (!samePath(canonical, ancestor, runtime.platform) || !isInside(root, canonical, runtime.platform)) {
        throw new Error(`Web output resolves through a symbolic link or outside the project root: ${candidate}`);
      }
      return;
    } catch (error) {
      if (!isSystemError(error, "ENOENT")) throw error;
      const parent = path.dirname(ancestor);
      if (samePath(parent, ancestor, runtime.platform) || !isInside(root, parent, runtime.platform)) {
        throw new Error(`Web output escapes the project root: ${candidate}`);
      }
      ancestor = parent;
    }
  }
}
export async function resolveOutput(root, input, runtime) {
  if (typeof input !== "string" || input.trim().length === 0 || input.includes("\0")) {
    throw new Error("Web output must name a non-empty project-relative build directory.");
  }
  assertSafePlatformPath(input, runtime.platform);
  const output = path.resolve(root, input);
  const buildRoot = path.join(root, "build");
  if (samePath(output, buildRoot, runtime.platform) || !isInside(buildRoot, output, runtime.platform)) {
    throw new Error("Web output must be a directory inside the selected project's build directory.");
  }
  await resolveExistingAncestor(root, output, runtime);
  if (await exists(output)) {
    const metadata = await lstat(output);
    if (metadata.isSymbolicLink() || !metadata.isDirectory()) {
      throw new Error("Web output must be a real directory, not a file or symbolic link.");
    }
  }
  return output;
}
function cliCandidates(root, runtime) {
  return runtimeExecutablePaths(root, runtime.platform).cliCandidates;
}
async function canonicalToolchainRoot(candidate) {
  const root = await realpath(path.resolve(candidate));
  if (!(await stat(root)).isDirectory()) {
    throw new Error("The selected game toolchain root must name an existing directory.");
  }
  const local = path.join(root, ".local");
  if (await exists(local)) {
    const metadata = await lstat(local);
    if (metadata.isSymbolicLink()) {
      const canonical = await realpath(local);
      if (path.basename(canonical) !== ".local" || !(await stat(canonical)).isDirectory()) {
        throw new Error("A linked game toolchain must resolve to an actual .local directory.");
      }
      return path.dirname(canonical);
    }
  }
  return root;
}
async function discoverToolchainRoot(projectRoot, runtime, configuredRoot) {
  const explicitRoot = configuredRoot ?? process.env.GB_STUDIO_TOOLCHAIN_ROOT;
  if (explicitRoot) return canonicalToolchainRoot(explicitRoot);
  let current = projectRoot;
  for (let depth = 0; depth < 8; depth += 1) {
    if ((await Promise.all(cliCandidates(current, runtime).map((candidate) => exists(candidate)))).some(Boolean)) {
      return canonicalToolchainRoot(current);
    }
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  const packageRoot = await realpath(ENGINE_ROOT);
  if ((await Promise.all(cliCandidates(packageRoot, runtime).map((candidate) => exists(candidate)))).some(Boolean)) {
    return canonicalToolchainRoot(packageRoot);
  }
  return projectRoot;
}
export async function findOfficialCli(projectRoot, runtime, configuredRoot) {
  const root = await discoverToolchainRoot(projectRoot, runtime, configuredRoot);
  for (const candidate of cliCandidates(root, runtime)) {
    if (!(await exists(candidate))) continue;
    const metadata = await lstat(candidate);
    if (metadata.isSymbolicLink() || !metadata.isFile()) {
      throw new Error("The official game CLI must be a real regular file.");
    }
    const canonical = await realpath(candidate);
    if (!isInside(root, canonical)) {
      throw new Error("The official game CLI resolves outside its selected toolchain root.");
    }
    return { cliPath: canonical, toolchainRoot: root };
  }
  throw new Error(
    'The official GB Studio CLI is unavailable in the selected toolchain. Use the packaged setup skill to prepare runtime,build and bind the resulting toolchain before building. toolchain_doctor with tasks:["projectBuild"] checks readiness; it does not install dependencies.',
  );
}
