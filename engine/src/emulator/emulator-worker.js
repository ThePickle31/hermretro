// One emulator worker process (scripts/emulator_worker.py) and the line protocol the service speaks with it: each
// request one JSON line with its id, each answer matched to its request by that id (other output passed over and kept
// as a diagnostic), a worker's error read into the error the tools report, its last stderr kept for the message when
// it stops, and its ending failing whatever still waits.
import { spawn } from "node:child_process";
import { dirname } from "node:path";
import { createInterface } from "node:readline";
import { EmulatorError, EmulatorTimelineError } from "./emulator-errors.js";
import { EMULATOR_BUTTONS } from "./emulator-limits.js";
/** The worker's refusal once its recording is finalized (stopped, or failed at a limit), and how to go on. */
const FINALIZED_RECORDING = "This recording is finalized; restart the ROM before advancing or changing inputs";
const FINALIZED_RECORDING_RECOVERY =
  "A finalized recording (stopped, or failed at a recording limit) ends its session's play: boot again with emulator_run (restart:true, or recording:{} to record a new attempt), or continue from where it ended with emulator_replay, passing the recordingPath and branchId that emulator_recording returned for it";
/** A worker's error answer as the error the service reports: a timeline that stopped part way with how far it got,
 * or a failure with what is known of its execution. */
export function workerError(details) {
  const reported =
    typeof details.message === "string" ? details.message : "The PyBoy emulator reported an unknown error";
  const message = reported === FINALIZED_RECORDING ? `${reported}. ${FINALIZED_RECORDING_RECOVERY}` : reported;
  if (
    typeof details.failedActionIndex === "number" &&
    typeof details.advancedFrames === "number" &&
    typeof details.startFrame === "number" &&
    typeof details.frame === "number" &&
    Array.isArray(details.activeButtons) &&
    details.activeButtons.every((button) => EMULATOR_BUTTONS.includes(button))
  ) {
    return new EmulatorTimelineError(message, {
      failedActionIndex: details.failedActionIndex,
      advancedFrames: details.advancedFrames,
      startFrame: details.startFrame,
      frame: details.frame,
      activeButtons: details.activeButtons,
      ...(details.recordingSpan !== undefined ? { recordingSpan: details.recordingSpan } : {}),
      ...(Array.isArray(details.sampledButtons) ? { sampledButtons: details.sampledButtons } : {}),
      ...(Array.isArray(details.appliedButtons) &&
      details.appliedButtons.length <= 8 &&
      details.appliedButtons.every((button) => EMULATOR_BUTTONS.includes(button)) &&
      new Set(details.appliedButtons).size === details.appliedButtons.length
        ? { appliedButtons: details.appliedButtons }
        : {}),
    });
  }
  const error = new EmulatorError(message);
  if (details.executionStatus === "pre-execution-rejected") error.execution = { status: "pre-execution-rejected" };
  if (details.executionStatus === "unknown") {
    error.execution = { status: "unknown" };
    const prefix = details.confirmedPrefix;
    if (
      prefix !== null &&
      typeof prefix === "object" &&
      Number.isSafeInteger(prefix.startFrame) &&
      prefix.startFrame >= 0 &&
      Number.isSafeInteger(prefix.frame) &&
      prefix.frame >= prefix.startFrame &&
      prefix.advancedFrames === prefix.frame - prefix.startFrame
    ) {
      error.execution.confirmedPrefix = prefix;
    }
  }
  return error;
}
export class EmulatorWorker {
  /** The worker's last stderr (eight chunks at most) and the output it wrote that was no answer. */
  diagnostics = [];
  #process;
  #pending = new Map();
  #responses;
  /**
   * Start the worker. `onClose` is called once its streams have closed; `onEnd(error)` when it could not start or
   * stopped, with the error that fails what was waiting.
   */
  constructor({ pythonPath, workerPath, projectRoot, environment, onClose, onEnd }) {
    // Isolated Python ignores bytecode environment flags; avoid writing into external runtimes explicitly.
    const worker = spawn(pythonPath, ["-I", "-B", "-u", workerPath, "--root", projectRoot], {
      cwd: dirname(workerPath),
      stdio: ["pipe", "pipe", "pipe"],
      shell: false,
      windowsHide: true,
      env: environment,
    });
    this.#process = worker;
    worker.once("close", onClose);
    this.#responses = createInterface({ input: worker.stdout, crlfDelay: Infinity });
    this.#responses.on("line", (line) => this.#answer(line));
    worker.stderr.setEncoding("utf8");
    worker.stderr.on("data", (chunk) => {
      this.diagnostics.push(chunk.trim());
      if (this.diagnostics.length > 8) {
        this.diagnostics.shift();
      }
    });
    worker.once("error", (error) => {
      onEnd(
        new EmulatorError(`Could not start the optional PyBoy emulator: ${error.message}`, {
          cause: error,
        }),
      );
    });
    worker.once("exit", (code, signal) => {
      const details = this.diagnostics.filter(Boolean).join(" ");
      const reason = signal === null ? `exit code ${String(code)}` : `signal ${signal}`;
      onEnd(new EmulatorError(`The PyBoy emulator stopped (${reason})${details.length > 0 ? `: ${details}` : ""}`));
    });
  }
  /** Whether the process has not exited. */
  get running() {
    return this.#process.exitCode === null && this.#process.signalCode === null;
  }
  get pendingRequests() {
    return this.#pending.size;
  }
  /**
   * Send one request and wait for its answer. When it times out, `onLost(error)` ends the worker, unless
   * `keepSession` asks only to give up the request; a write that fails ends the worker too.
   */
  request(id, method, params, timeoutMs, { keepSession = false, onLost }) {
    return new Promise((resolveRequest, rejectRequest) => {
      const timeout = setTimeout(() => {
        if (keepSession) {
          // A late answer to this request is ignored; a worker that never answers fails the next request instead.
          this.#pending.delete(id);
          rejectRequest(new EmulatorError(`The emulator ${method} request timed out; the session is still running`));
          return;
        }
        onLost(new EmulatorError(`The emulator ${method} request timed out`));
      }, timeoutMs);
      timeout.unref();
      this.#pending.set(id, {
        resolve: resolveRequest,
        reject: rejectRequest,
        timeout,
      });
      this.#process.stdin.write(`${JSON.stringify({ id, method, params })}\n`, (error) => {
        if (error !== null && error !== undefined) {
          onLost(
            new EmulatorError(`Could not contact the PyBoy emulator: ${error.message}`, {
              cause: error,
            }),
          );
        }
      });
    });
  }
  /** Read no more answers, and fail every request still waiting with `error`. */
  fail(error) {
    this.#responses?.close();
    this.#responses = undefined;
    for (const [id, request] of this.#pending) {
      clearTimeout(request.timeout);
      this.#pending.delete(id);
      request.reject(error);
    }
  }
  /** Close the worker's input: a worker asked to close ends once it has read it. */
  end() {
    this.#process.stdin.end();
  }
  /** Stop the process: at once with SIGTERM, or with `grace` a second before it, then SIGKILL if it still runs. */
  async terminate(grace = false) {
    const worker = this.#process;
    if (worker.exitCode !== null || worker.signalCode !== null) return;
    await new Promise((resolveExit) => {
      let killed = false;
      const kill = setTimeout(
        () => {
          killed = true;
          worker.kill("SIGKILL");
        },
        grace ? 2_000 : 1_000,
      );
      kill.unref();
      const terminate = grace ? setTimeout(() => worker.kill("SIGTERM"), 1_000) : undefined;
      terminate?.unref();
      if (!grace) worker.kill("SIGTERM");
      const finished = () => {
        clearTimeout(kill);
        if (terminate !== undefined) clearTimeout(terminate);
        if (killed) this.diagnostics.push("The emulator required forced process cleanup");
        resolveExit();
      };
      worker.once("exit", finished);
      if (worker.exitCode !== null || worker.signalCode !== null) {
        worker.off("exit", finished);
        finished();
      }
    });
  }
  #answer(line) {
    let response;
    try {
      response = JSON.parse(line);
    } catch {
      this.diagnostics.push(`Unexpected emulator output: ${line.slice(0, 300)}`);
      return;
    }
    if (typeof response.id !== "number") {
      return;
    }
    const request = this.#pending.get(response.id);
    if (request === undefined) {
      return;
    }
    clearTimeout(request.timeout);
    this.#pending.delete(response.id);
    if (response.error !== undefined) request.reject(workerError(response.error));
    else request.resolve(response.result);
  }
}
