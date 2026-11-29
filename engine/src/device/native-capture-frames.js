// How the capture service hands a frame to its waiters: an image read from the helper's lease and released, the waiters
// woken when a frame or the session changes, a wait for the frame after a given one, and whether a frame is the one a
// status shows.
import { z } from "zod";
import { NativeHelperError } from "../device-capture/native-helper.js";
import { nativeFrameReleaseSchema, nativeImageSchema } from "../device-capture/native-protocol.js";
import { validatePng } from "../preview/web-preview-capture-checks.js";
import { HttpError } from "./native-capture-http.js";
const MAX_FRAME_WAITERS = 4;
export async function readImage(a, action) {
  const helper = a.helper,
    raw = await helper.request(action);
  const record = raw && typeof raw === "object" ? raw : undefined;
  const hasLease = !!record && Object.hasOwn(record, "leaseId");
  const parsedLease = hasLease ? z.string().uuid().safeParse(record.leaseId) : undefined;
  let frame,
    failed = false,
    firstError;
  try {
    const image = nativeImageSchema.parse(raw);
    if (image.sessionId !== helper.ready.sessionId) throw new Error("Native image belongs to another session.");
    if (image.format !== (action === "live_frame" ? "jpeg" : "png"))
      throw new Error(action === "live_frame" ? "Native preview must be JPEG." : "Native screenshots must be PNG.");
    const started = performance.now(),
      bytes = await a.files.image(image);
    if (image.format === "png") validatePng(bytes, { width: image.width, height: image.height });
    const metadata = { ...image };
    delete metadata.leaseId;
    frame = { bytes, metadata, readDurationMs: performance.now() - started };
  } catch (error) {
    failed = true;
    firstError = error;
  }
  if (hasLease) {
    try {
      if (!parsedLease?.success) throw new Error("Native frame lease ID is invalid.");
      const leaseId = parsedLease.data;
      if (record.sessionId !== helper.ready.sessionId)
        throw new Error("Native frame lease belongs to another session.");
      const released = nativeFrameReleaseSchema.parse(await helper.request("release_frame", { leaseId }));
      if (
        released.sessionId !== helper.ready.sessionId ||
        released.leaseId !== leaseId ||
        typeof record.stateSequence !== "number" ||
        released.stateSequence < record.stateSequence
      )
        throw new Error("Native frame release identity did not match.");
    } catch (error) {
      const releaseError = error instanceof Error ? error.message : String(error);
      a.frameReleaseFailure = {
        ...(parsedLease?.success ? { leaseId: parsedLease.data } : {}),
        error: releaseError,
        uncertain: true,
      };
      a.latest = undefined;
      a.enabled = false;
      wakeFrameWaiters(a);
      const primary = failed
        ? firstError instanceof Error
          ? firstError.message
          : String(firstError)
        : "Native frame release was not confirmed.";
      throw new NativeHelperError(
        `${primary} Frame release is uncertain: ${releaseError}`,
        true,
        "FRAME_RELEASE_UNCONFIRMED",
      );
    }
  }
  if (failed) throw firstError;
  return frame;
}
export function wakeFrameWaiters(a) {
  for (const wake of [...a.frameWaiters]) wake();
}
export function waitFrameChange(a, req, res, delay) {
  if (a.frameWaiters.size >= MAX_FRAME_WAITERS) throw new HttpError(429, "Too many pending frame requests.");
  return new Promise((resolve) => {
    let settled = false,
      timer;
    const socket = req.socket;
    const finish = (open) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      a.frameWaiters.delete(changed);
      res.off("close", closed);
      req.off("aborted", closed);
      socket.off("close", closed);
      resolve(open);
    };
    const changed = () => finish(true),
      closed = () => finish(false);
    a.frameWaiters.add(changed);
    res.once("close", closed);
    req.once("aborted", closed);
    socket.once("close", closed);
    timer = setTimeout(() => finish(true), delay);
    timer.unref?.();
    if (res.destroyed || req.aborted || socket.destroyed) finish(false);
  });
}
/** Whether `image` is the frame `status` shows: the same native session, connection and source generation. */
export function frameMatchesStatus(status, image) {
  return (
    status?.connection === "connected" &&
    !!status.latestFrame &&
    status.sessionId === image.sessionId &&
    status.latestFrame.connectionId === image.connectionId &&
    status.sourceGeneration === image.sourceGeneration
  );
}
