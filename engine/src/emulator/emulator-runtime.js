// What an emulator service runs on, from its options and the environment: its project folder, the worker it starts,
// the Python that runs it (the configured one, or the toolchain's) and how long it waits for an answer.
import { accessSync, constants, existsSync, realpathSync, statSync } from "node:fs";
import { basename, dirname, extname, isAbsolute, resolve } from "node:path";
import { enginePath } from "../engine-root.js";
import { runtimeExecutablePaths } from "../platform.js";
import { EmulatorError } from "./emulator-errors.js";
/** The project folder, as it is on disk: the option, GB_STUDIO_PROJECT_ROOT, or the current folder. */
export function emulatorProjectRoot(options) {
  let projectRoot;
  const configuredRoot = options.projectRoot ?? process.env.GB_STUDIO_PROJECT_ROOT ?? process.cwd();
  try {
    projectRoot = realpathSync(resolve(configuredRoot));
    if (!statSync(projectRoot).isDirectory()) {
      throw new Error("not a directory");
    }
  } catch (error) {
    throw new EmulatorError(`The emulator project root does not exist: ${configuredRoot}`, {
      cause: error,
    });
  }
  return projectRoot;
}
/** The worker, the Python that runs it and the request timeout: a toolchain folder may be absent on first launch. */
export function emulatorProcess(options, platform) {
  const bundledWorker = enginePath("scripts/emulator_worker.py");
  const workerPath = resolve(options.workerPath ?? bundledWorker);
  const packageRoot = dirname(dirname(bundledWorker));
  const configuredToolchain = options.toolchainRoot ?? process.env.GB_STUDIO_TOOLCHAIN_ROOT;
  let toolchainRoot = packageRoot;
  if (configuredToolchain) {
    try {
      toolchainRoot = realpathSync(resolve(configuredToolchain));
      if (!statSync(toolchainRoot).isDirectory()) {
        throw new Error("not a directory");
      }
      const localDirectory = resolve(toolchainRoot, ".local");
      if (existsSync(localDirectory)) {
        const canonicalLocal = realpathSync(localDirectory);
        if (canonicalLocal !== localDirectory) {
          if (basename(canonicalLocal) !== ".local" || !statSync(canonicalLocal).isDirectory()) {
            throw new Error("invalid linked .local directory");
          }
          toolchainRoot = dirname(canonicalLocal);
        }
      }
    } catch (error) {
      if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
        // The stable dependency root can be absent on first launch. Setup may
        // populate it later; constructing the server must not require Python.
        toolchainRoot = resolve(configuredToolchain);
      } else {
        throw new EmulatorError(`The emulator toolchain root is invalid: ${configuredToolchain}`, { cause: error });
      }
    }
  }
  const configuredPython =
    options.pythonPath ??
    process.env.GB_STUDIO_PYTHON ??
    runtimeExecutablePaths(toolchainRoot, platform).emulatorPython;
  if (!isAbsolute(configuredPython)) {
    throw new EmulatorError("The emulator Python executable must be an absolute path");
  }
  if (platform === "win32" && extname(configuredPython).toLowerCase() !== ".exe") {
    throw new EmulatorError("The Windows emulator Python executable must be an absolute .exe path");
  }
  const pythonPath = resolve(configuredPython);
  const requestTimeoutMs = options.requestTimeoutMs ?? 60_000;
  if (!Number.isSafeInteger(requestTimeoutMs) || requestTimeoutMs < 1) {
    throw new EmulatorError("Emulator requestTimeoutMs must be a positive integer");
  }
  return { workerPath, pythonPath, requestTimeoutMs };
}
/** The worker and the Python that runs it are there to start: the worker's file, and a Python that can be run (or how
 * to set one up). */
export function assertRuntimeAvailable(workerPath, pythonPath, platform) {
  if (!existsSync(workerPath)) {
    throw new EmulatorError(`The bundled emulator worker is missing: ${workerPath}`);
  }
  try {
    accessSync(pythonPath, constants.X_OK);
  } catch (error) {
    const setup =
      platform === "win32"
        ? "From a trusted compiled package, run powershell -NoProfile -File scripts/setup.ps1 doctor, then plan --components emulator with a separate owned --root. Apply requires explicit setup consent; binding prepared dependencies is a separate action. "
        : 'Prepare it with toolchain_prepare {"components":["emulator"]}; with a toolchain bound by hand, follow docs/setup.md (setup.mjs plan --components emulator). ';
    throw new EmulatorError(
      `The direct-play PyBoy runtime is unavailable. ${setup}` +
        "Alternatively, configure GB_STUDIO_PYTHON as an absolute Python executable with verified PyBoy and Pillow.",
      { cause: error },
    );
  }
}
