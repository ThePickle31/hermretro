/// <reference lib="dom" />
const MAX_BYTES = 128 * 1024 * 1024;
const MAX_VISIBILITY_CHANGES = 256;
export const stamp = () => ({ utc: new Date().toISOString(), monotonicMs: performance.now() });
/** Records live browser media only. It never drives or pauses the emulator. */
export class CanvasRecording {
  canvas;
  audio;
  callbacks;
  #state = "idle";
  #recorder;
  #release;
  #start;
  #end;
  #detach;
  #limitTimer;
  #releaseConfirmed = true;
  #audio = {};
  constructor(canvas, audio, callbacks) {
    this.canvas = canvas;
    this.audio = audio;
    this.callbacks = callbacks;
  }
  get releaseConfirmed() {
    return this.#releaseConfirmed;
  }
  get state() {
    return this.#state;
  }
  get audioState() {
    return { ...this.#audio };
  }
  get elapsedMs() {
    return this.#start ? (this.#end?.monotonicMs ?? performance.now()) - this.#start.monotonicMs : 0;
  }
  #setState(state) {
    this.#state = state;
    this.callbacks.state?.(state);
  }
  start() {
    if (this.#state !== "idle") return;
    let videoStream;
    let audioCapture;
    let recorder;
    const chunks = [];
    const events = [];
    let bytes = 0;
    let failure;
    let startEvent;
    let stopRequested;
    let omittedBytes = 0;
    let stopVisibility = () => {};
    let released = false,
      releaseAttempted = false;
    this.#releaseConfirmed = false;
    this.#audio = {};
    const safeStamp = () => {
      try {
        const value = stamp();
        if (!Number.isFinite(value.monotonicMs)) throw new Error();
        return value;
      } catch {
        failure ??= "Recording timing could not be measured.";
        return { utc: new Date(0).toISOString(), monotonicMs: 0 };
      }
    };
    const release = () => {
      if (releaseAttempted) return;
      releaseAttempted = true;
      if (this.#limitTimer) {
        try {
          clearTimeout(this.#limitTimer);
        } catch {
          failure ??= "Recording timer cleanup was unconfirmed.";
        }
      }
      this.#limitTimer = undefined;
      let confirmed = true;
      for (const track of videoStream?.getTracks() ?? []) {
        try {
          track.stop();
        } catch {
          confirmed = false;
        }
      }
      try {
        audioCapture?.release();
      } catch {
        confirmed = false;
      }
      for (const track of audioCapture?.stream?.getTracks() ?? [])
        if (track.readyState !== "ended") {
          try {
            track.stop();
          } catch {
            confirmed = false;
          }
        }
      released = confirmed;
      this.#releaseConfirmed = confirmed;
      this.#release = undefined;
    };
    try {
      if (
        typeof MediaRecorder === "undefined" ||
        typeof MediaStream === "undefined" ||
        typeof this.canvas.captureStream !== "function"
      ) {
        throw new Error("Video recording is unavailable in this browser.");
      }
      videoStream = this.canvas.captureStream(60);
      audioCapture = this.audio();
      const videoTracks = videoStream.getVideoTracks();
      const audioTracks = audioCapture.stream?.getAudioTracks() ?? [];
      if (
        videoTracks.length !== 1 ||
        (audioCapture.unavailableReason ? audioTracks.length !== 0 : audioTracks.length !== 1) ||
        [...videoTracks, ...audioTracks].some((track) => track.readyState === "ended")
      ) {
        throw new Error("Recording needs a live game video track and game audio track.");
      }
      this.#audio = {
        audioIncluded: audioTracks.length === 1,
        ...(audioCapture.unavailableReason ? { audioUnavailableReason: audioCapture.unavailableReason } : {}),
      };
      const stream = new MediaStream([...videoTracks, ...audioTracks]);
      const mimeType = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/mp4"].find((type) =>
        MediaRecorder.isTypeSupported(type),
      );
      recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      this.#start = safeStamp();
      this.#end = undefined;
      const startRequested = this.#start;
      const ownerDocument = this.canvas.ownerDocument;
      const visibilityState = () => {
        const state = ownerDocument?.visibilityState;
        return state === "visible" || state === "hidden" ? state : "unavailable";
      };
      const visibility = {
        atStart: { ...startRequested, state: visibilityState() },
        changes: [],
        omittedChanges: 0,
      };
      if (
        typeof ownerDocument?.addEventListener === "function" &&
        typeof ownerDocument?.removeEventListener === "function"
      ) {
        let observing = true;
        const changed = () => {
          if (visibility.changes.length < MAX_VISIBILITY_CHANGES)
            visibility.changes.push({ ...safeStamp(), state: visibilityState() });
          else visibility.omittedChanges++;
        };
        ownerDocument.addEventListener("visibilitychange", changed);
        stopVisibility = () => {
          if (!observing) return;
          observing = false;
          ownerDocument.removeEventListener("visibilitychange", changed);
        };
      }
      const width = this.canvas.width,
        height = this.canvas.height;
      recorder.onstart = () => {
        startEvent = safeStamp();
      };
      recorder.ondataavailable = (event) => {
        if (this.#state === "disposed") return;
        if (bytes + event.data.size > MAX_BYTES || events.length >= 10_000) {
          failure ??= "Recording exceeded its local memory limit. Please record a shorter clip.";
          omittedBytes += event.data.size;
          this.stop();
          return;
        }
        bytes += event.data.size;
        if (event.data.size) chunks.push(event.data);
        events.push({
          bytes: event.data.size,
          timecode: Number.isFinite(event.timecode) ? event.timecode : null,
          eventTimestamp: event.timeStamp,
          receivedAtMs: safeStamp().monotonicMs,
        });
      };
      recorder.onerror = () => {
        stopVisibility();
        failure ??= "The browser could not finish this recording.";
        this.stop();
      };
      recorder.onstop = () => {
        const stopped = safeStamp();
        this.#end = stopped;
        const diagnostics = {
          mimeType: recorder.mimeType,
          startEventObserved: !!startEvent,
          dataEvents: events.length,
          zeroByteEvents: events.filter((event) => event.bytes === 0).length,
          bytes,
          omittedBytes,
          startRequestedAt: startRequested.utc,
          stoppedAt: stopped.utc,
          elapsedMs: Math.max(0, stopped.monotonicMs - startRequested.monotonicMs),
          visibilityAtStart: visibility.atStart.state,
          visibilityAtStop: visibilityState(),
          videoTrackAtStop: videoTracks[0].readyState,
          audioTrackAtStop: audioTracks[0]?.readyState ?? "not-included",
        };
        release();
        this.#detach?.();
        this.#recorder = undefined;
        this.#requestStop = undefined;
        this.#detach = undefined;
        if (this.#state === "disposed") return;
        this.#setState("idle");
        if (failure) this.callbacks.error?.(failure, diagnostics);
        if (!chunks.length) {
          if (!failure)
            this.callbacks.error?.(
              "The recording was empty. No video file was saved; the encoding failure cause is unknown.",
              diagnostics,
            );
          return;
        }
        const video = new Blob(chunks, { type: recorder.mimeType });
        this.callbacks.complete?.({
          video,
          metadata: {
            schemaVersion: 1,
            source: audioTracks.length ? "live-game-canvas-and-game-audio" : "live-game-canvas",
            mimeType: video.type,
            ...this.#audio,
            status: failure ? "partial" : "complete",
            error: failure ?? null,
            omittedBytes,
            releaseConfirmed: released,
            bytes: video.size,
            width,
            height,
            maxVideoFramesPerSecond: 60,
            startRequested,
            startEvent: startEvent ?? null,
            stopRequested: stopRequested ?? null,
            stopEvent: stopped,
            elapsedMs: stopped.monotonicMs - startRequested.monotonicMs,
            timing: "Original encoded media timestamps; event times use performance.now(). Not emulator frames.",
            chunks: events,
            visibility,
          },
        });
      };
      // Retain the actual stop-request event separately from encoded media time.
      const requestStop = () => {
        stopRequested ??= safeStamp();
        if (recorder.state !== "inactive") recorder.stop();
      };
      this.#requestStop = requestStop;
      this.#detach = () => {
        stopVisibility();
        recorder.onstop = recorder.ondataavailable = recorder.onerror = recorder.onstart = null;
      };
      this.#release = release;
      this.#recorder = recorder;
      recorder.start(1000);
      this.#setState("recording");
      this.#limitTimer = setTimeout(() => {
        if (this.#recorder !== recorder) return;
        // Classify the existing deadline before the hard stop can emit its final media event.
        try {
          this.callbacks.beforeLimitStop?.();
        } catch {
          failure ??= "Recording timing could not be confirmed.";
        } finally {
          this.stop();
        }
      }, 600_000);
    } catch (error) {
      stopVisibility();
      if (recorder) {
        recorder.onstop = recorder.ondataavailable = recorder.onerror = recorder.onstart = null;
        try {
          if (recorder.state !== "inactive") recorder.stop();
        } catch {
          /* Release all acquired tracks below. */
        }
      }
      release();
      this.#recorder = undefined;
      this.#requestStop = undefined;
      this.#detach = undefined;
      this.#setState("idle");
      this.callbacks.error?.(error instanceof Error ? error.message : "Recording could not start.");
    }
  }
  #requestStop;
  stop() {
    if (this.#state !== "recording") return;
    this.#setState("stopping");
    try {
      this.#requestStop?.();
    } catch (error) {
      this.#release?.();
      this.callbacks.error?.(error instanceof Error ? error.message : "Recording stop could not be confirmed.");
    }
  }
  dispose() {
    if (this.#state === "disposed") return;
    const active = this.#recorder;
    this.#setState("disposed");
    try {
      if (active && active.state !== "inactive") this.#requestStop?.();
    } finally {
      try {
        this.#release?.();
      } finally {
        this.#detach?.();
      }
    }
    this.#recorder = undefined;
    this.#requestStop = undefined;
    this.#detach = undefined;
  }
}
