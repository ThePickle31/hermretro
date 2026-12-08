// The Linux capture helper (engine/src/device-capture/linux-helper.js) through its test seam, its video nodes and
// FFmpeg played by linux-helper-stand-in.mjs. Each scenario's requests, answers and events, the processes it launched,
// the descriptors it opened and the files it left are compared with an expected copy (expected.mjs), with what changes
// from run to run (ids, times, durations, the session's folder) normalized.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, readdir, realpath, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import test from "node:test";

import { LinuxNativeHelper } from "../../engine/src/device-capture/linux-helper.js";
import { NATIVE_LIMITS } from "../../engine/src/device-capture/native-protocol.js";
import { expectedCopies } from "./expected.mjs";
import { JPEG, PNG } from "./native-capture-helper.mjs";
import { NOT_CAPTURE, WEBM, standInDevice, videoNode } from "./linux-helper-stand-in.mjs";

const matches = expectedCopies(new URL("./linux-helper/", import.meta.url));
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const MEDIA = new Map([
  [sha256(JPEG), "<the JPEG frame>"],
  [sha256(PNG), "<the PNG screenshot>"],
  [sha256(WEBM), "<a WebM packet>"],
]);
const CAPTURE = "00000000-0000-4000-8000-0000000000c1";
const SECOND_CAPTURE = "00000000-0000-4000-8000-0000000000c2";
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g;
const TIME = /\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z/g;

/** An error as what a caller can read of it. */
const described = (error) => ({
  message: error.message,
  ...(error.code === undefined ? {} : { code: error.code }),
  ...(error.uncertain === undefined ? {} : { uncertain: error.uncertain }),
});

/** Waits for `check()` to hold, as the helper's own timers and the stand-in's processes make it hold. */
async function until(check, what, ms = 30_000) {
  const end = Date.now() + ms;
  while (!check()) {
    if (Date.now() > end) throw new Error(`Timed out waiting for ${what}.`);
    await delay(5);
  }
}

/** A helper on a stand-in device (`options` as standInDevice takes them), with its transcript. */
async function session(t, options) {
  const directory = await realpath(await mkdtemp(path.join(await realpath(tmpdir()), "chromatic-native-capture-")));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const device = standInDevice(options);
  const transcript = [];
  const requested = new WeakSet();
  const helper = await LinuxNativeHelper.attach(
    directory,
    (event) => transcript.push({ event: structuredClone(event) }),
    device.io,
  );
  t.after(() => helper.close().catch(() => {}));
  /** Sends `action` and writes it and its answer (or error) in the transcript. */
  const call = async (action, fields) => {
    if (fields !== undefined) requested.add(fields);
    transcript.push({ request: action, ...(fields === undefined ? {} : { fields }) });
    try {
      const result = await helper.request(action, fields);
      transcript.push({ answer: structuredClone(result ?? null) });
      return result;
    } catch (error) {
      transcript.push({ error: described(error) });
      return error;
    }
  };
  /** The scenario so far, normalized, compared with its expected copy `name`. */
  const pin = async (name) => {
    const ids = new Map();
    const normalize = (text) =>
      text
        .split(directory)
        .join("<session>")
        .replace(TIME, "<time>")
        .replace(UUID, (id) => {
          if (!ids.has(id)) ids.set(id, `<uuid-${ids.size + 1}>`);
          return ids.get(id);
        });
    // What the helper measured, not what a request asked for.
    const replacer = function (key, value) {
      if (["durationMs", "deadlineUnixMs"].includes(key) && typeof value === "number" && !requested.has(this))
        return `<${key}>`;
      if (key === "sessionId" && value === helper.ready.sessionId) return "<session-id>";
      if (typeof value === "string" && MEDIA.has(value)) return MEDIA.get(value);
      return value;
    };
    const record = {
      transcript,
      launched: device.launched.map((process) => ({
        purpose: process.purpose,
        executable: process.executable,
        args: process.args,
        pipes: Object.keys(process.pipes),
        deviceFd: process.deviceFd ?? null,
        inputs: process.inputs.map(sha256),
        stops: process.stops,
        closed: process.closed,
      })),
      descriptors: device.descriptors.map((item) => ({ node: item.node.name, fd: item.fd, closed: item.closed })),
    };
    const text = normalize(JSON.stringify(record, replacer, 1));
    const files = [];
    for (const name of await readdir(directory)) {
      const bytes = await readFile(path.join(directory, name));
      const mode = ((await stat(path.join(directory, name))).mode & 0o777).toString(8);
      files.push({ name: normalize(name), mode, bytes: bytes.length, sha256: MEDIA.get(sha256(bytes)) ?? sha256(bytes) });
    }
    files.sort((a, b) => (a.name < b.name ? -1 : 1));
    await matches(name, `${JSON.stringify({ ...JSON.parse(text), files }, null, 1)}\n`);
  };
  const connect = async () => {
    const inventory = await call("list");
    return call("connect", {
      inventoryId: inventory.inventoryId,
      selection: { videoDeviceId: inventory.videoDevices[0].deviceId },
    });
  };
  return { helper, device, transcript, call, pin, connect, process: (purpose) => device.launched.findLast((item) => item.purpose === purpose) };
}

test("the helper lists at most four Chromatics from the first eight capture nodes it queries", async (t) => {
  const nodes = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((index) => videoNode(index, [1, 6].includes(index) ? NOT_CAPTURE : undefined));
  const { call, pin } = await session(t, { nodes, total: 12 });
  await call("list");
  await call("close");
  await pin("list");
});

test("a node query that fails, or that answers no formats, fails the list", async (t) => {
  const nodes = [videoNode(0, "[video4linux2,v4l2 @ 0x1] Permission denied\n", 1)];
  const { call, pin } = await session(t, { nodes });
  await call("list");
  nodes[0].query = { stderr: "", exitCode: 0 };
  await call("list");
  await call("close");
  await pin("list-failures");
});

test("the helper connects, writes the latest frame for each status, takes a screenshot and disconnects", async (t) => {
  const { call, pin, connect, process } = await session(t, { nodes: [videoNode(0)] });
  await connect();
  // A stop with no recording leaves the preview running.
  await call("stop_recording");
  await call("status");
  for (let index = 0; index < 3; index++) {
    await process("preview").frame();
    await call("status");
  }
  await call("status");
  await call("live_frame");
  await call("screenshot");
  await call("disconnect");
  await call("status");
  await call("close");
  await pin("preview");
});

test("a recording runs until it is stopped, the preview starts again, and a session records at most twice", async (t) => {
  const { helper, call, pin, connect, process } = await session(t, { nodes: [videoNode(0)] });
  await connect();
  await call("start_recording", { durationMs: 5000, captureId: CAPTURE });
  for (let index = 0; index < 3; index++) await process("recording").packet();
  await call("status");
  await call("stop_recording");
  assert.equal(helper.connection, "connected");
  await call("start_recording", { durationMs: 5000, captureId: SECOND_CAPTURE });
  await process("recording").packet();
  await call("disconnect");
  await connect();
  await call("start_recording", { durationMs: 5000, captureId: "00000000-0000-4000-8000-0000000000c3" });
  await call("close");
  await pin("recording");
});

test("a recording never replaces a file: a capture ID used before is refused", async (t) => {
  const { call, pin, connect, process } = await session(t, { nodes: [videoNode(0)] });
  await connect();
  await call("start_recording", { durationMs: 5000, captureId: CAPTURE });
  await process("recording").packet();
  await call("stop_recording");
  await call("start_recording", { durationMs: 5000, captureId: CAPTURE });
  await call("status");
  await call("close");
  await pin("recording-reused-id");
});

test("a recording past its byte limit keeps its partial file and ends the connection", async (t) => {
  const { transcript, call, pin, connect, process } = await session(t, { nodes: [videoNode(0)] });
  await connect();
  await call("start_recording", { durationMs: 5000, captureId: CAPTURE });
  const recording = process("recording");
  await recording.packet();
  await recording.send(4, Buffer.alloc(NATIVE_LIMITS.maxRecordingBytes - WEBM.length + 1));
  // The connection fails first; the recording finishes once its file is synced and closed.
  await until(() => transcript.some((item) => item.event?.event === "recording_finished"), "the recording's end");
  await call("status");
  await call("close");
  await pin("recording-limit");
});

test("a session takes at most its screenshot limit", async (t) => {
  const { call, pin, connect } = await session(t, { nodes: [videoNode(0)] });
  await connect();
  for (let index = 0; index <= NATIVE_LIMITS.maxScreenshots; index++) await call("screenshot");
  await call("close");
  await pin("screenshot-limit");
});

test("a recording that reaches its duration finishes on its own, and a stop after it leaves the preview running", async (t) => {
  const { helper, transcript, call, pin, connect, process, device } = await session(t, { nodes: [videoNode(0)] });
  await connect();
  const before = Date.now();
  const started = await call("start_recording", { durationMs: 1000, captureId: CAPTURE });
  const after = Date.now();
  // The times the copy normalizes: the deadline is the request's time plus its duration, and the recording ran for it.
  assert.ok(started.recording.deadlineUnixMs >= before + 1000 && started.recording.deadlineUnixMs <= after + 1000);
  assert.ok(started.recording.durationMs >= 0 && started.recording.durationMs < 1000);
  await process("recording").packet();
  await process("recording").packet();
  await until(() => transcript.some((item) => item.event?.event === "recording_finished"), "the recording's end");
  const finished = transcript.find((item) => item.event?.event === "recording_finished").event.recording;
  // A timer can fire a fraction of a millisecond before performance.now() reaches its deadline.
  assert.ok(finished.durationMs >= 990 && finished.durationMs <= 1000 + 15000, `${finished.durationMs} ms`);
  await until(() => helper.connection === "connected" && device.launched.at(-1).purpose === "preview", "the preview");
  const preview = process("preview");
  await call("stop_recording");
  assert.equal(helper.connection, "connected");
  assert.equal(process("preview"), preview);
  await preview.frame();
  await call("status");
  await call("close");
  await pin("recording-duration");
});

/** Asserts that `answer` is still unanswered a while after it was asked: it waits for a device open that is held. */
async function heldBy(answer) {
  assert.equal(await Promise.race([answer.then(() => "answered"), delay(200).then(() => "waiting")]), "waiting");
}

/**
 * Holds the device's next open until the returned function is called; `opened` runs as it opens, `closed` once its
 * descriptor has closed.
 */
function holdOpen(device, opened = () => {}, closed = () => {}) {
  const open = device.io.open;
  let release;
  const released = new Promise((resolve) => (release = resolve));
  device.io.open = async (node) => {
    await released;
    opened();
    const descriptor = await open(node);
    const close = descriptor.close;
    descriptor.close = async () => {
      await close();
      closed();
    };
    return descriptor;
  };
  return release;
}

test("a disconnect as a recording reaches its deadline waits for the preview it reopens, then closes it", async (t) => {
  const on = {};
  const { helper, transcript, call, pin, connect, process } = await session(t, { nodes: [videoNode(0)], on });
  await connect();
  const first = process("preview");
  // The reopened preview holds its first frame, so the disconnect arrives while the recording is still finishing.
  on.preview = () => {};
  await call("start_recording", { durationMs: 1000, captureId: CAPTURE });
  await process("recording").packet();
  await until(() => process("preview") !== first, "the reopened preview");
  const disconnected = call("disconnect");
  await process("preview").frame();
  await disconnected;
  assert.equal(helper.connection, "disconnected");
  assert.equal(process("preview").stops, 1);
  assert.ok(transcript.every((item) => item.event?.event !== "fatal"));
  await call("close");
  await pin("recording-deadline-disconnect");
});

test("a disconnect as a recording reaches its deadline fails when the reopened preview's device release is unconfirmed", async (t) => {
  const { transcript, call, pin, connect, process, device } = await session(t, { nodes: [videoNode(0)] });
  await connect();
  await call("start_recording", { durationMs: 1000, captureId: CAPTURE });
  await process("recording").packet();
  // The preview's reopening waits at its device's open until the disconnect has arrived, and that descriptor's close fails.
  const reopen = holdOpen(device, () => (device.closeFails = true));
  await until(() => transcript.some((item) => item.event?.event === "recording_finished"), "the recording's end");
  const disconnected = call("disconnect");
  reopen();
  const error = await disconnected;
  assert.equal(error.code, "LINUX_CLOSE_UNKNOWN");
  assert.equal(process("preview").stops, 1);
  await pin("recording-deadline-disconnect-unconfirmed");
});

test("a close as a recording reaches its deadline reports the devices released once the reopened preview's is", async (t) => {
  const { transcript, call, pin, connect, process, device } = await session(t, { nodes: [videoNode(0)] });
  await connect();
  await call("start_recording", { durationMs: 1000, captureId: CAPTURE });
  await process("recording").packet();
  // The preview's reopening waits at its device's open until the close has arrived.
  const reported = () => transcript.some((item) => item.event?.event === "closed");
  let reportedBeforeRelease;
  const reopen = holdOpen(device, undefined, () => (reportedBeforeRelease = reported()));
  await until(() => transcript.some((item) => item.event?.event === "recording_finished"), "the recording's end");
  const closed = call("close");
  await heldBy(closed);
  assert.ok(!reported());
  reopen();
  await closed;
  assert.equal(reportedBeforeRelease, false, "the reopened descriptor closed before the devices were reported released");
  assert.equal(device.descriptors.length, 4);
  assert.ok(device.descriptors.every((item) => item.closed));
  assert.ok(transcript.every((item) => item.event?.event !== "fatal"));
  await pin("recording-deadline-close");
});

test("a close as a recording reaches its deadline stops the preview it reopens without waiting for its first frame", async (t) => {
  const on = {};
  const { transcript, call, pin, connect, process, device } = await session(t, { nodes: [videoNode(0)], on });
  await connect();
  const first = process("preview");
  // The reopened preview holds its first frame.
  on.preview = () => {};
  await call("start_recording", { durationMs: 1000, captureId: CAPTURE });
  await process("recording").packet();
  await until(() => process("preview") !== first, "the reopened preview");
  const started = Date.now();
  await call("close");
  assert.ok(Date.now() - started < 5000, "the close did not wait for the frame");
  assert.equal(process("preview").stops, 1);
  assert.ok(device.descriptors.every((item) => item.closed));
  assert.ok(transcript.every((item) => item.event?.event !== "fatal" && item.event?.status?.connection !== "failed"));
  await pin("recording-deadline-close-first-frame");
});

test("a first frame that arrives as a close stops the reopened preview leaves the stop to end it", async (t) => {
  const on = {};
  const { transcript, call, pin, connect, process } = await session(t, { nodes: [videoNode(0)], on });
  await connect();
  const first = process("preview");
  on.preview = (preview) => (preview.stopHeld = true);
  await call("start_recording", { durationMs: 1000, captureId: CAPTURE });
  await process("recording").packet();
  await until(() => process("preview") !== first, "the reopened preview");
  const preview = process("preview");
  const closed = call("close");
  await until(() => preview.stops === 1, "the close's stop");
  await preview.frame();
  preview.exit();
  await closed;
  assert.equal(preview.record.signal, null, "the stop ended it, not a kill");
  assert.ok(transcript.every((item) => item.event?.event !== "fatal" && item.event?.status?.connection !== "failed"));
  assert.ok(transcript.some((item) => item.event?.event === "closed"));
  await pin("recording-deadline-close-frame-during-stop");
});

test("a close as a recording reaches its deadline fails when the reopened preview's device release is unconfirmed", async (t) => {
  const { transcript, call, pin, connect, process, device } = await session(t, { nodes: [videoNode(0)] });
  await connect();
  await call("start_recording", { durationMs: 1000, captureId: CAPTURE });
  await process("recording").packet();
  const reopen = holdOpen(device, () => (device.closeFails = true));
  await until(() => transcript.some((item) => item.event?.event === "recording_finished"), "the recording's end");
  const closed = call("close");
  await heldBy(closed);
  reopen();
  const error = await closed;
  assert.equal(error.message, "Linux video descriptor closure is unconfirmed.");
  assert.ok(transcript.every((item) => item.event?.event !== "closed"));
  await pin("recording-deadline-close-unconfirmed");
});

test("a recording whose process or device fails before its first frame is recorded as failed", async (t) => {
  const on = {};
  const { helper, device, call, pin, connect } = await session(t, { nodes: [videoNode(0)], on });
  await connect();
  on.recording = (process) => setImmediate(() => process.exit({ code: 1, stderr: "encoder failed\n" }));
  await call("start_recording", { durationMs: 5000, captureId: CAPTURE });
  await call("status");
  delete on.recording;
  await connect();
  device.openFails = true;
  await call("start_recording", { durationMs: 5000, captureId: SECOND_CAPTURE });
  assert.equal(helper.producer, undefined);
  await call("status");
  await call("close");
  await pin("recording-failures");
});

test("a preview that exits before its first frame, or after it, leaves the connection failed", async (t) => {
  const on = { preview: (process) => setImmediate(() => process.exit({ code: 1, stderr: "no signal\n" })) };
  const { helper, call, pin, connect, process } = await session(t, { nodes: [videoNode(0)], on });
  await connect();
  await call("status");
  delete on.preview;
  await connect();
  process("preview").exit({ code: 1, stderr: "device lost\n" });
  await until(() => helper.connection === "failed", "the failed connection");
  await call("status");
  await call("close");
  await pin("preview-failures");
});

test("a descriptor whose close is unconfirmed ends the session", async (t) => {
  const { device, call, pin } = await session(t, { nodes: [videoNode(0)] });
  device.closeFails = true;
  await call("list");
  await call("status");
  await call("close");
  await pin("close-unconfirmed");
});

test("the helper refuses what it does not do, and requests out of turn", async (t) => {
  const { call, pin, connect } = await session(t, { nodes: [videoNode(0)] });
  await call("request_permission");
  await call("connect", { inventoryId: "none", selection: { videoDeviceId: "none" } });
  const inventory = await call("list");
  const selection = { videoDeviceId: inventory.videoDevices[0].deviceId };
  await call("connect", { inventoryId: "another", selection });
  await call("connect", { inventoryId: inventory.inventoryId, selection: { ...selection, audioDeviceId: "audio" } });
  await call("live_frame");
  await call("start_recording", { durationMs: 5000, captureId: CAPTURE });
  await connect();
  await call("list");
  await call("start_recording", { durationMs: 999, captureId: CAPTURE });
  await call("start_recording", { durationMs: 5000, captureId: "not-an-id" });
  await call("dance");
  await Promise.all([call("status"), call("status")]);
  await call("close");
  await call("close");
  await call("status");
  await pin("refusals");
});
