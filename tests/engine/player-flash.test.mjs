import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";

import { expectedCopies } from "./expected.mjs";
import { until } from "./native-capture-fixture.mjs";
import { playerWindow, steps, treeReader } from "./player-browser.mjs";

const matches = expectedCopies(new URL("./player-flash/", import.meta.url));
const { mountFlashControl } = await import("../../engine/src/web-annotations/flash.js");
const PAGE =
  '<!doctype html><html><head><title>Hello Color</title></head><body><section class="codex-game-view"><div class="cgv-install-slot"></div></section><p id="outside"></p></body></html>';
const GENERATION = "0123456789abcdef0123456789abcdef";
const ROM = "a".repeat(64);
const REVISION = "b".repeat(40);
const STORAGE_KEY = "codex-preview-flash:/game/";
const LATER = "2099-01-01T00:00:00.000Z";
const EARLIER = "2001-01-01T00:00:00.000Z";
const DEVICE = { token: "11111111-1111-4111-8111-111111111111", label: "Chromatic 1 · USB 1 / 2", expiresAt: LATER };
const RENEWED = "55555555-5555-4555-8555-555555555551";
const OTHER = { token: "22222222-2222-4222-8222-222222222222", label: "Chromatic 2 · USB 1 / 3", expiresAt: LATER };
// A command the vendor tool ran and closed, as the preview reports it.
const COMMAND = {
  command: "flash",
  version: "1.2.3",
  target: "x86_64-unknown-linux-gnu",
  pid: 4242,
  exit: { code: 1, signal: null },
  close: { code: 1, signal: null },
  outputComplete: true,
};

/** The preview's answer for `state`: its status reply with this preview's generation and ROM. */
const reply = (state) => ({
  generation: GENERATION,
  rom: { sha256: ROM, sizeBytes: 32768 },
  available: true,
  blocked: false,
  dismissalAvailable: false,
  detecting: false,
  devices: [],
  ...state,
});

/** An operation the preview reports for the request it was given (`request`, its log entry's body). */
const operation = (request, fields) => ({
  requestId: request?.requestId,
  operationId: "op-1",
  generation: GENERATION,
  romSha256: ROM,
  command: "flash",
  state: "running",
  stage: "preparing",
  cartridgeWrite: "not-started",
  diagnostics: { processCompletion: "unconfirmed", commands: [] },
  ...fields,
});

const refused = (code, error) => Response.json({ error, code, admitted: false }, { status: 409 });

/**
 * The preview's answer to `body` (preview/web-preview-flash.js) when the test gives none: a write refused while a device
 * operation is pending or for a device it no longer lists, or admitted (its device list cleared, the write running);
 * a dismissal, which reviews the failure and clears the list; a refresh, or an observation five seconds after the
 * last scan (on `route.time`, the discovery clock the scenario moves), which starts a scan for the devices
 * `route.found` names, and the next request publishes its result; and otherwise its status, `route.state`. While a scan
 * runs, the device is the scan's: the preview reports itself blocked, with no dismissal or review to offer (its list as
 * it was); when the scan's result is published, they are back, and the next scan waits five seconds from then.
 */
function previewAnswer(route, body) {
  if (route.scan) {
    route.state = { ...route.state, ...route.scan.held, detecting: false, devices: route.scan.devices };
    route.scan = undefined;
    route.nextScan = route.time + 5_000;
  }
  const { state } = route;
  if (body.action === "flash") {
    if (state.blocked)
      return refused(
        "DEVICE_BUSY",
        "A device operation is pending or its write outcome is unverified. Check its original status; do not retry the write.",
      );
    if (!(state.devices ?? []).some((device) => device.token === body.deviceToken))
      return refused("DEVICE_CHANGED", "Discover devices and explicitly choose one for this preview.");
    route.state = { ...state, devices: [], blocked: true, operation: operation(body) };
  } else if (body.action === "dismiss_failure") {
    const { operationId, requestId } = state.operation;
    route.state = {
      ...state,
      devices: [],
      newInstallReview: { operationId, requestId, generation: GENERATION, romSha256: ROM },
    };
  } else if (route.found && (body.action === "refresh" || (body.action === "observe" && route.time >= route.nextScan))) {
    const { blocked, dismissalAvailable, newInstallReview, ...rest } = state;
    route.scan = { devices: route.found, held: { blocked, dismissalAvailable, newInstallReview } };
    route.nextScan = route.time + 5_000;
    route.state = { ...rest, detecting: true, blocked: true, dismissalAvailable: false };
  }
  return reply(route.state);
}

function heldTimers(t, atLeast) {
  const { setTimeout: set, clearTimeout: clear } = globalThis;
  const held = new Map();
  let now = 0;
  let last = 0;
  globalThis.setTimeout = (run, ms = 0, ...args) => {
    if (ms < atLeast) return set(run, ms, ...args);
    held.set(++last, { due: now + ms, run: () => run(...args) });
    return last;
  };
  globalThis.clearTimeout = (id) => (held.delete(id) ? undefined : clear(id));
  t.after(() => {
    globalThis.setTimeout = set;
    globalThis.clearTimeout = clear;
  });
  return () => {
    now = Math.min(...[...held.values()].map((timer) => timer.due));
    for (const [id, timer] of held) {
      if (timer.due !== now) continue;
      held.delete(id);
      timer.run();
    }
  };
}

/**
 * The control mounted on the game's page (sessionStorage holding `stored` first), its route answering as the preview
 * does from `route.state` (or a test's `route.answer`), and what each step changes read. `first` is what the page asks
 * the route first (none, when it can ask nothing). Each request the control sends the route is read for its method,
 * options and headers; the clock the control reads can be moved on (`advance`), and its polls of half a second or
 * more run only when a step runs them (`timedPoll`).
 */
async function mounted(t, { stored, state = {}, first = "observe" } = {}) {
  const runDueTimers = heldTimers(t, 500);
  const browser = playerWindow(t, { page: PAGE });
  if (stored !== undefined) sessionStorage.setItem(STORAGE_KEY, stored);
  const route = { state, inFlight: 0, verified: 0, verify: undefined, answer: undefined, found: undefined, nextScan: 0, time: 0 };
  browser.faults.set("codex-device", async (_sent, entry) => {
    route.inFlight++;
    try {
      const answer = route.answer?.(entry.body) ?? previewAnswer(route, entry.body);
      return answer instanceof Response ? answer : Response.json(answer);
    } finally {
      // The page reads the answer and acts on it in the tasks after.
      setTimeout(() => route.inFlight--, 0);
    }
  });
  const sent = new Set();
  const fetching = globalThis.fetch;
  globalThis.fetch = (address, init = {}) => {
    if (String(address).endsWith("codex-device")) {
      const { method, mode, redirect, cache, headers } = init;
      sent.add(JSON.stringify({ address, method, mode, redirect, cache, headers }));
    }
    return fetching(address, init);
  };
  const now = Date.now;
  let skew = 0;
  Date.now = () => now() + skew;
  t.after(() => (Date.now = now));
  let current = true;
  const flash = mountFlashControl(
    document.querySelector(".codex-game-view"),
    GENERATION,
    () => current,
    async () => {
      route.verified++;
      if (route.verify) throw new Error(route.verify);
    },
    REVISION,
  );
  browser.unload.push(() => flash.dispose());
  const page = treeReader(document);
  const s = steps(matches);
  const check = s.check;
  s.check = (name) => {
    s.add("each request to the device route", [...sent].map((shape) => JSON.parse(shape)));
    return check(name);
  };
  const ids = new Map();
  const known = (id) => {
    if (!ids.has(id)) ids.set(id, `<request-${ids.size + 1}>`);
    return ids.get(id);
  };
  let asked = 0;
  const requests = () =>
    browser.requests.slice(asked).map(({ body }) => {
      const { generation, requestId, ...rest } = body;
      return {
        ...rest,
        ...(generation === GENERATION ? {} : { generation: generation ?? "<none>" }),
        ...(requestId ? { requestId: known(requestId) } : {}),
      };
    });
  const kept = () => {
    const value = sessionStorage.getItem(STORAGE_KEY);
    let saved = value;
    try {
      saved = JSON.parse(value);
    } catch {
      /* Kept as it is: what the page cannot read either. */
    }
    return saved?.requestId ? { ...saved, requestId: known(saved.requestId) } : saved;
  };
  // The route has answered and the page has acted on its answers.
  const settled = async () => {
    await until(() => route.inFlight === 0, "the route to answer");
    await delay(5);
  };
  const read = async (step) => {
    await settled();
    s.add(step, { page: page.changes(), asked: requests(), kept: kept() });
    asked = browser.requests.length;
  };
  // The page's next request asking for `action`, made at once on what a step did.
  const polled = async (action) => {
    const sent = browser.requests.length;
    await until(
      () => browser.requests.slice(sent).some((entry) => entry.body.action === action),
      `the page's next poll (${action})`,
    );
  };
  const timedPoll = async () => {
    const sent = browser.requests.length;
    runDueTimers();
    await until(() => browser.requests.length > sent, "the page's next poll on its timer");
  };
  // The preview's scan done: the request the page makes next (on its own timer) publishes it.
  const scanned = async () => {
    if (route.scan) await timedPoll();
    await settled();
  };
  // The panel opened, its status read and its refresh (a scan) answered and published.
  const opened = async () => {
    const asked = polled("refresh");
    flash.open();
    await asked;
    await scanned();
  };
  // The page's own watch, as when it is shown again or gains focus: what it asks, once it has.
  const watched = async () => {
    const asked = polled("observe");
    window.dispatchEvent(new Event("focus"));
    await asked;
  };
  const element = (selector) => document.querySelector(selector);
  // A user's click: on a control the page shows and has enabled.
  const click = (selector) => {
    const control = element(selector);
    if (control.hidden || control.disabled || control.closest("[hidden], dialog:not([open])"))
      throw new Error(`${selector} is not shown and enabled (${element("#cgv-flash-heading").textContent})`);
    control.click();
  };
  // The panel closed when open (as Escape closes it, in every state) and, once its close event has run, opened again
  // and its status read.
  const reopen = async () => {
    const dialog = element("dialog");
    if (dialog.open) {
      const closed = new Promise((resolve) => dialog.addEventListener("close", resolve, { once: true }));
      dialog.close();
      await closed;
    }
    const asked = polled("status");
    flash.open();
    await asked;
    await settled();
  };
  if (first) await polled(first);
  await read("mounted");
  return {
    browser,
    route,
    flash,
    s,
    read,
    watched,
    element,
    click,
    reopen,
    polled,
    timedPoll,
    settled,
    scanned,
    opened,
    // Time moved on: for the control's clock, and the preview's discovery clock.
    advance: (ms) => {
      skew += ms;
      route.time += ms;
    },
    gone: () => (current = false),
  };
}

test("finding a Chromatic and installing the game on it", async (t) => {
  const { route, s, read, watched, click, polled, timedPoll, scanned, opened, advance } = await mounted(t);
  route.found = [DEVICE];
  await watched();
  await read("looking for a Chromatic");
  await scanned();
  await read("one found");
  await opened();
  await read("the panel opened on the one device");
  click('[data-action="review-install"]');
  await read("Install: the warning and Confirm Install");
  click('[data-action="flash-game"]');
  await read("Confirm Install: admitted, preparing");
  const request = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
  for (const [stage, step] of [
    ["inspect-rom", "checking the game"],
    ["list-devices", "checking the Chromatic"],
    ["write", "installing"],
  ]) {
    route.state.operation = operation(request, { stage, cartridgeWrite: "in-progress" });
    await timedPoll();
    await read(step);
  }
  route.state = {
    devices: [],
    operation: operation(request, {
      state: "succeeded",
      stage: "done",
      cartridgeWrite: "vendor-reported-success",
      success: true,
      diagnostics: { processCompletion: "closed", commands: [{ ...COMMAND, exit: { code: 0 }, close: { code: 0 } }] },
    }),
  };
  await timedPoll();
  await read("installed");
  // A device found again is given a new token: the write used up the old one.
  route.found = [{ ...DEVICE, token: RENEWED }];
  click('[data-action="close-flash"]');
  await polled("observe");
  await read("Done: the panel closed, the preview's list empty until its next scan");
  advance(5_000);
  await watched();
  await scanned();
  await read("its next scan: the device found again, under a new token");
  await opened();
  await read("opened again: the installation behind it");
  await s.check("installing");
});

test("choosing between two Chromatics, and one that has expired", async (t) => {
  const { route, flash, s, read, element, click, reopen, polled, advance } = await mounted(t, {
    state: { devices: [DEVICE, OTHER, { ...OTHER, token: "33333333-3333-4333-8333-333333333333", expiresAt: EARLIER }] },
  });
  flash.open();
  await read("two to choose from, the expired one left out");
  const select = element("#cgv-flash-device");
  select.value = OTHER.token;
  select.dispatchEvent(new Event("change"));
  await read("the second chosen");
  click('[data-action="review-install"]');
  await read("reviewing the second");
  select.value = DEVICE.token;
  select.dispatchEvent(new Event("change"));
  await read("another chosen: back to choosing");
  route.state = { devices: [{ ...DEVICE, expiresAt: new Date(Date.now() + 60_000).toISOString() }] };
  await reopen();
  await read("opened on a device about to expire");
  click('[data-action="review-install"]');
  await read("confirming it");
  advance(120_000);
  // The player tells the control it is available again, and the control draws itself anew.
  flash.setPlayerUnavailable(false);
  await read("the device expired while being confirmed: back to choosing");
  flash.setPlayerUnavailable(false);
  await read("drawn again: still choosing");
  route.state = { devices: [DEVICE] };
  await reopen();
  await read("opened again with one left");
  click('[data-action="review-install"]');
  route.state = { devices: [] };
  click('[data-action="flash-game"]');
  await read("the device gone from the preview before the write: refused, nothing written, its request forgotten");
  click('[data-action="close-flash"]');
  await polled("observe");
  await read("closed");
  await s.check("choosing");
});

test("the ways a write ends, and the error copied", async (t) => {
  const { browser, route, s, read, click, reopen, element, scanned, opened, polled } = await mounted(t, {
    state: { devices: [DEVICE] },
  });
  const request = { requestId: "44444444-4444-4444-8444-444444444444" };
  route.found = [DEVICE];
  const failed = (fields) => ({
    devices: [],
    operation: operation(request, {
      state: "failed",
      stage: "write",
      cartridgeWrite: "not-started",
      error: { code: "CHROMATIC_COMMAND_FAILED", message: "The vendor tool failed." },
      diagnostics: { processCompletion: "closed", commands: [COMMAND] },
      ...fields,
    }),
  });
  route.state = failed({});
  route.state.dismissalAvailable = true;
  await opened();
  await read("failed, and closed: Dismiss");
  click('[data-action="copy-error-diagnostics"]');
  await read("the error copied");
  s.add("copied", browser.copied.map((text) => JSON.parse(text)));
  // Once closed, the page watches the route again: its poll is part of this step, whenever it comes.
  const watching = polled("observe");
  click('[data-action="dismiss-failure"]');
  await until(() => !element("dialog").open, "the panel to close");
  await watching;
  await read("Dismiss: the panel closed, the preview's list cleared");
  route.state = failed({
    diagnostics: { processCompletion: "closed", commands: [{ ...COMMAND, vendorCode: "feature.developer_mode_required" }] },
  });
  route.state.dismissalAvailable = true;
  await opened();
  await read("needing Developer Mode: Check again");
  Object.defineProperty(navigator.clipboard, "writeText", {
    configurable: true,
    value: async () => {
      throw new Error("not allowed");
    },
  });
  click('[data-action="copy-error-diagnostics"]');
  await read("the error not copied: shown to select");
  click('[data-action="dismiss-failure"]');
  await until(() => route.scan, "the preview's scan to start");
  await read("Check again: the preview scanning, the failure still shown, nothing offered");
  await scanned();
  await read("its scan done: the device found, Install offered");
  route.found = undefined;
  route.state = {
    devices: [],
    blocked: true,
    operation: operation(request, {
      state: "unresolved",
      stage: "write",
      cartridgeWrite: "outcome-unverified",
      diagnostics: { processCompletion: "closed", commands: [COMMAND] },
    }),
  };
  await reopen();
  await read("unresolved after its command closed");
  let copied;
  Object.defineProperty(navigator.clipboard, "writeText", {
    configurable: true,
    value: () => new Promise((resolve) => (copied = resolve)),
  });
  click('[data-action="copy-error-diagnostics"]');
  const { stage } = route.state.operation;
  route.state.operation = { ...route.state.operation, stage: "verify" };
  click('[data-action="flash-status"]');
  await read("the report changed while it was being copied");
  route.state.operation = { ...route.state.operation, stage };
  click('[data-action="flash-status"]');
  await read("and changed back");
  copied();
  await delay(5);
  await read("that copy finished: not announced, the report shown is a new one");
  route.state.operation = { ...route.state.operation, state: "failed", diagnostics: { processCompletion: "unconfirmed", commands: [COMMAND] } };
  click('[data-action="flash-status"]');
  await read("unverified, its command not confirmed closed");
  route.state.operation = {
    ...route.state.operation,
    state: "failed",
    diagnostics: { processCompletion: "closed", commands: [{ ...COMMAND, vendorCode: "feature.developer_mode_required" }] },
  };
  click('[data-action="flash-status"]');
  await read("unverified, needing Developer Mode");
  route.state.dismissalAvailable = true;
  route.state.operation = { ...route.state.operation, diagnostics: { processCompletion: "closed", commands: [COMMAND] } };
  await reopen();
  await read("unverified and closed, with a dismissal available");
  s.add("diagnostics", JSON.parse(element("#cgv-flash-diagnostic-text").textContent));
  await s.check("endings");
});

test("the preview's own failures", async (t) => {
  const { route, flash, s, read, click, reopen } = await mounted(t, { state: { devices: [DEVICE] } });
  flash.open();
  await read("opened");
  click('[data-action="review-install"]');
  route.verify = "The game build changed. Reopen its preview before continuing.";
  click('[data-action="flash-game"]');
  await read("the game not verified: nothing sent");
  route.verify = undefined;
  route.answer = () => {
    throw new TypeError("Failed to fetch");
  };
  await reopen();
  await read("the preview's connection lost");
  route.answer = () =>
    new Response(JSON.stringify({ error: "denied", code: "CHROMATIC_JOURNAL_ACCESS_DENIED" }), { status: 403 });
  click('[data-action="flash-status"]');
  await read("the installation record unreadable: Setup");
  route.answer = () => Response.json({ error: "The preview refused it.", admitted: false }, { status: 409 });
  await reopen();
  await read("a status refused");
  route.answer = () => new Response(JSON.stringify(reply({ devices: [DEVICE] })) + " ".repeat(70_000));
  click('[data-action="flash-status"]');
  await read("a reply too large");
  route.answer = () => reply({ devices: [DEVICE], generation: "f".repeat(32) });
  click('[data-action="flash-status"]');
  await read("a reply for another preview");
  route.answer = undefined;
  route.state = { available: false, devices: [] };
  click('[data-action="flash-status"]');
  await read("installation unavailable in this session");
  route.state = {
    devices: [],
    discoveryError: {
      code: "DEVICE_DISCOVERY_FAILED",
      message: "Device discovery could not complete.",
      operation: { operationId: "op-9", command: "observe_devices", state: "failed", diagnostics: { processCompletion: "closed", commands: [] } },
    },
  };
  await reopen();
  await read("the search for devices failed");
  route.state.blocked = true;
  click('[data-action="flash-status"]');
  await read("the search did not finish, the device busy");
  route.state = {
    devices: [DEVICE, OTHER],
    discoveryNotices: [{ code: "CHROMATIC_PLAYER_AMBIGUOUS", message: "Two use one player number." }],
  };
  click('[data-action="flash-status"]');
  await read("two Chromatics with one player number");
  route.state = { devices: [DEVICE], discoveryNotices: [{ code: "CHROMATIC_UNIDENTIFIED", message: "Unknown device." }] };
  await reopen();
  await read("a device not identified");
  route.state = { devices: [], blocked: true };
  await reopen();
  await read("another operation pending");
  route.state = { devices: [DEVICE] };
  await reopen();
  click('[data-action="review-install"]');
  route.answer = (body) =>
    body.action === "flash" ? Response.json({ error: "Another install was asked for.", admitted: false }, { status: 409 }) : undefined;
  click('[data-action="flash-game"]');
  await read("a write the preview refused before running it: its request forgotten");
  await s.check("preview-failures");
});

test("a write recovered after a reload", async (t) => {
  const pending = JSON.stringify({ requestId: "55555555-5555-4555-8555-555555555555", action: "flash" });
  const first = await mounted(t, {
    stored: pending,
    state: { devices: [], requestedOperationUnknown: true },
    first: "status",
  });
  first.flash.open();
  await first.read("its outcome unknown");
  first.route.state = {
    devices: [],
    operation: operation({ requestId: "55555555-5555-4555-8555-555555555555" }, { stage: "write", cartridgeWrite: "in-progress" }),
  };
  first.click('[data-action="flash-status"]');
  await first.read("its write still running");
  first.route.state.operation = { ...first.route.state.operation, state: "failed", cartridgeWrite: "not-started", diagnostics: { processCompletion: "closed", commands: [COMMAND] } };
  await first.timedPoll();
  await first.read("its write failed: the request forgotten");
  await first.s.check("recovered");
});

test("a saved request the page cannot read", async (t) => {
  const { flash, s, read, click } = await mounted(t, { stored: "{not json", first: null });
  flash.open();
  await read("opened");
  click('[data-action="flash-status"]');
  await read("checked again");
  await s.check("unreadable-storage");
});

test("what the player and device capture tell the control", async (t) => {
  const { flash, route, s, read, polled, gone } = await mounted(t, { state: { devices: [DEVICE] } });
  flash.setPlayerUnavailable(true);
  await read("the player unavailable");
  flash.setPlayerUnavailable(false);
  flash.setCaptureBusy(true);
  await read("device capture busy");
  route.state = { devices: [DEVICE, OTHER] };
  let asked = polled("observe");
  flash.setCaptureBusy(false);
  await asked;
  await read("capture done: the watch runs again");
  asked = polled("observe");
  document.dispatchEvent(new Event("visibilitychange"));
  await asked;
  await read("the page shown again");
  gone();
  window.dispatchEvent(new Event("focus"));
  flash.open();
  await read("the preview replaced: nothing asked");
  flash.dispose();
  await read("disposed");
  await s.check("player");
});
