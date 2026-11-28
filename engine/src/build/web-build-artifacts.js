// A web export's files and its record: the hashes of a game's sources and of the compiler, the files an export
// holds within bounds, and the record of a cached export checked against them.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { createReadStream } from "node:fs";
import path from "node:path";
import { exists } from "./web-build-paths.js";
import { lstat, realpath, readdir, readFile } from "node:fs/promises";
import { inspectRom } from "./rom-header.js";
const MAX_ARTIFACT_FILES = 4_096;
export const MAX_ARTIFACT_BYTES = 128 * 1024 * 1024;
export const MANIFEST_FILENAME = ".codex-web-build.json";
const WASM_MAGIC = Buffer.from([0x00, 0x61, 0x73, 0x6d]);
async function hashFile(filePath) {
  const digest = createHash("sha256");
  for await (const chunk of createReadStream(filePath)) digest.update(chunk);
  return digest.digest("hex");
}
// Signs a web export and a native ROM receipt for the compiler that made them (the CLI and its build worker, by
// content): after the compiler is replaced, neither is reused and the next build compiles again.
export async function compilerBoundKey(attestationKey, cliPath) {
  const digest = createHash("sha256").update("codex-gb-studio\0compiler\0v1\0");
  for (const file of [cliPath, path.join(path.dirname(cliPath), "buildWorker.js")])
    updateHash(digest, await hashFile(file).catch(() => "missing"));
  return createHmac("sha256", attestationKey)
    .update("codex-gb-studio\0compiler-bound\0v1\0")
    .update(digest.digest())
    .digest();
}
function updateHash(digest, value) {
  const encoded = Buffer.from(value, "utf8");
  const length = Buffer.allocUnsafe(4);
  length.writeUInt32BE(encoded.byteLength);
  digest.update(length).update(encoded);
}
async function hashSourceDirectory(root, directory, digest) {
  if (!(await exists(directory))) return;
  const metadata = await lstat(directory);
  if (metadata.isSymbolicLink() || !metadata.isDirectory() || (await realpath(directory)) !== directory) {
    throw new Error("game source directories must be real directories inside the selected project.");
  }
  const entries = (await readdir(directory, { withFileTypes: true })).sort((left, right) =>
    Buffer.compare(Buffer.from(left.name), Buffer.from(right.name)),
  );
  for (const entry of entries) {
    const candidate = path.join(directory, entry.name);
    const entryMetadata = await lstat(candidate);
    if (entryMetadata.isSymbolicLink()) {
      throw new Error(`game source fingerprint refuses symbolic links: ${path.relative(root, candidate)}`);
    }
    if (entryMetadata.isDirectory()) {
      await hashSourceDirectory(root, candidate, digest);
      continue;
    }
    if (!entryMetadata.isFile()) {
      throw new Error(`game source fingerprint refuses non-regular files: ${path.relative(root, candidate)}`);
    }
    updateHash(digest, path.relative(root, candidate).split(path.sep).join("/"));
    updateHash(digest, await hashFile(candidate));
  }
}
export async function sourceFingerprint(root, projectPath, revision) {
  const digest = createHash("sha256").update("codex-gb-studio\0web-export\0v1\0");
  if (revision !== undefined) {
    if (typeof revision !== "string" || revision.length === 0 || revision.length > 1_024 || revision.includes("\0")) {
      throw new Error("Project revision must be a non-empty string of at most 1024 characters.");
    }
    updateHash(digest, "indexed-revision");
    updateHash(digest, revision);
  } else {
    updateHash(digest, path.relative(root, projectPath).split(path.sep).join("/"));
    updateHash(digest, await hashFile(projectPath));
    await hashSourceDirectory(root, path.join(root, "project"), digest);
    await hashSourceDirectory(root, path.join(root, "assets"), digest);
  }
  // ProjectReadAccess revisions intentionally omit custom plugins, but those
  // extensions can alter the real ROM and web template. Always include them.
  updateHash(digest, "project-plugins");
  await hashSourceDirectory(root, path.join(root, "plugins"), digest);
  return digest.digest("hex");
}
export async function collectArtifacts(root) {
  const files = [];
  let totalBytes = 0;
  async function visit(directory) {
    const entries = (await readdir(directory, { withFileTypes: true })).sort((left, right) =>
      Buffer.compare(Buffer.from(left.name), Buffer.from(right.name)),
    );
    for (const entry of entries) {
      const candidate = path.join(directory, entry.name);
      const relative = path.relative(root, candidate).split(path.sep).join("/");
      if (relative === MANIFEST_FILENAME) continue;
      const metadata = await lstat(candidate);
      if (metadata.isSymbolicLink()) {
        throw new Error(`Official game web export must not contain symbolic links: ${relative}`);
      }
      if (metadata.isDirectory()) {
        await visit(candidate);
        continue;
      }
      if (!metadata.isFile()) {
        throw new Error(`Official game web export contains a non-regular artifact: ${relative}`);
      }
      files.push({ path: relative, sha256: await hashFile(candidate), sizeBytes: metadata.size });
      totalBytes += metadata.size;
      if (files.length > MAX_ARTIFACT_FILES || totalBytes > MAX_ARTIFACT_BYTES) {
        throw new Error("Official game web export exceeds its bounded artifact budget.");
      }
    }
  }
  await visit(root);
  return files;
}
export async function validateArtifacts(root, sourceRevision, attestationKey) {
  const files = await collectArtifacts(root);
  const index = files.find((entry) => entry.path === "index.html" && entry.sizeBytes > 0);
  if (!index) throw new Error("Official game web export did not produce a real non-empty index.html.");
  const scripts = files.filter((entry) => entry.path.toLowerCase().endsWith(".js") && entry.sizeBytes > 0);
  if (scripts.length === 0) throw new Error("Official game web export did not produce its JavaScript player.");
  const wasmFiles = files.filter((entry) => entry.path.toLowerCase().endsWith(".wasm") && entry.sizeBytes >= 8);
  let validWasm = false;
  for (const candidate of wasmFiles) {
    const bytes = await readFile(path.join(root, candidate.path));
    if (bytes.subarray(0, WASM_MAGIC.length).equals(WASM_MAGIC)) {
      validWasm = true;
      break;
    }
  }
  if (!validWasm) throw new Error("Official game web export did not produce a valid WebAssembly emulator.");
  const roms = files.filter((entry) => /\.(?:gb|gbc)$/iu.test(entry.path));
  if (roms.length !== 1) {
    throw new Error("Official game web export must contain exactly one genuine Game Boy ROM.");
  }
  const rom = roms[0];
  const metadata = await inspectRom(path.join(root, rom.path), root);
  if (!metadata.valid) throw new Error("Official game web export contains an invalid Game Boy ROM.");
  const unsigned = {
    version: 1,
    builder: "gb-studio-cli",
    sourceRevision,
    indexPath: index.path,
    romPath: rom.path,
    files,
  };
  const signature = createHmac("sha256", attestationKey)
    .update("codex-gb-studio\0trusted-web-build\0v1\0")
    .update(JSON.stringify(unsigned))
    .digest("hex");
  return { ...unsigned, signature };
}
export async function readCachedManifest(root, sourceRevision, attestationKey) {
  const manifestPath = path.join(root, MANIFEST_FILENAME);
  try {
    const metadata = await lstat(manifestPath);
    if (metadata.isSymbolicLink() || !metadata.isFile() || metadata.size > MAX_ARTIFACT_BYTES) return null;
    const decoded = JSON.parse(await readFile(manifestPath, "utf8"));
    if (
      typeof decoded !== "object" ||
      decoded === null ||
      !("version" in decoded) ||
      decoded.version !== 1 ||
      !("builder" in decoded) ||
      decoded.builder !== "gb-studio-cli" ||
      !("sourceRevision" in decoded) ||
      decoded.sourceRevision !== sourceRevision ||
      !("indexPath" in decoded) ||
      decoded.indexPath !== "index.html" ||
      !("romPath" in decoded) ||
      typeof decoded.romPath !== "string" ||
      !("files" in decoded) ||
      !Array.isArray(decoded.files) ||
      !("signature" in decoded) ||
      typeof decoded.signature !== "string" ||
      !/^[a-f\d]{64}$/u.test(decoded.signature)
    )
      return null;
    const actual = await validateArtifacts(root, sourceRevision, attestationKey);
    if (
      decoded.romPath !== actual.romPath ||
      JSON.stringify(decoded.files) !== JSON.stringify(actual.files) ||
      !timingSafeEqual(Buffer.from(decoded.signature, "hex"), Buffer.from(actual.signature, "hex"))
    )
      return null;
    return actual;
  } catch {
    return null;
  }
}
