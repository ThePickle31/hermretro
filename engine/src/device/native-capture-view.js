// A capture session's loopback view, and the same view served by the emulator's listener: same-origin requests on the
// view's own host and token only. It serves the page, its scripts and the device artwork, the session's frames (the
// newest, or the one after a given frame, with a clock sample on request) and saved captures, and the controls posted
// to it, which are the service's.
import { timingSafeEqual } from "node:crypto";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { z } from "zod";
import { DEVICE_CAPTURE_IMAGES } from "../device-capture/page.js";
import { NATIVE_CAPTURE_PAGE } from "../device-capture/native-page.js";
import { nativeClockSchema } from "../device-capture/native-protocol.js";
import {
  HttpError,
  afterIdentity,
  controlSchema,
  frameHeaders,
  json,
  readBody,
  single,
} from "./native-capture-http.js";
import { frameMatchesStatus, waitFrameChange } from "./native-capture-frames.js";
const NEXT_FRAME_WAIT_MS = 250;
/** The page's scripts, read from the engine's modules once, as the capture service is made (browser-files.js). */
export const ASSETS = [
  "device-capture/native-client.js",
  "device-capture/native-client-colors.js",
  "device-capture/native-client-feed.js",
  "device-capture/native-client-frame.js",
  "device-capture/native-client-metrics.js",
  "device-capture/native-client-notices.js",
  "device-capture/native-client-settings.js",
  "device-capture/native-client-stage-trace.js",
  "device-capture/native-client-view.js",
  "device-capture/native-timing-diagnostics.js",
  "device-capture/device-picker.js",
  "device-capture/native-entry.js",
  "device-capture/native-page.js",
  "device-capture/page.js",
  "web-annotations/error-dialog.js",
  "web-annotations/recording-protocol.js",
  "web-annotations/native.js",
  "web-annotations/targets.js",
  "web-annotations/control-tooltips.js",
  "web-annotations/dialog-styles.js",
  "web-annotations/icons.js",
  "web-annotations/view-colors.js",
  "web-annotations/device-colors.js",
];
/** The view of one capture service: each request is served for the service's session. */
export class NativeCaptureView {
  #service;
  constructor(service) {
    this.#service = service;
  }
  #newerFrame(a, after) {
    this.#service.current(a);
    if (!a.enabled || a.observation?.connection !== "connected" || !a.observation.latestFrame || !a.latest)
      throw new HttpError(404, "No native frame has arrived.");
    const frame = a.latest,
      image = frame.metadata;
    if (!frameMatchesStatus(a.observation, image))
      throw new HttpError(409, "The native connection changed while reading a frame.");
    if (!after) return frame;
    if (
      after.nativeSessionId !== image.sessionId ||
      after.connectionId !== image.connectionId ||
      after.sourceGeneration !== image.sourceGeneration ||
      (after.previewSequence === undefined) !== (image.previewSequence === undefined)
    )
      throw new HttpError(409, "The previous frame belongs to a different connection.");
    const previous = after.previewSequence ?? after.frameId,
      current = image.previewSequence ?? image.frameId;
    if (current < previous) throw new HttpError(409, "The native preview sequence regressed.");
    if (current > previous) return frame;
    if (after.frameId !== image.frameId || after.sha256 !== image.sha256)
      throw new HttpError(409, "The previous frame identity changed.");
    return;
  }
  #validateFrameResponse(a, frame) {
    this.#service.current(a);
    if (!a.enabled || a.observation?.connection !== "connected" || !a.observation.latestFrame || !a.latest)
      throw new HttpError(409, "The native connection changed while reading a frame.");
    if (
      !frameMatchesStatus(a.observation, frame.metadata) ||
      frame.metadata.sessionId !== a.latest.metadata.sessionId ||
      frame.metadata.connectionId !== a.latest.metadata.connectionId ||
      frame.metadata.sourceGeneration !== a.latest.metadata.sourceGeneration
    )
      throw new HttpError(409, "The native connection changed while reading a frame.");
  }
  async #waitNextFrame(a, req, res, after) {
    const deadline = performance.now() + NEXT_FRAME_WAIT_MS;
    let waitDurationMs = 0;
    for (;;) {
      const frame = this.#newerFrame(a, after);
      if (frame) return { frame, abandoned: false, waitDurationMs };
      const remaining = deadline - performance.now();
      if (req.method === "HEAD" || remaining <= 0) return { abandoned: false, waitDurationMs };
      const started = performance.now(),
        open = await waitFrameChange(a, req, res, remaining);
      waitDurationMs += Math.max(0, performance.now() - started);
      if (!open) return { abandoned: true, waitDurationMs };
    }
  }
  // Optional diagnostic sample. Never compete for the helper's single IPC
  // slot: a busy poll or control simply leaves this sample unavailable.
  async #frameClock(a, frame) {
    if (!this.#service.permissionRequired) return { reason: "unsupported" };
    if (
      !a.helper ||
      !a.enabled ||
      a.observation?.connection !== "connected" ||
      !frame.metadata.connectionId ||
      !frame.metadata.timing
    )
      return { reason: "invalid" };
    if (a.working) return { reason: "busy" };
    a.working = true;
    const work = (async () => {
      try {
        const parsed = nativeClockSchema.safeParse(await a.helper.request("clock"));
        if (
          !parsed.success ||
          parsed.data.sessionId !== frame.metadata.sessionId ||
          parsed.data.uptimeMs < frame.metadata.timing.publishedAtMs
        )
          return { reason: "invalid" };
        return { clock: parsed.data.uptimeMs };
      } catch {
        return { reason: "error" };
      } finally {
        a.working = false;
        a.passive = undefined;
      }
    })();
    a.passive = work.then(() => {});
    return work;
  }

  async handle(req, res, a) {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; connect-src 'self'; img-src 'self' blob:; media-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    );
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    const origin = `http://127.0.0.1:${a.port}`;
    if (
      !single(req, "host") ||
      req.headers.host !== `127.0.0.1:${a.port}` ||
      (req.headers.origin !== undefined && (!single(req, "origin") || req.headers.origin !== origin)) ||
      (req.headers["sec-fetch-site"] !== undefined &&
        !["same-origin", "none"].includes(String(req.headers["sec-fetch-site"])))
    )
      throw new HttpError(403, "Local same-origin requests only.");
    const match = /^\/([a-f0-9]{64})\/(.*)$/.exec(req.url ?? "");
    if (!match || !timingSafeEqual(Buffer.from(match[1]), Buffer.from(a.token))) throw new HttpError(404, "Not found.");
    const route = match[2];
    if (/[?#%\\]/.test(route)) throw new HttpError(404, "Not found.");
    this.#service.current(a);
    await this.#serveRoute(req, res, a, route, origin);
  }
  /** The selected emulator's authenticated listener can host this same view. No second device owner or cross-origin browser access. */
  async servePreview(req, res, projectRoot, generation, route, origin) {
    try {
      const authority = new URL(origin);
      if (
        authority.protocol !== "http:" ||
        authority.hostname !== "127.0.0.1" ||
        !single(req, "host") ||
        req.headers.host !== authority.host ||
        (req.headers.origin !== undefined && (!single(req, "origin") || req.headers.origin !== origin)) ||
        (req.headers["sec-fetch-site"] !== undefined &&
          !["same-origin", "none"].includes(String(req.headers["sec-fetch-site"])))
      )
        throw new HttpError(403, "Local same-origin requests only.");
      if (
        !this.#service.options.isSelected(projectRoot, generation) ||
        /[?#%\\]/.test(route) ||
        !(
          ["status", "control", "live-frame", "live-frame-timed", "live-frame-next", "live-frame-next-timed"].includes(
            route,
          ) ||
          ASSETS.includes(route) ||
          DEVICE_CAPTURE_IMAGES.includes(route) ||
          /^captures\/[a-f0-9-]{36}(?:\/metadata)?$/.test(route)
        )
      )
        throw new HttpError(404, "Not found.");
      // Opening display state is inert: only explicit control requests may start the helper.
      await this.#service.open(projectRoot, generation);
      const a = this.#service.active;
      this.#service.current(a);
      if (a.projectRoot !== projectRoot || a.generation !== generation)
        throw new HttpError(409, "Capture selection changed.");
      if (a.requests >= 16) throw new HttpError(503, "Capture server is busy.");
      a.requests++;
      try {
        await this.#serveRoute(req, res, a, route, origin);
      } finally {
        a.requests--;
      }
    } catch (error) {
      if (res.headersSent) res.destroy();
      else
        json(res, error instanceof HttpError ? error.status : error instanceof z.ZodError ? 400 : 500, {
          error: error instanceof HttpError ? error.message : "The local capture request failed.",
        });
    }
  }
  async #serveRoute(req, res, a, route, origin) {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    if (req.method === "GET" || req.method === "HEAD") {
      if (route === "status") {
        json(res, 200, this.#service.status());
        return;
      }
      let bytes, type;
      if (route === "") {
        bytes = Buffer.from(
          this.#service.options.reviewFixture
            ? NATIVE_CAPTURE_PAGE.replace(
                "</main>",
                '<aside style="position:fixed;z-index:110;bottom:8px;left:12px;right:12px;padding:5px 10px;text-align:center;font:11px system-ui;background:#fffce8;color:#4e4216;border:1px solid #dccf86;border-radius:8px">Synthetic native UI review · no camera, microphone, or physical device</aside></main>',
              )
            : NATIVE_CAPTURE_PAGE,
        );
        type = "text/html; charset=utf-8";
      } else if (a.assets.has(route)) {
        bytes = a.assets.get(route);
        type = DEVICE_CAPTURE_IMAGES.includes(route)
          ? route.endsWith(".png")
            ? "image/png"
            : "image/webp"
          : "text/javascript; charset=utf-8";
      } else if (["live-frame", "live-frame-timed", "live-frame-next", "live-frame-next-timed"].includes(route)) {
        const next = route === "live-frame-next" || route === "live-frame-next-timed";
        let frame;
        if (next) {
          const after = afterIdentity(req),
            result = await this.#waitNextFrame(a, req, res, after);
          if (result.abandoned || res.destroyed || req.aborted) return;
          res.setHeader("X-Chromatic-Wait-Duration-Ms", String(result.waitDurationMs));
          const selected = result.frame ?? this.#newerFrame(a, after);
          if (!selected) {
            res.statusCode = 204;
            res.end();
            return;
          }
          frame = selected;
        } else {
          if (!a.enabled || !a.latest || !frameMatchesStatus(a.observation, a.latest.metadata))
            throw new HttpError(404, "No native frame has arrived.");
          frame = a.latest;
        }
        if ((route === "live-frame-timed" || route === "live-frame-next-timed") && req.method === "GET") {
          const clock = await this.#frameClock(a, frame);
          this.#validateFrameResponse(a, frame);
          if (clock.clock !== undefined) res.setHeader("X-Chromatic-Clock-Sample-Ms", String(clock.clock));
          else if (next && clock.reason) res.setHeader("X-Chromatic-Clock-Unavailable-Reason", clock.reason);
        }
        if (next) this.#validateFrameResponse(a, frame);
        bytes = frame.bytes;
        type = "image/jpeg";
        frameHeaders(res, frame);
      } else if (/^captures\/[a-f0-9-]{36}(?:\/metadata)?$/.test(route)) {
        if (a.reads >= 2) throw new HttpError(429, "Two capture reads are already active.");
        a.reads++;
        try {
          const [, id, part] = route.split("/");
          if (!a.captures.has(id)) throw new HttpError(404, "Capture not found.");
          const file = await a.store.open(id, part === "metadata" ? "metadata" : "media");
          if (!file) throw new HttpError(404, "Capture not found.");
          try {
            this.#service.current(a);
            res.setHeader("Content-Type", file.mimeType);
            res.setHeader("Content-Length", file.bytes);
            if (file.record.kind === "video" && part !== "metadata")
              res.setHeader("Content-Disposition", `attachment; filename="${path.basename(file.record.path)}"`);
            if (req.method === "HEAD") res.end();
            else await pipeline(file.handle.createReadStream({ start: 0, end: file.bytes - 1, autoClose: false }), res);
          } finally {
            await file.handle.close();
          }
          return;
        } finally {
          a.reads--;
        }
      } else throw new HttpError(404, "Not found.");
      res.setHeader("Content-Type", type);
      res.setHeader("Content-Length", bytes.length);
      res.end(req.method === "HEAD" ? undefined : bytes);
      return;
    }
    if (req.method !== "POST") throw new HttpError(405, "Use GET, HEAD or POST.");
    if (req.headers.origin !== origin) throw new HttpError(403, "POST requires the exact local Origin.");
    if (
      !single(req, "content-type") ||
      req.headers["content-type"] !== "application/json" ||
      req.headers["content-encoding"] !== undefined
    )
      throw new HttpError(415, "Unencoded JSON required.");
    if (route !== "control") throw new HttpError(404, "Not found.");
    const value = controlSchema.parse(await readBody(req));
    this.#service.current(a);
    if (value.sessionId !== a.sessionId || value.generation !== a.generation)
      throw new HttpError(409, "Capture session identity changed.");
    if (value.action === "enable" || value.action === "disable") {
      if (value.durationMs !== undefined || value.selection !== undefined || value.inventoryId !== undefined)
        throw new HttpError(400, "Unexpected settings fields.");
      json(res, 200, await this.#service.setEnabled(value.action === "enable", value.audio ?? false));
      return;
    }
    if (value.tab !== undefined && value.action !== "open_settings")
      throw new HttpError(400, "tab applies only to open_settings.");
    if (value.audio !== undefined) throw new HttpError(400, "Audio permission applies only to Enable device capture.");
    if (
      value.action === "connect"
        ? !value.inventoryId || !value.selection
        : value.inventoryId !== undefined || value.selection !== undefined
    )
      throw new HttpError(400, "Current inventory and selection are required only for connect.");
    if (value.action === "close") {
      if (value.durationMs !== undefined) throw new HttpError(400, "durationMs applies only to recording.");
      const closing = this.#service.shutdown(a);
      void closing.catch(() => {});
      const ready = await a.closeReady;
      if (!res.destroyed)
        json(res, 200, {
          success: !ready.failed,
          ...(ready.failed ? { uncertain: true, error: ready.error } : {}),
          listenerClosurePending: true,
          status: this.#service.status(),
        });
      return;
    }
    json(
      res,
      200,
      await this.#service.control(
        value.action,
        value.durationMs,
        value.inventoryId && value.selection
          ? { inventoryId: value.inventoryId, selection: value.selection }
          : undefined,
        value.tab,
      ),
    );
  }
}
