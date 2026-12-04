// engine/src/device-capture/native-client.js: the capture page's client in a browser (jsdom, native-client-browser.mjs)
// against a capture session's view, its native helper a stand-in (native-capture-fixture.mjs): a Linux page
// (connecting, frames, a screenshot, a recording, disconnecting), a macOS page (enabling capture, settings, timed
// frames and the timing diagnostics), the view inside the player (its toolbar and notices, colors, annotating, hiding
// and showing, leaving; shown again, the color remembered, which only a pick there writes, even of the color shown; a
// color that cannot load, said only of the one picked last), the stage trace across a reconnect, and the ways the page meets failure (a control's reply lost, a control refused,
// the session not answering, each kind of frame it refuses, statuses saying it is connecting, its frame unverified or
// the session no longer active, the helper failing). Each scenario's steps are compared with their expected copy in
// tests/engine/native-client/ (expected.mjs).
import assert from "node:assert/strict";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";

import { expectedCopies } from "./expected.mjs";
import { captureService, steps, until } from "./native-capture-fixture.mjs";
import { browserWindow, pageReader, retold } from "./native-client-browser.mjs";

const matches = expectedCopies(new URL("./native-client/", import.meta.url));
const { mountNativeCapture } = await import("../../engine/src/device-capture/native-client.js");
const { numberClick, rememberPick } = await import("../../engine/src/web-annotations/view-colors.js");
// The host page of the view inside the player: the places the player gives it.
const PLAYER =
  '<!doctype html><html><body><div class="view"></div><div class="actions"></div><div class="footer"></div></body></html>';
// What the helper is asked for besides its polls and the frame leases, whose ids are new each time.
const asked = (helper) =>
  helper.log.filter((entry) => !["status", "live_frame"].includes(entry) && !entry.release_frame);

/**
 * A session on `platform` (its diagnostic trace on with `trace`), open, and its view in a browser at `hash`: the
 * standalone page, or with `embedded` the view inside the player. Each step reads what changed on the page.
 */
async function opened(t, { platform = "linux", trace, hash = "", embedded = false } = {}) {
  const capture = await captureService(t, { platform });
  await capture.service.open(capture.projectRoot, 1, trace);
  const base = capture.service.status().url;
  const browser = browserWindow(t, base + hash, embedded ? { page: PLAYER } : {});
  const changed = [];
  const host = (name) => document.querySelector(`.${name}`);
  const client = embedded
    ? mountNativeCapture(host("view"), {
        base: new URL(base),
        embedded: true,
        toolbarHost: host("actions"),
        footerHost: host("footer"),
        onChange: (blocked) => changed.at(-1) !== blocked && changed.push(blocked),
      })
    : mountNativeCapture(document.body, { base: new URL(base) });
  browser.unload.push(() => client.dispose());
  const roots = () => (embedded ? ["view", "actions", "footer"].map((name) => host(name).shadowRoot) : [document.body]);
  const page = pageReader(roots);
  const element = (id) =>
    roots()
      .map((root) => root.querySelector(`#${id}`))
      .find(Boolean);
  // A user's click: on a control once it is shown and enabled.
  const click = async (id) => {
    await until(() => reachable(element(id)) && !element(id).disabled, `${id} to be shown and enabled`);
    element(id).click();
  };
  // A click on a control in Settings, which the user opens first.
  const inSettings = async (id) => {
    if (!element("settings-dialog").hasAttribute("open")) await click("settings-open");
    await click(id);
  };
  // The controls sent have been answered and acted on, and the session is no longer busy (Disconnect is disabled only
  // while it is).
  const answered = () =>
    until(() => browser.sending === 0 && !element("disconnect").disabled, "the controls to be answered");
  const shown = (frameId) =>
    until(() => element("video").dataset.frameId === String(frameId) && !element("video").hidden, `frame ${frameId}`);
  const s = steps(matches, capture.normalize);
  const read = (step) => s.add(step, page.changes());
  // The first status read, and the session not busy: on Linux the page offers to connect, on macOS to enable capture.
  const ready = () =>
    until(
      () =>
        !element("empty-settings").disabled &&
        (platform === "darwin"
          ? !element("capture-enable").disabled
          : element("empty-settings").textContent === "Connect"),
      "the first status",
    );
  const errorShown = () =>
    roots()
      .map((root) => root.querySelector("dialog.cgv-error"))
      .find(Boolean);
  return {
    ...capture,
    browser,
    client,
    changed,
    page,
    element,
    click,
    inSettings,
    answered,
    shown,
    s,
    read,
    ready,
    errorShown,
  };
}

/** Whether the user can reach `control`: neither it nor what holds it hidden, and not in a dialog that is closed. */
function reachable(control) {
  for (let at = control; at; at = at.parentElement)
    if (at.hidden || (at.tagName === "DIALOG" && !at.hasAttribute("open"))) return false;
  return true;
}

/** Waits for the error dialog, reads it as a step, and closes it as the user does. */
async function readError(c, step) {
  await until(() => c.errorShown()?.hasAttribute("open"), `the error for ${step}`);
  c.read(step);
  c.errorShown().querySelector('[data-action="close-preview-error"]').click();
  await until(() => !c.errorShown().hasAttribute("open"), "the error dialog to close");
}

test("a Linux page: connecting, frames, a screenshot, a recording and disconnecting", async (t) => {
  const c = await opened(t);
  const { browser, client, element, click, inSettings, answered, shown, s, read } = c;
  await c.ready();
  read("opened");
  await click("empty-settings");
  await shown(1);
  read("connected");
  s.add("the frame's measurements", c.page.diagnostics(element("video")));
  await c.helper().publish();
  await shown(2);
  read("a second frame");
  await click("screenshot");
  await answered();
  await shown(2);
  read("a screenshot");
  element("saved").querySelector("button").click();
  await until(() => browser.copied.length === 1, "the path copied");
  s.add("its path copied", browser.copied);
  await click("record");
  await answered();
  await shown(2);
  read("recording");
  s.add("leaving while recording", client.canLeave());
  await click("stop");
  await answered();
  await c.helper().finishRecording({ reason: "stop" });
  await until(() => element("saved").textContent.startsWith("Recording saved."), "the recording saved");
  await shown(2);
  read("the recording saved");
  await inSettings("disconnect");
  await answered();
  await until(() => element("video").hidden, "the frame to clear");
  read("disconnected");
  s.add("the ended frame's measurements", c.page.diagnostics(element("video")));
  await until(() => client.canLeave(), "leaving to be allowed");
  client.dispose();
  s.add(
    "controls sent",
    browser.requests.filter((request) => request.route === "control"),
  );
  s.add("the helper's requests", asked(c.helper()));
  await s.check("linux-page");
});

test("a macOS page: enabling capture, settings, timed frames and the timing diagnostics", async (t) => {
  const c = await opened(t, { platform: "darwin", hash: "#chromatic-timing-v2" });
  const { browser, element, click, inSettings, answered, shown, s, read } = c;
  await c.ready();
  read("opened");
  await click("empty-settings");
  read("settings opened");
  await click("capture-enable");
  await shown(1);
  await answered();
  read("enabled and connected");
  await c.helper().publish();
  await shown(2);
  await until(() => element("video").dataset.captureDiagnostics !== undefined, "the timing diagnostics");
  read("a timed frame");
  s.add("the frame's measurements", c.page.diagnostics(element("video")));
  await click("settings-open");
  read("settings reopened");
  const key = (id, name) => element(id).dispatchEvent(new KeyboardEvent("keydown", { key: name, bubbles: true }));
  key("settings-connection", "ArrowRight");
  read("the recording tab, by key");
  key("settings-recording", "Home");
  read("the connection tab, by key");
  element("settings-recording").click();
  read("the recording tab, clicked");
  await click("settings-close");
  await until(() => element("settings-dialog").hasAttribute("open") === false, "settings to close");
  read("settings closed");
  await inSettings("disconnect");
  await answered();
  read("disconnected");
  s.add(
    "controls sent",
    browser.requests.filter((request) => request.route === "control"),
  );
  s.add("the helper's requests", asked(c.helper()));
  await s.check("macos-page");
});

test("the view shown again shows the color remembered, which only a pick on it writes", async (t) => {
  const { client, element, click } = await opened(t, { embedded: true });
  const remembered = () => localStorage.getItem("codex-gb-studio:device-color:v1");
  const pressed = (id) => element(`skin-${id}`).getAttribute("aria-pressed") === "true";
  await click("skin-midnight");
  await until(() => pressed("midnight"), "Midnight shown");
  assert.equal(remembered(), "midnight");
  client.setVisible(false);
  // A pick in the emulator, remembered there.
  localStorage.setItem("codex-gb-studio:device-color:v1", "leaf");
  client.setVisible(true);
  // The emulator's next pick, still loading as this view was shown, loads there and is remembered while Leaf loads here.
  localStorage.setItem("codex-gb-studio:device-color:v1", "wave");
  await until(() => pressed("leaf"), "Leaf shown");
  assert.equal(remembered(), "wave");
  // A pick in the emulator still loading as Leaf, the color shown here, is clicked again: Leaf is remembered at once,
  // and the emulator's earlier pick is not, when it loads after.
  const earlier = numberClick(window);
  await click("skin-leaf");
  assert.equal(remembered(), "leaf");
  rememberPick(window, "cloud", earlier);
  assert.equal(remembered(), "leaf");
});

test("a color that cannot load says so only while it is the one picked last, until the next pick", async (t) => {
  const { element, click } = await opened(t, { embedded: true });
  const pressed = (id) => element(`skin-${id}`).getAttribute("aria-pressed") === "true";
  const notice = () => element("view-feedback").textContent;
  // Each device color's artwork decodes when the test settles it.
  const decode = window.HTMLImageElement.prototype.decode;
  const held = [];
  Object.defineProperty(window.HTMLImageElement.prototype, "decode", {
    configurable: true,
    value() {
      if (!this.getAttribute("src").includes("/assets/devices/")) return decode.call(this);
      return new Promise((resolve, reject) =>
        held.push({ resolve, fail: () => reject(new DOMException("No.", "EncodingError")) }),
      );
    },
  });
  // Midnight fails after Leaf, picked after it, has loaded.
  await click("skin-midnight");
  await click("skin-leaf");
  held[1].resolve();
  await until(() => pressed("leaf"), "Leaf shown");
  held[0].fail();
  await delay(0);
  assert.equal(notice(), "");
  // Wave fails while Cloud, picked after it, is still loading; then Cloud fails, and says so.
  await click("skin-wave");
  await click("skin-cloud");
  held[2].fail();
  await delay(0);
  assert.equal(notice(), "");
  held[3].fail();
  await until(() => notice() !== "", "the notice");
  assert.equal(notice(), "That color could not load. Try another color.");
  assert.ok(pressed("leaf"));
  // The next pick clears it as it starts, and it stays clear once that pick has loaded; so does a click on the color
  // shown.
  await click("skin-wave");
  assert.equal(notice(), "");
  held[4].resolve();
  await until(() => pressed("wave"), "Wave shown");
  assert.equal(notice(), "");
  await click("skin-cloud");
  held[5].fail();
  await until(() => notice() !== "", "the notice again");
  await click("skin-wave");
  assert.equal(notice(), "");
  // Another notice there (an annotation's answer) is not the color's to clear.
  element("view-feedback").textContent = "Ready to send. Send the annotation to ask about this view.";
  await click("skin-leaf");
  assert.equal(notice(), "Ready to send. Send the annotation to ask about this view.");
});

test("the view inside the player: its toolbar and notices, colors, annotating, hiding, showing and leaving", async (t) => {
  const c = await opened(t, { embedded: true });
  const { browser, client, element, click, answered, shown, s, read } = c;
  await c.ready();
  read("opened");
  const release = browser.hold("status");
  await until(() => browser.waiting("status"), "a status held");
  browser.once("status", () => Promise.reject(new TypeError("fetch failed")));
  release();
  await until(() => element("state").textContent !== "", "the notice");
  read("the session not answering, disconnected");
  element("state").click();
  read("its notice dismissed");
  await click("skin-midnight");
  await until(() => element("skin-midnight").getAttribute("aria-pressed") === "true", "the color");
  read("a color chosen");
  s.add("the color", {
    stored: localStorage.getItem("codex-gb-studio:device-color:v1"),
    ink: document.body.style.getPropertyValue("--cgv-ink"),
  });
  await click("empty-settings");
  await shown(1);
  read("connected");
  await click("annotate");
  read("annotating");
  s.add("the annotation asked for", browser.annotations);
  element("view-feedback").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  read("its notice dismissed by key");
  client.setVisible(false);
  read("hidden");
  const sent = browser.requests.length;
  await delay(700);
  s.add(
    "requests while hidden",
    browser.requests.slice(sent).map((request) => request.route),
  );
  client.setVisible(true);
  await c.helper().publish();
  await shown(2);
  read("shown again");
  Object.defineProperty(document, "visibilityState", { configurable: true, get: () => "hidden" });
  document.dispatchEvent(new Event("visibilitychange"));
  read("the document hidden");
  Object.defineProperty(document, "visibilityState", { configurable: true, get: () => "visible" });
  document.dispatchEvent(new Event("visibilitychange"));
  await shown(2);
  read("the document visible");
  window.dispatchEvent(new Event("pagehide"));
  read("the page hidden");
  window.dispatchEvent(new Event("pageshow"));
  await shown(2);
  read("the page shown");
  await click("record");
  await answered();
  s.add("leaving while recording", { allowed: client.canLeave(), blocked: c.changed.at(-1) });
  await c.helper().finishRecording();
  await until(() => client.canLeave(), "the recording to end");
  await until(() => c.changed.at(-1) === false, "the player told");
  s.add("leaving after it", { allowed: client.canLeave(), blocked: c.changed.at(-1) });
  client.dispose();
  s.add("disposed", {
    view: c.page.read(),
    toolbar: document.querySelector(".actions").shadowRoot.childNodes.length,
    footer: document.querySelector(".footer").shadowRoot.childNodes.length,
  });
  const left = browser.requests.length;
  await delay(700);
  s.add("requests after disposing", browser.requests.length - left);
  await s.check("embedded-view");
});

test("the stage trace: a connection's trace, its end, and the next connection's", async (t) => {
  const c = await opened(t, { trace: true });
  const { element, click, inSettings, answered, shown, s, read } = c;
  await c.ready();
  await click("empty-settings");
  await shown(1);
  await until(() => element("video").dataset.captureStageTrace !== undefined, "the stage trace");
  read("connected");
  s.add("the frame's measurements", c.page.diagnostics(element("video")));
  await inSettings("disconnect");
  await answered();
  read("disconnected");
  s.add("the ended trace", c.page.diagnostics(element("video")));
  await inSettings("connect");
  await shown(2);
  await until(() => element("video").dataset.captureStageTraceEnded !== undefined, "the ended trace kept");
  // The new connection's trace is written at most once a second after the last one: wait for it, however fast.
  await until(() => element("video").dataset.captureStageTrace !== undefined, "the next trace");
  read("connected again");
  s.add("the next trace and the ended one", c.page.diagnostics(element("video")));
  c.client.dispose();
  s.add("disposed", c.page.diagnostics(element("video")));
  await s.check("stage-trace");
});

test("a control's reply lost, a control refused, and the session not answering", async (t) => {
  const c = await opened(t);
  const { browser, client, element, click, answered, shown, s, read } = c;
  await c.ready();
  await click("empty-settings");
  await shown(1);
  read("connected");
  // The screenshot is taken, but its reply never reaches the page: until a status shows it, the page cannot know.
  const release = c.browser.hold("status");
  await until(() => browser.waiting("status"), "a status held");
  browser.once("control", async (sent) => {
    await (await sent()).arrayBuffer();
    throw new TypeError("fetch failed");
  });
  element("screenshot").click();
  await readError(c, "a screenshot's reply lost");
  s.add("leaving, unconfirmed", client.canLeave());
  release();
  await until(() => !element("screenshot").disabled, "the screenshot confirmed");
  await shown(1);
  read("the screenshot confirmed by a status");
  browser.once("control", () =>
    Response.json({ success: false, error: "The service refused the screenshot." }, { status: 409 }),
  );
  await click("screenshot");
  await readError(c, "a screenshot refused");
  await answered();
  await shown(1);
  read("after the refusal");
  browser.faults.set("status", () => Promise.reject(new TypeError("fetch failed")));
  await readError(c, "the session not answering, connected");
  browser.faults.delete("status");
  await c.helper().publish();
  await shown(2);
  read("answering again");
  s.add(
    "controls sent",
    browser.requests.filter((request) => request.route === "control"),
  );
  await s.check("control-failures");
});

// Each frame the page refuses, as the session's answer to the page's next frame request is changed: the error the page
// shows, and the next frame shown after it.
const REFUSED = [
  ["no checksum", { headers: { "x-chromatic-frame-sha256": null } }],
  ["an invalid native session", { headers: { "x-chromatic-native-session-id": "not-a-uuid" } }],
  ["no frame id", { headers: { "x-chromatic-frame-id": null } }],
  ["a width of 0", { headers: { "x-chromatic-frame-width": "0" } }],
  ["a frame too large", { headers: { "x-chromatic-frame-width": "4097" } }],
  ["a preview sequence of 0", { headers: { "x-chromatic-preview-sequence": "0" } }],
  ["another connection", { headers: { "x-chromatic-connection-id": "c0aaec7e-0000-4000-8000-00000000000f" } }],
  ["an unknown clock", { headers: { "x-chromatic-timing-clock": "wall" } }],
  [
    "timing out of order",
    {
      headers: {
        "x-chromatic-timing-clock": "system-uptime",
        "x-chromatic-callback-received-at-ms": "9",
        "x-chromatic-encode-started-at-ms": "1",
        "x-chromatic-encode-finished-at-ms": "2",
        "x-chromatic-published-at-ms": "3",
      },
    },
  ],
  ["timing incomplete", { headers: { "x-chromatic-preview-queued-at-ms": "1" } }],
  ["not a JPEG", { headers: { "content-type": "text/plain" } }],
  ["a decoded size not as declared", { headers: { "x-chromatic-frame-width": "32" } }],
  ["an error answer", { status: 500 }],
];

test("the frames the page refuses, and the answers that make it recover", async (t) => {
  const c = await opened(t);
  const { browser, element, click, shown, s, read } = c;
  await c.ready();
  await click("empty-settings");
  await shown(1);
  read("connected");
  let frameId = 1;
  // The next frame the session sends is changed as `change` says: a newer one is published for it.
  const refuse = async (change) => {
    browser.retell("live-frame-next", change);
    await c.helper().publish();
    frameId++;
  };
  for (const [name, change] of REFUSED) {
    await refuse(change);
    await readError(c, name);
    await shown(frameId);
    read(`${name}: the next frame`);
  }
  // A 404 or 409 clears the frame and asks for the session's status, and no frame is asked for until it is read.
  for (const status of [404, 409]) {
    const release = browser.hold("status");
    await refuse({ status });
    await until(() => element("video").hidden && browser.waiting("status"), `the ${status} answer's status request`);
    const asked = browser.requests.length;
    await delay(300);
    read(`a ${status} answer: the frame cleared, its status awaited`);
    s.add(
      `frames asked for while it is awaited`,
      browser.requests.slice(asked).filter((r) => r.route.startsWith("live-frame")).length,
    );
    release();
    await shown(frameId);
    read(`a ${status} answer: the status read, the frame shown`);
  }
  await refuse({ status: 429 });
  await shown(frameId);
  read("a 429 answer: the page asks for the newest frame");
  s.add("the frame routes asked", [
    ...new Set(
      browser.requests.filter((request) => request.route.startsWith("live-frame")).map((request) => request.route),
    ),
  ]);
  await s.check("refused-frames");
});

test("statuses the page reads: connecting, the frame unverified, no longer active; and the helper failing", async (t) => {
  const c = await opened(t);
  const { browser, element, click, shown, s, read } = c;
  await c.ready();
  await click("empty-settings");
  await shown(1);
  read("connected");
  // One status as `change` makes it: the polls after it wait until the step has read it.
  const told = async (change, what, step) => {
    const release = browser.hold("status");
    await until(() => browser.waiting("status"), "a status held");
    browser.once("status", async (sent) => Response.json(change(await (await sent()).json())));
    release();
    const after = browser.hold("status");
    await until(what, step);
    read(step);
    after();
  };
  await told(
    (status) => ({ ...status, observation: { ...status.observation, connection: "connecting" } }),
    () => element("state").textContent !== "",
    "a status while connecting",
  );
  await shown(1);
  read("connected again");
  await told(
    (status) => ({ ...status, frameIdentityFailure: { code: "FRAME_IDENTITY_MISMATCH" } }),
    () => c.errorShown()?.hasAttribute("open"),
    "a status saying the frame cannot be verified",
  );
  await shown(1);
  await until(() => !c.errorShown().hasAttribute("open"), "the error closed once verified");
  read("verified again");
  await told(
    (status) => ({ ...status, active: false }),
    () => element("state").textContent !== "",
    "a status no longer active",
  );
  await shown(1);
  read("active again");
  c.helper().fail({ code: "DEVICE_LOST", message: "The device stopped answering." });
  await readError(c, "the helper failed");
  await until(() => element("video").hidden, "the frame to clear");
  read("after the failure");
  s.add(
    "controls sent",
    browser.requests.filter((request) => request.route === "control"),
  );
  await s.check("session-failures");
});
