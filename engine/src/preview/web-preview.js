import { PreviewRecordingBroker } from "./web-preview-recording.js";
import { randomBytes } from "node:crypto";
import { lstat, realpath } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { assertSafePlatformPath } from "../platform.js";
import { PreviewCaptureStore } from "./web-preview-captures.js";
import { PreviewFlashControl } from "./web-preview-flash.js";
import { listenLoopback } from "./loopback-listener.js";
import {
  LOOPBACK_ADDRESS,
  CAPABILITY_BYTES,
  pathsMatch,
  reject,
  verifyAssetPath,
  copyStatus,
} from "./web-preview-common.js";
import { ANNOTATION_FILES, prepareAnnotations } from "./web-preview-annotations.js";
import { readBrowserFiles } from "./browser-files.js";
import { serveAsset } from "./web-preview-router.js";
function recordingResult(value, active) {
  if (!value || typeof value !== "object") return value;
  const result = structuredClone(value);
  if (!result.saved || typeof result.saved !== "object") return result;
  const binding = result.binding,
    identity = active?.annotations?.players?.identityForInput();
  const live =
    !!binding &&
    !!active?.server.listening &&
    !!active.annotations?.captures &&
    binding.listenerId === active.status.listenerId &&
    binding.romSha256 === identity?.romSha256 &&
    binding.runtimeSha256 === identity?.runtimeSha256 &&
    binding.sourceRevision === identity?.sourceRevision;
  if (!live) {
    const saved = result.saved;
    delete saved.url;
    delete saved.metadataUrl;
    result.linksAvailable = false;
  } else result.linksAvailable = true;
  return result;
}
/** Serves official game exports and optional annotation modules behind one capability URL. */
async function verifyRecordingCapture(projectRoot, recording) {
  if (!recording.saved) return;
  const b = recording.binding;
  const store = new PreviewCaptureStore({
    projectRoot,
    identity: {
      romSha256: b.romSha256,
      runtimeSha256: b.runtimeSha256,
      sourceRevision: b.sourceRevision,
      cartridgeType: recording.cartridgeType,
    },
  });
  const file = await store.open(recording.saved.id, "media");
  if (!file) throw new Error("The original capture file is unavailable; preserve its journal.");
  try {
    if (
      file.record.sha256 !== recording.saved.sha256 ||
      file.record.bytes !== recording.saved.bytes ||
      file.record.path !== recording.saved.path ||
      file.record.metadataPath !== recording.saved.metadataPath
    )
      throw new Error("The original capture differs from its saved receipt.");
  } finally {
    await file.handle.close();
  }
}
export class WebPreviewService {
  #active = null;
  #closedPort;
  #disposed = false;
  #disposal;
  #operation = Promise.resolve();
  #platform;
  #flash;
  #isProjectSelected;
  #serveDeviceView;
  #deviceCaptureAvailability;
  #scripts;
  constructor(options = {}) {
    this.#platform = options.platform ?? process.platform;
    this.#flash = options.chromatic ? new PreviewFlashControl(options.chromatic) : undefined;
    this.#isProjectSelected = options.isProjectSelected ?? (() => true);
    this.#serveDeviceView = options.serveDeviceView;
    this.#deviceCaptureAvailability = options.deviceCaptureAvailability;
    // The player's scripts, read now (as the server starts) and served as read for the life of the process.
    if (options.assetsRoot !== undefined)
      this.#scripts = readBrowserFiles(options.assetsRoot, ANNOTATION_FILES, this.#platform);
  }
  /** The player's scripts as the service read them when it was made: a promise of a `Map` from each name to its bytes. */
  get scripts() {
    return this.#scripts;
  }
  status() {
    if (this.#active === null) return null;
    return { ...copyStatus(this.#active.status), listening: this.#active.server.listening };
  }
  async control(input) {
    const active = this.#active;
    const annotations = active?.annotations;
    if (
      (!active || annotations?.projectRoot !== path.resolve(input.projectRoot)) &&
      ["recording_status", "read_capture"].includes(input.action)
    ) {
      const recording = await new PreviewRecordingBroker(input.projectRoot).read(input.recordingId);
      if (input.action === "read_capture") await verifyRecordingCapture(input.projectRoot, recording);
      return { success: true, action: input.action, recording: recordingResult(recording) };
    }
    if (
      !active ||
      !annotations?.states ||
      !annotations.players ||
      !pathsMatch(path.resolve(input.projectRoot), annotations.projectRoot, this.#platform)
    ) {
      throw new Error("Open a browser preview for the selected project first.");
    }
    const { states, players } = annotations;
    const result = {
      success: true,
      action: input.action,
      preview: { ...copyStatus(active.status), listening: active.server.listening },
    };
    const unchanged = () => {
      if (
        this.#active !== active ||
        active.annotations !== annotations ||
        !active.acceptingStateRequests ||
        !active.server.listening
      ) {
        throw new Error("The browser preview changed while the state command was running.");
      }
    };
    if (input.action === "install_status" || input.action === "dismiss_install_failure") {
      unchanged();
      if (!active.flash || !annotations.flash || !this.#isProjectSelected(input.projectRoot))
        throw new Error("Installation control requires the current selected preview.");
      const installation = active.flash.execute(
        input.action === "install_status"
          ? {
              action: "status",
              generation: annotations.flash.generation,
              ...(input.installationRequestId ? { requestId: input.installationRequestId } : {}),
            }
          : { action: "dismiss_failure", ...input.installationBinding, acknowledgePreviousOutcome: true },
        annotations.flash,
      );
      const previous = installation.operation;
      return {
        ...result,
        installation,
        ...(typeof previous?.requestId === "string" && typeof previous.operationId === "string"
          ? {
              installationBinding: {
                generation: annotations.flash.generation,
                requestId: previous.requestId,
                operationId: previous.operationId,
              },
            }
          : {}),
        note: "Dismissal preserves the original result and does not write a cartridge. A new install requires fresh discovery, device selection and erasure confirmation.",
      };
    }
    if (input.action === "status")
      return {
        ...result,
        players: players.status(),
        identity: players.identityForInput(),
        input: players.input.status(),
        recording: recordingResult(await players.recording?.unresolved(), active),
      };
    if (["recording_status", "read_capture"].includes(input.action)) {
      const recording = await (input.action === "recording_status"
        ? players.recording.status(input.recordingId)
        : players.recording.read(input.recordingId));
      if (input.action === "read_capture") await verifyRecordingCapture(input.projectRoot, recording);
      return { ...result, recording: recordingResult(recording, active) };
    }
    if (input.action === "stop_recording") return { ...result, recording: players.recording.stop(input.recordingId) };
    if (!active.server.listening || !active.acceptingStateRequests || active.status.closureState !== "open")
      throw new Error("The original browser owner is closing or unresolved. Inspect status.");
    if (input.action === "start_recording") {
      const binding = input.recordingBinding,
        identity = players.identityForInput();
      if (
        !binding ||
        binding.listenerId !== active.status.listenerId ||
        binding.romSha256 !== identity.romSha256 ||
        binding.runtimeSha256 !== identity.runtimeSha256 ||
        binding.sourceRevision !== identity.sourceRevision ||
        !this.#isProjectSelected(input.projectRoot)
      )
        throw new Error("Recording requires the exact current project, listener, view and build binding from status.");
      if (players.status().find((v) => v.id === binding.viewId)?.paused !== false)
        throw new Error("Resume the visible player before starting a recording.");
      return { ...result, recording: await players.recording.start(binding, input.recordingDurationMs) };
    }
    if (input.action === "input") {
      const binding = input.binding;
      const identity = players.identityForInput();
      if (
        !binding ||
        binding.listenerId !== active.status.listenerId ||
        binding.romSha256 !== identity.romSha256 ||
        binding.runtimeSha256 !== identity.runtimeSha256 ||
        binding.sourceRevision !== identity.sourceRevision ||
        !this.#isProjectSelected(input.projectRoot)
      )
        throw new Error("Browser input requires the exact current listener, project and build binding from status.");
      const receipt = await players.requestInput(
        binding.viewId,
        binding.inputGeneration,
        input.buttons,
        input.durationMs ?? 250,
        input.signal,
      );
      unchanged();
      return { ...result, binding, receipt };
    }
    if (input.action === "list_states") {
      const listed = await states.list();
      unchanged();
      return { ...result, states: listed };
    }
    if (input.action === "capture_state") {
      const captured = await players.request("capture", { viewId: input.viewId });
      unchanged();
      if (!captured.state) throw new Error("The browser did not return a captured state.");
      const write = states.save(captured.state);
      active.stateWrites.add(write);
      let state;
      try {
        state = await write;
      } finally {
        active.stateWrites.delete(write);
      }
      unchanged();
      return { ...result, state, paused: true };
    }
    if (!input.stateId) throw new Error("Choose a saved state ID from list_states.");
    const state = await states.read(input.stateId);
    unchanged();
    if (!state) throw new Error("This saved state is unavailable for the current game build.");
    const restored = await players.request("restore", { viewId: input.viewId, state });
    unchanged();
    return { ...result, stateId: input.stateId, frame: restored.frame, paused: true };
  }
  async start(outputRoot, annotations) {
    return this.#serialize(async () => {
      this.#assertOpen();
      if (typeof outputRoot !== "string" || outputRoot.trim().length === 0) {
        throw new Error("A game web-export directory is required.");
      }
      if (this.#platform === "win32") assertSafePlatformPath(outputRoot, this.#platform);
      const candidate = path.resolve(outputRoot);
      if (this.#platform === "win32") assertSafePlatformPath(candidate, this.#platform);
      const requested = await lstat(candidate);
      if (requested.isSymbolicLink() || !requested.isDirectory()) {
        throw new Error("The game web-export directory must be a real directory.");
      }
      const root = await realpath(candidate);
      if (this.#platform === "win32" && !pathsMatch(root, candidate, this.#platform)) {
        throw new Error("The game web-export directory must not contain a reparse point.");
      }
      if ((await verifyAssetPath(root, "index.html", this.#platform)) === null) {
        throw new Error("The game web export must contain a real index.html file.");
      }
      this.#assertClosureResolved();
      // Finish all reads before replacing the live listener. Missing or changed
      // trusted assets must not close an otherwise usable official preview.
      const prepared =
        annotations === undefined
          ? undefined
          : await prepareAnnotations(
              root,
              annotations,
              this.#scripts,
              this.#platform,
              !!this.#flash,
              !!this.#serveDeviceView,
              this.#deviceCaptureAvailability?.(),
            );
      this.#assertOpen();
      this.#assertClosureResolved();
      const activePreview = this.#active;
      if (
        activePreview !== null &&
        activePreview.server.listening &&
        activePreview.status.closureState === "open" &&
        activePreview.status.outputRoot === root
      ) {
        if (prepared && prepared.reuseKey === activePreview.annotations?.reuseKey) {
          activePreview.status.reused = true;
          return copyStatus(activePreview.status);
        }
        // Keep the existing preview URL across rebuilds. All preparation above
        // finishes before this synchronous swap, so requests see one complete
        // context/module set. Already loaded pages retain their own ROM context.
        const status = { ...activePreview.status, reused: true };
        try {
          await this.#drainActive(activePreview, false);
        } catch (error) {
          activePreview.status.closureState = activePreview.annotations?.players?.recording?.closeUncertain
            ? "unresolved"
            : "open";
          activePreview.status.closeError = error instanceof Error ? error.message : String(error);
          throw error;
        }
        activePreview.acceptingStateRequests = false;
        this.#assertOpen();
        if (
          this.#active !== activePreview ||
          !activePreview.server.listening ||
          activePreview.status.closureState !== "open"
        ) {
          throw new Error("The browser preview closed while it was being reopened.");
        }
        activePreview.annotations?.players?.close();
        if (prepared) {
          activePreview.annotations = prepared;
          status.annotations = { injected: true, fingerprint: prepared.fingerprint };
        } else {
          delete activePreview.annotations;
          delete status.annotations;
        }
        delete activePreview.drainDeadline;
        activePreview.status = status;
        activePreview.acceptingStateRequests = true;
        return copyStatus(activePreview.status);
      }
      await this.#stopActive();
      this.#assertOpen();
      const capability = randomBytes(CAPABILITY_BYTES).toString("hex");
      let active;
      const server = createServer((request, response) => {
        void serveAsset(request, response, active).catch(() => reject(response, 500, "Internal server error"));
      });
      server.requestTimeout = 10_000;
      server.headersTimeout = 10_000;
      server.keepAliveTimeout = 5_000;
      server.maxHeadersCount = 32;
      await listenLoopback(server, this.#closedPort);
      const address = server.address();
      if (address === null || typeof address === "string" || address.address !== LOOPBACK_ADDRESS) {
        await new Promise((resolve) => server.close(() => resolve()));
        throw new Error("The game web preview could not bind its loopback listener.");
      }
      const status = {
        url: `http://${LOOPBACK_ADDRESS}:${address.port}/${capability}/`,
        port: address.port,
        outputRoot: root,
        reused: false,
        listenerId: randomBytes(16).toString("hex"),
        startedAt: new Date().toISOString(),
        kind: "in-process-http",
        listening: true,
        closureState: "open",
        ...(prepared ? { annotations: { injected: true, fingerprint: prepared.fingerprint } } : {}),
      };
      active = {
        server,
        capability,
        status,
        platform: this.#platform,
        requests: 0,
        stateWrites: new Set(),
        acceptingStateRequests: true,
        flash: this.#flash,
        isProjectSelected: this.#isProjectSelected,
        serveDeviceView: this.#serveDeviceView,
        ...(prepared ? { annotations: prepared } : {}),
      };
      this.#active = active;
      server.on("close", () => {
        if (active.annotations?.players?.recording?.busy) {
          active.annotations.players.recording.markUnknown(
            "The listener closed before capture finalization was confirmed.",
          );
          active.status.closureState = "unresolved";
        }
        if (active.annotations?.players?.input.blocking) {
          active.annotations.players.input.connectionLost();
          active.status.closureState = "unresolved";
          active.status.closeError = "The listener closed before browser input release was confirmed.";
          return;
        }
        try {
          active.annotations?.players?.close();
        } catch (error) {
          active.status.closureState = "unresolved";
          active.status.closeError = error instanceof Error ? error.message : String(error);
        }
        // TCP closure alone does not settle pending state/capture writes.
        if (this.#active?.server === server && active.status.closureState === "open") this.#active = null;
      });
      if (this.#disposed) {
        await this.#stopActive();
        this.#assertOpen();
      }
      return copyStatus(status);
    });
  }
  #assertClosureResolved() {
    if (this.#active?.status.closureState === "unresolved") {
      throw new Error(
        "The previous web-preview listener has unresolved closure; close it before starting another preview.",
      );
    }
  }
  #assertOpen() {
    if (this.#disposed) throw new Error("The web-preview service is closed.");
  }
  /** Terminal plugin teardown; ordinary stop() remains reusable. */
  dispose() {
    this.#disposed = true;
    return (this.#disposal ??= this.stop());
  }
  async stop() {
    // A reopening operation can itself be waiting on a state write. Stop
    // listener admission now, not only once that serialized operation drains.
    const pending = this.#active ? this.#stopActive() : undefined;
    void pending?.catch(() => undefined);
    return this.#serialize(async () => {
      const previous = await pending;
      return this.#active ? this.#stopActive() : (previous ?? this.#stopActive());
    });
  }
  async stopIfIdle(workerBusy = () => false) {
    return this.#serialize(async () => {
      if (workerBusy()) return false;
      const active = this.#active;
      if (!active) return true;
      const players = active.annotations?.players;
      if (
        !players ||
        !active.acceptingStateRequests ||
        active.status.closureState !== "open" ||
        active.requests ||
        (active.lastBrowserRequest !== undefined && performance.now() - active.lastBrowserRequest < 120_000) ||
        active.stateWrites.size ||
        active.captureUpload ||
        players.status().length ||
        players.input.blocking
      )
        return false;
      if (players.recording && !players.recording.forgetIdleViews()) return false;
      // Stop new HTTP requests before the first await in the close, even for routes that only read files.
      active.idleClosing = true;
      try {
        const result = await this.#stopActive();
        return result.closed === true;
      } finally {
        active.idleClosing = false;
      }
    });
  }
  async #serialize(operation) {
    const previous = this.#operation;
    let release;
    this.#operation = new Promise((resolve) => {
      release = resolve;
    });
    await previous;
    try {
      return await operation();
    } finally {
      release();
    }
  }
  #stopActive() {
    const active = this.#active;
    if (active === null)
      return Promise.resolve({ closed: true, hadActiveListener: false, closeObserved: false, exportRetained: true });
    if (active.closing) return active.closing;
    const closing = this.#closeActive(active);
    active.closing = closing;
    // A confirmed failure remains visible and can be explicitly retried.
    void closing.catch(() => {
      if (active.closing === closing) delete active.closing;
    });
    return closing;
  }
  async #drainActive(active, terminal) {
    const recording = active.annotations?.players?.recording;
    active.drainDeadline ??= performance.now() + 30_000;
    let expired = false,
      timer;
    const current = () => {
      if (expired || performance.now() >= active.drainDeadline)
        throw new Error("Preview finalization deadline is UNKNOWN.");
    };
    const work = async () => {
      await recording?.drain(terminal);
      current();
      await active.annotations?.players?.input.drain();
      current();
      active.acceptingStateRequests = false;
      await Promise.all([...active.stateWrites, ...(active.captureUpload ? [active.captureUpload] : [])]);
      current();
    };
    try {
      await Promise.race([
        work(),
        new Promise((_, reject) => {
          timer = setTimeout(
            () => {
              expired = true;
              recording?.markUnknown("Preview finalization deadline is UNKNOWN. Preserve the original capture.");
              reject(new Error("Preview finalization deadline is UNKNOWN."));
            },
            Math.max(0, active.drainDeadline - performance.now()),
          );
        }),
      ]);
    } catch (error) {
      expired = true;
      // An ordinary human refusal cancels its close attempt, not its capture.
      if (!recording?.closeUncertain && !terminal) delete active.drainDeadline;
      throw error;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }
  async #closeActive(active) {
    let terminalError;
    active.status.closureState = "closing";
    try {
      await this.#drainActive(active, this.#disposed);
    } catch (error) {
      active.status.closureState = active.annotations?.players?.recording?.closeUncertain ? "unresolved" : "open";
      active.status.closeError = error instanceof Error ? error.message : String(error);
      if (!this.#disposed) throw error;
      terminalError = error;
    }
    active.acceptingStateRequests = false;
    try {
      active.annotations?.players?.close();
    } catch (error) {
      active.status.closureState = "unresolved";
      active.status.closeError = String(error);
      if (!this.#disposed) throw error;
      terminalError ??= error;
    } finally {
      if (this.#disposed) active.annotations?.players?.recording?.dispose();
    }
    // Stop accepting connections before waiting for writes. TCP closure may
    // finish first, but the active record keeps ownership until both settle.
    const listener = new Promise((resolve, rejectStop) => {
      active.server.close((error) => {
        error ? rejectStop(error) : resolve();
      });
      active.server.closeAllConnections();
    });
    const [closed] = await Promise.allSettled([listener]);
    if (closed.status === "rejected") {
      const error = closed.reason;
      active.status.closureState = "unresolved";
      active.status.closeError = error instanceof Error ? error.message : String(error);
      throw error;
    }
    this.#closedPort = active.status.port;
    if (this.#active === active) this.#active = null;
    if (terminalError) throw terminalError;
    return {
      closed: true,
      hadActiveListener: true,
      listenerId: active.status.listenerId,
      closedAt: new Date().toISOString(),
      closeObserved: true,
      exportRetained: true,
    };
  }
}
