import { randomBytes, randomUUID } from "node:crypto";
import { createServer } from "node:http";
import path from "node:path";
import { z } from "zod";
import { PreviewCaptureStore } from "../preview/web-preview-captures.js";
import { listenLoopback } from "../preview/loopback-listener.js";
import { DEVICE_CAPTURE_IMAGES } from "../device-capture/page.js";
import { NativeHelperError } from "../device-capture/native-helper.js";
import { NativeCaptureFiles, readBoundedCaptureAsset } from "../device-capture/native-files.js";
import { nativeInventorySchema, nativeStatusSchema } from "../device-capture/native-protocol.js";
import { deviceArtworkFile } from "../preview/web-preview-annotations.js";
import { readBrowserFiles } from "../preview/browser-files.js";
import { HttpError, json } from "./native-capture-http.js";
import { readImage, wakeFrameWaiters } from "./native-capture-frames.js";
import { CaptureDisabledError, connectDevice, startRecording } from "./native-capture-control.js";
import { takeHelperEvent } from "./native-capture-events.js";
import { launchNativeHelper } from "./native-capture-launch.js";
import { readStatusAndFrame } from "./native-capture-poll.js";
import { SESSION_BYTES } from "./native-capture-recording.js";
import { releaseSession } from "./native-capture-shutdown.js";
import { sessionStatus } from "./native-capture-status.js";
import { observeTrace, traced } from "./native-capture-trace.js";
import { ASSETS, NativeCaptureView } from "./native-capture-view.js";
export { nativeSelectionSchema as deviceSelectionSchema } from "../device-capture/native-protocol.js";
/** Native capture owns the device; this authenticated browser is a display and explicit settings surface. */
export class NativeDeviceCaptureService {
  options;
  active;
  opening = false;
  disposed = false;
  closedPort;
  #view = new NativeCaptureView(this);
  constructor(options) {
    this.options = options;
    // The capture page's scripts, read now (as the server starts) and served as read for the life of the process.
    this.scripts = readBrowserFiles(options.assetsRoot, ASSETS, options.platform ?? process.platform);
  }
  get permissionRequired() {
    return (this.options.platform ?? process.platform) !== "linux";
  }
  availability() {
    const platform = this.options.platform ?? process.platform;
    return platform === "darwin" ||
      (platform === "linux" && ["arm64", "x64"].includes(process.arch) && !!this.options.linuxHelperManifest) ||
      this.options.helperFactory
      ? { supported: true }
      : {
          supported: false,
          reason: `Device capture is not available on ${platform === "win32" ? "Windows" : platform} in this build. Emulation and Install remain available.`,
        };
  }
  get busy() {
    return this.opening || !!this.active;
  }
  status(captureId, includeTrace = false) {
    const a = this.active;
    const platform = this.options.platform ?? process.platform;
    // A platform with no capture backend names none, and nothing a backend would offer.
    const capabilities =
      platform === "darwin" || platform === "linux"
        ? {
            backend: this.permissionRequired ? "native-macos" : "native-linux",
            permissionRequired: this.permissionRequired,
            audioSupported: this.permissionRequired,
          }
        : {};
    if (!a)
      return {
        active: false,
        source: "physical-uvc",
        ...capabilities,
        diagnosticTraceEnabled: false,
        ...(includeTrace ? { diagnosticTrace: { state: "unavailable", reason: "no-session" } } : {}),
      };
    return sessionStatus(
      a,
      {
        capabilities,
        url: this.url(a),
        synthetic: this.options.reviewFixture === true,
        supported: this.availability().supported,
      },
      captureId,
      includeTrace,
    );
  }
  url(a) {
    return `http://127.0.0.1:${a.port}/${a.token}/`;
  }
  current(a) {
    if (this.active !== a || a.revoked || a.closing || !this.options.isSelected(a.projectRoot, a.generation))
      throw new HttpError(409, "This capture session no longer belongs to the selected project.");
  }
  async open(projectRoot, generation, diagnosticTrace) {
    if (this.disposed || this.opening) throw new Error("Capture service is closed or already opening.");
    if (this.active) {
      const a = this.active;
      if (a.projectRoot !== projectRoot || a.generation !== generation)
        throw new Error("Close the existing capture session before changing projects.");
      if (diagnosticTrace !== undefined && diagnosticTrace !== a.diagnosticTraceEnabled) {
        if (
          a.revoked ||
          a.closing ||
          a.starting ||
          a.working ||
          a.passive ||
          (a.helper && a.observation?.connection !== "disconnected") ||
          [...a.recordings.values()].some((r) => ["starting", "recording", "finishing"].includes(r.state))
        )
          throw new Error(
            "Diagnostic tracing can only be changed while the existing capture session is disconnected and idle.",
          );
        a.diagnosticTraceEnabled = diagnosticTrace;
        a.stageTrace = undefined;
        a.previousStageTrace = undefined;
        a.traceAwaitingPassive = false;
        a.traceTransitionPending = false;
        a.tracePendingObservation = undefined;
        a.traceWatermark = undefined;
        a.traceFailed = false;
      }
      return this.status();
    }
    this.opening = true;
    try {
      if (!this.options.isSelected(projectRoot, generation)) throw new Error("Select a project first.");
      const assets = new Map(await this.scripts);
      const artRoot = this.options.deviceAssetsRoot ?? path.resolve(this.options.assetsRoot, "../assets/devices");
      for (const name of DEVICE_CAPTURE_IMAGES) {
        const data = await readBoundedCaptureAsset(
          path.join(artRoot, deviceArtworkFile(path.basename(name))),
          3 * 1024 * 1024,
        );
        if (
          !data ||
          data.length > 3 * 1024 * 1024 ||
          (data.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a" &&
            (data.toString("ascii", 0, 4) !== "RIFF" || data.toString("ascii", 8, 12) !== "WEBP"))
        )
          throw new Error("Device artwork is invalid.");
        assets.set(name, data);
      }
      let a;
      const server = createServer((req, res) => {
        if (!a) {
          res.destroy();
          return;
        }
        if (a.requests >= 16) {
          json(res, 503, { error: "Capture server is busy." });
          return;
        }
        a.requests++;
        let released = false;
        const release = () => {
          if (!released) {
            released = true;
            a.requests--;
          }
        };
        res.once("close", release);
        res.once("finish", release);
        void this.#view.handle(req, res, a).catch((error) => {
          if (res.headersSent) res.destroy();
          else
            json(res, error instanceof HttpError ? error.status : error instanceof z.ZodError ? 400 : 500, {
              error: error instanceof HttpError ? error.message : "The local capture request failed.",
            });
        });
      });
      server.requestTimeout = 15000;
      server.headersTimeout = 5000;
      server.keepAliveTimeout = 1000;
      server.maxHeadersCount = 32;
      await listenLoopback(server, this.closedPort);
      const address = server.address();
      if (!address || typeof address === "string") throw new Error("Could not open local capture view.");
      const sessionId = randomUUID();
      a = {
        server,
        port: address.port,
        token: randomBytes(32).toString("hex"),
        sessionId,
        generation,
        projectRoot,
        assets,
        store: new PreviewCaptureStore({ projectRoot, identity: { source: "physical-uvc", sessionId, generation } }),
        enabled: !this.permissionRequired,
        diagnosticTraceEnabled: diagnosticTrace === true,
        enableGeneration: 0,
        revokePending: false,
        settingsTab: "connection",
        working: false,
        revoked: false,
        settingsRequest: 0,
        requests: 0,
        reads: 0,
        totalBytes: 0,
        captures: new Map(),
        recordings: new Map(),
        frames: new Map(),
        frameWaiters: new Set(),
      };
      if (this.disposed || !this.options.isSelected(projectRoot, generation)) {
        await new Promise((resolve) => server.close(() => resolve()));
        throw new Error("Capture selection changed while opening.");
      }
      this.active = a;
      return this.status();
    } finally {
      this.opening = false;
    }
  }
  /** Session `a`'s trace observes `status` while `a` is the service's session. */
  #observeTrace(a, status, now, observedVia, sample) {
    if (this.active === a) observeTrace(a, status, now, observedVia, sample);
  }
  async ensure(a) {
    this.current(a);
    if (a.helper) return;
    if (a.starting) return a.starting;
    a.starting = (async () => {
      const onEvent = (event) => {
        if (this.active !== a || a.revoked) return;
        takeHelperEvent(a, event, {
          observe: (status, now, observedVia) => this.#observeTrace(a, status, now, observedVia),
          metadata: (value) => this.metadata(a, value),
        });
      };
      a.helper = await launchNativeHelper(this.options, onEvent);
      try {
        a.files = await NativeCaptureFiles.create(a.helper.ready.sessionDir);
        this.current(a);
        this.schedule(a);
      } catch (error) {
        try {
          await a.helper.close();
          a.helper = undefined;
        } catch (cleanupError) {
          a.revoked = true;
          a.enabled = false;
          a.latest = undefined;
          a.error = `Native capture startup failed and device release is unconfirmed: ${cleanupError instanceof Error ? cleanupError.message : String(cleanupError)}`;
          throw new NativeHelperError(a.error, true);
        }
        throw error;
      }
    })();
    try {
      await a.starting;
    } finally {
      a.starting = undefined;
    }
  }
  pollInterval(a) {
    return this.permissionRequired && a.enabled && a.observation?.connection === "connected" ? 1000 / 60 : 100;
  }
  schedule(a, delay = this.pollInterval(a)) {
    if (a.polling || a.revoked || a.closing) return;
    a.polling = setTimeout(() => {
      a.polling = undefined;
      void this.poll(a);
    }, delay);
    a.polling.unref?.();
  }
  async poll(a) {
    if (a.revoked || a.closing || this.active !== a) return;
    const started = performance.now();
    if (!this.options.isSelected(a.projectRoot, a.generation)) {
      a.error = "The selected project changed.";
      await this.shutdown(a).catch(() => {});
      return;
    }
    if (a.helper && !a.working) {
      a.working = true;
      const passive = Promise.resolve().then(() =>
        readStatusAndFrame(a, {
          observe: (status, now, observedVia, sample) => this.#observeTrace(a, status, now, observedVia, sample),
          current: () => this.active === a && this.options.isSelected(a.projectRoot, a.generation),
        }),
      );
      a.passive = passive;
      await passive;
    }
    // One acquisition at a time. Work consumes the interval rather than adding
    // a second fixed delay after every status/read/release cycle.
    this.schedule(a, Math.max(0, this.pollInterval(a) - (performance.now() - started)));
  }
  async waitForPassive(a) {
    const passive = a.passive;
    if (!passive) return;
    let timeout;
    try {
      await Promise.race([
        passive,
        new Promise((_, reject) => {
          timeout = setTimeout(() => reject(new HttpError(409, "Device status is still being read. Try again.")), 2000);
        }),
      ]);
    } finally {
      if (timeout) clearTimeout(timeout);
    }
    this.current(a);
  }
  async control(action, durationMs, configuration, settingsTab) {
    const a = this.active;
    if (!a)
      return {
        success: action === "close",
        error: action === "close" ? undefined : "Open a capture session first.",
        status: this.status(),
      };
    if (action === "close" && a.closing) {
      if (durationMs !== undefined || configuration) throw new Error("Unexpected close fields.");
      await a.closing;
      return { success: true, status: this.status() };
    }
    this.current(a);
    if (action === "open_settings") {
      a.settingsTab = settingsTab ?? "connection";
      a.settingsRequest++;
      return { success: true, status: this.status() };
    }
    if (
      durationMs !== undefined &&
      (action !== "start_recording" || !Number.isInteger(durationMs) || durationMs < 1000 || durationMs > 600000)
    )
      throw new Error("durationMs is valid only for recording, from 1000 to 600000.");
    if (action !== "connect" && configuration) throw new Error("Device selection applies only to connect.");
    if (action === "close") {
      await this.shutdown(a);
      return { success: true, status: this.status() };
    }
    await this.waitForPassive(a);
    if (a.working) throw new HttpError(409, "A capture operation is still finishing. Check status.");
    a.working = true;
    a.error = undefined;
    const enableGeneration = a.enableGeneration;
    try {
      await this.ensure(a);
      if (action === "list_devices") {
        a.devices = nativeInventorySchema.parse(await a.helper.request("list"));
        a.devicesAt = Date.now();
        return { success: true, devices: a.devices, status: this.status() };
      }
      if (action === "permission_status") {
        a.observation = nativeStatusSchema.parse(await a.helper.request("permission_status"));
        return { success: true, status: this.status() };
      }
      if (["connect", "screenshot", "live_frame", "start_recording"].includes(action) && a.frameReleaseFailure)
        throw new NativeHelperError(
          "Close this capture session after its unconfirmed frame release.",
          true,
          "FRAME_RELEASE_UNCONFIRMED",
        );
      if (["connect", "screenshot", "live_frame", "start_recording"].includes(action) && !a.enabled)
        throw new CaptureDisabledError();
      if (action === "connect")
        await connectDevice(a, configuration, enableGeneration, {
          permissionRequired: this.permissionRequired,
          current: () => this.current(a),
        });
      else if (action === "start_recording")
        return startRecording(a, durationMs, enableGeneration, (captureId) => this.status(captureId));
      else if (action === "screenshot" || action === "live_frame") {
        const frame = await readImage(a, action),
          image = frame.metadata,
          bytes = frame.bytes;
        if (action === "live_frame") {
          const id = randomUUID();
          a.frames.set(id, frame);
          while (a.frames.size > 2) a.frames.delete(a.frames.keys().next().value);
          return {
            success: true,
            frameId: id,
            frameMetadata: image,
            image: { data: bytes.toString("base64"), mimeType: "image/jpeg" },
            status: this.status(),
          };
        }
        if (a.captures.size >= 32 || a.totalBytes + bytes.length > SESSION_BYTES)
          throw new Error("Capture session quota reached.");
        a.totalBytes += bytes.length;
        const capture = await a.store.save({
          kind: "screenshot",
          mimeType: "image/png",
          media: bytes,
          metadata: this.metadata(a, image),
        });
        a.captures.set(capture.id, capture);
        return {
          success: true,
          capture: { ...capture, url: this.url(a) + "captures/" + capture.id },
          image: { data: bytes.toString("base64"), mimeType: "image/png" },
          status: this.status(),
        };
      } else {
        if (action !== "stop_recording") a.latest = undefined;
        if (action === "disconnect") {
          const now = performance.now();
          a.cacheMetrics?.end("control-transition", now);
          if (a.diagnosticTraceEnabled) traced(a, () => a.stageTrace?.end("control-transition", now));
        }
        wakeFrameWaiters(a);
        a.observation = nativeStatusSchema.parse(await a.helper.request(action));
        await a.publishing;
      }
      return { success: true, status: this.status() };
    } catch (error) {
      if (a.frameReleaseFailure) {
        const now = performance.now();
        a.cacheMetrics?.end("failed", now);
        if (a.diagnosticTraceEnabled) traced(a, () => a.stageTrace?.end("failed", now));
      }
      a.error = error instanceof Error ? error.message : String(error);
      return {
        success: false,
        error: a.error,
        code:
          error instanceof CaptureDisabledError
            ? "CAPTURE_NOT_ENABLED"
            : error instanceof NativeHelperError
              ? error.code
              : undefined,
        uncertain: error instanceof NativeHelperError && error.uncertain,
        status: this.status(),
      };
    } finally {
      if (action !== "start_recording" || ![...a.recordings.values()].some((r) => r.state === "starting"))
        a.working = false;
    }
  }
  metadata(a, value) {
    return {
      ...value,
      source: "physical-uvc",
      synthetic: this.options.reviewFixture === true,
      sessionId: a.sessionId,
      generation: a.generation,
      nativeSessionId: a.helper?.ready.sessionId,
      authentication: "Native source timestamps and selected device labels only; cartridge ROM is unknown.",
    };
  }
  async setEnabled(enabled, includeAudio = false) {
    const a = this.active;
    if (!a) throw new Error("Open a capture session first.");
    this.current(a);
    if (enabled && a.frameReleaseFailure)
      return {
        success: false,
        error: "Close this capture session after its unconfirmed frame release.",
        uncertain: true,
        status: this.status(),
      };
    if (!this.permissionRequired)
      return {
        success: false,
        error: "Linux capture has no Enable step. Use Connect or Disconnect; USB audio is not supported in this build.",
        status: this.status(),
      };
    const requestedGeneration = a.enableGeneration;
    if (!enabled) {
      a.enabled = false;
      a.latest = undefined;
      a.enableGeneration++;
      a.revokePending = true;
      const now = performance.now();
      a.cacheMetrics?.end("capture-disabled", now);
      if (a.diagnosticTraceEnabled) traced(a, () => a.stageTrace?.end("capture-disabled", now));
      wakeFrameWaiters(a);
      if (a.working) return { success: true, accepted: true, status: this.status() };
    }
    if (enabled) {
      await this.waitForPassive(a);
      if (requestedGeneration !== a.enableGeneration)
        return { success: false, error: "Capture was turned off.", status: this.status() };
    }
    if (a.working) throw new HttpError(409, "A capture operation is still finishing.");
    a.working = true;
    const enableGeneration = a.enableGeneration;
    const check = () => {
      this.current(a);
      if (enableGeneration !== a.enableGeneration) throw new CaptureDisabledError();
    };
    try {
      await this.ensure(a);
      check();
      if (!enabled) {
        a.observation = nativeStatusSchema.parse(await a.helper.request("disconnect"));
        a.revokePending = false;
        await a.publishing;
      } else {
        a.observation = nativeStatusSchema.parse(await a.helper.request("permission_status"));
        check();
        if (a.observation.permissions.video === "not_determined") {
          check();
          a.observation = nativeStatusSchema.parse(await a.helper.request("request_permission", { media: "video" }));
          check();
        }
        if (a.observation.permissions.video !== "authorized")
          throw new Error(
            "Camera access is not enabled for the native capture helper. Allow it in macOS Privacy & Security, then try Enable device capture again.",
          );
        if (includeAudio && a.observation.permissions.audio === "not_determined") {
          check();
          a.observation = nativeStatusSchema.parse(await a.helper.request("request_permission", { media: "audio" }));
          check();
        }
        if (includeAudio && a.observation.permissions.audio !== "authorized")
          throw new Error(
            "USB audio needs microphone access for the native capture helper. Allow it in macOS Privacy & Security, or use video only.",
          );
        check();
        a.enabled = true;
      }
      a.error = undefined;
      return { success: true, status: this.status() };
    } catch (error) {
      a.error = error instanceof Error ? error.message : String(error);
      return { success: false, error: a.error, status: this.status() };
    } finally {
      a.working = false;
    }
  }
  async readCapture(id) {
    const a = this.active;
    if (!a) return { success: false, error: "Open a capture session first.", status: this.status() };
    this.current(a);
    const frame = id ? a.frames.get(id) : undefined;
    if (frame)
      return {
        success: true,
        frameId: id,
        frameMetadata: frame.metadata,
        image: {
          data: frame.bytes.toString("base64"),
          mimeType: frame.metadata.format === "png" ? "image/png" : "image/jpeg",
        },
        status: this.status(),
      };
    const record = id
      ? (a.recordings.get(id)?.result ?? a.captures.get(id))
      : [...a.recordings.values()].reverse().find((r) => r.result)?.result;
    if (!record)
      return { success: false, error: "No completed capture is available for that ID.", status: this.status(id) };
    const capture = { ...record, url: this.url(a) + "captures/" + record.id };
    if (record.kind === "video") return { success: true, capture, status: this.status(id) };
    const file = await a.store.read(record.id);
    this.current(a);
    if (!file) throw new Error("Saved screenshot was not found.");
    return {
      success: true,
      capture,
      image: { data: file.bytes.toString("base64"), mimeType: "image/png" },
      status: this.status(id),
    };
  }
  async dispose() {
    this.disposed = true;
    if (this.active) await this.shutdown(this.active);
  }
  async shutdown(a) {
    if (a.closing) return a.closing;
    let ready;
    a.closeReady = new Promise((resolve) => {
      ready = resolve;
    });
    a.closing = (async () => {
      const { failed, failure } = await releaseSession(a, ready);
      this.closedPort = a.port;
      if (failed) {
        a.error = `Native shutdown is unconfirmed: ${failure instanceof Error ? failure.message : String(failure)} This session remains reserved; do not start a replacement capture.`;
        throw failure;
      }
      if (this.active === a) this.active = undefined;
    })();
    const now = performance.now();
    a.cacheMetrics?.end("shutdown-started", now);
    if (a.diagnosticTraceEnabled) traced(a, () => a.stageTrace?.end("shutdown-started", now));
    wakeFrameWaiters(a);
    return a.closing;
  }
  /** The selected emulator's authenticated listener can host this same view. No second device owner or cross-origin browser access. */
  servePreview(req, res, projectRoot, generation, route, origin) {
    return this.#view.servePreview(req, res, projectRoot, generation, route, origin);
  }
}
