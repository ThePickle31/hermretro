// engine/src/device/native-device-capture.js: the session's loopback view and the same view served by the emulator's
// listener (servePreview), with a stand-in for the native helper (native-capture-helper.mjs). The view answers only
// same-origin requests on its own host and token, and a control only as exact local JSON for the current session; the
// page, its scripts and the device artwork are served, and a control posted to it is the service's. Each scenario's
// answers are compared with their expected copy in tests/engine/native-capture-routes/ (expected.mjs).
import { createServer } from "node:http";
import test from "node:test";

import { DEVICE_CAPTURE_IMAGES } from "../../engine/src/device-capture/page.js";
import { expectedCopies } from "./expected.mjs";
import { call, callAt, captureService, steps, until } from "./native-capture-fixture.mjs";
import { VIDEO } from "./native-capture-helper.mjs";

const matches = expectedCopies(new URL("./native-capture-routes/", import.meta.url));

test("the session's view refuses what is not a same-origin request for the current session", async (t) => {
  const { service, projectRoot, normalize } = await captureService(t);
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
  s.add("connect", await control({ action: "connect", inventoryId, selection: VIDEO }));
  s.add("enable on Linux", await control({ action: "enable" }));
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
  s.add("its client script", await call(service, "device-capture/native-client.js"));
  s.add("HEAD its client script", await call(service, "device-capture/native-client.js", { method: "HEAD" }));
  for (const image of DEVICE_CAPTURE_IMAGES.slice(0, 2)) s.add(image, await call(service, image));
  await s.check("assets");
});

test("the emulator's listener serves the same view for the selected project only", async (t) => {
  const { service, projectRoot, deselect, normalize } = await captureService(t);
  const s = steps(matches, normalize);
  let generation = 1;
  const listener = createServer((request, response) => {
    const route = request.url.slice("/device/".length);
    void service.servePreview(request, response, projectRoot, generation, route, `http://${request.headers.host}`);
  });
  await new Promise((resolve) => listener.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => listener.close(resolve)));
  const base = `http://127.0.0.1:${listener.address().port}/device/`;
  s.add("status, which opens the session", await callAt(base, "status"));
  s.add("its client script", await callAt(base, "device-capture/native-client.js"));
  s.add("another host", await callAt(base, "status", { headers: { host: "localhost" } }));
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
