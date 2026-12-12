/** Verified source patches applied to the pinned GB Studio 4.3.2 CLI during toolchain setup. */

import { randomUUID } from "node:crypto";
import { lstat, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

function systemError(error, code) {
  return typeof error === "object" && error !== null && "code" in error && error.code === code;
}

function samePath(left, right, platform = process.platform) {
  const resolvedLeft = path.resolve(left);
  const resolvedRight = path.resolve(right);
  return platform === "win32"
    ? resolvedLeft.toLowerCase() === resolvedRight.toLowerCase()
    : resolvedLeft === resolvedRight;
}

async function metadataIfPresent(candidate) {
  try {
    return await lstat(candidate);
  } catch (error) {
    if (systemError(error, "ENOENT")) return undefined;
    throw error;
  }
}

async function requireRealFile(candidate, label, platform) {
  const metadata = await metadataIfPresent(candidate);
  if (!metadata || metadata.isSymbolicLink() || !metadata.isFile()) {
    throw new Error(`${label} must be a real regular file: ${candidate}`);
  }
  if (!samePath(await realpath(candidate), candidate, platform)) {
    throw new Error(`${label} must not resolve through a symbolic link or junction: ${candidate}`);
  }
  return candidate;
}

function normalizeSourceNewlines(value) {
  return value.replace(/\r\n/g, "\n");
}

const ORIGINAL_CLI_TEST = 'const isCli = __dirname.indexOf("out/cli") > -1;';
const ORIGINAL_CLI_ROOT = 'rootDir = __dirname.substring(0, __dirname.lastIndexOf("out/cli"));';
const PATCHED_CLI_TEST =
  'const normalizedCliDirectory = __dirname.replace(/\\\\/g, "/");\nconst isCli = normalizedCliDirectory.indexOf("out/cli") > -1;';
const PATCHED_CLI_ROOT = 'rootDir = __dirname.substring(0, normalizedCliDirectory.lastIndexOf("out/cli"));';

function patchedWindowsCliSource(original) {
  if (
    original.split(ORIGINAL_CLI_TEST).length !== 2 ||
    original.split(ORIGINAL_CLI_ROOT).length !== 2 ||
    original.includes("normalizedCliDirectory")
  ) {
    throw new Error("The pinned GB Studio CLI constants do not match the expected Windows compatibility patch.");
  }
  return original.replace(ORIGINAL_CLI_TEST, PATCHED_CLI_TEST).replace(ORIGINAL_CLI_ROOT, PATCHED_CLI_ROOT);
}

/** Patch only the exact verified GB Studio 4.3.2 CLI separator defect. */
export async function patchWindowsCliConstants(constantsPath, options = {}) {
  const platform = options.platform ?? process.platform;
  await requireRealFile(constantsPath, "The verified GB Studio constants source", platform);
  const original = await readFile(constantsPath, "utf8");
  if (original.includes(PATCHED_CLI_TEST) && original.includes(PATCHED_CLI_ROOT)) return false;
  const updated = patchedWindowsCliSource(original);
  await writeFile(constantsPath, updated, { encoding: "utf8", flag: "r+" });
  return true;
}

// The compiler's repeatable save signature: GB Studio hashes `JSON.stringify(projectData)`, which holds
// what its asset loaders add on every load (`_v`, the load time, and `inode`) and a new random UUID for an asset
// with no .gbsres, and leaves out the code a project brings. The patch hashes the project without the loaders'
// metadata, its UUIDs numbered by first appearance, with the content of `assets/engine` and of every file in `plugins`
// (engine code, event scripts and their plugin.json): the same project in any folder gets the same signature, and code
// that changes what a save holds changes it. `marker` is in the compiled worker exactly when it was built from the patch.
export const CLI_SAVE_SIGNATURE_PATCH = Object.freeze({
  source: "src/lib/compiler/compileData.ts",
  worker: "out/cli/buildWorker.js",
  marker: "hermretro-save-signature-v3",
});

const SAVE_SIGNATURE_INPUT =
  [
    "// What the save signature hashes: the project as compiled, which stands for the layout of its saved data, the same",
    "// for the same project wherever it is. The asset loaders' own metadata is left out (`_v`, the load time, and `inode`),",
    "// UUIDs are numbered in order of appearance (an asset with no .gbsres gets a new random one on every load), and the",
    "// code the project brings (its engine and its plugins' engine code and event scripts) is added: it can change what",
    "// a save holds.",
    "const SIGNATURE_ASSET_TYPES = [",
    '  "backgrounds",',
    '  "sprites",',
    '  "music",',
    '  "sounds",',
    '  "fonts",',
    '  "avatars",',
    '  "emotes",',
    '  "tilesets",',
    "] as const;",
    "const SIGNATURE_UUID =",
    "  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;",
    'const SIGNATURE_CODE_FILES = "{assets/engine/**,plugins/**}";',
    "",
    "const saveSignatureInput = async (",
    "  projectData: ProjectResources,",
    "  projectRoot: string,",
    "): Promise<string> => {",
    "  const assets: Record<string, unknown> = {};",
    "  for (const type of SIGNATURE_ASSET_TYPES) {",
    "    assets[type] = (projectData[type] as unknown as Record<string, unknown>[]).map(",
    "      (record) => {",
    "        const { _v, inode, ...stable } = record;",
    "        return stable;",
    "      },",
    "    );",
    "  }",
    "  const names = new Map<string, string>();",
    "  const named = (value: string) => {",
    "    if (!SIGNATURE_UUID.test(value)) return value;",
    "    if (!names.has(value)) names.set(value, `uuid:${names.size}`);",
    "    return names.get(value) as string;",
    "  };",
    "  const canonical = (value: unknown): unknown => {",
    '    if (typeof value === "string") return named(value);',
    "    if (Array.isArray(value)) return value.map(canonical);",
    '    if (value && typeof value === "object") {',
    "      const entries: [string, unknown][] = [];",
    "      for (const [key, entry] of Object.entries(value)) {",
    "        entries.push([named(key), canonical(entry)]);",
    "      }",
    "      return Object.fromEntries(entries);",
    "    }",
    "    return value;",
    "  };",
    "  const code: [string, string][] = [];",
    "  const codeFiles = glob",
    "    .sync(SIGNATURE_CODE_FILES, { cwd: projectRoot, nodir: true })",
    "    .sort();",
    "  for (const file of codeFiles) {",
    "    const bytes = await readFile(Path.join(projectRoot, file));",
    '    code.push([file, createHash("sha256").update(bytes).digest("hex")]);',
    "  }",
    "  return JSON.stringify([",
    '    "hermretro-save-signature-v3",',
    "    canonical({ ...projectData, ...assets }),",
    "    code,",
    "  ]);",
    "};",
  ].join("\n") + "\n";

// The patch's hunks: each original occurs once in the pinned source, and becomes its replacement.
const SAVE_SIGNATURE_HUNKS = [
  [
    'import { ensureDir } from "fs-extra";\n',
    'import { ensureDir, readFile } from "fs-extra";\nimport glob from "glob";\nimport { createHash } from "crypto";\n',
  ],
  [
    "const compile = async (\n  rawProjectData: ProjectResources,\n",
    SAVE_SIGNATURE_INPUT + "const compile = async (\n  rawProjectData: ProjectResources,\n",
  ],
  [
    "  output[`game_signature.c`] = compileSaveSignature(\n    JSON.stringify(projectData),\n  );\n",
    "  output[`game_signature.c`] = compileSaveSignature(\n    await saveSignatureInput(projectData, projectRoot),\n  );\n",
  ],
];

// Line endings are compared as LF.
function saveSignaturePatched(source) {
  const text = normalizeSourceNewlines(source);
  if (
    SAVE_SIGNATURE_HUNKS.every(([, after]) => text.split(after).length === 2) &&
    !text.includes("JSON.stringify(projectData),")
  )
    return true;
  if (
    SAVE_SIGNATURE_HUNKS.every(([before]) => text.split(before).length === 2) &&
    !text.includes(CLI_SAVE_SIGNATURE_PATCH.marker)
  )
    return false;
  throw new Error("The pinned GB Studio compiler does not match the expected repeatable save-signature patch.");
}

// Keeps the source's own line endings.
export function patchedSaveSignatureSource(original) {
  if (saveSignaturePatched(original)) {
    throw new Error("The pinned GB Studio compiler does not match the expected repeatable save-signature patch.");
  }
  let text = normalizeSourceNewlines(original);
  for (const [before, after] of SAVE_SIGNATURE_HUNKS) text = text.replace(before, () => after);
  return original.includes("\r\n") ? text.replace(/\n/g, "\r\n") : text;
}

export async function patchSaveSignature(compileDataPath, options = {}) {
  const platform = options.platform ?? process.platform;
  await requireRealFile(compileDataPath, "The verified GB Studio compiler source", platform);
  const original = await readFile(compileDataPath, "utf8");
  if (saveSignaturePatched(original)) return false;
  const replacement = `${compileDataPath}.hermretro-${randomUUID()}`;
  try {
    await writeFile(replacement, patchedSaveSignatureSource(original), { encoding: "utf8", flag: "wx" });
    await rename(replacement, compileDataPath);
  } finally {
    await rm(replacement, { force: true });
  }
  return true;
}

export async function cliWorkerCurrent(cliPath) {
  try {
    return (await readFile(path.join(path.dirname(cliPath), "buildWorker.js"), "utf8")).includes(
      CLI_SAVE_SIGNATURE_PATCH.marker,
    );
  } catch {
    return false;
  }
}
