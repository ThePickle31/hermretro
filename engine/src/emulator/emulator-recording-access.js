import { appendFileSync, existsSync, lstatSync, realpathSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { EmulatorError } from "./emulator-errors.js";
export class RecordingAccess {
  maintenance;
  #release;
  #transportsClosed = Promise.resolve();
  #transports = new Set();
  constructor(maintenance) {
    this.maintenance = maintenance;
  }
  /** Whether a worker's transport has not closed yet: no other worker starts until it has. */
  get transportsAwaitingClose() {
    return this.#transports.size;
  }
  /** Take the lease for a worker about to start, once while it is held; only where POSIX ownership can be checked. */
  acquire() {
    if (process.getuid) this.#release ??= this.maintenance.acquire();
  }
  opened(worker, closed) {
    this.#transports.add(worker);
    this.#transportsClosed = Promise.all([this.#transportsClosed, closed]).then(() => undefined);
  }
  closed(worker) {
    this.#transports.delete(worker);
  }
  diagnostic({ workerAttached, pendingRequests, emulatorActive }) {
    return {
      ...this.maintenance.accessDiagnostic(),
      localTransports: {
        workerAttached,
        workerTransportsAwaitingClose: this.#transports.size,
        pendingRequests,
        emulatorActive,
      },
    };
  }
  maintain(options, workerAttached) {
    if (!["archive", "retrieve", "restore"].includes(options.action))
      throw new EmulatorError("Unknown recording maintenance action");
    if (workerAttached || this.#release !== undefined) {
      throw new EmulatorError("Close the emulator and settle its transports before recording maintenance");
    }
    const release = this.maintenance.acquire();
    let result;
    try {
      result = this.maintenance[options.action](options.recordingPath);
    } catch (error) {
      try {
        release();
      } catch (closure) {
        throw new EmulatorError(
          `${error instanceof Error ? error.message : String(error)}; ${closure instanceof Error ? closure.message : String(closure)}`,
          { cause: error },
        );
      }
      throw error;
    }
    release();
    return result;
  }
  async release() {
    const release = this.#release;
    if (!release) return;
    let timer;
    try {
      await Promise.race([
        this.#transportsClosed,
        new Promise((_, reject) => {
          timer = setTimeout(
            () => reject(new EmulatorError("Recording transport closure is unresolved; access lease retained")),
            2000,
          );
        }),
      ]);
      if (this.#transports.size !== 0)
        throw new EmulatorError("Worker transport closure changed; access lease retained");
      if (this.#release === release) {
        release();
        this.#release = undefined;
      }
    } finally {
      if (timer) clearTimeout(timer);
    }
  }
}
export function appendWorkerFailure(root, message) {
  try {
    if (!existsSync(root) || realpathSync(root) !== root || !statSync(root).isDirectory()) return;
    const path = resolve(root, "worker-failures.jsonl");
    if (existsSync(path) && (lstatSync(path).isSymbolicLink() || statSync(path).size > 8_192)) return;
    appendFileSync(path, `${JSON.stringify({ at: new Date().toISOString(), message: message.slice(0, 2000) })}\n`, {
      mode: 0o600,
    });
  } catch {
    // The append-only journal still identifies an unfinished attempt; a full disk or unreadable folder never stops cleanup.
  }
}
