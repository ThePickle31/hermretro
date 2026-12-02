/// <reference lib="dom" />
// The capture page's stage trace (bounded browser-clock observations of each frame's stages, never image content) and
// the page's record of it: the trace of its current connection, kept and written on the frame's element.
/** Diagnostic only: bounded browser-clock observations, never image content. */
export class BrowserStageTrace {
  key;
  identity;
  buckets = Array(60);
  highWater = {};
  beatAt;
  activity;
  lastPublished = -Infinity;
  lastValidAtMs;
  clockAnomalyCount = 0;
  lastClockAnomaly = null;
  lastEventAtMs = null;
  lastEvent = null;
  lastAtMs = {};
  inFlight = null;
  endedAtMs;
  endReason;
  startedAtMs;
  constructor(key, identity, startedAtMs, activity) {
    this.key = key;
    this.identity = identity;
    const valid = Number.isFinite(startedAtMs) && startedAtMs >= 0 && Number.isSafeInteger(Math.floor(startedAtMs));
    this.startedAtMs = valid ? startedAtMs : 0;
    this.beatAt = this.startedAtMs;
    this.lastValidAtMs = this.startedAtMs;
    this.activity = activity;
    if (!valid)
      this.anomaly(!Number.isFinite(startedAtMs) ? "nonfinite" : startedAtMs < 0 ? "negative" : "unsafe-index");
  }
  anomaly(reason) {
    this.clockAnomalyCount = Math.min(1000000, this.clockAnomalyCount + 1);
    this.lastClockAnomaly = reason;
  }
  validTime(now) {
    if (!Number.isFinite(now)) {
      this.anomaly("nonfinite");
      return false;
    }
    if (now < 0) {
      this.anomaly("negative");
      return false;
    }
    if (now < this.lastValidAtMs) {
      this.anomaly("backward");
      return false;
    }
    if (!Number.isSafeInteger(Math.floor(now)) || !Number.isSafeInteger(Math.floor((now - this.startedAtMs) / 1000))) {
      this.anomaly("unsafe-index");
      return false;
    }
    this.lastValidAtMs = now;
    return true;
  }
  get lastValidTime() {
    return this.lastValidAtMs;
  }
  get isEnded() {
    return this.endedAtMs !== undefined;
  }
  index(now) {
    return Math.max(0, Math.floor((now - this.startedAtMs) / 1000));
  }
  bucket(index) {
    const slot = index % 60;
    let value = this.buckets[slot];
    if (!value || value.index !== index) {
      value = {
        index,
        activeObservedMs: 0,
        pausedObservedMs: 0,
        hiddenObservedMs: 0,
        controlObservedMs: 0,
        unavailableObservedMs: 0,
        events: {},
        stages: {},
      };
      this.buckets[slot] = value;
    }
    return value;
  }
  // A delayed event loop is unknown coverage, not proof of a quiet interval.
  heartbeat(now, activity) {
    if (this.endedAtMs !== undefined || !this.validTime(now)) return;
    if (now - this.beatAt <= 500) {
      let at = this.beatAt;
      while (at < now) {
        // A second's boundary can divide back to just under it: `at` is then the start of the next second.
        const read = this.index(at),
          index = this.startedAtMs + (read + 1) * 1000 > at ? read : read + 1,
          end = Math.min(now, this.startedAtMs + (index + 1) * 1000);
        if (!(end > at)) {
          this.anomaly("unsafe-index");
          break;
        }
        const bucket = this.bucket(index),
          delta = end - at;
        if (this.activity === "active") bucket.activeObservedMs += delta;
        else {
          bucket.pausedObservedMs += delta;
          if (this.activity === "hidden") bucket.hiddenObservedMs += delta;
          else if (this.activity === "control") bucket.controlObservedMs += delta;
          else bucket.unavailableObservedMs += delta;
        }
        at = end;
      }
    }
    this.beatAt = now;
    this.activity = activity;
  }
  event(name, now) {
    if (this.endedAtMs !== undefined || !this.validTime(now)) return;
    const b = this.bucket(this.index(now));
    b.events[name] = Math.min(1000000, (b.events[name] ?? 0) + 1);
    this.lastEvent = name;
    this.lastEventAtMs = now;
    this.lastAtMs[name] = now;
  }
  stage(name, identity, now, duration) {
    if (this.endedAtMs !== undefined || !this.validTime(now)) return false;
    const sequence = identity.previewSequence ?? identity.frameId,
      previous = this.highWater[name];
    if (previous !== undefined && sequence <= previous) return false;
    this.highWater[name] = sequence;
    const b = this.bucket(this.index(now)),
      frame = {
        frameId: identity.frameId,
        ...(identity.previewSequence === undefined ? {} : { previewSequence: identity.previewSequence }),
      };
    const validDuration = duration !== undefined && Number.isFinite(duration) && duration >= 0 ? duration : null;
    const existing = b.stages[name];
    if (existing) {
      existing.count = Math.min(1000000, existing.count + 1);
      existing.last = frame;
      existing.lastAtMs = now;
      if (validDuration !== null) existing.maxDurationMs = Math.max(existing.maxDurationMs ?? 0, validDuration);
    } else b.stages[name] = { count: 1, first: frame, last: frame, lastAtMs: now, maxDurationMs: validDuration };
    this.lastEvent = name;
    this.lastEventAtMs = now;
    this.lastAtMs[name] = now;
    return true;
  }
  anchor(identity, service, browser, nativeTiming) {
    if (this.endedAtMs !== undefined || !this.validTime(browser)) return;
    const b = this.bucket(this.index(browser)),
      correlatable = this.identity.connectionId !== null || this.identity.sourceGeneration !== null,
      anchor = {
        frameId: identity.frameId,
        ...(identity.previewSequence === undefined ? {} : { previewSequence: identity.previewSequence }),
        serviceCachePublishedAtMs:
          correlatable && service !== null && Number.isFinite(service) && service >= 0 ? service : null,
        browserSubmittedAtMs: browser,
        nativeTiming,
      };
    if (b.anchors) b.anchors.last = anchor;
    else b.anchors = { first: anchor, last: anchor };
  }
  phase(value, now) {
    if (this.endedAtMs !== undefined || !this.validTime(now)) return;
    this.inFlight = value ? { phase: value, startedAtMs: now } : null;
  }
  end(reason, now) {
    if (this.endedAtMs !== undefined) return;
    this.endedAtMs = this.validTime(now) ? now : this.lastValidAtMs;
    this.endReason = reason;
  }
  snapshot(now, force = false, previousPublication = -Infinity) {
    if (!this.validTime(now)) now = this.lastValidAtMs;
    if (!force && now - Math.max(this.lastPublished, previousPublication) < 1000) return;
    this.lastPublished = now;
    const through = this.endedAtMs ?? now,
      index = this.index(through),
      first = Math.max(0, index - 59),
      rows = [];
    for (let i = first; i <= index; i++) {
      const found = this.buckets[i % 60],
        bucket = found?.index === i ? found : undefined,
        durationMs = Math.max(0, Math.min(1000, through - (this.startedAtMs + i * 1000))),
        activeObservedMs = Math.min(durationMs, bucket?.activeObservedMs ?? 0),
        pausedObservedMs = Math.min(durationMs - activeObservedMs, bucket?.pausedObservedMs ?? 0);
      rows.push({
        index: i,
        startOffsetMs: i * 1000,
        durationMs,
        partial: durationMs < 1000,
        coverage: {
          activeObservedMs,
          pausedObservedMs,
          hiddenObservedMs: bucket?.hiddenObservedMs ?? 0,
          controlObservedMs: bucket?.controlObservedMs ?? 0,
          unavailableObservedMs: bucket?.unavailableObservedMs ?? 0,
          unknownMs: Math.max(0, durationMs - activeObservedMs - pausedObservedMs),
        },
        events: bucket ? { ...bucket.events } : null,
        stages: bucket ? { ...bucket.stages } : null,
        ...(bucket?.anchors
          ? { anchors: { first: { ...bucket.anchors.first }, last: { ...bucket.anchors.last } } }
          : {}),
      });
    }
    const connectionContinuity =
      this.identity.connectionId !== null
        ? this.identity.sourceGeneration !== null
          ? "connection-id-and-source-generation"
          : "connection-id"
        : this.identity.sourceGeneration !== null
          ? "source-generation"
          : "unverified";
    const result = {
      version: 1,
      scope:
        "observed browser events; unknown coverage and paused intervals are not source inactivity; RAF is an opportunity, not scanout",
      clock: "browser-performance-now",
      coverageMethod:
        "inferred between render heartbeats at most 500ms apart; longer gaps are unknown, not proof of inactivity",
      eventCounting: "classifications may overlap and are not exclusive request outcomes",
      retentionScope: "up to 60 one-second buckets including the current partial bucket",
      clockAnomalyCount: this.clockAnomalyCount,
      lastClockAnomaly: this.lastClockAnomaly,
      anchorClock:
        "service-performance-now; native system-uptime; same response only, clocks not aligned; legacy continuity may be unverified",
      connectionContinuity,
      durationAttribution:
        "maxima belong to the bucket where the stage completed, including operations started earlier",
      durationScope: {
        delivered: "fetch start to body; includes service wait",
        decoded: "decode start to accepted decode",
        submitted: "accepted decode to DOM submission",
        rafOpportunities: "submission to RAF callback",
      },
      ...this.identity,
      startedAtMs: this.startedAtMs,
      observedThroughMs: through,
      endedAtMs: this.endedAtMs ?? null,
      endReason: this.endReason ?? null,
      activity: this.activity,
      inFlight: this.inFlight,
      lastEvent: this.lastEvent,
      lastEventAtMs: this.lastEventAtMs,
      lastAtMs: { ...this.lastAtMs },
      windowSeconds: 60,
      evictedBuckets: first,
      serializationOmittedBuckets: 0,
      buckets: rows,
    };
    let json = JSON.stringify(result);
    while (json.length > 65536 && result.buckets.length > 1) {
      result.buckets.shift();
      result.serializationOmittedBuckets++;
      json = JSON.stringify(result);
    }
    return json;
  }
}
// The service cache may be empty without changing the native connection. Its
// native observation, not the cached frame, is the continuity authority.
function traceKey(value) {
  return JSON.stringify([
    value.sessionId,
    value.generation,
    value.observation?.sessionId,
    value.observation?.connection,
    value.observation?.latestFrame?.connectionId ?? null,
    value.observation?.sourceGeneration ?? null,
  ]);
}
/**
 * The page's stage trace of its current connection, while the session has tracing on, written on `frame`'s data: the
 * connection's, and the one before it once a new one starts. `activity()` says what the view is doing now.
 */
export class StageTraceRecorder {
  /** The current connection's trace, if any. */
  trace;
  #publishedAt = -Infinity;
  #frame;
  #activity;
  constructor(frame, activity) {
    this.#frame = frame;
    this.#activity = activity;
  }
  /** Runs `work` on `trace` while it is still the current one; a diagnostic failure never reaches the feed. */
  with(trace, work) {
    if (!trace || trace !== this.trace) return;
    try {
      work(trace);
    } catch {
      /* Diagnostic failures cannot interrupt the feed. */
    }
  }
  note(event) {
    if (!this.trace) return;
    this.with(this.trace, (value) => value.event(event, performance.now()));
  }
  /** Ends the current trace for `reason` and writes it: as the connection before the current one with `previous`. */
  finish(reason, previous = false) {
    if (!this.trace) return;
    this.with(this.trace, (value) => {
      const now = performance.now();
      value.heartbeat(now, this.#activity());
      value.end(reason, now);
      const json = value.snapshot(value.lastValidTime, true);
      if (json !== undefined) {
        if (previous) this.#frame.dataset.captureStageTraceEnded = json;
        else this.#frame.dataset.captureStageTrace = json;
        this.#publishedAt = value.lastValidTime;
      }
    });
  }
  /** Follows the session's status `state`: a trace ends with its connection, and a new connection starts one. */
  follow(state, disposed) {
    const frame = this.#frame;
    try {
      if (state.diagnosticTraceEnabled !== true) {
        this.trace = undefined;
        delete frame.dataset.captureStageTrace;
        delete frame.dataset.captureStageTraceEnded;
        return;
      }
      const key = traceKey(state),
        connected =
          state.active &&
          state.enabled &&
          !state.revoked &&
          !state.closing &&
          state.observation?.connection === "connected" &&
          !!state.observation.latestFrame;
      if (this.trace && (!connected || this.trace.key !== key || (this.trace.isEnded && connected))) {
        if (!this.trace.isEnded || connected) this.finish("connection-change", connected);
        if (connected) {
          this.trace = undefined;
          delete frame.dataset.captureStageTrace;
        }
      }
      if (!connected || this.trace || disposed) return;
      const uuid = (value) =>
        typeof value === "string" && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(value) ? value : null;
      const number = (value) => (typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : null);
      this.trace = new BrowserStageTrace(
        key,
        {
          serviceSessionId: uuid(state.sessionId),
          serviceGeneration: number(state.generation),
          nativeSessionId: uuid(state.observation?.sessionId),
          connectionId: uuid(state.observation?.latestFrame?.connectionId),
          sourceGeneration: number(state.observation?.sourceGeneration),
        },
        performance.now(),
        this.#activity(),
      );
    } catch {
      /* Do not make diagnostics a prerequisite for display. */
    }
  }
  /** Writes the current trace, at most once a second. */
  publish() {
    if (!this.trace) return;
    this.with(this.trace, (value) => {
      value.heartbeat(performance.now(), this.#activity());
      const now = value.lastValidTime,
        json = value.snapshot(now, false, this.#publishedAt);
      if (json !== undefined) {
        this.#frame.dataset.captureStageTrace = json;
        this.#publishedAt = now;
      }
    });
  }
}
