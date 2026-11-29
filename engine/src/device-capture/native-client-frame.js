/// <reference lib="dom" />
// What the capture page reads from a frame's answer (the session's view, device/native-capture-view.js): the frame's
// identity and its native timing from its headers, checked before its bytes are shown, and what the answer says for
// the page's stage trace and timing diagnostics.
/** A frame answer's identity from its X-Chromatic headers: it throws when one is missing, malformed or out of order. */
export function frameIdentity(response) {
  const header = (name) => response.headers.get(`X-Chromatic-${name}`);
  const number = (name, integer = false, minimum = 0) => {
    const raw = header(name),
      value = raw === null ? NaN : Number(raw);
    if (
      raw === null ||
      !raw.trim() ||
      !Number.isFinite(value) ||
      value < minimum ||
      (integer && !Number.isSafeInteger(value))
    )
      throw new Error("The native preview frame metadata was invalid.");
    return value;
  };
  const uuid = (name, optional = false) => {
    const value = header(name);
    if (value === null && optional) return undefined;
    if (value === null || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(value))
      throw new Error("The native preview frame identity was invalid.");
    return value;
  };
  const sha256 = header("Frame-Sha256");
  if (!sha256 || !/^[a-f0-9]{64}$/.test(sha256))
    throw new Error("The native preview frame checksum was missing or invalid.");
  const identity = {
    nativeSessionId: uuid("Native-Session-Id"),
    frameId: number("Frame-Id", true),
    sha256,
    sourcePTS: number("Source-Pts"),
    width: number("Frame-Width", true, 1),
    height: number("Frame-Height", true, 1),
  };
  if (identity.width > 4096 || identity.height > 4096 || identity.width * identity.height > 8_388_608)
    throw new Error("The native preview dimensions exceeded their limit.");
  identity.connectionId = uuid("Connection-Id", true);
  if (header("Preview-Sequence") !== null) identity.previewSequence = number("Preview-Sequence", true, 1);
  if (header("Source-Generation") !== null) identity.sourceGeneration = number("Source-Generation", true);
  const timing = ["Callback-Received-At-Ms", "Encode-Started-At-Ms", "Encode-Finished-At-Ms", "Published-At-Ms"];
  if (header("Timing-Clock") !== null || timing.some((name) => header(name) !== null)) {
    if (header("Timing-Clock") !== "system-uptime") throw new Error("The native preview clock was not recognized.");
    const values = timing.map((name) => number(name));
    if (values.some((value, index) => index > 0 && value < values[index - 1]))
      throw new Error("The native preview timing was out of order.");
    [identity.callbackMs, identity.encodeStartedMs, identity.encodeFinishedMs, identity.publishedMs] = values;
    identity.callbackToPublishMs = values[3] - values[0];
  }
  const detail = ["Preview-Queued-At-Ms", "Hash-Finished-At-Ms", "File-Written-At-Ms"];
  if (detail.some((name) => header(name) !== null)) {
    if (
      detail.some((name) => header(name) === null) ||
      identity.callbackMs === undefined ||
      identity.encodeStartedMs === undefined ||
      identity.encodeFinishedMs === undefined ||
      identity.publishedMs === undefined
    )
      throw new Error("The native preview timing was incomplete.");
    const [queued, hash, written] = detail.map((name) => number(name));
    if (
      queued < identity.callbackMs ||
      queued > identity.encodeStartedMs ||
      hash < identity.encodeFinishedMs ||
      written < hash ||
      written > identity.publishedMs
    )
      throw new Error("The native preview timing was out of order.");
    identity.previewQueuedMs = queued;
    identity.hashFinishedMs = hash;
    identity.fileWrittenMs = written;
  }
  if (header("Read-Duration-Ms") !== null) identity.readMs = number("Read-Duration-Ms");
  if (header("Wait-Duration-Ms") !== null) identity.waitMs = number("Wait-Duration-Ms");
  return identity;
}
/** The stage trace's event for a frame answer's HTTP status. */
export function answerEvent(status) {
  return status === 200
    ? "http200"
    : status === 204
      ? "http204"
      : status === 404
        ? "http404"
        : status === 409
          ? "http409"
          : status === 429
            ? "http429"
            : "httpOther";
}
/** Whether a timed frame answer carried a clock sample, and if not, the reason the session gave (one it knows). */
export function timedAnswer(response) {
  const raw = response.headers.get("X-Chromatic-Clock-Sample-Ms"),
    hasClock = raw !== null && !!raw.trim() && Number.isFinite(Number(raw)) && Number(raw) >= 0,
    unavailable = response.headers.get("X-Chromatic-Clock-Unavailable-Reason");
  const reason =
    unavailable === "busy" || unavailable === "unsupported" || unavailable === "invalid" || unavailable === "error"
      ? unavailable
      : undefined;
  return { hasClock, reason: hasClock ? undefined : reason };
}
/** The native timing a stage trace anchor keeps for a frame: null unless its answer carried the whole of it. */
export function nativeTiming(identity) {
  return identity.callbackMs !== undefined &&
    identity.encodeStartedMs !== undefined &&
    identity.encodeFinishedMs !== undefined &&
    identity.publishedMs !== undefined
    ? {
        clock: "system-uptime",
        callbackReceivedAtMs: identity.callbackMs,
        ...(identity.previewQueuedMs === undefined ? {} : { previewQueuedAtMs: identity.previewQueuedMs }),
        encodeStartedAtMs: identity.encodeStartedMs,
        encodeFinishedAtMs: identity.encodeFinishedMs,
        ...(identity.hashFinishedMs === undefined ? {} : { hashFinishedAtMs: identity.hashFinishedMs }),
        ...(identity.fileWrittenMs === undefined ? {} : { fileWrittenAtMs: identity.fileWrittenMs }),
        publishedAtMs: identity.publishedMs,
      }
    : null;
}
