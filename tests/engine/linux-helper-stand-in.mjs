// Stand-ins for what the Linux capture helper (engine/src/device-capture/linux-helper.js) reaches the device through:
// its video nodes (scan, open) and FFmpeg (launch). Each FFmpeg process is played here: a node query answers with the
// formats its node was given, a preview or recording sends its first frame, a screenshot answers its input with a PNG,
// and a stop ends a process cleanly, as FFmpeg does on `q`. A test sends more frames and packets, or ends a process,
// through the process itself.
import { createHash } from "node:crypto";
import { JPEG, PNG } from "./native-capture-helper.mjs";

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
/** What FFmpeg's framehash muxer writes before its packets, for `codec` at `dimensions`. */
const header = (codec, dimensions) =>
  [
    "#format: frame checksums",
    "#version: 1",
    "#hash: SHA256",
    "#tb 0: 1/1000000",
    "#media_type 0: video",
    `#codec_id 0: ${codec}`,
    `#dimensions 0: ${dimensions}`,
    "#sar 0: 1/1",
    "#stream#, dts,        pts, duration,     size, hash",
    "",
  ].join("\n");
/** One FFmpeg frame period at 60 frames a second, in the header's microseconds. */
const PERIOD = 16_667;
/** A V4L2 capture node's format list, and a metadata node's answer. */
export const CAPTURE_FORMATS = "[video4linux2,v4l2 @ 0x1] Compressed:       mjpeg :          Motion-JPEG : 160x144\n";
export const NOT_CAPTURE = "[video4linux2,v4l2 @ 0x1] Not a video capture device.\n";
/** The bytes a recording's WebM pipe sends with each packet. */
export const WEBM = Buffer.from("1a45dfa3stand-in-webm-cluster", "utf8");

/** A video node as the scan describes one, with the formats its query answers. Nodes alternate between players 01 and
 * 02 (the two-digit number a Chromatic's kernel name gives), so two nodes with one player keep their own IDs. */
export function videoNode(index, formats = CAPTURE_FORMATS, exitCode = 0) {
  const player = String((index % 2) + 1).padStart(2, "0");
  return {
    id: `linux-video-${String(index).padStart(64, "0")}`,
    name: `video${index}`,
    label: `Chromatic - Player ${player}`,
    player,
    filename: `/dev/video${index}`,
    query: { stderr: formats, exitCode },
  };
}

/** One FFmpeg process the helper launched: its command, its pipes, and what the test makes it do. */
export class StandInProcess {
  record;
  finished;
  inputs = [];
  stops = 0;
  failure;
  closed = false;
  stopHeld = false;
  #settle;
  #pts = 0;
  #packets = 0;
  constructor(launch, pid) {
    Object.assign(this, launch);
    this.record = {
      purpose: launch.purpose,
      pid,
      startedAt: new Date().toISOString(),
      spawnObserved: true,
      streamsSettled: false,
      stderr: "",
    };
    this.finished = new Promise((resolve) => (this.#settle = resolve));
  }
  /** Sends `bytes` to the helper through pipe `index`; a pipe that throws fails the process, as the real one does. */
  async send(index, bytes) {
    if (this.closed) return;
    try {
      await this.pipes[index](Buffer.from(bytes));
    } catch (error) {
      this.fail(error);
    }
  }
  /** A preview frame: the framehash header first, then the JPEG, then its packet line. */
  async frame() {
    if (this.#pts === 0) await this.send(3, header("mjpeg", "16x16"));
    this.#pts += PERIOD;
    await this.send(1, JPEG);
    await this.send(3, `0, ${this.#pts}, ${this.#pts}, ${PERIOD}, ${JPEG.length}, ${sha256(JPEG)}\n`);
  }
  /** A recording packet: its framehash line (the header first) and its WebM bytes. */
  async packet() {
    if (this.#packets === 0) await this.send(5, header("vp8", "1280x1152"));
    this.#packets += 1;
    const pts = this.#packets * PERIOD;
    await this.send(5, `0, ${pts}, ${pts}, ${PERIOD}, ${WEBM.length}, ${sha256(WEBM)}\n`);
    await this.send(4, WEBM);
  }
  /** Ends the process with `code` or `signal`, its pipes settled. */
  exit({ code = 0, signal = null, stderr = "" } = {}) {
    if (this.closed) return;
    this.closed = true;
    const at = new Date().toISOString();
    Object.assign(this.record, { exitCode: code, signal, exitedAt: at, closedAt: at, streamsSettled: true });
    this.record.stderr += stderr;
    if (this.failure) this.record.error = this.failure.message.slice(0, 2000);
    this.#settle({ record: this.record, ...(this.failure ? { error: this.failure } : {}) });
  }
  fail(error) {
    this.failure ??= error;
    this.exit({ code: null, signal: "SIGTERM" });
  }
  input(bytes) {
    this.inputs.push(bytes);
    this.onInput?.(bytes);
  }
  wait() {
    return this.finished;
  }
  /** Asks the process to stop; with `stopHeld`, it exits only when the test calls exit(). */
  stop() {
    this.stops += 1;
    if (!this.stopHeld) this.exit();
    return this.finished;
  }
}

/**
 * The helper's `io`: `nodes` for its scan (`total` counts the nodes that are not Chromatics too), and what each
 * purpose's process does when launched (`on[purpose](process)` in place of the default). `openFails` makes a node's
 * open throw, and `closeFails` a descriptor's close.
 */
export function standInDevice({ nodes = [], total = nodes.length, on = {} } = {}) {
  const launched = [];
  const descriptors = [];
  const device = { launched, descriptors, closeFails: false, openFails: false };
  const defaults = {
    "video-capabilities": (process) =>
      setImmediate(() => {
        const node = descriptors.find((item) => item.fd === process.deviceFd)?.node;
        process.exit({ code: node.query.exitCode, stderr: node.query.stderr });
      }),
    preview: (process) => setImmediate(() => void process.frame()),
    recording: (process) => setImmediate(() => void process.frame()),
    screenshot: (process) => {
      process.onInput = () =>
        setImmediate(async () => {
          await process.send(1, PNG);
          process.exit();
        });
    },
  };
  device.io = {
    scan: async () => ({ total, candidates: nodes }),
    open: async (node) => {
      if (device.openFails) throw new Error("The video node did not open.");
      const descriptor = {
        node,
        fd: 100 + descriptors.length,
        closed: false,
        close: async () => {
          if (device.closeFails) throw new Error("close failed");
          descriptor.closed = true;
        },
      };
      descriptors.push(descriptor);
      return descriptor;
    },
    launch: (executable, args, purpose, pipes, deviceFd) => {
      const process = new StandInProcess({ executable, args, purpose, pipes, deviceFd }, 4000 + launched.length);
      launched.push(process);
      (on[purpose] ?? defaults[purpose])(process);
      return process;
    },
  };
  return device;
}
