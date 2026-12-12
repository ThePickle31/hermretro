import { randomUUID } from "node:crypto";
import { existsSync, lstatSync, realpathSync, statSync } from "node:fs";
import { dirname, extname, relative, resolve } from "node:path";
import { assertSafePlatformPath, isPathWithinRoot } from "../platform.js";
import { EmulatorError } from "./emulator-errors.js";
import {
  MAX_EMULATOR_FRAMES,
  MAX_EMULATOR_RECORDING_BYTES,
  MAX_EMULATOR_RECORDING_FRAMES,
  MAX_EMULATOR_RECORDING_WALL_MS,
} from "./emulator-limits.js";
import { assertRecordingPackageProtection, validateInteger } from "./emulator-validation.js";
const RECORDING_FOLDERS = ["playtests", "playtest-runs"];
export class EmulatorPaths {
  projectRoot;
  #platform;
  #maintenance;
  constructor(projectRoot, platform, maintenance) {
    this.projectRoot = projectRoot;
    this.#platform = platform;
    this.#maintenance = maintenance;
  }
  resolve(path, options) {
    if (typeof path !== "string" || path.trim().length === 0) {
      throw new EmulatorError("An emulator ROM or output path must be a non-empty string");
    }
    try {
      assertSafePlatformPath(path, this.#platform);
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      throw new EmulatorError(`The emulator path is not safe: ${reason}`, { cause: error });
    }
    const candidate = resolve(this.projectRoot, path);
    let resolvedPath;
    try {
      if (options.existing) {
        resolvedPath = realpathSync(candidate);
        if (!statSync(resolvedPath).isFile()) {
          throw new Error("not a regular file");
        }
      } else {
        let ancestor = candidate;
        while (!existsSync(ancestor)) {
          const parent = dirname(ancestor);
          if (parent === ancestor) {
            throw new Error("no existing parent directory");
          }
          ancestor = parent;
        }
        const resolvedAncestor = realpathSync(ancestor);
        resolvedPath = resolve(resolvedAncestor, relative(ancestor, candidate));
      }
    } catch (error) {
      throw new EmulatorError(`The emulator path is not accessible: ${candidate}`, {
        cause: error,
      });
    }
    if (!isPathWithinRoot(this.projectRoot, resolvedPath, this.#platform)) {
      throw new EmulatorError(`The emulator path must remain inside ${this.projectRoot}`);
    }
    return resolvedPath;
  }
  rom(romPath) {
    const validatedRom = this.resolve(romPath, { existing: true });
    if (![".gb", ".gbc"].includes(extname(validatedRom).toLowerCase())) {
      throw new EmulatorError("The emulator requires an existing .gb or .gbc ROM");
    }
    return validatedRom;
  }
  recordingDirectory(path) {
    const resolved = this.resolve(path, { existing: false });
    if (!existsSync(resolved) || !statSync(resolved).isDirectory()) {
      throw new EmulatorError("recordingPath must name an existing recording directory");
    }
    return existsSync(resolve(resolved, ".recording-archive.json")) || this.#maintenance.isArchived(resolved)
      ? this.#maintenance.resolveRecording(resolved)
      : resolved;
  }
  artifactsRoot() {
    const lexicalRoot = resolve(this.projectRoot, "artifacts");
    try {
      const entry = lstatSync(lexicalRoot);
      if (entry.isSymbolicLink() || !entry.isDirectory()) {
        throw new EmulatorError(
          "The top-level artifacts directory must not be a symbolic link, junction, or redirected path",
        );
      }
    } catch (error) {
      if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) throw error;
    }
    const canonicalRoot = this.resolve(lexicalRoot, { existing: false });
    // Equal by the selected platform's drive, separator and case rules; never bless a redirected packaged directory.
    if (
      !isPathWithinRoot(lexicalRoot, canonicalRoot, this.#platform) ||
      !isPathWithinRoot(canonicalRoot, lexicalRoot, this.#platform)
    ) {
      throw new EmulatorError(
        "The top-level artifacts directory must not be a symbolic link, junction, or redirected path",
      );
    }
    return lexicalRoot;
  }
  /** Recordings, archives and archive references are inventoried byte for byte: a new recording goes outside them. */
  assertRecordingDestination(outputPath) {
    const refused = new EmulatorError(
      "A recording output directory must not be inside another recording, the recording archives or an archived recording's reference",
    );
    if (
      this.#maintenance.isArchived(outputPath) ||
      isPathWithinRoot(resolve(this.projectRoot, "artifacts", ".recording-access"), outputPath, this.#platform)
    )
      throw refused;
    for (
      let folder = dirname(outputPath);
      isPathWithinRoot(this.projectRoot, folder, this.#platform);
      folder = dirname(folder)
    ) {
      if (existsSync(resolve(folder, "recording.json")) || existsSync(resolve(folder, ".recording-archive.json")))
        throw refused;
      if (folder === this.projectRoot) break;
    }
  }
  recordingOptions(value) {
    if (value === undefined || value === false) return undefined;
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
      throw new EmulatorError("The recording option must be an object or false");
    }
    const bounds = {
      sampleEveryFrames: [1, MAX_EMULATOR_FRAMES],
      maxBytes: [64 * 1024, MAX_EMULATOR_RECORDING_BYTES],
      maxFrames: [1, MAX_EMULATOR_RECORDING_FRAMES],
      maxWallTimeMs: [1, MAX_EMULATOR_RECORDING_WALL_MS],
    };
    for (const [key, item] of Object.entries(value)) {
      if (key === "outputPath" || key === "recentFrameCount") continue;
      const bound = bounds[key];
      if (bound === undefined) throw new EmulatorError(`Unknown recording option: ${key}`);
      validateInteger(item, key, bound[0], bound[1]);
    }
    const outputPath = this.resolve(value.outputPath ?? `artifacts/playtests/session-${randomUUID()}`, {
      existing: false,
    });
    if (existsSync(outputPath))
      throw new EmulatorError("A recording output directory must be new; existing attempts are never overwritten");
    this.assertRecordingDestination(outputPath);
    this.assertRecordingFolder(outputPath);
    return { ...value, outputPath };
  }
  /** Directly inside one of the folders whose attempts hermretro removes once nothing keeps them. */
  assertRecordingFolder(outputPath) {
    const parent = dirname(outputPath);
    const allowed = RECORDING_FOLDERS.some((name) => {
      const folder = resolve(this.projectRoot, "artifacts", name);
      return isPathWithinRoot(folder, parent, this.#platform) && isPathWithinRoot(parent, folder, this.#platform);
    });
    if (!allowed)
      throw new EmulatorError(
        "A recording's outputPath must be a folder directly inside artifacts/playtests or artifacts/playtest-runs",
      );
  }
  // Inside the recording or the artifacts folder, never from an archived recording, whose bytes stay as they are.
  assertClipDestination(recordingRoot, outputPath) {
    if (isPathWithinRoot(resolve(this.projectRoot, "artifacts", ".recording-access"), outputPath, this.#platform))
      throw new EmulatorError("Clips must not be written inside artifacts/.recording-access");
    if (this.#maintenance.isArchived(recordingRoot))
      throw new EmulatorError(
        "Restore an archived recording before creating derived clips; archive bytes are immutable",
      );
    if (isPathWithinRoot(recordingRoot, outputPath, this.#platform)) {
      assertRecordingPackageProtection(recordingRoot);
    } else {
      const generatedRoot = this.artifactsRoot();
      if (!isPathWithinRoot(generatedRoot, outputPath, this.#platform)) {
        throw new EmulatorError(
          "Clips must be written inside their recording directory or the authorized artifacts directory",
        );
      }
    }
  }
}
