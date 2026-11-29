// What a capture session reports of itself: its identity and view, whether capture is enabled and busy, its devices,
// its recordings and saved captures, its latest frame and failures, and, on request, its diagnostic trace.
/**
 * Session `a`'s status (for the capture with `captureId`, or its latest): the service's `capabilities`, the session's
 * `url`, whether it is `synthetic` (a UI review's) and whether capture is `supported` here.
 */
export function sessionStatus(a, { capabilities, url, synthetic, supported }, captureId, includeTrace) {
  const recording = captureId ? a.recordings.get(captureId) : [...a.recordings.values()].at(-1);
  const describe = (r) =>
    r && {
      captureId: r.captureId,
      state: r.state,
      durationMs: r.durationMs,
      deadline: r.deadline,
      result: r.result,
      error: r.error,
      uncertain: r.uncertain,
      native: r.native,
      retainedPath: r.retainedPath,
    };
  let trace, previousTrace;
  if (includeTrace) {
    if (!a.diagnosticTraceEnabled) trace = { state: "unavailable", reason: "disabled" };
    else if (a.traceFailed) trace = { state: "unavailable", reason: "instrumentation-failed" };
    else if (!a.stageTrace)
      trace = {
        state: "unavailable",
        reason: a.frameReleaseFailure
          ? "unconfirmed-frame-release"
          : a.traceAwaitingPassive
            ? "awaiting-prior-operation"
            : "no-connected-frame",
      };
    else
      try {
        const now = performance.now();
        trace = a.stageTrace.snapshot(now);
        previousTrace = a.previousStageTrace?.snapshot(now);
      } catch {
        a.traceFailed = true;
        trace = { state: "unavailable", reason: "instrumentation-failed" };
        previousTrace = undefined;
      }
  }
  return {
    active: true,
    source: "physical-uvc",
    ...capabilities,
    sessionId: a.sessionId,
    generation: a.generation,
    url,
    enabled: a.enabled,
    diagnosticTraceEnabled: a.diagnosticTraceEnabled,
    ...(includeTrace
      ? {
          diagnosticTrace: trace,
          ...(previousTrace ? { previousDiagnosticTrace: previousTrace } : {}),
          ...(a.traceTransitionPending && !a.frameReleaseFailure
            ? {
                diagnosticTraceTransition: {
                  state: a.traceAwaitingPassive ? "awaiting-prior-operation" : "awaiting-next-identified-status",
                  coverage: "unattributed",
                },
              }
            : {}),
        }
      : {}),
    synthetic,
    supported,
    observation: a.observation,
    devices: a.devices,
    devicesListedAt: a.devicesAt,
    busy: a.working && !a.passive,
    error: a.error,
    nativeFailure: a.nativeFailure,
    frameReleaseFailure: a.frameReleaseFailure,
    frameIdentityFailure: a.frameIdentityFailure,
    settingsRequest: a.settingsRequest,
    settingsTab: a.settingsTab,
    recording: describe(recording),
    latestCompletedRecording: describe([...a.recordings.values()].reverse().find((r) => r.result)),
    savedCaptures: a.captures.size,
    savedBytes: a.totalBytes,
    closing: !!a.closing,
    revoked: a.revoked,
    lastCapture: [...a.captures.values()].at(-1),
    latestFrame: a.latest?.metadata,
    previewCacheMetrics: a.cacheMetrics?.snapshot(performance.now()),
    selectionEvidence:
      "Native device labels and source timestamps; cartridge ROM and game render FPS are not authenticated.",
  };
}
