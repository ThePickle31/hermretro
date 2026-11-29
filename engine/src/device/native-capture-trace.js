// A capture session's diagnostic trace, when the session was opened with one: each status observed is sampled into the
// trace of its connection, a new trace begun when the connection changes (once any poll in flight has ended), and an
// instrumentation failure turns the trace off rather than the session.
import { ServiceStageTrace } from "../device-capture/service-stage-trace.js";
/** Runs `fn` on session `a`'s trace, if it has one that has not failed; a failure in it fails only the trace. */
export function traced(a, fn) {
  if (!a.diagnosticTraceEnabled || a.traceFailed) return;
  try {
    fn();
  } catch {
    a.traceFailed = true;
  }
}
/**
 * Session `a`'s trace observes `status` (seen `observedVia`): it is sampled (unless `sample` is false) into the trace
 * of its connection, or that trace ends and the next begins, once any poll in flight has ended.
 */
export function observeTrace(a, status, now, observedVia = "status-response", sample = true) {
  if (!a.diagnosticTraceEnabled || a.traceFailed || a.closing || a.revoked) return;
  traced(a, () => {
    // The helper parses stdout in sequence, but promise continuations can
    // run after a newer event from the same stdout chunk. This watermark is
    // trace-only; it does not change the capture service's observation.
    const watermark = a.traceWatermark;
    if (watermark?.sessionId === status.sessionId && status.stateSequence < watermark.stateSequence) return;
    a.traceWatermark = { sessionId: status.sessionId, stateSequence: status.stateSequence };
    const remember = () => {
      const previous = a.tracePendingObservation?.status;
      if (!previous || previous.sessionId !== status.sessionId || status.stateSequence >= previous.stateSequence)
        a.tracePendingObservation = { status, observedVia };
    };
    if (a.traceAwaitingPassive) {
      remember();
      return;
    }
    const end = (reason) => {
      const old = a.stageTrace;
      if (old && !old.ended && a.passive) {
        a.traceAwaitingPassive = true;
        a.traceTransitionPending = true;
        remember();
      }
      old?.end(reason, now);
    };
    if (!a.enabled || status.connection !== "connected") {
      end(
        !a.enabled
          ? "capture-disabled"
          : status.connection === "disconnected"
            ? "disconnected"
            : status.connection === "failed"
              ? "failed"
              : "control-transition",
      );
      return;
    }
    // Without frame identity a connected status cannot establish continuity
    // with the previous connection. Preserve its trace but do not mix it
    // with events from an unidentifiable connection.
    if (!status.latestFrame) {
      end("identity-unavailable");
      return;
    }
    if (!a.stageTrace || a.stageTrace.ended || !a.stageTrace.matches(status)) {
      end("connection-change");
      if (a.traceAwaitingPassive) return;
      if (a.passive) {
        a.traceAwaitingPassive = true;
        a.traceTransitionPending = true;
        remember();
        return;
      }
      if (a.stageTrace) a.previousStageTrace = a.stageTrace;
      a.stageTrace = new ServiceStageTrace(a.sessionId, a.generation, status, now, a.traceTransitionPending === true);
      a.traceTransitionPending = false;
    }
    if (sample) a.stageTrace.sample(status, now, observedVia);
  });
}
