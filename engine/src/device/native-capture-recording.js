// A recording's final receipt from the helper, published: its file verified and copied into the session's captures in
// bounded chunks, or, when the recording is partial, its file kept where the helper left it and the recording failed.
import { nativeRecordingSchema } from "../device-capture/native-protocol.js";
/** What a session may save, its screenshots and recordings together. */
export const SESSION_BYTES = 256 * 1024 * 1024;
/** Publishes the receipt `result` for its recording in session `a`, the capture described by `metadata(result)`. */
export async function publishRecording(a, result, metadata) {
  const recording = a.recordings.get(result.captureId);
  if (!recording) return;
  if (recording.native) {
    if (JSON.stringify(recording.native) !== JSON.stringify(result))
      throw new Error("Native recording has conflicting final receipts.");
    return;
  }
  recording.native = result;
  recording.state = "finishing";
  if (recording.timer) clearTimeout(recording.timer);
  try {
    result = nativeRecordingSchema.parse(result);
    if (!result.basename || !result.sha256 || !result.bytes)
      throw new Error(result.error?.message ?? "No native video file was finalized.");
    if (result.state !== "complete") {
      const retained = await a.files.verifiedFile(result);
      recording.retainedPath = retained.path;
      await retained.handle.close();
      throw new Error(
        result.error?.message ??
          "Native recording is partial. Its original file is retained; inspect the recording status.",
      );
    }
    if (a.totalBytes + result.bytes > SESSION_BYTES) throw new Error("Session publication quota exceeded.");
    const file = await a.files.verifiedFile(result);
    a.totalBytes += result.bytes;
    try {
      let offset = 0,
        sequence = 0;
      const buffer = Buffer.alloc(Math.min(1024 * 1024, file.bytes));
      while (offset < file.bytes) {
        const { bytesRead } = await file.handle.read(buffer, 0, Math.min(buffer.length, file.bytes - offset), offset);
        if (!bytesRead) throw new Error("Native video changed during publication.");
        await a.store.appendVideo(
          result.captureId,
          sequence++,
          result.format === "webm" ? "video/webm" : "video/mp4",
          buffer.subarray(0, bytesRead),
        );
        offset += bytesRead;
      }
      const capture = await a.store.finishVideo(result.captureId, metadata(result));
      if (capture.sha256 !== result.sha256) throw new Error("Published video did not match the native final receipt.");
      recording.result = capture;
      recording.state = "complete";
      a.captures.set(capture.id, capture);
    } finally {
      await file.handle.close();
    }
  } catch (error) {
    recording.state = result.state === "partial" ? "partial" : "failed";
    recording.error = error instanceof Error ? error.message : String(error);
    a.error = recording.error;
  }
}
