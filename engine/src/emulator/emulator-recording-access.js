// The recording access an emulator service holds: the project's recording maintenance, the lease a worker's start takes
// (on POSIX systems) and the transports of the workers started under it, the lease given back only once each of them
// has closed; the diagnostic of both; maintenance, only while no worker or lease is held; and the line a worker that
// stopped leaves in its recording's journal.
import { appendFileSync, existsSync, lstatSync, realpathSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { EmulatorError } from "./emulator-errors.js";
export class RecordingAccess {
  /** The project's RecordingMaintenance. */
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
  /** Whether the lease is held. */
  get leased() {
    return this.#release !== undefined;
  }
  /** Take the lease for a worker about to start, once while it is held; only where POSIX ownership can be checked. */
  acquire() {
    if (process.getuid) this.#release ??= this.maintenance.acquire();
  }
  /** A worker started under the lease, its transport closing when `closed` settles. */
  opened(worker, closed) {
    this.#transports.add(worker);
    this.#transportsClosed = Promise.all([this.#transportsClosed, closed]).then(() => undefined);
  }
  /** A worker's transport closed. */
  closed(worker) {
    this.#transports.delete(worker);
  }
  /** The maintenance's view of the lease, with the service's own transports. */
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
  /** Archive, retrieve or restore a recording, under a lease of its own, while no worker is attached. */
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
  /** Give the lease back once every worker started under it has closed its transport (two seconds at most). */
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
/** A line in the recording's worker journal for a worker that stopped while it recorded (when the folder is still a
 * real one, and its journal small); a full disk or an unreadable folder never stops the cleanup it is part of. */
export function appendWorkerFailure(root, message) {
  try {
    if (!existsSync(root) || realpathSync(root) !== root || !statSync(root).isDirectory()) return;
    const path = resolve(root, "worker-failures.jsonl");
    if (existsSync(path) && (lstatSync(path).isSymbolicLink() || statSync(path).size > 8_192)) return;
    appendFileSync(path, `${JSON.stringify({ at: new Date().toISOString(), message: message.slice(0, 2000) })}\n`, {
      mode: 0o600,
    });
  } catch {
    // The append-only worker journal still identifies an unfinished attempt.
    // Cleanup must not be prevented by a full disk or inaccessible artifact.
  }
}
