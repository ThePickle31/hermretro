// What a Chromatic operation reports of itself, and what a flash or a play must be given before it starts.
import {
  CHROMATIC_LIVE_MAX_DURATION_SECONDS,
  CHROMATIC_LIVE_MIN_DURATION_SECONDS,
  CHROMATIC_LIVE_DEFAULT_DURATION_SECONDS,
} from "../../scripts/chromatic.mjs";
import { ChromaticDeviceError, required } from "./chromatic-errors.js";
import { copy } from "./chromatic-values.js";
import { isObject } from "../shared/values.js";
export const MAX_ROM_BYTES = 8 * 1024 * 1024;
export const LIVE_SOURCE = "host-emulation-streamed-to-Chromatic";
/** An operation as it is reported and journaled: its commands' process closure, whether a cartridge write was dispatched, and
 * the session it ran in. */
export function operationSnapshot(operation, sessionId) {
  const { settled: _settled, ...result } = operation;
  const writeDispatched = operation.commands.some(
    (command) =>
      command.args[0] === "write-homebrew" && command.dispatchAttemptedAt && command.processStart !== "not-started",
  );
  return copy({
    ...result,
    sessionId: sessionId,
    automaticRetry: false,
    ...(operation.command === "play" ? { source: LIVE_SOURCE } : {}),
    cartridgeWrite: !writeDispatched
      ? "not-dispatched"
      : operation.success
        ? "vendor-reported-success"
        : "outcome-unverified",
    processClosure: operation.commands.map((command) => {
      const launch = command.process ?? command.events.find((event) => event.type === "started");
      const elevation = isObject(launch?.elevation) ? launch.elevation : undefined;
      return {
        command: command.args[0],
        scope:
          elevation?.method === "windows-run-as"
            ? "os-broker"
            : elevation?.method === "polkit"
              ? "polkit-or-vendor"
              : launch
                ? "vendor"
                : "unobserved",
        ...(launch?.pid !== undefined ? { pid: launch.pid } : {}),
        ...(command.process?.exit ? { exit: command.process.exit } : {}),
        ...(command.process?.close ? { close: command.process.close } : {}),
        ...(command.processStart ? { processStart: command.processStart } : {}),
        ...(elevation?.method === "windows-run-as"
          ? {
              vendor: {
                scope: "os-broker-observation",
                closure: command.elevatedClosure ?? "unresolved",
                ...(command.elevatedClosure === "vendor-exit-observed"
                  ? {
                      pid: command.elevationResponse?.vendorPid,
                      exitCode: command.elevationResponse?.vendorExitCode,
                      exitObservedAt: command.elevationResponse?.exitObservedAt,
                    }
                  : {}),
                stdout: "unobserved",
                stderr: "unobserved",
              },
            }
          : {}),
      };
    }),
  });
}
/** A flash's or a play's ROM binding (the exact SHA-256 and size rom_inspect returned, 8 MiB at most, in an authorized
 * root) and a play's emulation time and save mode. */
export function checkRomInput(input, root) {
  if (input.command === "flash" || input.command === "play") {
    required(input.romPath, "romPath");
    required(root, "authorized project or workspace root");
    if (
      !/^[a-f0-9]{64}$/u.test(input.expectedSha256 ?? "") ||
      !Number.isSafeInteger(input.expectedSizeBytes) ||
      input.expectedSizeBytes < 0x150 ||
      input.expectedSizeBytes > MAX_ROM_BYTES
    ) {
      throw new ChromaticDeviceError(
        "CHROMATIC_INVALID_ROM_BINDING",
        "Use the exact SHA-256 and sizeBytes returned by rom_inspect for the selected ROM (at most 8 MiB).",
      );
    }
  }
  if (input.command === "play") {
    const duration =
      input.durationSeconds === undefined ? CHROMATIC_LIVE_DEFAULT_DURATION_SECONDS : input.durationSeconds;
    if (
      !Number.isFinite(duration) ||
      duration < CHROMATIC_LIVE_MIN_DURATION_SECONDS ||
      duration > CHROMATIC_LIVE_MAX_DURATION_SECONDS ||
      (input.saveMode !== undefined && input.saveMode !== "none" && input.saveMode !== "isolated")
    ) {
      throw new ChromaticDeviceError(
        "CHROMATIC_INVALID_INPUT",
        "Play requires 0.1–300 emulation seconds and saveMode none or isolated.",
      );
    }
  }
}
