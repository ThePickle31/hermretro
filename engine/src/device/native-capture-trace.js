import { ServiceStageTrace } from "../device-capture/service-stage-trace.js";
// A failure in `fn` fails only the trace.
export function traced(a, fn) {
  if (!a.diagnosticTraceEnabled || a.traceFailed) return;
  try {
    fn();
  } catch {
    a.traceFailed = true;
  }
}
export function observeTrace(a, status, now, observedVia = "status-response", sample = true) {
  if (!a.diagnosticTraceEnabled || a.traceFailed || a.closing || a.revoked) return;
  traced(a, () => {
    // Promise continuations can run after a newer event from the same stdout chunk; this watermark is the trace's only.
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
    // Without frame identity a connected status cannot continue the previous connection's trace: keep it unmixed.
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
