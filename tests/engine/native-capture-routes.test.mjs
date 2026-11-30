// engine/src/device/native-device-capture.js: the session's loopback view and the same view served by the emulator's
// listener (servePreview), with a stand-in for the native helper (native-capture-helper.mjs). The view answers only
// same-origin requests on its own host and token, and a control only as exact local JSON for the current session; the
// page, its scripts and the device artwork are served, and a control posted to it is the service's. Each scenario's
// answers are compared with their expected copy in tests/engine/native-capture-routes/ (expected.mjs).
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { expectedCopies } from "./expected.mjs";
import { call, callAt, captureService, steps, until } from "./native-capture-fixture.mjs";
import { VIDEO } from "./native-capture-helper.mjs";

const matches = expectedCopies(new URL("./native-capture-routes/", import.meta.url));
const REPOSITORY = fileURLToPath(new URL("../../", import.meta.url));
const CLIENT = "engine/src/device-capture/native-client.js";
// Two of the view's artwork routes, each with the skin it must serve, written out so that a wrong mapping is seen.
const ARTWORK = {
  "assets/devices/chromatic-codex.webp": "player/skins/codex/skin.webp",
  "assets/devices/chromatic-transparent-green.webp": "player/skins/transparent-green/skin.webp",
};

/** A file's answer (a `raw` call), its body compared with the repository's file `source`, which it must be. */
async function served(answering, source) {
  const { bytes, body, ...answer } = await answering;
  if (!bytes.length) return answer;
  const same = bytes.equals(await readFile(path.join(REPOSITORY, source)));
  return { ...answer, body: same ? "<its source file>" : `<not ${source}: ${body}>` };
}

test("the session's view refuses what is not a same-origin request for the current session", async (t) => {
  const { service, projectRoot, helper, normalize } = await captureService(t);
  const s = steps(matches, normalize);
  await service.open(projectRoot, 1);
  const { sessionId, generation } = service.status();
  const view = new URL(service.status().url);
  const control = (fields, options = {}) => call(service, "control", { method: "POST", body: { sessionId, generation, ...fields }, ...options });
  s.add("another host", await call(service, "status", { headers: { host: `localhost:${view.port}` } }));
  s.add("another origin", await call(service, "status", { headers: { origin: "http://example.com" } }));
  s.add("a cross-site fetch", await call(service, "status", { headers: { "sec-fetch-site": "cross-site" } }));
  s.add("another token", await call(service, "status", { path: `/${"0".repeat(64)}/status` }));
  s.add("no token", await call(service, "status", { path: "/status" }));
  s.add("an escaped route", await call(service, "status%20"));
  s.add("a route not served", await call(service, "nothing"));
  s.add("a frame before any arrived", await call(service, "live-frame"));
  s.add("a capture not saved", await call(service, "captures/0e0e0e0e-0000-4000-8000-00000000000e"));
  s.add("PUT", await call(service, "status", { method: "PUT" }));
  s.add("a POST without an origin", await control({ action: "list_devices" }, { headers: { origin: undefined } }));
  s.add("a POST of text", await control({ action: "list_devices" }, { headers: { "content-type": "text/plain" } }));
  s.add("a POST without a length", await control({ action: "list_devices" }, { headers: { "content-length": undefined, "transfer-encoding": "chunked" } }));
  s.add("a POST to status", await call(service, "status", { method: "POST", body: { sessionId, generation, action: "list_devices" } }));
  s.add("a POST that is not JSON", await call(service, "control", { method: "POST", body: "{" }));
  s.add("another session", await control({ sessionId: "0d0d0d0d-0000-4000-8000-00000000000d", action: "list_devices" }));
  s.add("an action not known", await control({ action: "explode" }));
  s.add("enable with a duration", await control({ action: "enable", durationMs: 1000 }));
  s.add("a tab for listing", await control({ action: "list_devices", tab: "recording" }));
  s.add("audio for listing", await control({ action: "list_devices", audio: true }));
  s.add("connect without a selection", await control({ action: "connect" }));
  s.add("close with a duration", await control({ action: "close", durationMs: 1000 }));
  s.add("open settings", await control({ action: "open_settings", tab: "recording" }));
  s.add("list devices", await control({ action: "list_devices" }));
  const { inventoryId } = service.status().devices;
  // Hold the first preview read so the poll cannot publish a cached frame before Enable replies.
  const releaseFrame = helper().hold("live_frame");
  try {
    s.add("connect", await control({ action: "connect", inventoryId, selection: VIDEO }));
    const enabled = await control({ action: "enable" });
    // The poll can start measuring before the frame read finishes. Compare its metrics at Close.
    delete enabled.body?.status?.previewCacheMetrics;
    s.add("enable on Linux", enabled);
  } finally {
    releaseFrame();
  }
  // The service's own poll measures the connection once it sees a frame: closed before that, it would have nothing to
  // report, and when it does depends on the poll's timing.
  await until(() => service.status().previewCacheMetrics, "the poll to see a frame");
  s.add("close", await control({ action: "close" }));
  await until(() => !service.status().active, "the session to close");
  s.add("after closing", service.status());
  await s.check("guards");
});

test("the session's view serves its page, scripts and device artwork", async (t) => {
  const { service, projectRoot, normalize } = await captureService(t);
  const synthetic = await captureService(t, { reviewFixture: true });
  const s = steps(matches, normalize);
  await service.open(projectRoot, 1);
  await synthetic.service.open(synthetic.projectRoot, 1);
  s.add("the page", await call(service, ""));
  s.add("the synthetic review's page", await call(synthetic.service, ""));
  s.add("its client script", await served(call(service, "device-capture/native-client.js", { raw: true }), CLIENT));
  const head = call(service, "device-capture/native-client.js", { method: "HEAD", raw: true });
  s.add("HEAD its client script", await served(head, CLIENT));
  for (const [image, skin] of Object.entries(ARTWORK)) s.add(image, await served(call(service, image, { raw: true }), skin));
  await s.check("assets");
});

test("the emulator's listener serves the same view for the selected project only", async (t) => {
  const { service, projectRoot, deselect, normalize } = await captureService(t);
  const s = steps(matches, normalize);
  let generation = 1;
  const listener = createServer((request, response) => {
    const route = request.url.slice("/device/".length);
    void service.servePreview(request, response, projectRoot, generation, route, `http://127.0.0.1:${listener.address().port}`);
  });
  await new Promise((resolve) => listener.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => listener.close(resolve)));
  const base = `http://127.0.0.1:${listener.address().port}/device/`;
  s.add("status, which opens the session", await callAt(base, "status"));
  s.add("its client script", await served(callAt(base, "device-capture/native-client.js", { raw: true }), CLIENT));
  s.add("another host", await callAt(base, "status", { headers: { host: "localhost" } }));
  s.add("another port", await callAt(base, "status", { headers: { host: "127.0.0.1:1" } }));
  s.add("a route not served", await callAt(base, "nothing"));
  s.add("an escaped route", await callAt(base, "status%20"));
  const { sessionId } = service.status();
  s.add("list devices", await callAt(base, "control", { method: "POST", body: { sessionId, generation: 1, action: "list_devices" } }));
  generation = 2;
  s.add("another generation", await callAt(base, "status"));
  generation = 1;
  deselect();
  s.add("the project deselected", await callAt(base, "status"));
  await s.check("preview");
});
