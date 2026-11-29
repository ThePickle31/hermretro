// What the capture service's loopback routes read and answer: a bounded JSON body, a header given once, the control and
// previous-frame shapes, and an error with its HTTP status.
import { z } from "zod";
import { nativeSelectionSchema } from "../device-capture/native-protocol.js";
const MAX_REQUEST = 16 * 1024;
export class HttpError extends Error {
  status;
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
export function json(res, status, value) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(value));
}
export function single(req, name) {
  return req.rawHeaders.filter((value, index) => index % 2 === 0 && value.toLowerCase() === name).length === 1;
}
export async function readBody(req) {
  const length = req.headers["content-length"];
  if (
    !single(req, "content-length") ||
    typeof length !== "string" ||
    !/^[0-9]+$/.test(length) ||
    Number(length) < 1 ||
    Number(length) > MAX_REQUEST ||
    req.headers["transfer-encoding"] !== undefined
  )
    throw new HttpError(413, "A bounded Content-Length is required.");
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > Number(length)) throw new HttpError(413, "Request exceeds its bound.");
    chunks.push(chunk);
  }
  if (size !== Number(length)) throw new HttpError(400, "Incomplete request.");
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)));
  } catch {
    throw new HttpError(400, "Invalid JSON.");
  }
}
export const controlSchema = z
  .object({
    sessionId: z.string().uuid(),
    generation: z.number().int().nonnegative(),
    action: z.enum([
      "list_devices",
      "permission_status",
      "open_settings",
      "connect",
      "disconnect",
      "screenshot",
      "live_frame",
      "start_recording",
      "stop_recording",
      "close",
      "enable",
      "disable",
    ]),
    durationMs: z.number().int().min(1000).max(600000).optional(),
    inventoryId: z.string().uuid().optional(),
    selection: nativeSelectionSchema.optional(),
    audio: z.boolean().optional(),
    tab: z.enum(["connection", "recording"]).optional(),
  })
  .strict();
export const afterIdentitySchema = z
  .object({
    nativeSessionId: z.string().uuid(),
    frameId: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
    sha256: z.string().regex(/^[a-f0-9]{64}$/),
    connectionId: z.string().uuid().optional(),
    sourceGeneration: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER).optional(),
    previewSequence: z.number().int().min(1).max(Number.MAX_SAFE_INTEGER).optional(),
  })
  .strict();
export function frameHeaders(res, frame) {
  const image = frame.metadata;
  res.setHeader("X-Chromatic-Native-Session-Id", image.sessionId);
  res.setHeader("X-Chromatic-State-Sequence", String(image.stateSequence));
  res.setHeader("X-Chromatic-Frame-Id", String(image.frameId));
  res.setHeader("X-Chromatic-Source-Pts", String(image.sourcePTS));
  res.setHeader("X-Chromatic-Frame-Sha256", image.sha256);
  res.setHeader("X-Chromatic-Frame-Width", String(image.width));
  res.setHeader("X-Chromatic-Frame-Height", String(image.height));
  res.setHeader("X-Chromatic-Read-Duration-Ms", String(frame.readDurationMs));
  if (
    frame.cachePublishedAtMs !== undefined &&
    Number.isFinite(frame.cachePublishedAtMs) &&
    frame.cachePublishedAtMs >= 0
  )
    res.setHeader("X-Chromatic-Cache-Published-At-Ms", String(frame.cachePublishedAtMs));
  res.setHeader("Server-Timing", `native-file;dur=${frame.readDurationMs.toFixed(3)}`);
  if (image.connectionId !== undefined) res.setHeader("X-Chromatic-Connection-Id", image.connectionId);
  if (image.previewSequence !== undefined) res.setHeader("X-Chromatic-Preview-Sequence", String(image.previewSequence));
  if (image.sourceGeneration !== undefined)
    res.setHeader("X-Chromatic-Source-Generation", String(image.sourceGeneration));
  if (image.sourceClock !== undefined) res.setHeader("X-Chromatic-Source-Clock", image.sourceClock);
  if (image.timing) {
    res.setHeader("X-Chromatic-Timing-Clock", image.timing.clock);
    res.setHeader("X-Chromatic-Callback-Received-At-Ms", String(image.timing.callbackReceivedAtMs));
    res.setHeader("X-Chromatic-Encode-Started-At-Ms", String(image.timing.encodeStartedAtMs));
    res.setHeader("X-Chromatic-Encode-Finished-At-Ms", String(image.timing.encodeFinishedAtMs));
    res.setHeader("X-Chromatic-Published-At-Ms", String(image.timing.publishedAtMs));
    const timing = image.timing;
    for (const [header, value] of [
      ["Preview-Queued-At-Ms", timing.previewQueuedAtMs],
      ["Hash-Finished-At-Ms", timing.hashFinishedAtMs],
      ["File-Written-At-Ms", timing.fileWrittenAtMs],
    ])
      if (value !== undefined) res.setHeader(`X-Chromatic-${header}`, String(value));
  }
}
export function afterIdentity(req) {
  const name = "x-chromatic-after-identity",
    raw = req.headers[name];
  if (raw === undefined) return;
  if (!single(req, name) || typeof raw !== "string" || raw.length > 512)
    throw new HttpError(400, "Invalid previous frame identity.");
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    throw new HttpError(400, "Invalid previous frame identity.");
  }
  const parsed = afterIdentitySchema.safeParse(value);
  if (!parsed.success) throw new HttpError(400, "Invalid previous frame identity.");
  return parsed.data;
}
