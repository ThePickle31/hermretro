// What a browser records the game with, for the player's recording control (engine/src/web-annotations/recording.js)
// in jsdom, which has none of it: a MediaStream of tracks, a MediaRecorder the test drives (its data and its end come
// when the test says, each as a task the browser queues), the canvas's captureStream and toBlob, and the game's
// audio capture. Each is as small as the control's use of it.
import { setTimeout as delay } from "node:timers/promises";

// The smallest PNG a canvas encodes: its signature, then one opaque pixel.
const PNG = Buffer.from(
  "89504e470d0a1a0a0000000d4948445200000001000000010806000000" +
    "1f15c4890000000d49444154789c6360f8cff00000030101005b9e3d0d0000000049454e44ae426082",
  "hex",
);

/**
 * The recording globals in place until the test ends, and `media`, what the test changes and reads: `recorders`
 * (each one made), `types` (what MediaRecorder supports), `audio` (what the game's audio capture gives: "live",
 * "unavailable", "ended", or "missing", a stream without its track), `screenshot` (the canvas's next PNG, or null for none) and `capture` (whether the canvas
 * can stream).
 */
export function recordingMedia(t, browser) {
  const { window } = browser;
  const media = {
    recorders: [],
    released: 0,
    types: ["video/webm;codecs=vp9,opus"],
    audio: "live",
    screenshot: new Blob([PNG], { type: "image/png" }),
    capture: true,
  };
  class MediaStreamTrack {
    constructor(kind, readyState = "live") {
      this.kind = kind;
      this.readyState = readyState;
    }
    stop() {
      this.readyState = "ended";
    }
  }
  class MediaStream {
    #tracks;
    constructor(tracks = []) {
      this.#tracks = [...tracks];
    }
    getTracks() {
      return [...this.#tracks];
    }
    getVideoTracks() {
      return this.#tracks.filter((track) => track.kind === "video");
    }
    getAudioTracks() {
      return this.#tracks.filter((track) => track.kind === "audio");
    }
  }
  class MediaRecorder {
    static isTypeSupported(type) {
      return media.types.includes(type);
    }
    constructor(stream, options) {
      this.stream = stream;
      this.mimeType = options?.mimeType ?? "video/webm";
      this.state = "inactive";
      this.sent = 0;
      media.recorders.push(this);
    }
    start(timeslice) {
      this.started = true;
      this.state = "recording";
      this.timeslice = timeslice;
      setTimeout(() => this.onstart?.(), 0);
    }
    /** One chunk of `bytes` encoded, as the recorder hands it over every timeslice. */
    data(bytes) {
      this.sent += 1;
      this.ondataavailable?.({
        data: new Blob([new Uint8Array(bytes)], { type: this.mimeType }),
        timecode: this.sent * 1000,
        timeStamp: this.sent,
      });
    }
    /** Stopping: the last chunk (`bytes`), then the stop event, each a task. */
    stop(bytes = 16) {
      if (this.state === "inactive") return;
      this.state = "inactive";
      setTimeout(() => {
        this.data(bytes);
        setTimeout(() => {
          this.onstop?.();
          this.finished = true;
        }, 0);
      }, 0);
    }
    /** The browser failing the recording. */
    fail() {
      this.onerror?.(new window.Event("error"));
    }
  }
  const canvas = window.HTMLCanvasElement.prototype;
  Object.defineProperty(canvas, "captureStream", {
    configurable: true,
    get() {
      return media.capture ? () => new MediaStream([new MediaStreamTrack("video")]) : undefined;
    },
  });
  canvas.toBlob = function (callback, type) {
    media.toBlob = type;
    setTimeout(() => callback(media.screenshot), 0);
  };
  /** The game's audio capture, as the player's audio control gives it (audio.js). */
  media.audioCapture = () => {
    if (media.audio === "unavailable") return { unavailableReason: "not-started" };
    if (media.audio === "missing") return { stream: new MediaStream([]), release: () => {} };
    const track = new MediaStreamTrack("audio", media.audio === "ended" ? "ended" : "live");
    return {
      stream: new MediaStream([track]),
      release: () => {
        media.released += 1;
      },
    };
  };
  /** The newest recorder, once the control has made it. */
  media.recorder = () => media.recorders.at(-1);
  /** Each recorder stopped has delivered its stop event, and the tasks the control's answers to them queue have run. */
  media.settle = async () => {
    const end = Date.now() + 5000;
    while (media.recorders.some((recorder) => recorder.started && recorder.state !== "recording" && !recorder.finished)) {
      if (Date.now() > end) throw new Error("Timed out waiting for a recorder to stop.");
      await delay(5);
    }
    await delay(10);
  };
  const saved = new Map(
    ["MediaRecorder", "MediaStream"].map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)]),
  );
  globalThis.MediaRecorder = MediaRecorder;
  globalThis.MediaStream = MediaStream;
  t.after(() => {
    for (const [name, descriptor] of saved)
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
  });
  return media;
}
