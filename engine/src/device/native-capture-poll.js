// One poll of a capture session: the helper's status read (or, once capture was turned off, its disconnect) and, when
// the status shows a newer frame, that frame read, checked against the status and published as the session's latest.
// The preview cache's metrics and the diagnostic trace follow each step.
import { NativeHelperError } from "../device-capture/native-helper.js";
import { NativeCacheMetrics } from "../device-capture/native-cache-metrics.js";
import { nativeStatusSchema } from "../device-capture/native-protocol.js";
import { frameMatchesStatus, readImage, wakeFrameWaiters } from "./native-capture-frames.js";
import { traced } from "./native-capture-trace.js";
/**
 * Session `a`'s poll: `observe(status, now, observedVia, sample)` gives the trace a status, and `current()` says the
 * session is still the service's, for the selected project.
 */
export async function readStatusAndFrame(a, { observe, current }) {
  const cycleStarted = performance.now();
  let metrics;
  try {
    const statusStarted = performance.now(),
      statusTrace = a.stageTrace,
      readingStatus = !a.revokePending;
    if (a.diagnosticTraceEnabled && readingStatus) traced(a, () => statusTrace?.begin("status", statusStarted));
    try {
      if (a.revokePending) {
        a.observation = nativeStatusSchema.parse(await a.helper.request("disconnect"));
        a.revokePending = false;
      } else a.observation = nativeStatusSchema.parse(await a.helper.request("status"));
    } catch (error) {
      if (a.diagnosticTraceEnabled && readingStatus)
        traced(a, () => statusTrace?.finish("status", false, performance.now()));
      throw error;
    }
    const statusFinished = performance.now();
    if (a.diagnosticTraceEnabled && readingStatus) traced(a, () => statusTrace?.finish("status", true, statusFinished));
    if (a.diagnosticTraceEnabled) observe(a.observation, statusFinished);
    if (a.observation.lastError) a.error = a.observation.lastError.message;
    if (a.observation.connection !== "connected" || !a.enabled) {
      a.cacheMetrics?.end(
        !a.enabled
          ? "capture-disabled"
          : a.observation.connection === "disconnected"
            ? "disconnected"
            : a.observation.connection === "failed"
              ? "failed"
              : "control-transition",
        statusFinished,
      );
      a.latest = undefined;
      wakeFrameWaiters(a);
    } else if (!a.observation.latestFrame) {
      a.latest = undefined;
      wakeFrameWaiters(a);
    } else if (!a.frameReleaseFailure) {
      if (a.latest && !frameMatchesStatus(a.observation, a.latest.metadata)) {
        a.latest = undefined;
        wakeFrameWaiters(a);
      }
      if (!a.cacheMetrics || !a.cacheMetrics.matchesStatus(a.observation) || a.cacheMetrics.restartable()) {
        a.cacheMetrics?.end("connection-change", statusFinished);
        a.cacheMetrics = NativeCacheMetrics.forStatus(a.observation, statusFinished);
      }
      metrics = a.cacheMetrics;
      metrics?.sample("status", statusFinished - statusStarted, statusFinished);
      if (
        a.observation.latestFrame.frameId !== a.latest?.metadata.frameId ||
        a.observation.latestFrame.connectionId !== a.latest?.metadata.connectionId
      ) {
        const selectedStatus = a.observation,
          acquisitionStarted = performance.now(),
          acquisitionTrace = a.stageTrace;
        metrics?.attempted(acquisitionStarted);
        if (a.diagnosticTraceEnabled) traced(a, () => acquisitionTrace?.begin("acquisition", acquisitionStarted));
        let frame;
        try {
          frame = await readImage(a, "live_frame");
        } catch (error) {
          const failedAt = performance.now();
          if (a.diagnosticTraceEnabled) traced(a, () => acquisitionTrace?.finish("acquisition", false, failedAt));
          metrics?.failed(failedAt);
          if (a.frameReleaseFailure) {
            metrics?.end("failed", failedAt);
            if (a.diagnosticTraceEnabled) traced(a, () => acquisitionTrace?.end("failed", failedAt));
          }
          throw error;
        }
        const completed = performance.now();
        if (a.diagnosticTraceEnabled)
          traced(a, () => acquisitionTrace?.finish("acquisition", true, completed, frame.readDurationMs));
        metrics?.sample("acquisition", completed - acquisitionStarted, completed);
        metrics?.sample("fileRead", frame.readDurationMs, completed);
        metrics?.validated(frame.metadata, completed);
        if (!a.revoked && !a.closing && a.enabled && current()) {
          if (frameMatchesStatus(selectedStatus, frame.metadata) && frameMatchesStatus(a.observation, frame.metadata)) {
            a.frameIdentityFailure = undefined;
            const publishedAt = a.diagnosticTraceEnabled ? performance.now() : completed;
            if (a.diagnosticTraceEnabled && Number.isFinite(publishedAt) && publishedAt >= 0)
              frame.cachePublishedAtMs = publishedAt;
            a.latest = frame;
            if (a.diagnosticTraceEnabled) traced(a, () => acquisitionTrace?.publish(frame.metadata, publishedAt));
            metrics?.published(frame.metadata, completed);
            wakeFrameWaiters(a);
          } else {
            if (a.diagnosticTraceEnabled) traced(a, () => acquisitionTrace?.mismatch(completed));
            metrics?.identityMismatch(completed);
            a.frameIdentityFailure = {
              code: "FRAME_IDENTITY_MISMATCH",
              message: "The native frame identity did not match connected status; the frame was not published.",
            };
            if (a.latest && !frameMatchesStatus(a.observation, a.latest.metadata)) a.latest = undefined;
            wakeFrameWaiters(a);
          }
        }
      }
    }
  } catch (error) {
    if (!a.revoked && !(error instanceof NativeHelperError && error.code === "NO_VIDEO_FRAME"))
      a.error = error instanceof Error ? error.message : String(error);
  } finally {
    const now = performance.now();
    metrics?.sample("poll", now - cycleStarted, now);
    a.working = false;
    a.passive = undefined;
    if (a.diagnosticTraceEnabled) {
      const pending = a.tracePendingObservation;
      a.tracePendingObservation = undefined;
      a.traceAwaitingPassive = false;
      if (pending) observe(pending.status, now, pending.observedVia, false);
    }
  }
}
