import { createHash, randomUUID } from "node:crypto";
import { CHROMATIC_VERSION, selectChromaticTarget } from "../../scripts/chromatic-runtime.mjs";
import {
  runChromaticCaptured,
  ChromaticNotStartedError,
  CHROMATIC_LIVE_DEFAULT_DURATION_SECONDS,
} from "../../scripts/chromatic.mjs";
import { ChromaticJournal } from "./chromatic-journal.js";
import { isObject } from "../shared/values.js";
import { inspectRom } from "../build/rom-header.js";
import { copy, fingerprint } from "./chromatic-values.js";
import {
  ChromaticDeviceError,
  required,
  CARTRIDGE_RECOVERY,
  playerConflictRecovery,
  associationRecovery,
} from "./chromatic-errors.js";
import { readVendorResult, VendorLifecycle } from "./chromatic-vendor.js";
import { isolatedLiveSaves } from "./chromatic-saves.js";
import { deviceRows, groupDevicesByPlayer, discoveryDiagnostics } from "./chromatic-devices.js";
import { checkRomInput, LIVE_SOURCE, MAX_ROM_BYTES, operationSnapshot } from "./chromatic-operations.js";
import { hostSupport } from "./chromatic-host.js";
const MAX_CACHED_OPERATIONS = 64;
const SELECTION_AGE_MS = 5 * 60 * 1000;
const commandFields = {
  status: [],
  list_devices: ["requestId"],
  observe_devices: ["requestId"],
  operation_status: ["operationId", "requestId"],
  install_drivers: ["requestId", "sessionId", "confirm"],
  detect_cartridge: ["requestId", "deviceToken", "confirm"],
  flash: ["requestId", "deviceToken", "romPath", "expectedSha256", "expectedSizeBytes", "confirm"],
  play: [
    "requestId",
    "deviceToken",
    "romPath",
    "expectedSha256",
    "expectedSizeBytes",
    "confirm",
    "durationSeconds",
    "saveMode",
  ],
};
/** One service owns device operations; tool wrappers never launch vendor commands. */
export class ChromaticService {
  sessionId = randomUUID();
  #options;
  #execute;
  #inspect;
  #now;
  #operations = new Map();
  #requests = new Map();
  #selections = new Map();
  #journal;
  #leases = new Map();
  #accepting = true;
  #active;
  #lastDriverOperation;
  constructor(options = {}) {
    this.#options = options;
    this.#execute =
      options.execute ??
      ((args, onEvent, onOutput, context) =>
        runChromaticCaptured(args, { ...options, onEvent, onOutput, operationId: context?.operationId }));
    this.#inspect = options.inspect ?? inspectRom;
    this.#now = options.now ?? Date.now;
    this.#journal = new ChromaticJournal(options.stateRoot);
  }
  #journalAccess(read) {
    try {
      return read();
    } catch (error) {
      if (error instanceof Error && "code" in error && (error.code === "EPERM" || error.code === "EACCES")) {
        throw new ChromaticDeviceError(
          "CHROMATIC_JOURNAL_ACCESS_DENIED",
          "Chromatic installation needs access to its local status files. Restore this process's access to the reported journal folder, then check the device or operation status again.",
          { journalRoot: this.#journal.root, diagnostic: { code: error.code, message: error.message } },
        );
      }
      throw error;
    }
  }
  get busy() {
    return this.#active !== undefined;
  }
  status() {
    const { platform, arch, backend, pluginPlatformSupport, drivers, runtimePrerequisites } = hostSupport(
      this.#options,
    );
    return {
      success: true,
      sessionId: this.sessionId,
      bundledVersion: CHROMATIC_VERSION,
      platform,
      arch,
      backend,
      pluginPlatformSupport,
      drivers: {
        ...drivers,
        ...(this.#lastDriverOperation ? { lastAttempt: this.#operationStatus(this.#lastDriverOperation) } : {}),
      },
      runtimePrerequisites,
      acceptingOperations: this.#accepting,
      retainedReservation: this.#journalAccess(() => this.#journal.current()) ?? null,
      ...(this.#active ? { activeOperation: operationSnapshot(this.#active, this.sessionId) } : {}),
      operations: [...this.#operations.values()].map(
        ({ operationId, command, requestId, state, createdAt, finishedAt }) => ({
          operationId,
          command,
          ...(requestId ? { requestId } : {}),
          state,
          createdAt,
          ...(finishedAt ? { finishedAt } : {}),
        }),
      ),
      retention:
        "The recent operation list is a bounded memory cache. Explicit action request IDs and results remain in the external journal; successful background observations retain only the latest scan on disk; failed observations remain available by their original operation IDs. A retained reservation blocks new device operations and is not proof of a live or closed process. Never delete it or retry automatically.",
    };
  }
  execute(input, root, signal) {
    signal?.throwIfAborted();
    const allowed = commandFields[input.command];
    if (!allowed || Object.keys(input).some((key) => key !== "command" && !allowed.includes(key))) {
      throw new ChromaticDeviceError(
        "CHROMATIC_INVALID_INPUT",
        "Use only the fields documented for this Chromatic command.",
      );
    }
    if (input.command === "status") return this.status();
    if (input.command === "operation_status") {
      if (Boolean(input.operationId) === Boolean(input.requestId))
        throw new ChromaticDeviceError("CHROMATIC_INVALID_INPUT", "Provide either operationId or requestId.");
      const id = input.operationId ?? fingerprint(["chromatic-request", required(input.requestId, "requestId")]);
      return this.#operationStatus(id);
    }
    if (input.command !== "list_devices" && input.command !== "observe_devices") {
      required(input.requestId, "requestId");
      if (input.confirm !== true)
        throw new ChromaticDeviceError(
          "CHROMATIC_CONFIRMATION_REQUIRED",
          "Obtain explicit permission for this specific system or device change, then set confirm:true.",
        );
    }
    if (input.requestId !== undefined) {
      const requestId = required(input.requestId, "requestId");
      const previous = this.#requests.get(requestId);
      if (previous) {
        if (previous.fingerprint !== fingerprint({ input, root }))
          throw new ChromaticDeviceError(
            "CHROMATIC_REQUEST_REUSED",
            "This requestId belongs to different arguments; its original operation is unchanged.",
          );
        return operationSnapshot(this.#operations.get(previous.operationId), this.sessionId);
      }
      const saved = this.#journalAccess(() => this.#journal.read(fingerprint(["chromatic-request", requestId])));
      if (saved) {
        if (saved.inputFingerprint !== fingerprint({ input, root }))
          throw new ChromaticDeviceError(
            "CHROMATIC_REQUEST_REUSED",
            "This requestId belongs to different original arguments.",
          );
        return this.#recovered(saved);
      }
    }
    if (!this.#accepting)
      throw new ChromaticDeviceError(
        "CHROMATIC_CLOSING",
        "The server is closing and will not start a new device operation.",
      );
    if (this.#active)
      throw new ChromaticDeviceError(
        "CHROMATIC_BUSY",
        "The original device operation has not closed. Read its status; do not start another.",
        { operationId: this.#active.operationId },
      );
    if (input.command === "install_drivers" && input.sessionId !== this.sessionId)
      throw new ChromaticDeviceError(
        "CHROMATIC_SESSION_CHANGED",
        "Read current device status before confirming driver setup in this session.",
      );
    let selection;
    if (input.command === "detect_cartridge" || input.command === "flash" || input.command === "play") {
      selection = this.#selections.get(required(input.deviceToken, "deviceToken"));
      if (!selection || selection.expiresAt <= this.#now())
        throw new ChromaticDeviceError(
          "CHROMATIC_SELECTION_EXPIRED",
          "Discover devices again and explicitly choose the intended device. No current selection is available.",
        );
    }
    checkRomInput(input, root);
    const operation = {
      operationId: input.requestId ? fingerprint(["chromatic-request", input.requestId]) : randomUUID(),
      inputFingerprint: fingerprint({ input, root }),
      command: input.command,
      ...(input.requestId ? { requestId: input.requestId } : {}),
      state: "running",
      stage: "preparing",
      createdAt: new Date(this.#now()).toISOString(),
      commands: [],
      settled: Promise.resolve(),
    };
    // A reported operation always has a durable reservation. A pre-admission
    // journal error is returned directly, never cached as an unrecorded result.
    try {
      this.#leases.set(
        operation.operationId,
        this.#journalAccess(() =>
          this.#journal.acquire(operation.operationId, this.sessionId, operationSnapshot(operation, this.sessionId)),
        ),
      );
    } catch (error) {
      throw new ChromaticDeviceError(
        error instanceof Error && "code" in error && typeof error.code === "string"
          ? error.code
          : "CHROMATIC_JOURNAL_UNAVAILABLE",
        error instanceof Error ? error.message : String(error),
        error instanceof Error && "details" in error && isObject(error.details) ? error.details : undefined,
      );
    }
    if (input.deviceToken) this.#selections.delete(input.deviceToken);
    if (input.command === "list_devices") this.#selections.clear();
    this.#operations.set(operation.operationId, operation);
    if (input.requestId)
      this.#requests.set(input.requestId, {
        operationId: operation.operationId,
        fingerprint: fingerprint({ input, root }),
      });
    this.#active = operation; // Reserve before any async inspection or enumeration.
    if (input.command === "install_drivers") this.#lastDriverOperation = operation.operationId;
    const cancelled = () => {
      operation.clientCancellationObservedAt = new Date(this.#now()).toISOString();
    };
    signal?.addEventListener("abort", cancelled, { once: true });
    operation.settled = this.#perform(operation, input, root, selection)
      .then(
        (result) => {
          operation.result = result;
          operation.state = "succeeded";
          operation.success = true;
        },
        (error) => {
          operation.state = "failed";
          operation.success = false;
          operation.error =
            error instanceof ChromaticDeviceError
              ? { code: error.code, message: error.message, ...(error.details ? { details: error.details } : {}) }
              : {
                  code:
                    error instanceof Error && "code" in error && typeof error.code === "string"
                      ? error.code
                      : "CHROMATIC_EXECUTION_ERROR",
                  message: error instanceof Error ? error.message : String(error),
                  ...(error instanceof Error && "details" in error && isObject(error.details)
                    ? { details: error.details }
                    : {}),
                };
        },
      )
      .finally(() => {
        signal?.removeEventListener("abort", cancelled);
        operation.finishedAt = new Date(this.#now()).toISOString();
        operation.stage = "finished";
        const unclosed = operation.commands.some(
          (command) =>
            (command.events.some((event) => event.type === "started") && !command.process?.close) ||
            (command.process?.elevation?.method === "windows-run-as" && !command.elevatedClosure),
        );
        if (unclosed) {
          operation.state = "unresolved";
          operation.success = false;
        }
        try {
          this.#leases.get(operation.operationId)?.finish(operationSnapshot(operation, this.sessionId), !unclosed);
        } catch (error) {
          operation.state = "unresolved";
          operation.success = false;
          operation.journalError = error instanceof Error ? error.message : String(error);
        }
        this.#leases.delete(operation.operationId);
        if (operation.state !== "unresolved") this.#active = undefined;
        this.#trimMemoryHistory();
      });
    return operationSnapshot(operation, this.sessionId);
  }
  #operationStatus(id) {
    const operation = this.#operations.get(id);
    if (operation) return operationSnapshot(operation, this.sessionId);
    const saved = this.#journalAccess(() => this.#journal.read(id));
    if (!saved)
      throw new ChromaticDeviceError(
        "CHROMATIC_OPERATION_UNKNOWN",
        "No retained operation matches. Do not infer completion or retry it.",
      );
    return this.#recovered(saved);
  }
  #trimMemoryHistory() {
    for (const [id, operation] of this.#operations) {
      if (this.#operations.size <= MAX_CACHED_OPERATIONS) break;
      if (operation.state === "running" || operation.state === "unresolved") continue;
      this.#operations.delete(id);
      if (operation.requestId) this.#requests.delete(operation.requestId);
    }
  }
  #recovered(saved) {
    const reservation = this.#journalAccess(() => this.#journal.current());
    const unresolved = saved.state === "running" || reservation?.operationId === saved.operationId;
    return {
      ...saved,
      recoveredFromJournal: true,
      observerSessionId: this.sessionId,
      ...(unresolved
        ? {
            state: "unresolved",
            recordedState: saved.state,
            recordedSuccess: saved.success,
            success: false,
            retainedReservation: reservation ?? null,
            completion:
              "The original reservation has not been qualified as released here. This journal does not supervise or inspect the original child.",
          }
        : {}),
    };
  }
  async #vendor(operation, args) {
    if (!this.#accepting || operation.clientCancellationObservedAt)
      throw new ChromaticDeviceError(
        "CHROMATIC_STOPPED_BEFORE_COMMAND",
        "The request or server was closing before the next vendor command. No later device action was started.",
      );
    operation.stage = args[0];
    const command = { args: [...args], events: [] };
    const lifecycle = args[0] === "live-demo" ? new VendorLifecycle() : undefined;
    if (lifecycle) command.lifecycle = lifecycle.summary;
    operation.commands.push(command);
    const lease = this.#leases.get(operation.operationId);
    const index = operation.commands.length - 1;
    command.streamFiles = lease.prepareCommand(index);
    command.observedOutput = { stdout: 0, stderr: 0 };
    const empty = { observedBytes: 0, retainedBytes: 0, complete: true, sha256: createHash("sha256").digest("hex") };
    command.rawOutput = { stdout: { ...empty }, stderr: { ...empty } };
    command.dispatchAttemptedAt = new Date(this.#now()).toISOString();
    lease.write(operationSnapshot(operation, this.sessionId));
    let result;
    try {
      result = await this.#execute(
        args,
        (event) => {
          command.events.push(copy(event));
          lease.write(operationSnapshot(operation, this.sessionId));
        },
        (stream, bytes) => {
          command.rawOutput[stream] = lease.output(index, stream, bytes);
          command.observedOutput[stream] += bytes.length;
          if (stream === "stdout") lifecycle?.push(bytes);
          lease.write(operationSnapshot(operation, this.sessionId));
        },
        { operationId: operation.operationId },
      );
    } catch (error) {
      // A generic executor failure or absent PID is not proof of non-start.
      if (error instanceof ChromaticNotStartedError && command.events.length === 0)
        command.processStart = "not-started";
      throw error;
    }
    return readVendorResult(result, {
      command,
      args,
      lifecycle,
      operation,
      platform: this.#options.platform ?? process.platform,
    });
  }
  async #freshDevice(operation, selected) {
    const vendor = await this.#vendor(operation, ["list-devices", "--format", "json", "--yes"]);
    const groups = groupDevicesByPlayer(deviceRows(vendor));
    const matches = groups.get(selected.player) ?? [];
    const unmatched = vendor.result.unmatched;
    if (matches.length > 1) {
      const recovery = playerConflictRecovery(selected.player);
      throw new ChromaticDeviceError(recovery.code, recovery.message, { recovery, devices: matches });
    }
    if (selected.expiresAt <= this.#now() || matches.length !== 1 || fingerprint(matches[0]) !== selected.fingerprint) {
      const recovery = unmatched.length
        ? associationRecovery(this.#options.platform ?? process.platform, unmatched)
        : undefined;
      throw new ChromaticDeviceError(
        "CHROMATIC_DEVICE_CHANGED",
        `The selected enumeration changed, expired, or disconnected. Discover devices and make a new explicit selection; nothing was written.${recovery ? " " + recovery.message : ""}`,
        recovery ? { recovery, unmatched } : undefined,
      );
    }
    return {
      player: selected.player,
      diagnostics: discoveryDiagnostics(groups, unmatched, this.#options.platform ?? process.platform),
    };
  }
  async #perform(operation, input, root, selected) {
    selectChromaticTarget(this.#options);
    if (input.command === "list_devices" || input.command === "observe_devices") {
      const vendor = await this.#vendor(operation, ["list-devices", "--format", "json", "--yes"]);
      const groups = groupDevicesByPlayer(deviceRows(vendor));
      const unmatched = vendor.result.unmatched;
      const conflicts = [...groups]
        .filter(([, devices]) => devices.length > 1)
        .map(([player, devices]) => ({ player, devices }));
      const rows = [...groups.values()]
        .filter((devices) => devices.length === 1)
        .map(([device]) => ({ device: device, identity: fingerprint(device) }));
      const identities = new Set(rows.map((row) => row.identity));
      const now = this.#now();
      // Background scans must not revoke another client's selection or renew
      // its consent window. Explicit discovery still clears tokens on admission.
      for (const [token, selection] of this.#selections) {
        if (selection.expiresAt <= now || !identities.has(selection.fingerprint)) this.#selections.delete(token);
      }
      const existing = new Map(
        [...this.#selections].map(([token, selection]) => [selection.fingerprint, { token, selection }]),
      );
      const devices = rows.map(({ device, identity }) => {
        const retained = existing.get(identity);
        const deviceToken = retained?.token ?? randomUUID();
        const expiresAt = retained?.selection.expiresAt ?? now + SELECTION_AGE_MS;
        if (!retained)
          this.#selections.set(deviceToken, {
            player: Number(device.player),
            fingerprint: identity,
            expiresAt,
            discoveryId: operation.operationId,
            device: copy(device),
          });
        return { ...device, deviceToken, expiresAt: new Date(expiresAt).toISOString() };
      });
      return {
        devices,
        conflicts,
        unmatched,
        diagnostics: discoveryDiagnostics(groups, unmatched, this.#options.platform ?? process.platform),
        selection: "Choose a returned deviceToken explicitly; no default player is selected.",
        identityScope:
          "Current USB bus/port/player enumeration, not a permanent hardware identity. Rechecked before a device change.",
      };
    }
    if (input.command === "install_drivers") {
      if ((this.#options.platform ?? process.platform) === "darwin")
        return {
          status: "not_required",
          executed: false,
          note: "macOS does not require this vendor driver installation.",
        };
      const vendor = await this.#vendor(operation, ["install-drivers", "--format", "json", "--yes"]);
      if (vendor.source === "codex-chromatic-uac")
        return {
          driverResult: vendor,
          statusScope:
            "OS-observed vendor exit status only. Vendor stdout/stderr are unavailable; driver health was not independently checked.",
        };
      return {
        vendorResult: vendor.result,
        statusScope: "Original installer response, not an independent driver-health probe.",
      };
    }
    if (input.command === "detect_cartridge") {
      const { player, diagnostics } = await this.#freshDevice(operation, selected);
      const vendor = await this.#vendor(operation, [
        "detect-cart",
        "--all",
        "--player",
        String(player),
        "--format",
        "json",
        "--yes",
      ]);
      const result = vendor.result;
      const cartridge = isObject(result.cartridge) ? result.cartridge : undefined;
      const flash = cartridge?.flash;
      const unidentified = cartridge && (flash === null || (isObject(flash) && flash.model === null));
      return {
        vendorResult: result,
        selectedDevice: selected.device,
        diagnostics,
        ...(unidentified ? { recovery: { action: "clean_and_reseat_cartridge", message: CARTRIDGE_RECOVERY } } : {}),
      };
    }
    operation.stage = "inspect-rom";
    const checkRom = async () => {
      const rom = await this.#inspect(input.romPath, root);
      if (
        !rom.valid ||
        rom.sha256 !== input.expectedSha256 ||
        rom.sizeBytes !== input.expectedSizeBytes ||
        rom.sizeBytes > MAX_ROM_BYTES
      ) {
        throw new ChromaticDeviceError(
          "CHROMATIC_ROM_CHANGED",
          "The current ROM is invalid or differs from the exact approved size and SHA-256. No ROM operation was started.",
          { actual: { path: rom.path, sizeBytes: rom.sizeBytes, sha256: rom.sha256, valid: rom.valid } },
        );
      }
      return rom;
    };
    const before = await checkRom();
    const { player, diagnostics } = await this.#freshDevice(operation, selected);
    const rom = await checkRom(); // Rehash after enumeration, immediately before dispatch.
    if (rom.path !== before.path)
      throw new ChromaticDeviceError(
        "CHROMATIC_ROM_CHANGED",
        "The canonical ROM path changed before dispatch. No ROM operation was started.",
      );
    if (input.command === "play" && input.saveMode === "isolated") {
      operation.saveDirectory = await isolatedLiveSaves(root, rom.sha256, true);
      this.#leases.get(operation.operationId).write(operationSnapshot(operation, this.sessionId));
    }
    if (selected.expiresAt <= this.#now())
      throw new ChromaticDeviceError(
        "CHROMATIC_SELECTION_EXPIRED",
        "The device selection expired before dispatch. Discover it again before a new explicit attempt.",
      );
    if (input.command === "play") {
      const durationSeconds =
        input.durationSeconds === undefined ? CHROMATIC_LIVE_DEFAULT_DURATION_SECONDS : input.durationSeconds;
      const vendor = await this.#vendor(operation, [
        "live-demo",
        rom.path,
        "--player",
        String(player),
        "--expect-sha256",
        rom.sha256,
        "--duration",
        String(durationSeconds),
        "--format",
        "jsonl",
        "--yes",
        ...(operation.saveDirectory ? ["--save-dir", operation.saveDirectory] : ["--no-save"]),
      ]);
      if (operation.saveDirectory) await isolatedLiveSaves(root, rom.sha256, false);
      return {
        source: LIVE_SOURCE,
        rom,
        selectedDevice: selected.device,
        diagnostics,
        durationSeconds,
        saves: { mode: input.saveMode ?? "none", directory: operation.saveDirectory ?? null },
        vendorResult: vendor.result,
        completion: "vendor-reported-success-and-process-closed",
      };
    }
    const vendor = await this.#vendor(operation, [
      "write-homebrew",
      rom.path,
      "--player",
      String(player),
      "--expect-sha256",
      rom.sha256,
      "--format",
      "json",
      "--yes",
    ]);
    return {
      rom,
      selectedDevice: selected.device,
      diagnostics,
      vendorResult: vendor.result,
      manualBootAndPlayVerified: false,
    };
  }
  /** Synchronous rejection of new work precedes waiting for the original child. */
  close() {
    this.#accepting = false;
    return Promise.all([...this.#operations.values()].map((operation) => operation.settled)).then(() => {
      if (this.#active)
        throw new ChromaticDeviceError(
          "CHROMATIC_CLOSURE_UNKNOWN",
          "A recorded vendor process has no retained close boundary. No retry or cleanup signal was sent.",
          { operationId: this.#active.operationId },
        );
    });
  }
}
