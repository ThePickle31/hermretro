import { frameMatchesStatus, wakeFrameWaiters } from "./native-capture-frames.js";
import { publishRecording } from "./native-capture-recording.js";
import { traced } from "./native-capture-trace.js";
export function takeHelperEvent(a, event, { observe, metadata }) {
  if (event.event === "fatal") {
    a.nativeFailure = { ...event.error, devicesReleased: false };
    a.error = event.error.message;
    a.enabled = false;
    a.latest = undefined;
    a.cacheMetrics?.end("failed", performance.now());
    if (a.diagnosticTraceEnabled) traced(a, () => a.stageTrace?.end("failed", performance.now()));
    if (a.observation)
      a.observation = { ...a.observation, connection: "failed", latestFrame: null, lastError: event.error };
    wakeFrameWaiters(a);
    for (const recording of a.recordings.values())
      if (["starting", "recording", "finishing"].includes(recording.state)) {
        recording.state = "failed";
        recording.uncertain = true;
        recording.error = event.error.message;
        clearTimeout(recording.timer);
      }
  } else if (event.event === "status") {
    a.observation = event.status;
    if (a.diagnosticTraceEnabled) observe(event.status, performance.now(), "native-status-event");
    if (a.latest && !frameMatchesStatus(event.status, a.latest.metadata)) a.latest = undefined;
    if (event.status.connection !== "connected")
      a.cacheMetrics?.end(
        event.status.connection === "disconnected"
          ? "disconnected"
          : event.status.connection === "failed"
            ? "failed"
            : "control-transition",
        performance.now(),
      );
    wakeFrameWaiters(a);
  } else if (event.event === "closed") {
    if (!event.devicesReleased) a.error = "Native device release was not confirmed.";
  } else
    a.publishing = (a.publishing ?? Promise.resolve())
      .then(() => publishRecording(a, event.recording, metadata))
      .catch((error) => {
        a.error = String(error instanceof Error ? error.message : error);
      });
}
