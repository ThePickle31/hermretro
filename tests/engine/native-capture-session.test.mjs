// engine/src/device/native-device-capture.js: a device capture session from opening to closing, with a stand-in for
// the native helper (native-capture-helper.mjs): a Linux session (devices, a connection, preview frames, a screenshot,
// a live frame, a recording and its receipt, settings, disconnecting and closing), a macOS session (enabling capture
// and its permissions, USB audio, timed frames, turning capture off), and the ways a session fails (a frame release not
// confirmed, a frame from another connection, the helper failing, a partial or conflicting receipt, a selection the
// session did not list, a shutdown the helper does not confirm, the project deselected, a helper that cannot start, Linux
// support only with its helper, and opening refused), and the page's scripts served as the service read them when it was made. Each scenario's steps are compared with their expected copy in tests/engine/native-capture-session/
// (expected.mjs).
import assert from "node:assert/strict";
import { chmod, cp, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { ASSETS } from "../../engine/src/device/native-capture-view.js";

import { expectedCopies } from "./expected.mjs";
import { call, captureService, retried, settled, steps, until } from "./native-capture-fixture.mjs";
import { AUDIO, CONNECTION, INVENTORY, JPEG, NATIVE_SESSION, RECONNECTION, VIDEO, sha256 } from "./native-capture-helper.mjs";

const matches = expectedCopies(new URL("./native-capture-session/", import.meta.url));
const connect = (selection = VIDEO, inventoryId = INVENTORY) => ["connect", undefined, { inventoryId, selection }];
const after = (frameId) =>
  JSON.stringify({ nativeSessionId: NATIVE_SESSION, frameId, sha256: sha256(JPEG), connectionId: CONNECTION, previewSequence: frameId });
const frame = (service, frameId) => () => service.status().latestFrame?.frameId === frameId;

test("a Linux session: devices, a connection, frames, a screenshot, a live frame, a recording, settings and closing", async (t) => {
  const { service, projectRoot, helper, normalize } = await captureService(t);
  const s = steps(matches, normalize);
  s.add("before opening", { availability: service.availability(), busy: service.busy, status: service.status(), traced: service.status(undefined, true) });
  s.add("open", await service.open(projectRoot, 1));
  s.add("open again", await service.open(projectRoot, 1));
  s.add("open another project", await settled(service.open(path.join(projectRoot, "other"), 1)));
  s.add("connect before listing devices", await service.control(...connect()));
  s.add("list devices", await service.control("list_devices"));
  s.add("connect", await service.control(...connect()));
  await until(frame(service, 1), "the first frame");
  s.add("status with a frame", service.status());
  s.add("GET status", await call(service, "status"));
  s.add("GET live-frame", await call(service, "live-frame"));
  s.add("HEAD live-frame", await call(service, "live-frame", { method: "HEAD" }));
  s.add("GET live-frame-next, nothing newer", await call(service, "live-frame-next", { headers: { "x-chromatic-after-identity": after(1) } }));
  await helper().publish();
  await until(frame(service, 2), "the second frame");
  s.add("GET live-frame-next, a newer frame", await call(service, "live-frame-next", { headers: { "x-chromatic-after-identity": after(1) } }));
  s.add("GET live-frame-next, a bad identity", await call(service, "live-frame-next", { headers: { "x-chromatic-after-identity": "{" } }));
  s.add("GET live-frame-timed on Linux", await call(service, "live-frame-timed"));
  s.add("screenshot", await service.control("screenshot"));
  const screenshot = service.status().lastCapture.id;
  s.add("GET the screenshot", await call(service, `captures/${screenshot}`));
  s.add("GET its metadata", await call(service, `captures/${screenshot}/metadata`));
  s.add("read the screenshot", await service.readCapture(screenshot));
  const live = await service.control("live_frame");
  s.add("live frame", live);
  s.add("read the live frame", await service.readCapture(live.frameId));
  s.add("read a capture that is not there", await service.readCapture("0e0e0e0e-0000-4000-8000-00000000000e"));
  s.add("record for 999 ms", await settled(service.control("start_recording", 999)));
  s.add("a duration for a screenshot", await settled(service.control("screenshot", 1000)));
  const started = await service.control("start_recording", 1000);
  s.add("start recording", started);
  await until(() => service.status(started.captureId).recording.state === "recording", "the recording to start");
  s.add("start a second recording", await service.control("start_recording", 1000));
  await helper().finishRecording();
  await until(() => service.status(started.captureId).recording.state === "complete", "the recording to be published");
  await until(() => service.status().observation.recording === null, "a poll to see the recording end");
  s.add("the recording's status", service.status(started.captureId));
  const recording = await service.readCapture();
  s.add("read the latest recording", recording);
  s.add("GET the recording", await call(service, `captures/${recording.capture.id}`));
  s.add("stop recording", await service.control("stop_recording"));
  s.add("open settings", await service.control("open_settings", undefined, undefined, "recording"));
  s.add("connect with USB audio on Linux", await service.control(...connect({ ...VIDEO, ...AUDIO })));
  s.add("enable on Linux", await service.setEnabled(true));
  s.add("disconnect", await service.control("disconnect"));
  s.add("close", await service.control("close"));
  s.add("after closing", { busy: service.busy, status: service.status(), close: await service.control("close") });
  s.add("the helper's requests", helper().log.filter((entry) => entry !== "status"));
  await s.check("linux-session");
});

test("a macOS session: enabling capture and its permissions, USB audio, timed frames, and turning capture off", async (t) => {
  const { service, projectRoot, helper, normalize } = await captureService(t, { platform: "darwin" });
  const s = steps(matches, normalize);
  s.add("open", await service.open(projectRoot, 1));
  s.add("list devices", await service.control("list_devices"));
  s.add("connect before enabling", await service.control(...connect()));
  s.add("permission status", await service.control("permission_status"));
  s.add("enable with USB audio", await service.setEnabled(true, true));
  s.add("connect with USB audio", await service.control(...connect({ ...VIDEO, ...AUDIO })));
  await until(frame(service, 1), "the first frame");
  const sampled = (answer) => answer.headers["x-chromatic-clock-sample-ms"] !== undefined;
  s.add("GET live-frame-timed", await retried(() => call(service, "live-frame-timed"), sampled));
  await helper().publish();
  await until(frame(service, 2), "the second frame");
  const next = { headers: { "x-chromatic-after-identity": after(1) } };
  s.add("GET live-frame-next-timed", await retried(() => call(service, "live-frame-next-timed", next), sampled));
  // A poll reading the status when capture is turned off: the poll disconnects once its read ends.
  const release = helper().hold("status");
  await until(() => helper().held > 0, "a poll's status read");
  s.add("GET live-frame-timed while a poll reads", await call(service, "live-frame-timed"));
  s.add("turn capture off while a poll reads", await service.setEnabled(false));
  release();
  await until(() => service.status().observation.connection === "disconnected", "the poll's disconnect");
  s.add("status, capture off", service.status());
  s.add("a screenshot with capture off", await service.control("screenshot"));
  s.add("close", await service.control("close"));
  s.add("the helper's requests", helper().log.filter((entry) => entry !== "status"));
  await s.check("macos-session");
});

test("a frame whose release the helper does not confirm ends the session's capture", async (t) => {
  const { service, projectRoot, helper, normalize } = await captureService(t);
  const s = steps(matches, normalize);
  await service.open(projectRoot, 1);
  await service.control("list_devices");
  helper().failures.set("release_frame", new Error("The lease was lost."));
  s.add("connect", await service.control(...connect()));
  await until(() => service.status().frameReleaseFailure, "the failed release");
  s.add("status", service.status(undefined, true));
  s.add("connect again", await service.control(...connect()));
  s.add("a screenshot", await service.control("screenshot"));
  s.add("enable", await service.setEnabled(true));
  s.add("close", await service.control("close"));
  await s.check("frame-release");
});

test("a frame read for one connection is not published once the status shows another", async (t) => {
  const { service, projectRoot, helper, normalize } = await captureService(t);
  const s = steps(matches, normalize);
  await service.open(projectRoot, 1);
  await service.control("list_devices");
  await service.control(...connect());
  await until(frame(service, 1), "the first frame");
  // A poll selects a frame from its status; while it reads that frame, the helper reconnects (to `connection`) and says
  // so. Read after the reconnect (`answered` false), the frame is the new connection's, which the poll did not select;
  // read before it, the frame is the old connection's, which the status no longer shows. Neither is published. The
  // next poll's status read is held until the mismatch is recorded, so that poll cannot publish over it first.
  const reconnectDuring = async (connection, answered) => {
    const release = helper().hold("live_frame", { answered });
    await helper().publish();
    await until(() => helper().held > 0, "a poll's frame read");
    helper().connectionId = connection;
    await helper().publish();
    helper().onEvent({ event: "status", status: helper().status() });
    const releaseStatus = helper().hold("status");
    release();
    await until(() => service.status().frameIdentityFailure, "the mismatch");
    return releaseStatus;
  };
  const releaseFirst = await reconnectDuring(RECONNECTION, false);
  s.add("a frame of the new connection, read for the old", service.status());
  releaseFirst();
  await until(frame(service, 3), "the new connection's frame");
  s.add("the next poll's frame", service.status());
  const releaseSecond = await reconnectDuring(CONNECTION, true);
  s.add("a frame of the old connection, read before the reconnect", service.status());
  releaseSecond();
  await until(frame(service, 5), "the frame after the second reconnect");
  s.add("the next poll's frame, again", service.status());
  s.add("close", await service.control("close"));
  await s.check("frame-identity");
});

test("the helper's failure fails its recording, and a release it does not confirm is reported", async (t) => {
  const { service, projectRoot, helper, normalize } = await captureService(t);
  const s = steps(matches, normalize);
  await service.open(projectRoot, 1);
  await service.control("list_devices");
  await service.control(...connect());
  await until(frame(service, 1), "the first frame");
  const { captureId } = await service.control("start_recording", 2000);
  await until(() => service.status(captureId).recording.state === "recording", "the recording to start");
  helper().fail({ code: "DEVICE_LOST", message: "The device went away." });
  await until(() => service.status().observation.recording === null, "a poll to read the failed status");
  s.add("after the helper fails", service.status(captureId));
  helper().onEvent({ event: "closed", sessionId: NATIVE_SESSION, stateSequence: 99, devicesReleased: false });
  s.add("after it closes without releasing", service.status(captureId));
  s.add("close", await service.control("close"));
  await s.check("helper-failure");
});

test("a partial recording keeps its file, and a second receipt that differs is refused", async (t) => {
  const { service, projectRoot, helper, normalize } = await captureService(t);
  const s = steps(matches, normalize);
  await service.open(projectRoot, 1);
  await service.control("list_devices");
  await service.control(...connect());
  await until(frame(service, 1), "the first frame");
  const { captureId } = await service.control("start_recording", 1000);
  await until(() => service.status(captureId).recording.state === "recording", "the recording to start");
  const receipt = { state: "partial", reason: "disconnect", error: { code: "CUT_SHORT", message: "The recording was cut short." } };
  await helper().finishRecording(receipt);
  await until(() => service.status(captureId).recording.state === "partial", "the partial recording");
  await until(() => service.status().observation.recording === null, "a poll to see the recording end");
  s.add("the partial recording", service.status(captureId));
  helper().recording = { captureId, requestedDurationMs: 1000 };
  await helper().finishRecording({ ...receipt, videoSamples: 61 });
  await until(() => service.status().error?.includes("conflicting"), "the conflicting receipt");
  await until(() => service.status().observation.recording === null, "a poll to see the recording end");
  s.add("a second, different receipt", service.status(captureId));
  s.add("read it", await service.readCapture(captureId));
  s.add("close", await service.control("close"));
  await s.check("partial-recording");
});

test("a connection is made only with a selection from the session's current device list", async (t) => {
  const { service, projectRoot, normalize } = await captureService(t);
  const s = steps(matches, normalize);
  await service.open(projectRoot, 1);
  s.add("record before connecting", await service.control("start_recording", 1000));
  await service.control("list_devices");
  s.add("a device not listed", await service.control(...connect({ videoId: "video-9", videoLabel: "Chromatic - Player 09" })));
  s.add("another inventory", await service.control(...connect(VIDEO, "0f0f0f0f-0000-4000-8000-00000000000f")));
  s.add("no selection", await service.control("connect"));
  s.add("a selection for listing", await settled(service.control("list_devices", undefined, { inventoryId: INVENTORY, selection: VIDEO })));
  s.add("close", await service.control("close"));
  await s.check("selection");
});

test("a shutdown the helper does not confirm keeps the session reserved", async (t) => {
  const { service, projectRoot, helper, normalize } = await captureService(t);
  const s = steps(matches, normalize);
  await service.open(projectRoot, 1);
  await service.control("list_devices");
  helper().closeError = new Error("The helper did not stop.");
  s.add("close", await settled(service.control("close")));
  s.add("status", { busy: service.busy, status: service.status() });
  s.add("close again", await settled(service.control("close")));
  s.add("open again", await settled(service.open(projectRoot, 1)));
  await s.check("unconfirmed-shutdown");
});

test("a session closes when its project is no longer selected", async (t) => {
  const { service, projectRoot, deselect, normalize } = await captureService(t);
  const s = steps(matches, normalize);
  await service.open(projectRoot, 1);
  await service.control("list_devices");
  deselect();
  await until(() => !service.status().active, "the session to close");
  s.add("status", service.status());
  s.add("a control", await service.control("list_devices"));
  s.add("read a capture", await service.readCapture());
  s.add("enable", await settled(service.setEnabled(true)));
  s.add("open", await settled(service.open(projectRoot, 1)));
  await s.check("deselected");
});

test("a helper that cannot start on this system is reported, and the session stays open", async (t) => {
  const reports = {};
  for (const platform of ["win32", "darwin", "linux"]) {
    const { service, projectRoot, normalize } = await captureService(t, { platform, helperFactory: undefined });
    await service.open(projectRoot, 1);
    reports[platform] = JSON.parse(normalize({ availability: service.availability(), list: await service.control("list_devices") }));
  }
  await matches("helpers", `${JSON.stringify(reports, null, 2)}\n`);
});

test("Linux capture is supported only where the build has this architecture's helper, executable, not its manifest alone", async (t) => {
  const build = await mkdtemp(path.join(tmpdir(), "native-capture-build-"));
  t.after(() => rm(build, { recursive: true, force: true }));
  const shipped = fileURLToPath(new URL("../../engine/native/capture/linux/manifest.json", import.meta.url));
  const manifest = path.join(build, "manifest.json");
  await cp(shipped, manifest);
  const supported = async () => {
    const { service } = await captureService(t, { helperFactory: undefined, linuxHelperManifest: manifest });
    return service.availability().supported;
  };
  assert.equal(await supported(), false);
  await mkdir(path.join(build, process.arch));
  await writeFile(path.join(build, process.arch, "ffmpeg"), "", { mode: 0o644 });
  assert.equal(await supported(), false);
  await chmod(path.join(build, process.arch, "ffmpeg"), 0o755);
  assert.equal(await supported(), true);
});

test("opening is refused for a project not selected, invalid artwork, and a trace change while connected; a traced session", async (t) => {
  const artwork = await realpath(await mkdtemp(path.join(tmpdir(), "native-capture-artwork-")));
  t.after(() => rm(artwork, { recursive: true, force: true }));
  const { service, projectRoot, helper, normalize } = await captureService(t);
  const missing = await captureService(t, { deviceAssetsRoot: artwork });
  const s = steps(matches, normalize);
  s.add("a project not selected", await settled(service.open(path.join(projectRoot, "other"), 1)));
  s.add("another generation", await settled(service.open(projectRoot, 2)));
  s.add("missing artwork", (await settled(missing.service.open(missing.projectRoot, 1))).rejected.replace(artwork, "<artwork>"));
  s.add("open with a trace", await service.open(projectRoot, 1, true));
  await service.control("list_devices");
  await service.control(...connect());
  await until(frame(service, 1), "the first frame");
  s.add("traced status", service.status(undefined, true));
  s.add("turn the trace off while connected", await settled(service.open(projectRoot, 1, false)));
  // The helper reports the connection ended while a poll is reading: the trace waits for that poll, then follows.
  const release = helper().hold("status");
  await until(() => helper().held > 0, "a poll's status read");
  Object.assign(helper(), { connection: "disconnected", selection: null, latest: null });
  helper().onEvent({ event: "status", status: helper().status() });
  s.add("traced status, the connection ending while a poll reads", service.status(undefined, true));
  release();
  const transition = () => service.status(undefined, true).diagnosticTraceTransition?.state;
  await until(() => transition() === "awaiting-next-identified-status", "the trace to follow the poll");
  s.add("traced status after the poll", service.status(undefined, true));
  await service.control("disconnect");
  s.add("turn the trace off disconnected", await retried(() => settled(service.open(projectRoot, 1, false)), (result) => result.resolved));
  s.add("close", await service.control("close"));
  await s.check("opening");
});

test("the page serves its scripts as the service read them when it was made, and fails to open without one", async (t) => {
  const scripts = await realpath(await mkdtemp(path.join(tmpdir(), "native-capture-scripts-")));
  t.after(() => rm(scripts, { recursive: true, force: true }));
  const source = fileURLToPath(new URL("../../engine/src/", import.meta.url));
  for (const name of ASSETS) await cp(path.join(source, name), path.join(scripts, name), { recursive: true });
  const { service, projectRoot } = await captureService(t, { assetsRoot: scripts });
  await service.scripts;
  const client = path.join(scripts, "device-capture/native-client.js");
  const original = await readFile(client);
  // The engine's tree updated in place after the service started: the page it serves keeps the scripts it read.
  await writeFile(client, 'import "./native-client-new.js";\n');
  await service.open(projectRoot, 1);
  const served = await call(service, "device-capture/native-client.js", { raw: true });
  assert.equal(served.status, 200);
  assert.deepEqual(served.bytes, original);
  await rm(path.join(scripts, "device-capture/native-page.js"));
  const missing = await captureService(t, { assetsRoot: scripts });
  assert.match(
    (await settled(missing.service.open(missing.projectRoot, 1))).rejected,
    /^Annotation input must be a canonical regular file: device-capture.native-page\.js$/,
  );
});
