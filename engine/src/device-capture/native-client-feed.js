/// <reference lib="dom" />
// The capture page's live view of the device: the session's newest frame, requested one at a time (each request
// waiting, in the session, for a frame newer than the one shown), checked, decoded and shown, and each frame's
// measurement and stage trace. A frame is read only while the page may read one (its host says when), and a frame
// request the session cannot answer has the page refresh its status.
import { FrameMeasurement, measurementKey } from "./native-client-metrics.js";
import { answerEvent, frameIdentity, nativeTiming, timedAnswer } from "./native-client-frame.js";
/** What a status says of the frame it lets the page show: a change makes the frame shown another's. */
export function frameStateIdentity(value) {
  return JSON.stringify([
    value.active,
    value.sessionId,
    value.generation,
    value.enabled,
    value.busy,
    value.revoked,
    value.closing,
    value.observation?.sessionId,
    value.observation?.connection,
    value.observation?.selection?.videoDeviceId,
    value.observation?.latestFrame?.connectionId ?? value.latestFrame?.connectionId,
    value.observation?.sourceGeneration ?? value.latestFrame?.sourceGeneration,
    !!value.latestFrame,
    value.frameIdentityFailure?.code,
  ]);
}
/**
 * The live view on `frame` (an image element), its frames from the session's view at `base`, its stage traces kept by
 * `traces`, and with `timed` the timing-V2 diagnostics too. `host` is the page: `state()` its session's status,
 * `readable()` whether it may read a frame now, `recovering()` and `recover()` its status refresh after a frame request
 * the session could not answer, `reportable()` whether a frame's failure is shown now and `refused(error)` to show it,
 * and `shown()` that a frame was shown.
 */
export class FrameFeed {
  /** Raised whenever the frame shown, and any request for the next one, stop being current. */
  generation = 0;
  /** Why the last frame was refused, until one is shown. */
  error = "";
  /** The current connection's measurement, once a frame has been requested for it. */
  measurement;
  #frame;
  #base;
  #traces;
  #timed;
  #host;
  #polling = false;
  #fallback = false;
  #timer;
  #controller;
  #last;
  #url;
  #raf;
  #rafFrame;
  #requests = 0;
  constructor(frame, base, traces, timed, host) {
    this.#frame = frame;
    this.#base = base;
    this.#traces = traces;
    this.#timed = timed;
    this.#host = host;
  }
  /**
   * The session's status changing from `previous` to `next`: another frame identity clears the frame shown, and another
   * connection ends its measurement.
   */
  statusChanged(previous, next) {
    if (frameStateIdentity(next) !== frameStateIdentity(previous)) this.invalidate(true);
    if (this.measurement && this.measurement.key !== measurementKey(next)) this.measurement.end("connection-change");
  }
  /** Hides and forgets the frame shown while the page is not connected. */
  disconnected() {
    this.#frame.hidden = true;
    this.#last = undefined;
    this.error = "";
    if (this.#url) {
      URL.revokeObjectURL(this.#url);
      this.#url = undefined;
      this.#frame.removeAttribute("src");
    }
  }
  publish() {
    this.measurement?.publish(this.#frame);
  }
  /** Ends the measurement for `reason` (the page going away) and writes it. */
  end(reason) {
    this.measurement?.end(reason);
    this.publish();
  }
  #measure() {
    const state = this.#host.state();
    if (!this.measurement || this.measurement.key !== measurementKey(state))
      this.measurement = new FrameMeasurement(state, performance.now(), this.#timed, (value) => {
        if (this.#rafFrame?.measurement === value && this.#rafFrame.clockSample) {
          value.diagnostics?.missRaf();
          this.#rafFrame.clockSample = undefined;
        }
      });
    return this.measurement;
  }
  #observeRaf(value, identity, generation, submittedAt, trace, clockSample) {
    if (!value.open() && (!trace || trace !== this.#traces.trace)) {
      if (clockSample) value.diagnostics?.missRaf();
      return;
    }
    if (this.#rafFrame?.clockSample) this.#rafFrame.measurement.diagnostics?.missRaf();
    this.#rafFrame = { measurement: value, identity, generation, submittedAt, trace, clockSample };
    if (this.#raf !== undefined) return;
    this.#raf = requestAnimationFrame(() => {
      this.#raf = undefined;
      const pending = this.#rafFrame;
      this.#rafFrame = undefined;
      if (pending && pending.generation === this.generation && this.#host.readable()) {
        const now = performance.now();
        if (pending.measurement.open()) {
          pending.measurement.countUnique("rafOpportunities", pending.identity);
          if (pending.clockSample) pending.measurement.diagnostics?.observeRaf(pending.clockSample, now, Date.now());
          this.publish();
        } else if (pending.clockSample) pending.measurement.diagnostics?.missRaf();
        if (pending.trace)
          this.#traces.with(pending.trace, (trace) =>
            trace.stage("rafOpportunities", pending.identity, now, now - pending.submittedAt),
          );
      } else if (pending?.clockSample) pending.measurement.diagnostics?.missRaf();
    });
  }
  invalidate(clear) {
    this.generation++;
    this.#fallback = false;
    clearTimeout(this.#timer);
    this.#timer = undefined;
    this.#controller?.abort();
    if (this.#raf !== undefined) cancelAnimationFrame(this.#raf);
    this.#raf = undefined;
    if (this.#rafFrame?.clockSample) this.#rafFrame.measurement.diagnostics?.missRaf();
    this.#rafFrame = undefined;
    this.#last = undefined;
    if (clear) {
      this.#frame.hidden = true;
      if (this.#url) URL.revokeObjectURL(this.#url);
      this.#url = undefined;
      this.#frame.removeAttribute("src");
      for (const name of [
        "nativeSessionId",
        "frameId",
        "frameSha256",
        "sourcePts",
        "transferMs",
        "transferScope",
        "serviceWaitMs",
        "decodeMs",
        "connectionId",
        "previewSequence",
        "sourceGeneration",
        "callbackToPublishMs",
      ])
        delete this.#frame.dataset[name];
    }
    this.publish();
  }
  schedule(delay = 0) {
    if (this.#timer !== undefined || this.#polling || this.#host.recovering() || !this.#host.readable()) return;
    this.#timer = setTimeout(() => {
      this.#timer = undefined;
      void this.#poll();
    }, delay);
  }
  async #poll() {
    if (this.#polling || !this.#host.readable()) return;
    this.#polling = true;
    const generation = this.generation,
      controller = new AbortController(),
      metrics = this.#measure(),
      trace = this.#traces.trace;
    this.#controller = controller;
    this.publish();
    let next,
      image,
      failed = false,
      noChange = false,
      capacity = false,
      settled = false,
      handled = false,
      stale = false,
      errorCounted = false,
      timedOut = false,
      timedResponse = false,
      timeout;
    const clockAttempted = !!metrics.diagnostics && metrics.open() && this.#requests++ % 10 === 0;
    if (clockAttempted) metrics.diagnostics?.noteTimedRequest();
    const countStale = () => {
      if (!stale) {
        stale = true;
        metrics.count("stale");
        if (trace) this.#traces.with(trace, (value) => value.event("stale", performance.now()));
      }
    };
    const countError = () => {
      if (!errorCounted) {
        errorCounted = true;
        metrics.count("errors");
        if (trace) this.#traces.with(trace, (value) => value.event("error", performance.now()));
      }
    };
    controller.signal.addEventListener(
      "abort",
      () => {
        if (!timedOut) countStale();
        image?.removeAttribute("src");
        if (next) {
          URL.revokeObjectURL(next);
          next = undefined;
        }
      },
      { once: true },
    );
    const current = () => {
      const valid = generation === this.generation && !controller.signal.aborted && this.#host.readable();
      if (!valid && !timedOut) countStale();
      return valid;
    };
    const work = (async () => {
      const wallStartedAt = Date.now(),
        fetchStarted = performance.now();
      if (trace)
        this.#traces.with(trace, (value) => {
          value.event("request", fetchStarted);
          value.phase("fetch", fetchStarted);
        });
      // Only advance the cursor after a frame was actually submitted. A failed
      // decode must be able to retry the same verified frame on the next request.
      const fallback = this.#fallback;
      this.#fallback = false;
      const after = !fallback &&
        this.#last && {
          nativeSessionId: this.#last.nativeSessionId,
          frameId: this.#last.frameId,
          sha256: this.#last.sha256,
          connectionId: this.#last.connectionId,
          sourceGeneration: this.#last.sourceGeneration,
          previewSequence: this.#last.previewSequence,
        };
      const route = fallback
        ? clockAttempted
          ? "live-frame-timed"
          : "live-frame"
        : clockAttempted
          ? "live-frame-next-timed"
          : "live-frame-next";
      const response = await fetch(new URL(route, this.#base), {
        credentials: "omit",
        cache: "no-store",
        signal: controller.signal,
        ...(after ? { headers: { "X-Chromatic-After-Identity": JSON.stringify(after) } } : {}),
      });
      const headersAt = performance.now();
      if (trace) this.#traces.with(trace, (value) => value.event(answerEvent(response.status), headersAt));
      if (clockAttempted && metrics.open(headersAt)) {
        timedResponse = true;
        const sample = timedAnswer(response);
        metrics.diagnostics?.noteTimedResponse(sample.hasClock, sample.reason);
      }
      if (!current()) return;
      if (response.status === 204) {
        noChange = true;
        return;
      }
      if (response.status === 409) {
        if (!this.#host.recovering()) {
          this.invalidate(true);
          this.#host.recover();
        }
        failed = true;
        return;
      }
      if (response.status === 429) {
        capacity = true;
        this.#fallback = true;
        return;
      }
      if (response.status === 404) {
        countError();
        if (!this.#host.recovering()) {
          this.invalidate(true);
          this.#host.recover();
        }
        failed = true;
        return;
      }
      if (!response.ok) throw new Error("The native preview frame could not be read.");
      const state = this.#host.state(),
        identity = frameIdentity(response),
        expectedNative = state.observation?.sessionId ?? state.latestFrame?.sessionId,
        expectedConnection = state.observation?.latestFrame?.connectionId ?? state.latestFrame?.connectionId,
        expectedSource = state.observation?.sourceGeneration ?? state.latestFrame?.sourceGeneration;
      if (
        !expectedNative ||
        identity.nativeSessionId !== expectedNative ||
        (expectedConnection !== undefined && identity.connectionId !== expectedConnection) ||
        (expectedSource !== undefined && identity.sourceGeneration !== expectedSource)
      )
        throw new Error("The native preview frame belongs to a different connection.");
      const blob = await response.blob();
      const bodyAt = performance.now();
      if (!current()) return;
      if (!blob.size || blob.size > 1024 * 1024 || blob.type !== "image/jpeg")
        throw new Error("The native preview frame was invalid.");
      const length = response.headers.get("Content-Length");
      if (length !== null && Number(length) !== blob.size) throw new Error("The native preview frame was incomplete.");
      const basis = identity.previewSequence === undefined ? "source-frame-id" : "preview-sequence",
        incoming = identity.previewSequence ?? identity.frameId;
      if (metrics.sequenceBasis && metrics.sequenceBasis !== basis)
        throw new Error("The native preview sequence basis changed within its connection.");
      metrics.sequenceBasis = basis;
      const previous = metrics.latest?.previewSequence ?? metrics.latest?.frameId;
      if (previous !== undefined && incoming < previous) {
        countStale();
        return;
      }
      if (previous === incoming) {
        if (metrics.latest.sha256 !== identity.sha256)
          throw new Error("The native preview frame identity changed its bytes.");
        metrics.count("duplicates");
      } else {
        if (basis === "preview-sequence" && metrics.open()) {
          const gaps =
            (metrics.unobservedPreviewSequences ?? 0) + (previous === undefined ? 0 : incoming - previous - 1);
          metrics.unobservedPreviewSequences = Math.min(100000, gaps);
          if (gaps >= 100000) metrics.sequenceGapCounterSaturated = true;
        }
        metrics.latest = identity;
        metrics.countUnique("delivered", identity);
        if (trace)
          this.#traces.with(trace, (value) => value.stage("delivered", identity, bodyAt, bodyAt - fetchStarted));
      }
      this.publish();
      if (this.#last && (this.#last.previewSequence ?? this.#last.frameId) === incoming) return;
      const transferMs = bodyAt - fetchStarted;
      next = URL.createObjectURL(blob);
      image = new Image();
      image.src = next;
      const decodeStarted = performance.now();
      if (trace) this.#traces.with(trace, (value) => value.phase("decode", decodeStarted));
      await image.decode();
      const decodedAt = performance.now();
      if (image.naturalWidth !== identity.width || image.naturalHeight !== identity.height)
        throw new Error("The native preview decoded dimensions did not match.");
      metrics.countUnique("decoded", identity);
      if (!current()) return;
      if (trace)
        this.#traces.with(trace, (value) => value.stage("decoded", identity, decodedAt, decodedAt - decodeStarted));
      const old = this.#url;
      this.#frame.src = next;
      const submittedAt = performance.now();
      this.#frame.hidden = false;
      this.#url = next;
      next = undefined;
      this.#last = identity;
      this.error = "";
      this.#describe(identity, transferMs, performance.now() - decodeStarted);
      const previousSubmission = metrics.sequences.submitted;
      metrics.countUnique("submitted", identity);
      if (trace)
        this.#traces.with(trace, (value) => {
          if (!value.stage("submitted", identity, submittedAt, submittedAt - decodedAt)) return;
          const raw = response.headers.get("X-Chromatic-Cache-Published-At-Ms"),
            service = raw !== null && raw.trim() ? Number(raw) : null;
          value.anchor(identity, service, submittedAt, nativeTiming(identity));
        });
      let clockSample;
      if (
        metrics.diagnostics &&
        metrics.open(submittedAt) &&
        (previousSubmission === undefined || incoming > previousSubmission)
      ) {
        const rawClock = response.headers.get("X-Chromatic-Clock-Sample-Ms"),
          clock = rawClock === null || !rawClock.trim() ? undefined : Number(rawClock);
        try {
          clockSample = metrics.diagnostics.observe(image, {
            startedAt: fetchStarted,
            headersAt,
            bodyAt,
            decodeStartedAt: decodeStarted,
            decodedAt,
            submittedAt,
            wallStartedAt,
            wallSubmittedAt: Date.now(),
            clockSampleMs: clockAttempted && Number.isFinite(clock) ? clock : undefined,
            readMs: identity.readMs,
            waitMs: identity.waitMs,
            callbackMs: identity.callbackMs,
            previewQueuedMs: identity.previewQueuedMs,
            encodeStartedMs: identity.encodeStartedMs,
            encodeFinishedMs: identity.encodeFinishedMs,
            hashFinishedMs: identity.hashFinishedMs,
            fileWrittenMs: identity.fileWrittenMs,
            publishedMs: identity.publishedMs,
            clockAttempted,
          });
        } catch {
          /* Diagnostics cannot interrupt capture or cleanup. */
        }
      }
      this.#observeRaf(metrics, identity, generation, submittedAt, trace, clockSample);
      this.#host.shown();
      if (old) URL.revokeObjectURL(old);
    })();
    const finish = () => {
      clearTimeout(timeout);
      if (clockAttempted && !timedResponse && metrics.open()) metrics.diagnostics?.noteTimedNoResponse();
      if (next) URL.revokeObjectURL(next);
      if (this.#controller === controller) this.#controller = undefined;
      this.#polling = false;
      if (trace) this.#traces.with(trace, (value) => value.phase(null, performance.now()));
      this.publish();
      this.schedule(failed ? 500 : capacity ? 100 : noChange ? 25 : 0);
    };
    // A timed-out decoder may settle later. Keep the single in-flight latch until
    // it does, so a stuck decoder cannot accumulate replacement requests.
    void work.then(
      () => {
        settled = true;
        if (handled) finish();
      },
      () => {
        settled = true;
        if (handled) finish();
      },
    );
    try {
      await Promise.race([
        work,
        new Promise((_, reject) => {
          timeout = setTimeout(() => {
            timedOut = true;
            countError();
            if (trace) this.#traces.with(trace, (value) => value.event("timeout", performance.now()));
            controller.abort();
            image?.removeAttribute("src");
            reject(new Error("The native preview frame timed out."));
          }, 5000);
        }),
      ]);
    } catch (error) {
      failed = true;
      if (generation === this.generation) {
        countError();
        if (this.#host.reportable()) {
          this.error = error instanceof Error ? error.message : String(error);
          this.#host.refused(error);
        }
      } else countStale();
    } finally {
      handled = true;
      if (settled) finish();
    }
  }
  // The frame's identity and timing, written on its element.
  #describe(identity, transferMs, decodeMs) {
    const data = this.#frame.dataset;
    data.nativeSessionId = identity.nativeSessionId;
    data.frameId = String(identity.frameId);
    data.frameSha256 = identity.sha256;
    data.sourcePts = String(identity.sourcePTS);
    data.transferMs = String(transferMs);
    data.transferScope =
      identity.waitMs === undefined ? "fetch-to-body-immediate-request" : "fetch-to-body-includes-service-wait";
    if (identity.waitMs === undefined) delete data.serviceWaitMs;
    else data.serviceWaitMs = String(identity.waitMs);
    data.decodeMs = String(decodeMs);
    for (const name of ["connectionId", "previewSequence", "sourceGeneration", "callbackToPublishMs"]) {
      if (identity[name] === undefined) delete data[name];
      else data[name] = String(identity[name]);
    }
  }
}
