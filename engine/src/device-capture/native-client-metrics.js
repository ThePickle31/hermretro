/// <reference lib="dom" />
// The capture page's measurement of one connection's frames: unique validated HTTP frames, successful decodes, DOM
// submissions and latest-submission RAF opportunities (not source frames or display scanout), counted in one fixed
// window of 60 seconds on the browser's clock, with bounded timing samples, written on the frame's element.
import { createTimingDiagnostics } from "./native-timing-diagnostics.js";
/** The connection a status describes, as a measurement is keyed: another key is another connection's measurement. */
export function measurementKey(value) {
  return JSON.stringify([
    value.sessionId,
    value.generation,
    value.observation?.sessionId ?? value.latestFrame?.sessionId,
    value.observation?.connection,
    value.observation?.latestFrame?.connectionId ?? value.latestFrame?.connectionId,
    value.observation?.sourceGeneration ?? value.latestFrame?.sourceGeneration,
  ]);
}
const distribution = () => ({
  buckets: Array(60).fill(0),
  intervalsMs: [],
  observedIntervals: 0,
  longestGapMs: null,
});
/** One connection's frame counts and timing, from its first frame request; `onEnd` hears it end, before it is ended. */
export class FrameMeasurement {
  counts = { delivered: 0, decoded: 0, submitted: 0, rafOpportunities: 0, duplicates: 0, errors: 0, stale: 0 };
  firstAtMs = {};
  lastAtMs = {};
  sequences = {};
  unobservedPreviewSequences = null;
  sequenceGapCounterSaturated = false;
  distributions = {
    delivered: distribution(),
    decoded: distribution(),
    submitted: distribution(),
    rafOpportunities: distribution(),
  };
  sequenceBasis;
  latest;
  summary;
  endedAtMs;
  endReason;
  #onEnd;
  /** With `timed`, the timing-V2 diagnostics too, when the page can make them. */
  constructor(state, startedAtMs, timed, onEnd) {
    this.key = measurementKey(state);
    this.serviceSessionId = state.sessionId;
    this.serviceGeneration = state.generation;
    this.nativeSessionId = state.observation?.sessionId ?? state.latestFrame?.sessionId;
    this.connectionId = state.observation?.latestFrame?.connectionId ?? state.latestFrame?.connectionId;
    this.sourceGeneration = state.observation?.sourceGeneration ?? state.latestFrame?.sourceGeneration;
    this.startedAtMs = startedAtMs;
    if (timed)
      try {
        this.diagnostics = createTimingDiagnostics(startedAtMs);
      } catch {
        /* Diagnostic setup must not stop the live view. */
      }
    this.#onEnd = onEnd;
  }
  end(reason, now = performance.now()) {
    if (this.endedAtMs !== undefined) return;
    this.#onEnd(this);
    this.endedAtMs = Math.min(this.startedAtMs + 60000, Math.max(this.startedAtMs, now));
    this.endReason = reason;
  }
  /** Whether the window is still open at `now`: it ends once 60 seconds have passed. */
  open(now = performance.now()) {
    if (now - this.startedAtMs >= 60000) this.end("window-complete", now);
    return this.endedAtMs === undefined;
  }
  count(counter, now = performance.now()) {
    if (!this.open(now)) return false;
    // One fixed window, scalar high-water marks, and bounded timing samples only.
    this.counts[counter] = Math.min(100000, this.counts[counter] + 1);
    if (this.counts[counter] === 100000) this.end("counter-limit", now);
    return true;
  }
  /** Counts `identity` at `stage` once: a frame at or before the stage's newest is not counted again. */
  countUnique(stage, identity, now = performance.now()) {
    const sequence = identity.previewSequence ?? identity.frameId,
      previous = this.sequences[stage];
    if (previous !== undefined && sequence <= previous) return;
    this.sequences[stage] = sequence;
    if (this.count(stage, now)) {
      const samples = this.distributions[stage],
        bucket = Math.min(59, Math.floor(Math.max(0, now - this.startedAtMs) / 1000)),
        last = this.lastAtMs[stage];
      samples.buckets[bucket] = samples.buckets[bucket] + 1;
      if (last !== undefined) {
        const interval = now - last;
        samples.observedIntervals++;
        samples.longestGapMs = Math.max(samples.longestGapMs ?? 0, interval);
        if (samples.intervalsMs.length < 4096) samples.intervalsMs.push(interval);
      }
      this.firstAtMs[stage] ??= now;
      this.lastAtMs[stage] = now;
    }
  }
  #summarize(now) {
    const observedThroughMs = this.endedAtMs ?? now,
      elapsedMs = Math.max(0, observedThroughMs - this.startedAtMs),
      completeSeconds = Math.min(60, Math.floor(elapsedMs / 1000));
    if (
      this.summary &&
      (this.summary.finalized || (this.endedAtMs === undefined && now - this.summary.calculatedAtMs < 1000))
    )
      return this.summary;
    const percentile = (sorted, fraction) => sorted[Math.max(0, Math.ceil(sorted.length * fraction) - 1)] ?? null;
    const stage = (name) => {
      const samples = this.distributions[name],
        rates = samples.buckets.slice(0, completeSeconds).sort((a, b) => a - b),
        intervals = samples.intervalsMs.slice().sort((a, b) => a - b);
      return {
        oneSecondRatesFps: {
          min: rates[0] ?? null,
          mean: rates.length ? rates.reduce((sum, count) => sum + count, 0) / rates.length : null,
          p50: percentile(rates, 0.5),
          p95: percentile(rates, 0.95),
          p99: percentile(rates, 0.99),
          max: rates.at(-1) ?? null,
        },
        ...(completeSeconds < 60
          ? {
              partialSecond: {
                durationMs: elapsedMs - completeSeconds * 1000,
                uniqueCount: samples.buckets[completeSeconds],
              },
            }
          : {}),
        interframe: {
          observedIntervals: samples.observedIntervals,
          retainedIntervals: intervals.length,
          intervalLimitReached: intervals.length === 4096,
          omittedIntervals: samples.observedIntervals - intervals.length,
          p50Ms: percentile(intervals, 0.5),
          p95Ms: percentile(intervals, 0.95),
          p99Ms: percentile(intervals, 0.99),
          longestGapMs: samples.longestGapMs,
        },
      };
    };
    // Sorting is limited to once per second, plus the final window snapshot.
    return (this.summary = {
      calculatedAtMs: now,
      observedThroughMs,
      elapsedMs,
      finalized: this.endedAtMs !== undefined,
      partialWindow: elapsedMs < 60000,
      completeSeconds,
      counterLimitReached: this.endReason === "counter-limit",
      stages: {
        delivered: stage("delivered"),
        decoded: stage("decoded"),
        submitted: stage("submitted"),
        rafOpportunities: stage("rafOpportunities"),
      },
    });
  }
  /** Writes the measurement on `frame`'s data, and its timing diagnostics when it keeps them. */
  publish(frame) {
    const now = performance.now();
    this.open(now);
    const elapsedMs = Math.max(0, (this.endedAtMs ?? now) - this.startedAtMs);
    // Browser elapsed time includes view/control pauses. Native uptime and source
    // PTS stay separate; an RAF callback is not proof that a display showed a frame.
    frame.dataset.captureMetrics = JSON.stringify({
      version: 1,
      clock: "browser-performance-now",
      clockAlignment: "not-aligned-to-native",
      rafMeaning: "callback-opportunity-not-physical-presentation",
      windowLimitMs: 60000,
      counterLimit: 100000,
      intervalLimitPerStage: 4096,
      percentileMethod: "nearest-rank",
      intervalScope: "between-same-connection-unique-events; quantiles use retained intervals",
      sequenceGapScope:
        "encoded preview sequences not observed between delivered frames; includes upstream and view pauses, not source drops; first and last censored",
      unobservedPreviewSequences: this.unobservedPreviewSequences,
      sequenceGapCounterSaturated: this.sequenceGapCounterSaturated,
      serviceSessionId: this.serviceSessionId,
      serviceGeneration: this.serviceGeneration,
      nativeSessionId: this.nativeSessionId,
      connectionId: this.connectionId,
      sourceGeneration: this.sourceGeneration,
      sequenceBasis: this.sequenceBasis,
      startedAtMs: this.startedAtMs,
      endedAtMs: this.endedAtMs,
      endReason: this.endReason,
      elapsedMs,
      counts: this.counts,
      firstAtMs: this.firstAtMs,
      lastAtMs: this.lastAtMs,
      distribution: this.#summarize(now),
    });
    if (this.diagnostics)
      frame.dataset.captureDiagnostics = JSON.stringify({
        ...this.diagnostics.summary(now, this.endedAtMs),
        serviceSessionId: this.serviceSessionId,
        serviceGeneration: this.serviceGeneration,
        nativeSessionId: this.nativeSessionId,
        connectionId: this.connectionId,
        sourceGeneration: this.sourceGeneration,
      });
    else delete frame.dataset.captureDiagnostics;
  }
}
