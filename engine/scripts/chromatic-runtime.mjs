/** Authenticate the Chromatic CLI vendor files. No discovery, execution or downloads. */
import { createHash } from "node:crypto";
import {
  accessSync,
  closeSync,
  constants,
  fstatSync,
  lstatSync,
  openSync,
  readFileSync,
  readSync,
  readdirSync,
  realpathSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const CHROMATIC_VERSION = "1.2.1";
export const CHROMATIC_ROOT = "third-party/chromatic-cli";
export const CHROMATIC_TARGETS = Object.freeze({
  "darwin-arm64": "darwin-arm64/bin/chromatic-cli",
  "darwin-x64": "darwin-x64/bin/chromatic-cli",
  "linux-arm64-gnu": "linux-arm64-gnu/bin/chromatic-cli",
  "linux-x64-gnu": "linux-x64-gnu/bin/chromatic-cli",
  "win32-arm64": "win32-arm64/bin/chromatic-cli.exe",
  "win32-x64": "win32-x64/bin/chromatic-cli.exe",
});
export const CHROMATIC_MEMBERS = Object.freeze(
  Object.fromEntries(
    [
      ["NOTICE.md", 1622, "b36d5bcafacb1d4d5a147e64aa87a04c1160c684fe266c25582166537188a893", 0o644],
      ["PROVENANCE.json", 14693, "f691ae561c92ee18029fe196ee9508be4b1b04e4bc061376271a1a907b3cfd43", 0o644],
      ["SBOM.json", 23337, "2eb5aa0dccd244ad32b1653ad4b7e39a2254b3b529aa94a1e581fd4fcb8a5ed0", 0o644],
      [
        "darwin-arm64/THIRD_PARTY_NOTICES.txt",
        1596953,
        "b3b23000848c1b98e87730b536a9a029ecb17e2ce0d77d8a7e8c19226d571aa7",
        0o644,
      ],
      [
        "darwin-arm64/bin/chromatic-cli",
        12997184,
        "37257304b250634c586b0061e6f75dc1bec6ebaa57da1b9937106fa1fd370c70",
        0o755,
      ],
      [
        "darwin-x64/THIRD_PARTY_NOTICES.txt",
        1596952,
        "39a847c252406ece8d979455ce1ee061e0bab80357107b25003c01b78db2ab11",
        0o644,
      ],
      [
        "darwin-x64/bin/chromatic-cli",
        14260892,
        "4b09e5c0ec0ac0837f1419548aa4a87b8638870a6213b8c9c39b50ac5c8ad0d1",
        0o755,
      ],
      [
        "linux-arm64-gnu/THIRD_PARTY_NOTICES.txt",
        1560649,
        "3e31321f07fabffd543e4fdea00c1efdbaf8fe09ae39a14fded8e91d88d4a7f1",
        0o644,
      ],
      [
        "linux-arm64-gnu/bin/chromatic-cli",
        13374504,
        "5b5921c0847d965ba9875a5d3db03784193c1a7c377f60bdaa68ccdbfee0958e",
        0o755,
      ],
      [
        "linux-x64-gnu/THIRD_PARTY_NOTICES.txt",
        1560648,
        "b17f7e5af481f97ec642aad4ff9f221026758da28e88581ca671f604d69a334b",
        0o644,
      ],
      [
        "linux-x64-gnu/bin/chromatic-cli",
        14770920,
        "2791460d17ccb9c16b6d4f0072c01cd49104ea93cb6479ef697b05167a07e6a5",
        0o755,
      ],
      [
        "win32-arm64/THIRD_PARTY_NOTICES.txt",
        1736104,
        "318b0cb065a3c872662dcf43cb889b7fcd5518c0c2514bc5b69df2b95a179896",
        0o644,
      ],
      [
        "win32-arm64/bin/chromatic-cli.exe",
        18366976,
        "7ad15877071b74d1099608e35bb0364607fcf4f0d9dafbcfdc53097e0dce5e56",
        0o644,
      ],
      [
        "win32-x64/THIRD_PARTY_NOTICES.txt",
        1736100,
        "c767650bf16d087dd332f24394d7c3ec3a7f4c9bf13b281db69b7b6fdf1c125f",
        0o644,
      ],
      [
        "win32-x64/bin/chromatic-cli.exe",
        18786816,
        "eeddc76b11933d09564570dfc521d13251c6d4048d8190242fdd29e7fe81e51f",
        0o644,
      ],
    ].map(([name, size, sha256, mode]) => [name, Object.freeze({ size, sha256, mode })]),
  ),
);
export const CHROMATIC_FILES = Object.freeze(
  Object.fromEntries(Object.entries(CHROMATIC_MEMBERS).map(([name, member]) => [name, member.sha256])),
);

const commonMembers = ["NOTICE.md", "PROVENANCE.json", "SBOM.json"];
function validatedTarget(target) {
  if (typeof target !== "string" || !Object.hasOwn(CHROMATIC_TARGETS, target)) {
    throw new Error("bundledChromaticTarget must be an exact supported Chromatic target.");
  }
  return target;
}

/** Absence keeps the universal bundle; a declared target is never inferred. */
export function chromaticTargetFromManifest(manifest) {
  if (manifest === null || typeof manifest !== "object" || Array.isArray(manifest)) {
    throw new Error("The Chromatic package manifest must be an object.");
  }
  for (const name of ["bundledChromatic", "bundledChromaticTarget", "bundledChromaticFormat"]) {
    if (name in manifest && !Object.hasOwn(manifest, name)) {
      throw new Error(`The Chromatic package manifest must declare its own ${name}.`);
    }
  }
  if (Object.hasOwn(manifest, "bundledChromatic") && manifest.bundledChromatic !== CHROMATIC_VERSION) {
    throw new Error(`Unsupported bundled Chromatic release; expected ${CHROMATIC_VERSION}.`);
  }
  if (!Object.hasOwn(manifest, "bundledChromaticTarget")) return undefined;
  if (manifest.bundledChromatic !== CHROMATIC_VERSION) {
    throw new Error(`bundledChromaticTarget requires bundledChromatic ${CHROMATIC_VERSION}.`);
  }
  return validatedTarget(manifest.bundledChromaticTarget);
}

export function chromaticFormatFromManifest(manifest) {
  chromaticTargetFromManifest(manifest);
  if (!Object.hasOwn(manifest, "bundledChromaticFormat")) return undefined;
  throw new Error("Packed Chromatic bundles are not supported in hermretro.");
}

function selectedMemberNames(target) {
  if (target === undefined) return Object.keys(CHROMATIC_FILES);
  validatedTarget(target);
  return [...commonMembers, `${target}/THIRD_PARTY_NOTICES.txt`, CHROMATIC_TARGETS[target]];
}

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const same = (a, b) =>
  ["dev", "ino", "size", "mode", "nlink", "uid", "gid", "mtimeMs", "ctimeMs"].every((key) => a[key] === b[key]);
// The largest 1.2.1 executable is 18,786,816 bytes; size, digest, type and mode checks still apply below 24 MiB.
const MAX_MEMBER_BYTES = 24 * 1024 * 1024;
const MAX_MANIFEST_BYTES = 1024 * 1024;

export function chromaticDiskMode(mode, platform = process.platform) {
  return platform === "win32" ? (mode & 0o111 ? 0o755 : 0o644) : mode & 0o777;
}

/** Pure target admission; no external version query, download or PATH fallback. */
export function selectChromaticTarget({
  platform = process.platform,
  arch = process.arch,
  glibcVersion = platform === "linux" ? process.report?.getReport().header?.glibcVersionRuntime : undefined,
} = {}) {
  const target = `${platform}-${arch}${platform === "linux" ? "-gnu" : ""}`;
  if (!Object.hasOwn(CHROMATIC_TARGETS, target))
    throw new Error(
      `No bundled Chromatic CLI is available for ${platform}-${arch}; no fallback is permitted. Other plugin tools remain available.`,
    );
  if (platform === "linux") {
    const version = typeof glibcVersion === "string" && /^(\d+)\.(\d+)(?:\.\d+)*$/u.exec(glibcVersion);
    if (!version || Number(version[1]) < 2 || (Number(version[1]) === 2 && Number(version[2]) < 39)) {
      throw new Error(
        "Bundled Chromatic CLI requires GNU/Linux with glibc 2.39 or newer. musl, an unknown libc, or older glibc is unsupported; no fallback is permitted.",
      );
    }
  }
  return target;
}

/** Universal packages keep unrelated tools available on unsupported hosts. */
export function requireChromaticHostTarget(target, options) {
  if (target === undefined) return undefined;
  validatedTarget(target);
  const host = selectChromaticTarget(options);
  if (target !== host) {
    throw new Error(
      `The bundled Chromatic target ${target} does not match this host (${host}); no fallback is permitted.`,
    );
  }
  return target;
}

function readBounded(fd, maximum) {
  const bytes = Buffer.alloc(maximum + 1);
  let length = 0;
  while (length < bytes.length) {
    const count = readSync(fd, bytes, length, bytes.length - length, null);
    if (count === 0) break;
    length += count;
  }
  return bytes.subarray(0, length);
}

function unlinked(filename) {
  const absolute = path.resolve(filename);
  let current = path.parse(absolute).root;
  for (const part of absolute.slice(current.length).split(path.sep).filter(Boolean)) {
    current = path.join(current, part);
    if (lstatSync(current).isSymbolicLink() || realpathSync(current) !== current)
      throw new Error(`Chromatic runtime path is redirected: ${current}`);
  }
  return absolute;
}

function readStorageFile(filename, maximum, pin) {
  unlinked(filename);
  const before = lstatSync(filename);
  if (
    !before.isFile() ||
    before.nlink !== 1 ||
    before.size > maximum ||
    (typeof process.getuid === "function" && before.uid !== process.getuid()) ||
    (process.platform !== "win32" && before.mode & 0o022) ||
    (pin && (before.size !== pin.size || chromaticDiskMode(before.mode) !== pin.mode))
  ) {
    throw new Error(`Unsafe or changed Chromatic storage file: ${filename}`);
  }
  const fd = openSync(filename, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0));
  try {
    if (!same(before, fstatSync(fd))) throw new Error("Chromatic storage changed while opening.");
    const bytes = readBounded(fd, maximum);
    unlinked(filename);
    if (
      bytes.length !== before.size ||
      !same(before, fstatSync(fd)) ||
      !same(before, lstatSync(filename)) ||
      (pin && createHash("sha256").update(bytes).digest("hex") !== pin.sha256)
    ) {
      throw new Error(`Chromatic storage changed or differs from its pin: ${filename}`);
    }
    return bytes;
  } finally {
    closeSync(fd);
  }
}

function selectedCliDirectory(cliDir) {
  return typeof cliDir === "string" && cliDir.trim() ? path.resolve(cliDir.trim()) : undefined;
}

export function readChromaticNotices(
  target,
  { root = packageRoot, cliDir = process.env.HERMRETRO_CHROMATIC_CLI_DIR } = {},
) {
  validatedTarget(target);
  const name = `${target}/THIRD_PARTY_NOTICES.txt`;
  const pin = CHROMATIC_MEMBERS[name];
  const base = selectedCliDirectory(cliDir) ?? path.join(root, CHROMATIC_ROOT);
  return readStorageFile(path.join(base, name), pin.size, pin);
}

function inspectChromaticBundle(baseDirectory, target) {
  const members = new Set(selectedMemberNames(target));
  const base = unlinked(baseDirectory);
  const directories = new Set([""]);
  for (const name of members) {
    const parts = name.split("/");
    for (let i = 1; i < parts.length; i++) directories.add(parts.slice(0, i).join("/"));
  }
  const found = [];
  function visit(relative) {
    const filename = unlinked(path.join(base, ...relative.split("/")));
    const before = lstatSync(filename);
    if (
      (typeof process.getuid === "function" && before.uid !== process.getuid()) ||
      (process.platform !== "win32" && before.mode & 0o022)
    )
      throw new Error(
        `Unsafe Chromatic runtime ownership or permissions: ${filename} (mode ${(before.mode & 0o7777).toString(8)}, uid ${before.uid}, gid ${before.gid}; expected current-user ownership${typeof process.getuid === "function" ? ` uid ${process.getuid()}` : ""} and no group/other write permission)`,
      );
    if (directories.has(relative)) {
      if (!before.isDirectory()) throw new Error(`Chromatic directory changed type: ${relative}`);
      const entries = readdirSync(filename);
      if (entries.length > members.size) throw new Error(`Unexpected Chromatic runtime entries: ${relative}`);
      for (const name of entries.sort()) visit(relative ? `${relative}/${name}` : name);
    } else {
      const member = CHROMATIC_MEMBERS[relative];
      if (
        !members.has(relative) ||
        !member ||
        !before.isFile() ||
        before.nlink !== 1 ||
        before.size !== member.size ||
        before.size > MAX_MEMBER_BYTES
      )
        throw new Error(`Unexpected Chromatic runtime member or size: ${relative}`);
      if (chromaticDiskMode(before.mode) !== member.mode)
        throw new Error(`Chromatic runtime member has an unexpected mode: ${relative}`);
      const fd = openSync(filename, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0));
      try {
        const opened = fstatSync(fd);
        if (!same(before, opened)) throw new Error(`Chromatic runtime changed while opening: ${relative}`);
        const bytes = readBounded(fd, member.size);
        if (bytes.length !== before.size || createHash("sha256").update(bytes).digest("hex") !== member.sha256)
          throw new Error(`Chromatic runtime checksum mismatch: ${relative}`);
        if (!same(opened, fstatSync(fd))) throw new Error(`Chromatic runtime changed while reading: ${relative}`);
        found.push(relative);
      } finally {
        closeSync(fd);
      }
    }
    unlinked(filename);
    if (!same(before, lstatSync(filename)))
      throw new Error(`Chromatic runtime changed during verification: ${relative}`);
  }
  visit("");
  if (found.length !== members.size) throw new Error("Chromatic runtime is missing a pinned file.");
  return { version: CHROMATIC_VERSION, files: found };
}

export function resolveChromaticRuntime(options = {}) {
  if ("target" in options)
    throw new Error("Chromatic runtime selection comes from package.json; a caller target override is not permitted.");
  const { root = packageRoot, cliDir = process.env.HERMRETRO_CHROMATIC_CLI_DIR, ...targetOptions } = options;
  // Preserve host/libc refusal before any package or native-file access.
  const hostTarget = selectChromaticTarget(targetOptions);
  const base = selectedCliDirectory(cliDir);
  if (base) {
    const result = inspectChromaticBundle(base, hostTarget);
    const executable = path.join(base, CHROMATIC_TARGETS[hostTarget]);
    accessSync(executable, constants.X_OK);
    return { ...result, platform: hostTarget, executable };
  }
  const filename = unlinked(path.join(root, "package.json"));
  const before = lstatSync(filename);
  if (
    !before.isFile() ||
    before.nlink !== 1 ||
    before.size <= 0 ||
    before.size > MAX_MANIFEST_BYTES ||
    (typeof process.getuid === "function" && before.uid !== process.getuid()) ||
    (process.platform !== "win32" && before.mode & 0o022)
  ) {
    throw new Error("Unsafe Chromatic package manifest type, size, ownership or permissions.");
  }
  const fd = openSync(filename, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const unchanged = () => {
      unlinked(filename);
      if (!same(before, fstatSync(fd)) || !same(before, lstatSync(filename))) {
        throw new Error("The Chromatic package manifest changed during runtime resolution.");
      }
    };
    unchanged();
    const bytes = readFileSync(fd);
    if (bytes.length !== before.size) throw new Error("The Chromatic package manifest changed while reading.");
    unchanged();
    const manifest = JSON.parse(bytes.toString("utf8"));
    const target = chromaticTargetFromManifest(manifest);
    chromaticFormatFromManifest(manifest);
    if (manifest.bundledChromatic !== CHROMATIC_VERSION) {
      throw new Error(`The package must declare bundledChromatic ${CHROMATIC_VERSION}.`);
    }
    requireChromaticHostTarget(target, targetOptions);
    const result = inspectChromaticBundle(path.join(root, CHROMATIC_ROOT), target);
    unchanged();
    const executable = path.join(root, CHROMATIC_ROOT, CHROMATIC_TARGETS[hostTarget]);
    accessSync(executable, constants.X_OK);
    unchanged();
    return { ...result, platform: hostTarget, executable };
  } finally {
    closeSync(fd);
  }
}

// Offline notice access, apart from the vendor CLI: no host executable, cache or device.
if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try {
    if (process.argv.length !== 4 || process.argv[2] !== "--notices") {
      throw new Error(
        `Usage: node scripts/chromatic-runtime.mjs --notices <${Object.keys(CHROMATIC_TARGETS).join("|")}>`,
      );
    }
    process.stdout.write(readChromaticNotices(process.argv[3]));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
