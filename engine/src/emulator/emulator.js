import { existsSync } from "node:fs";
import { extname } from "node:path";
import { RecordingMaintenance } from "../recording/recording-maintenance.js";
import { EmulatorWorker } from "./emulator-worker.js";
import { OPENING_METHODS, RECORDING_METHODS, WORKER_METHODS } from "./emulator-protocol.js";
import { RecordingAccess, appendWorkerFailure } from "./emulator-recording-access.js";
import { EmulatorPaths } from "./emulator-paths.js";
import { assertRuntimeAvailable, emulatorProcess, emulatorProjectRoot } from "./emulator-runtime.js";
import { sanitizeSubprocessEnvironment } from "../platform.js";
import {
  MAX_EMULATOR_RECENT_FRAMES,
  MAX_EMULATOR_REVIEW_METADATA_BYTES,
  MAX_EMULATOR_REPLAY_MS,
} from "./emulator-limits.js";
import { EmulatorError } from "./emulator-errors.js";
import {
  digestRom,
  validateInteger,
  validateFrames,
  validateTimelineActions,
  stepInputs,
  checkInspection,
  checkReviewOptions,
  checkClipFrames,
  checkReplayOptions,
  checkInput,
  checkTimelineCheckpoints,
} from "./emulator-validation.js";
import {
  validateReplay,
  validateObservationExecution,
  validateObservation,
  describeStepFailure,
} from "./emulator-answers.js";
/** A persistent, root-bounded session around an optional PyBoy installation. */
export class EmulatorService {
  projectRoot;
  #pythonPath;
  #workerPath;
  #requestTimeoutMs;
  #platform;
  #worker;
  #paths;
  #nextRequestId = 1;
  #activeRomPath;
  #activeRomDigest;
  #activeColorMode;
  #activeRecordingPath;
  #lastRecordingPath;
  #recordingRequested = false;
  #sessionGeneration = 0;
  #cancelPromise;
  #checkpointRecordings = new Map();
  #expectedExits = new WeakSet();
  #workerClosures = new WeakMap();
  #access;
  #replaySource;
  constructor(options = {}) {
    this.#platform = options.platform ?? process.platform;
    this.projectRoot = emulatorProjectRoot(options);
    this.#access = new RecordingAccess(new RecordingMaintenance(this.projectRoot));
    this.#paths = new EmulatorPaths(this.projectRoot, this.#platform, this.#access.maintenance);
    ({
      workerPath: this.#workerPath,
      pythonPath: this.#pythonPath,
      requestTimeoutMs: this.#requestTimeoutMs,
    } = emulatorProcess(options, this.#platform));
  }
  /** True only while a successfully opened ROM still has a live worker. */
  get active() {
    return this.#activeRomPath !== undefined && this.#worker !== undefined && this.#worker.running;
  }
  async run(romPath, options = {}, signal) {
    if (signal?.aborted) throw new EmulatorError("The emulator open request was cancelled before execution");
    const validatedRom = this.#paths.rom(romPath);
    const initialFrames = options.initialFrames ?? 120;
    validateFrames(initialFrames, 0);
    if (options.cgb !== undefined && typeof options.cgb !== "boolean") {
      throw new EmulatorError("The cgb option must be a boolean");
    }
    if (options.restart !== undefined && typeof options.restart !== "boolean") {
      throw new EmulatorError("The restart option must be a boolean");
    }
    const recording = this.#paths.recordingOptions(options.recording);
    const romDigest = digestRom(validatedRom);
    this.#assertWorkerOpen();
    if (
      options.restart !== true &&
      recording === undefined &&
      this.active &&
      this.#activeRomPath === validatedRom &&
      this.#activeRomDigest === romDigest &&
      (options.cgb === undefined || options.cgb === this.#activeColorMode)
    ) {
      return this.status();
    }
    const opened = await this.#openSession(
      WORKER_METHODS.open,
      {
        romPath: validatedRom,
        initialFrames,
        ...(options.cgb === undefined ? {} : { cgb: options.cgb }),
        ...(recording === undefined ? {} : { recording }),
        ...(options.symbols === undefined ? {} : { symbols: options.symbols }),
      },
      { validatedRom, romDigest, recording, signal },
    );
    if (recording !== undefined) this.#replaySource = undefined;
    return opened;
  }
  /** Boot a ROM as a recorded attempt booted and play its inputs again; the session stays open where it ends. */
  async replay(romPath, options = {}, signal) {
    if (signal?.aborted) throw new EmulatorError("The emulator replay request was cancelled before execution");
    checkReplayOptions(options);
    const validatedRom = this.#paths.rom(romPath);
    if (options.toActionIndex !== undefined)
      validateInteger(options.toActionIndex, "toActionIndex", 0, Number.MAX_SAFE_INTEGER);
    if (options.onDivergence !== undefined && !["stop", "continue"].includes(options.onDivergence)) {
      throw new EmulatorError("onDivergence must be stop or continue");
    }
    // Until a replay has played its source's whole route, that source stays the default, not the shorter attempt
    // the replay recorded.
    const source = this.#recordingSelection(
      options.recordingPath === undefined && this.#replaySource !== undefined
        ? { ...this.#replaySource, ...(options.branchId === undefined ? {} : { branchId: options.branchId }) }
        : options,
    );
    const recording = this.#paths.recordingOptions(options.recording ?? {});
    const romDigest = digestRom(validatedRom);
    this.#assertWorkerOpen();
    const replayed = await this.#openSession(
      WORKER_METHODS.replay,
      {
        romPath: validatedRom,
        ...source,
        ...(options.sessionId === undefined ? {} : { sessionId: options.sessionId }),
        ...(options.toActionIndex === undefined ? {} : { toActionIndex: options.toActionIndex }),
        ...(options.onDivergence === undefined ? {} : { onDivergence: options.onDivergence }),
        ...(recording === undefined ? {} : { recording }),
        ...(options.symbols === undefined ? {} : { symbols: options.symbols }),
      },
      {
        validatedRom,
        romDigest,
        recording,
        signal,
        timeoutMs: Math.max(this.#requestTimeoutMs, MAX_EMULATOR_REPLAY_MS),
      },
    );
    validateReplay(replayed);
    const { source: played, replayedActions } = replayed.replay;
    this.#replaySource =
      replayedActions < played.actionCount
        ? { recordingPath: played.recordingPath, branchId: played.branchId }
        : undefined;
    return replayed;
  }
  #assertWorkerOpen() {
    if (this.#worker !== undefined && this.#workerClosures.has(this.#worker)) {
      throw new EmulatorError("The emulator worker is closing; wait for cleanup before opening a ROM");
    }
  }
  /** The SHA-256 of the ROM run and replay would open for romPath, validated as they validate it. */
  romSha256(romPath) {
    return digestRom(this.#paths.rom(romPath));
  }
  /** End the current session and start the worker's next one: a ROM opened or a recording replayed. */
  async #openSession(method, params, { validatedRom, romDigest, recording, signal, timeoutMs }) {
    const generation = ++this.#sessionGeneration;
    const previous = this.#sessionBinding();
    const previousWorker = this.#worker;
    this.#clearActiveSession();
    this.#recordingRequested = recording !== undefined;
    if (recording !== undefined) {
      this.#activeRecordingPath = recording.outputPath;
      this.#lastRecordingPath = recording.outputPath;
    }
    let cancellation;
    let operationFailure;
    let openingWorker;
    const cancel = () => {
      cancellation ??= this.control({ action: "cancel" });
      // Observe rejection immediately; cleanup is awaited and reported below.
      void cancellation.catch(() => undefined);
    };
    signal?.addEventListener("abort", cancel, { once: true });
    try {
      const opening = this.#request(method, params, timeoutMs);
      openingWorker = this.#worker;
      const state = await opening;
      if (signal?.aborted || generation !== this.#sessionGeneration) {
        throw new EmulatorError("The emulator open request was cancelled or superseded");
      }
      this.#activeRomPath = validatedRom;
      this.#activeRomDigest = romDigest;
      this.#activeColorMode = state.cgb;
      if (state.recording !== undefined) {
        this.#activeRecordingPath = state.recording.recordingPath;
        this.#lastRecordingPath = state.recording.recordingPath;
      }
      return state;
    } catch (error) {
      operationFailure =
        error instanceof EmulatorError
          ? error
          : new EmulatorError(error instanceof Error ? error.message : String(error), { cause: error });
      if (
        method === WORKER_METHODS.replay &&
        operationFailure.execution?.status === "pre-execution-rejected" &&
        generation === this.#sessionGeneration &&
        this.#worker === openingWorker
      ) {
        // The worker refuses a replay before ending its session: that session goes on. A worker started for the
        // replay alone has nothing to go on with, so it closes and gives the recording lease back.
        this.#restoreSessionBinding(previous);
        if (previousWorker === undefined) {
          try {
            await this.close();
          } catch (cleanup) {
            operationFailure.cleanup = {
              status: "failed",
              error: cleanup instanceof Error ? cleanup.message : String(cleanup),
            };
          }
        }
        throw operationFailure;
      }
      // A rejected open can leave its worker and recording-access lease alive
      // even though no active ROM was established. Use the ordinary owned
      // transport closure, without closing a session that superseded this run.
      if (generation === this.#sessionGeneration && (this.#worker === openingWorker || this.#worker === undefined)) {
        try {
          await this.close();
        } catch (cleanup) {
          operationFailure.cleanup = {
            status: "failed",
            error: cleanup instanceof Error ? cleanup.message : String(cleanup),
          };
        }
      }
      throw operationFailure;
    } finally {
      signal?.removeEventListener("abort", cancel);
      try {
        await cancellation;
      } catch (error) {
        const failure =
          operationFailure ?? new EmulatorError("Emulator open cancellation cleanup failed", { cause: error });
        failure.cleanup = { status: "failed", error: error instanceof Error ? error.message : String(error) };
        // hermretro: allow no-unsafe-finally — the cleanup failure carries the operation's own failure when there is one
        throw failure;
      }
    }
  }
  async control(options) {
    if (!["pause", "cancel"].includes(options?.action)) {
      throw new EmulatorError("Continuous play is unavailable; use exact stepped actions or cancel");
    }
    if (options.action !== "cancel") {
      return this.#request(WORKER_METHODS.control, { action: options.action });
    }
    if (this.#cancelPromise !== undefined) return this.#cancelPromise;
    this.#sessionGeneration++;
    const worker = this.#worker;
    if (worker === undefined) return { cancelled: true, closed: true };
    const cancellation = (async () => {
      let state;
      try {
        state = await this.#request(WORKER_METHODS.control, { action: "cancel" });
      } catch {
        // Cancellation must also handle a failed/pending open, a timeout, or a
        // concurrent caller which already closed the same worker.
      } finally {
        if (this.#worker === worker) await this.close();
        else await worker.terminate();
      }
      return state === undefined ? { cancelled: true, closed: true } : { ...state, cancelled: true, closed: true };
    })();
    this.#cancelPromise = cancellation;
    try {
      return await cancellation;
    } finally {
      if (this.#cancelPromise === cancellation) this.#cancelPromise = undefined;
    }
  }
  async recentFrames(options = {}) {
    if (options.limit !== undefined)
      validateInteger(options.limit, "Recent frame limit", 1, MAX_EMULATOR_RECENT_FRAMES);
    return this.#request(WORKER_METHODS.recentFrames, { ...options });
  }
  async checkpointSave(options = {}) {
    if (options.label !== undefined && (typeof options.label !== "string" || options.label.length > 160)) {
      throw new EmulatorError("Checkpoint labels must contain at most 160 characters");
    }
    const checkpoint = await this.#request(WORKER_METHODS.checkpointSave, { ...options });
    this.#checkpointRecordings.set(checkpoint.checkpointId, checkpoint.recordingPath);
    return checkpoint;
  }
  async checkpointRestore(options) {
    if (typeof options?.checkpointId !== "string" || !/^checkpoint-[0-9a-f]{32}$/u.test(options.checkpointId)) {
      throw new EmulatorError("Invalid opaque checkpoint ID");
    }
    const origin = options.recordingPath ?? this.#checkpointRecordings.get(options.checkpointId);
    return this.#request(WORKER_METHODS.checkpointRestore, {
      checkpointId: options.checkpointId,
      ...(origin === undefined ? {} : { recordingPath: this.#paths.recordingDirectory(origin) }),
    });
  }
  async recordingStatus(options = {}) {
    return this.#request(WORKER_METHODS.recordingStatus, this.#recordingSelection(options));
  }
  recordingAccessDiagnostic() {
    return this.#access.diagnostic({
      workerAttached: this.#worker !== undefined,
      pendingRequests: this.#worker?.pendingRequests ?? 0,
      emulatorActive: this.active,
    });
  }
  async recordingExport(options = {}) {
    return this.#request(WORKER_METHODS.recordingExport, this.#recordingSelection(options));
  }
  /** Maintain finalized recording storage without starting an emulator. */
  async recordingMaintain(options) {
    return this.#access.maintain(options, this.#worker !== undefined);
  }
  /** Read only already committed inputs and sampled PNGs; never capture or tick. */
  async recordingReview(options) {
    const maxImages = checkReviewOptions(options);
    const result = await this.#request(WORKER_METHODS.recordingReview, {
      ...this.#recordingSelection(options),
      sessionId: options.sessionId,
      fromActionIndex: options.fromActionIndex,
      toActionIndex: options.toActionIndex,
      maxImages,
      ...(options.fromFrame === undefined ? {} : { fromFrame: options.fromFrame, toFrame: options.toFrame }),
      ...(options.prefixPin === undefined ? {} : { prefixPin: options.prefixPin }),
    });
    if (Buffer.byteLength(JSON.stringify(result), "utf8") > MAX_EMULATOR_REVIEW_METADATA_BYTES) {
      throw new EmulatorError("Review metadata exceeds 2 MiB; narrow the interval");
    }
    return result;
  }
  async recordingStop(options = {}) {
    if (options.outcome !== undefined && !["passed", "failed", "needs-review", "cancelled"].includes(options.outcome)) {
      throw new EmulatorError("Unknown recording outcome");
    }
    if (options.reason !== undefined && (typeof options.reason !== "string" || options.reason.length > 2000)) {
      throw new EmulatorError("Recording outcome reason must contain at most 2000 characters");
    }
    return this.#request(WORKER_METHODS.recordingStop, { ...options });
  }
  async clip(options) {
    const outputPath = this.#paths.resolve(options.outputPath, { existing: false });
    if (extname(outputPath).toLowerCase() !== ".gif" || existsSync(outputPath)) {
      throw new EmulatorError("A clip requires a new .gif output path; existing files are never overwritten");
    }
    const selection = this.#recordingSelection(options);
    const recordingRoot = String(selection.recordingPath);
    this.#paths.assertClipDestination(recordingRoot, outputPath);
    checkClipFrames(options);
    return this.#request(WORKER_METHODS.clip, {
      ...selection,
      outputPath,
      ...(options.startFrame === undefined ? {} : { startFrame: options.startFrame }),
      ...(options.endFrame === undefined ? {} : { endFrame: options.endFrame }),
      ...(options.maxFrames === undefined ? {} : { maxFrames: options.maxFrames }),
      ...(options.cuts === undefined ? {} : { cuts: options.cuts.map((cut) => ({ ...cut })) }),
    });
  }
  async step(frames = 1) {
    validateFrames(frames);
    return this.#request(WORKER_METHODS.step, { frames });
  }
  /** The sole interactive play primitive: exact inputs, exact frames, genuine samples. */
  async playStep(options, signal) {
    let execution = { status: "pre-execution-rejected" };
    let step;
    let cancellation;
    let operationFailure;
    const cancel = () => {
      cancellation ??= this.control({ action: "cancel" });
      void cancellation.catch(() => undefined);
    };
    try {
      step = stepInputs(options);
      execution.requestedFrames = step.frames;
      if (signal?.aborted) throw new EmulatorError("The stepped action was cancelled before execution");
      if (!this.active) throw new EmulatorError("No emulator session is running; run a ROM first");
      signal?.addEventListener("abort", cancel, { once: true });
      // No authoritative response means unknown execution, never measured zero.
      execution = { status: "unknown", requestedFrames: step.frames };
      const result = await this.#request(WORKER_METHODS.playStep, { inputs: step.inputs });
      validateObservationExecution(result, step);
      execution = {
        status: "completed",
        requestedFrames: step.frames,
        startFrame: result.startFrame,
        frame: result.frame,
        advancedFrames: result.advancedFrames,
        appliedButtons: result.appliedButtons,
        ...(result.recordingSpan === undefined ? {} : { recordingSpan: result.recordingSpan }),
      };
      if (signal?.aborted) throw new EmulatorError("The stepped action completed before cancellation cleanup");
      // Preserve execution above even if subsequent image validation/read fails.
      validateObservation(this.#paths, result, step);
      execution.sampledButtons = result.sampledButtons;
      return { ...result, execution };
    } catch (error) {
      ({ failure: operationFailure, execution } = describeStepFailure(error, step, execution));
      throw operationFailure;
    } finally {
      signal?.removeEventListener("abort", cancel);
      try {
        await cancellation;
      } catch (error) {
        const failure =
          operationFailure ?? new EmulatorError("Stepped action cancellation cleanup failed", { cause: error });
        failure.execution = execution;
        failure.cleanup = { status: "failed", error: error instanceof Error ? error.message : String(error) };
        // hermretro: allow no-unsafe-finally — the cleanup failure carries the operation's own failure when there is one
        throw failure;
      }
    }
  }
  /** Encode the current framebuffer in memory, without ticking or journaling. */
  async observe() {
    const result = await this.#request(WORKER_METHODS.observe, {});
    validateObservation(this.#paths, result);
    return result;
  }
  async input(button, action, frames) {
    checkInput(button, action, frames);
    return this.#request(WORKER_METHODS.input, {
      button,
      action,
      ...(frames === undefined ? {} : { frames }),
    });
  }
  async capture(outputPath) {
    const validatedOutput = this.#paths.resolve(outputPath, { existing: false });
    if (extname(validatedOutput).toLowerCase() !== ".png") {
      throw new EmulatorError("Emulator screenshots must use the .png extension");
    }
    return this.#request(WORKER_METHODS.screenshot, { outputPath: validatedOutput });
  }
  async timeline(actions) {
    validateTimelineActions(actions, { requireActions: true });
    return this.#request(WORKER_METHODS.timeline, { actions });
  }
  async captureTimeline(checkpoints) {
    const validatedCheckpoints = checkTimelineCheckpoints(this.#paths, checkpoints);
    return this.#request(WORKER_METHODS.captureTimeline, {
      checkpoints: validatedCheckpoints,
    });
  }
  /** keepSession: a timeout fails this read only, leaving the session running (a diagnostic read after a step). */
  async inspect(options, { keepSession = false } = {}) {
    checkInspection(options);
    return this.#request(WORKER_METHODS.inspect, { ...options }, this.#requestTimeoutMs, { keepSession });
  }
  /** The APU's registers on the current frame, without ticking. */
  async audio() {
    return this.#request(WORKER_METHODS.audio, {});
  }
  async status({ keepSession = false } = {}) {
    return this.#request(WORKER_METHODS.state, {}, this.#requestTimeoutMs, { keepSession });
  }
  async close() {
    const worker = this.#worker;
    if (worker === undefined) {
      this.#clearActiveSession();
      await this.#access.release();
      return;
    }
    const existing = this.#workerClosures.get(worker);
    if (existing !== undefined) return existing;
    this.#sessionGeneration++;
    this.#expectedExits.add(worker);
    const closing = Promise.resolve().then(async () => {
      try {
        if (this.#worker === worker) await this.#request(WORKER_METHODS.close, {});
      } finally {
        if (this.#worker === worker) this.#clearActiveSession();
        worker.end();
        await worker.terminate(true);
        await this.#access.release();
      }
    });
    this.#workerClosures.set(worker, closing);
    try {
      await closing;
    } finally {
      if (this.#workerClosures.get(worker) === closing) this.#workerClosures.delete(worker);
    }
  }
  #sessionBinding() {
    return {
      romPath: this.#activeRomPath,
      romDigest: this.#activeRomDigest,
      colorMode: this.#activeColorMode,
      recordingPath: this.#activeRecordingPath,
      lastRecordingPath: this.#lastRecordingPath,
      recordingRequested: this.#recordingRequested,
    };
  }
  #restoreSessionBinding(binding) {
    this.#activeRomPath = binding.romPath;
    this.#activeRomDigest = binding.romDigest;
    this.#activeColorMode = binding.colorMode;
    this.#activeRecordingPath = binding.recordingPath;
    this.#lastRecordingPath = binding.lastRecordingPath;
    this.#recordingRequested = binding.recordingRequested;
  }
  #clearActiveSession() {
    this.#activeRomPath = undefined;
    this.#activeRomDigest = undefined;
    this.#activeColorMode = undefined;
    this.#activeRecordingPath = undefined;
    this.#recordingRequested = false;
  }
  #recordingSelection(options) {
    const selected = options.recordingPath ?? this.#activeRecordingPath ?? this.#lastRecordingPath;
    if (selected === undefined)
      throw new EmulatorError("A recordingPath is required when no retained recording is selected");
    if (
      options.branchId !== undefined &&
      (typeof options.branchId !== "string" || !/^branch-[0-9]{4,}$/u.test(options.branchId))
    ) {
      throw new EmulatorError("Invalid recording branch ID");
    }
    return {
      recordingPath: this.#paths.recordingDirectory(selected),
      ...(options.branchId === undefined ? {} : { branchId: options.branchId }),
    };
  }
  #recordWorkerFailure(message) {
    const root = this.#activeRecordingPath;
    if (!this.#recordingRequested || root === undefined) return;
    appendWorkerFailure(root, message);
  }
  #startWorker() {
    if (this.#worker !== undefined) {
      return this.#worker;
    }
    if (this.#access.transportsAwaitingClose !== 0)
      throw new EmulatorError("Previous worker transport closure is unresolved; replacement is refused");
    assertRuntimeAvailable(this.#workerPath, this.#pythonPath, this.#platform);
    const environment = sanitizeSubprocessEnvironment({ ...process.env, PYTHONUNBUFFERED: "1" }, this.#platform);
    this.#access.acquire();
    let transportClosed;
    const closed = new Promise((done) => (transportClosed = done));
    const worker = new EmulatorWorker({
      pythonPath: this.#pythonPath,
      workerPath: this.#workerPath,
      projectRoot: this.projectRoot,
      environment,
      onClose: () => {
        this.#access.closed(worker);
        transportClosed();
      },
      onEnd: (error) => this.#failWorker(worker, error),
    });
    this.#worker = worker;
    this.#access.opened(worker, closed);
    return worker;
  }
  #failWorker(worker, error) {
    if (this.#worker !== worker) {
      return;
    }
    if (!this.#expectedExits.has(worker)) this.#recordWorkerFailure(error.message);
    this.#clearActiveSession();
    this.#worker = undefined;
    worker.fail(error);
  }
  async #request(method, params, timeoutMs = this.#requestTimeoutMs, { keepSession = false } = {}) {
    const artifactOnly = RECORDING_METHODS.includes(method) && typeof params.recordingPath === "string";
    if (!OPENING_METHODS.includes(method) && !artifactOnly && this.#worker === undefined) {
      throw new EmulatorError("No emulator session is running; run a ROM first");
    }
    const worker = this.#startWorker();
    const id = this.#nextRequestId++;
    return worker.request(id, method, params, timeoutMs, {
      keepSession,
      onLost: (error) => {
        this.#failWorker(worker, error);
        void worker.terminate();
      },
    });
  }
}
