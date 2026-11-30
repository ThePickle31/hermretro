// engine/src/web-annotations/player.js: the player's controls in a browser (jsdom, player-browser.mjs) around GB
// Studio's web player (a stand-in, player-emulator.mjs), with the preview's routes answered as it answers them. The
// toolbar (play and pause, sound, More, annotating, restarting), the game's buttons by pointer and keyboard, keys kept
// from the game where they belong to the page, the saved states (captured, listed, reopened, refused), the device view
// that cannot open, the game checked against its preview before a state or a capture (and each way it fails), a capture
// saved and each answer the save refuses, input the preview asks to hold, the errors shown, and the controls taken
// down. Each scenario's steps (what the page shows, what was done to the emulator, what was asked of the preview) are
// compared with their expected copy in tests/engine/player-controls/ (expected.mjs).
import assert from "node:assert/strict";
import * as nodeModule from "node:module";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";

import { resolve as deviceView } from "./device-view-hook.mjs";
import { expectedCopies } from "./expected.mjs";
import { until } from "./native-capture-fixture.mjs";
import { recordingMedia } from "./media-stand-ins.mjs";
import { gamePlayer } from "./player-emulator.mjs";
import { deviceViews } from "./device-view-stand-in.mjs";
import { dispatchTrusted, playerWindow, steps, treeReader } from "./player-browser.mjs";

const matches = expectedCopies(new URL("./player-controls/", import.meta.url));
const { mountPlayerControls } = await import("../../engine/src/web-annotations/player.js");
const { savePreviewCapture, verifyPreviewGame } = await import("../../engine/src/web-annotations/preview-game.js");
// The capture page's client, which the player loads from the preview by its address: a stand-in here (device-view-hook.mjs).
if (nodeModule.registerHooks) nodeModule.registerHooks({ resolve: deviceView });
else nodeModule.register("./device-view-hook.mjs", import.meta.url); // Node 22 before 22.15
const GENERATION = "0123456789abcdef0123456789abcdef";
const REVISION = "c".repeat(40);
const STATE = "e".repeat(64);

const normalize = (value) =>
  value.replace(/blob:[^\s"]+/g, "<blob>").replace(/\d{4}-\d\d-\d\dT\d\d[:-]\d\d[:-]\d\d[.-]\d{3}Z/g, "<time>");

/**
 * The controls mounted around `game` (gamePlayer) on a game's page, the preview's context `context` changed by
 * `changes`, and the preview's routes: the cartridge and runtime it serves, its saved states (`states`, by id), its
 * captures. Each step reads what the page shows, what was done to the emulator and what was asked of the preview.
 */
function mounted(t, { context: changes = {}, game: options } = {}) {
  const browser = playerWindow(t);
  const game = gamePlayer(t, options);
  const states = new Map();
  browser.faults.set("rom/game.gb", async () => new Response(game.rom));
  browser.faults.set("js/binjgb.wasm", async () => new Response(game.runtime));
  browser.faults.set("codex-states", async () =>
    Response.json({ states: [...states].map(([id, { createdAt }]) => ({ id, createdAt })) }),
  );
  const context = {
    romPath: "rom/game.gb",
    romSha256: game.romSha256,
    runtimeSha256: game.runtimeSha256,
    sourceRevision: REVISION,
    playerPath: "codex-player-control",
    deviceView: true,
    deviceCaptureAvailability: { supported: true },
    ...changes,
  };
  let current = true;
  const controls = mountPlayerControls(document.querySelector("#mainCanvas"), game.player, context, () => current);
  browser.unload.push(() => controls.dispose());
  const page = treeReader(document, { normalize });
  const s = steps(matches);
  page.changes();
  let logged = game.log.length;
  let asked = browser.requests.length;
  // What the page shows once it has drawn itself: the controls redraw on their own poll (every 150 ms), so each read
  // draws first, as that poll would.
  const read = async (step) => {
    await delay(20);
    controls.refresh();
    s.add(step, {
      page: page.changes(),
      emulator: game.log.slice(logged),
      asked: browser.requests.slice(asked).map(({ method, route }) => `${method} ${route}`),
    });
    logged = game.log.length;
    asked = browser.requests.length;
  };
  const element = (selector) => document.querySelector(selector);
  // A user's click: on a control the page shows and has enabled.
  const click = (selector) => {
    const control = element(selector);
    if (control.hidden || control.disabled || control.closest("[hidden], dialog:not([open])"))
      throw new Error(`${selector} is not shown and enabled`);
    control.click();
  };
  const key = (target, type, name, options = {}) => {
    const event = new KeyboardEvent(type, { key: name, code: options.code ?? "", bubbles: true, cancelable: true });
    target.dispatchEvent(event);
    return event;
  };
  const closeErrors = () => {
    for (const dialog of document.querySelectorAll("dialog[open]")) dialog.close();
  };
  return {
    browser,
    game,
    context,
    controls,
    states,
    page,
    s,
    read,
    element,
    click,
    key,
    closeErrors,
    gone: () => (current = false),
  };
}

test("the toolbar: pausing, sound, More, annotating and restarting", async (t) => {
  const { controls, page, s, read, click, element, closeErrors } = mounted(t);
  s.add("mounted", page.read());
  click('[data-action="play"]');
  await read("paused");
  click('[data-action="play"]');
  await read("resumed");
  click('[data-action="sound"]');
  await read("muted");
  s.add("volume", vm.volume);
  click('[data-action="sound"]');
  await read("sound back");
  s.add("volume", vm.volume);
  const annotation = { active: false, started: 0, exits: 0, clears: 0 };
  controls.setAnnotations({
    active: () => annotation.active,
    start: () => {
      annotation.started++;
      annotation.active = true;
    },
    exit: async () => {
      annotation.exits++;
      annotation.active = false;
      return true;
    },
    clear: () => annotation.clears++,
  });
  await read("annotations available");
  click('[data-action="annotate"]');
  await read("annotating");
  click('[data-action="annotate"]');
  await read("annotating ended: the game resumed");
  s.add("annotations", annotation);
  click('[data-action="more"]');
  await read("More opened");
  click('[data-action="restart"]');
  await read("restart before the preview's connection is ready: refused");
  closeErrors();
  await read("the error closed");
  controls.show("Saved.");
  await read("any other message the bridge shows: a player action's error");
  controls.clearMessage("Saved.");
  await read("that error cleared");
  controls.show("Automatic save failed: the disk is full.");
  await read("an automatic save failed");
  controls.clearMessage("Automatic save failed: the disk is full.");
  await read("the automatic save's error cleared");
  controls.show("Finish rewinding before annotating the game.");
  await read("guidance, not an error");
  assert.equal(element("#codex-player").dataset.paused, "false");
  await s.check("toolbar");
});

test("the game's buttons and keys", async (t) => {
  const { game, s, read, element, key } = mounted(t);
  const up = element('[data-game-button="up"]');
  up.dispatchEvent(new window.PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1 }));
  await read("Up pressed by pointer");
  game.player.ticks += 70_224 * 3;
  up.dispatchEvent(new window.PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1 }));
  await read("and released, two frames later");
  up.dispatchEvent(new window.PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 2 }));
  up.dispatchEvent(new window.PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 2 }));
  await read("a tap: held for two frames");
  game.player.ticks += 70_224 * 3;
  await delay(40);
  await read("the tap released");
  const a = element('[data-game-button="a"]');
  a.focus();
  key(a, "keydown", "Enter", { code: "Enter" });
  await read("A held by Enter on its button");
  game.player.ticks += 70_224 * 3;
  key(a, "keyup", "Enter", { code: "Enter" });
  await read("released");
  a.dispatchEvent(new window.MouseEvent("click", { bubbles: true, detail: 0 }));
  game.player.ticks += 70_224 * 3;
  await delay(40);
  await read("A pressed by an assistive click");
  const sound = element('[data-action="sound"]');
  key(sound, "keydown", "z", { code: "KeyZ" });
  key(sound, "keyup", "z", { code: "KeyZ" });
  await read("a game key on a toolbar button: kept from the game");
  key(document.body, "keydown", "z", { code: "KeyZ" });
  key(document.body, "keyup", "z", { code: "KeyZ" });
  await read("a game key elsewhere: the game's");
  const status = element(".cgv-status");
  key(status, "keydown", "x", { code: "KeyX" });
  key(status, "keyup", "x", { code: "KeyX" });
  await read("a game key on the status message: kept from the game");
  a.dispatchEvent(new window.PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 3 }));
  window.dispatchEvent(new window.Event("blur"));
  await read("the window losing focus releases every button");
  await s.check("buttons");
});

test("saved states: captured, listed, reopened and refused", async (t) => {
  const { browser, game, controls, states, s, read, click } = mounted(t);
  const serve = browser.faults.get("rom/game.gb");
  browser.once("rom/game.gb", async () => new Response("gone", { status: 404 }));
  s.add("a state captured while the cartridge cannot be read", await controls.captureState().catch((error) => error.message));
  browser.faults.set("rom/game.gb", serve);
  const text = await controls.captureState();
  const saved = JSON.parse(text);
  s.add("the state captured", {
    format: saved.format,
    identity: saved.identity,
    frame: saved.frame,
    title: saved.title,
    state: saved.state.byteLength,
  });
  await read("captured");
  game.state(9);
  states.set(STATE, { createdAt: "2026-11-29T01:02:03.000Z", text });
  browser.faults.set(`codex-states/${STATE}.gbstate.json`, async () => new Response(states.get(STATE).text));
  click('[data-action="more"]');
  await until(() => !document.querySelector("#codex-more-panel").hidden, "More to open");
  click('[data-action="history"]');
  await until(() => document.querySelector(".cgv-history-item"), "the saved states");
  await read("the saved states listed");
  click(".cgv-history-item");
  await until(() => game.loaded() === 1, "the state to be loaded");
  await read("a state reopened: the earlier state loaded, rewind made anew");
  s.add("the state loaded", game.loaded());
  const frame = await controls.restoreState(text);
  s.add("reopened again by the preview, at frame", frame);
  await read("reopened by the preview");
  s.add("a state that is not one", await controls.restoreState("{}").catch((error) => error.message));
  await read("refused, the game unchanged");
  game.player.isRewinding = true;
  s.add("captured while rewinding", await controls.captureState().catch((error) => error.message));
  game.player.isRewinding = false;
  click('[data-action="play"]');
  await until(() => !game.player.isPaused, "the game to resume");
  await read("resumed");
  const background = JSON.parse(await controls.captureBackgroundState());
  s.add("captured while playing", { frame: background.frame, state: background.state.byteLength });
  await read("captured while playing: the game kept running");
  s.add("the game running", game.player.running);
  await s.check("states");
});

test("the game checked against its preview, and each way it fails", async (t) => {
  const { game, context, s } = mounted(t);
  const current = () => true;
  s.add("checked", await verifyPreviewGame(game.player, context, current));
  const refused = async (step, value, change) => {
    try {
      await verifyPreviewGame(game.player, { ...context, ...change }, value);
      s.add(step, "accepted");
    } catch (error) {
      s.add(step, error.message);
    }
  };
  await refused("a cartridge outside the preview", current, { romPath: "https://elsewhere.invalid/game.gb" });
  await refused("another runtime", current, { runtimeSha256: "f".repeat(64) });
  await refused("another cartridge", current, { romSha256: "f".repeat(64) });
  await refused("the preview replaced while it was checked", () => false, {});
  game.player.module.HEAPU8[0x1000 + 0x200] ^= 0xff;
  await refused("the cartridge in memory changed", current, {});
  const heap = game.player.module.HEAPU8;
  heap.set(game.rom.slice(0, 16), heap.length - 16);
  game.player.romDataPtr = heap.length - 16;
  await refused("memory that holds only the cartridge's start", current, {});
  await s.check("verifying");
});

test("a capture saved, and each answer the save refuses", async (t) => {
  const { browser, s } = mounted(t);
  const media = new Blob([new Uint8Array(70)], { type: "image/png" });
  const capture = { kind: "screenshot", media, metadata: { schemaVersion: 1 }, origin: { viewId: "view-1", generation: 2 } };
  const sent = [];
  const answer = (body, status = 200) => async (send, entry) => {
    sent.push(entry);
    return new Response(typeof body === "string" ? body : JSON.stringify(body), { status });
  };
  const good = {
    id: "0f0f0f0f-0000-4000-8000-000000000001",
    kind: "screenshot",
    bytes: 70,
    path: "/projects/hello/captures/screenshot-1.png",
    metadataPath: "/projects/hello/captures/screenshot-1.json",
    sha256: "d".repeat(64),
    createdAt: "2026-11-29T00:00:00.000Z",
    url: "./codex-captures/0f0f0f0f-0000-4000-8000-000000000001/media",
    metadataUrl: "./codex-captures/0f0f0f0f-0000-4000-8000-000000000001/metadata",
  };
  const outcome = async (step, fault, value = capture, generation = GENERATION, current = () => true) => {
    if (fault) browser.once("codex-captures", fault);
    try {
      s.add(step, await savePreviewCapture(value, generation, current));
    } catch (error) {
      s.add(step, error.message);
    }
  };
  await outcome("saved", answer(good));
  await outcome("an error the preview explains", answer({ error: "The project is read-only." }, 409));
  await outcome("a refusal in plain text", answer("Forbidden", 403));
  await outcome("a result that is not JSON", answer("{"));
  await outcome("a result for another capture", answer({ ...good, bytes: 71 }));
  await outcome("a result naming a file elsewhere", answer({ ...good, url: "https://elsewhere.invalid/x" }));
  await outcome("a result naming details elsewhere", answer({ ...good, metadataUrl: "https://elsewhere.invalid/x" }));
  await outcome("an answer too large", answer("x".repeat(20_000)));
  await outcome("the preview replaced first", undefined, capture, GENERATION, () => false);
  await outcome("no preview generation", undefined, capture, "not one");
  await outcome("metadata too large", undefined, { ...capture, metadata: { text: "x".repeat(2 * 1024 * 1024) } });
  s.add("requests", sent.length);
  await s.check("saving");
});

test("the device view that cannot open, input the preview holds, and the controls taken down", async (t) => {
  const { controls, s, read, click, closeErrors, gone, element } = mounted(t);
  deviceViews.fails = true;
  t.after(() => (deviceViews.fails = false));
  click('[data-action="source-device"]');
  await until(() => document.querySelector("dialog[open]"), "the device view's error");
  await read("the device view could not open: back in the emulator");
  closeErrors();
  s.add("input readiness", controls.inputReadiness());
  for (const [step, pads] of [
    ["with a gamepad connected", () => [null, { connected: true }]],
    ["with gamepads that cannot be read", () => {
      throw new Error("not allowed");
    }],
  ]) {
    Object.defineProperty(navigator, "getGamepads", { configurable: true, value: pads });
    s.add(`input readiness ${step}`, controls.inputReadiness());
  }
  s.add(
    "input held on a runtime without an input owner: refused",
    await controls.holdInput({ id: "hold-1", generation: 1, durationMs: 200 }),
  );
  controls.dispose();
  await read("taken down: the page as it was");
  s.add("the game's canvas back in place", element("#game").parentElement.tagName);
  gone();
  await s.check("device-and-disposal");
});

test("the device view: opened, its keys, held while it cannot be left, and left", async (t) => {
  const { controls, s, read, click, key, element } = mounted(t);
  deviceViews.mounted.length = deviceViews.calls.length = 0;
  click('[data-action="source-device"]');
  await until(() => deviceViews.mounted.length, "the device view to open");
  await read("the device view: the game paused");
  s.add("the device view mounted", deviceViews.mounted);
  key(document.body, "keydown", "z", { code: "KeyZ" });
  key(element(".cgv-device-view"), "keydown", "x", { code: "KeyX" });
  key(element(".cgv-device-actions"), "keyup", "x", { code: "KeyX" });
  await read("game keys while the device view is shown: none reach the game");
  deviceViews.leavable = false;
  t.after(() => (deviceViews.leavable = true));
  controls.refresh();
  await read("the device view that cannot be left now: Return to emulation disabled");
  deviceViews.leavable = true;
  controls.refresh();
  click('[data-action="source-emulator"]');
  await until(() => element("#codex-player").dataset.source === "emulator", "the emulator");
  await read("left: the game resumed where it was playing");
  click('[data-action="source-device"]');
  await until(() => deviceViews.calls.length > 1, "the device view to be shown again");
  await read("shown again: the same view");
  s.add("the device view's calls", deviceViews.calls);
  await s.check("device-view");
});

test("keys while the controls are busy, and the toolbar by mouse while annotating", async (t) => {
  const { browser, controls, s, read, click, key, element } = mounted(t);
  const release = browser.hold("rom/game.gb");
  const captured = controls.captureState();
  await until(() => browser.waiting("rom/game.gb"), "the state's check to start");
  const busyKey = key(document.body, "keydown", "z", { code: "KeyZ" });
  key(document.body, "keyup", "z", { code: "KeyZ" });
  await read("a game key while a state is captured: kept from the game");
  s.add("its default prevented", busyKey.defaultPrevented);
  release();
  await captured;
  const annotation = { active: false, exits: 0 };
  controls.setAnnotations({
    active: () => annotation.active,
    start: () => (annotation.active = true),
    exit: async () => {
      annotation.exits++;
      annotation.active = false;
      return true;
    },
    clear() {},
  });
  await until(() => !element('[data-action="annotate"]').disabled, "Annotate to be enabled");
  click('[data-action="annotate"]');
  await read("paused and annotating");
  key(element('[data-action="sound"]'), "keydown", " ", { code: "Space" });
  await read("Space on a toolbar control while annotating: left to the annotation host, not kept from the page");
  const mouse = (type, target, id = 7) =>
    dispatchTrusted(
      target,
      new window.PointerEvent(type, {
        bubbles: true,
        composed: true,
        pointerType: "mouse",
        isPrimary: true,
        button: 0,
        pointerId: id,
      }),
    );
  const play = element('[data-action="play"]');
  mouse("pointerdown", play);
  await read("a mouse press on Resume while annotating: annotations asked to exit");
  mouse("pointerup", play);
  dispatchTrusted(play, new window.PointerEvent("click", { bubbles: true, pointerId: 7, button: 0 }));
  await read("released on it: the game resumed, its click not acted on again");
  s.add("annotation exits", annotation.exits);
  annotation.active = true;
  controls.refresh();
  mouse("pointerdown", element('[data-action="sound"]'), 8);
  mouse("pointerup", document.body, 8);
  await read("pressed on Mute and released elsewhere");
  s.add("annotations asked to exit, the sound unchanged", { exits: annotation.exits, volume: vm.volume });
  annotation.active = true;
  controls.refresh();
  mouse("pointerdown", element('[data-action="sound"]'), 9);
  dispatchTrusted(window, new window.PointerEvent("pointercancel", { pointerId: 9 }));
  mouse("pointerup", element('[data-action="sound"]'), 9);
  await read("a press cancelled, then released on Mute");
  s.add("annotations asked to exit, the sound unchanged", { exits: annotation.exits, volume: vm.volume });
  annotation.active = true;
  controls.refresh();
  mouse("pointerdown", play, 10);
  mouse("pointerup", play, 10);
  await read("Pause pressed by mouse while annotating, the game running: annotations closed, the game still running");
  annotation.active = true;
  controls.refresh();
  const sound = element('[data-action="sound"]');
  mouse("pointerdown", sound, 11);
  sound.click();
  await read("a click on Mute while its press waits for release: not acted on");
  s.add("the sound while the press waits", vm.volume);
  mouse("pointerup", sound, 11);
  await until(() => vm.volume === 0, "the press to mute");
  await read("released on Mute: muted");
  // Busy: Saved states opened, its list held. More's toggle is the toolbar control busy leaves enabled.
  const held = browser.hold("codex-states");
  click('[data-action="more"]');
  await until(() => !element("#codex-more-panel").hidden, "More to open");
  click('[data-action="history"]');
  await until(() => browser.waiting("codex-states"), "the saved states to be asked for");
  annotation.active = true;
  controls.refresh();
  const exits = annotation.exits;
  const more = element('[data-action="more"]');
  mouse("pointerdown", more, 12);
  mouse("pointerup", more, 12);
  await read("a mouse press on More while the controls are busy: not acted on");
  held();
  s.add("annotations asked to exit while busy", annotation.exits - exits);
  await s.check("busy-and-annotating");
});

test("input the preview holds on a runtime with an input owner: refused until the game is checked, then held", async (t) => {
  const { browser, game, controls, s, read } = mounted(t, { game: { input: true } });
  s.add("input readiness", controls.inputReadiness());
  const hold = (id) => ({
    id,
    generation: 0,
    buttons: ["a"],
    durationMs: 50,
    deliverBy: Date.now() + 10_000,
    leaseUntil: Date.now() + 10_000,
  });
  // A receipt's own timing: none when refused; when held, at least as long as asked (how much longer is the clock's).
  const receipt = ({ observedHoldMs, ...rest }) => ({
    ...rest,
    observedHoldMs:
      observedHoldMs === 0
        ? 0
        : typeof observedHoldMs === "number" && Number.isFinite(observedHoldMs) && observedHoldMs >= rest.requestedDurationMs
          ? "<at least as asked>"
          : String(observedHoldMs),
  });
  const serve = browser.faults.get("js/binjgb.wasm");
  browser.once("js/binjgb.wasm", async () => new Response("gone", { status: 404 }));
  s.add("held while the runtime cannot be checked", receipt(await controls.holdInput(hold("6f0c5a2e-1d3b-4c5a-8e7f-9a0b1c2d3e41"))));
  browser.faults.set("js/binjgb.wasm", serve);
  await read("refused: no button pressed");
  s.add("held once the game is checked", receipt(await controls.holdInput(hold("6f0c5a2e-1d3b-4c5a-8e7f-9a0b1c2d3e42"))));
  await read("held: A pressed and released");
  await s.check("input-held");
});

test("a screenshot saved through the player: its game checked first, and not saved when it has changed", async (t) => {
  const { browser, game, s, read, click, closeErrors } = mounted(t, { context: { captures: { generation: GENERATION } } });
  const media = recordingMedia(t, browser);
  // The save names the preview generation it is for; the preview refuses any other.
  const generations = [];
  const fetching = globalThis.fetch;
  globalThis.fetch = (address, init = {}) => {
    // Read as the preview reads it: one header, its name in any case.
    if (String(address).endsWith("codex-captures"))
      generations.push(new Headers(init.headers).get("x-codex-preview-capture"));
    return fetching(address, init);
  };
  browser.faults.set("codex-captures", async () =>
    Response.json({
      id: "0f0f0f0f-0000-4000-8000-000000000001",
      kind: "screenshot",
      bytes: media.screenshot.size,
      path: "/projects/hello/captures/screenshot-1.png",
      metadataPath: "/projects/hello/captures/screenshot-1.json",
      sha256: "d".repeat(64),
      createdAt: "2026-11-29T00:00:00.000Z",
      url: "./codex-captures/0f0f0f0f-0000-4000-8000-000000000001/media",
      metadataUrl: "./codex-captures/0f0f0f0f-0000-4000-8000-000000000001/metadata",
    }),
  );
  click('[data-action="screenshot"]');
  await until(() => document.querySelector(".cgv-capture-toast:not([hidden]) .cgv-capture-status")?.textContent === "Saved", "the capture to be saved");
  await read("saved: the game checked, then the capture sent");
  s.add("the preview generation the save named", generations);
  game.player.module.HEAPU8[0x1000 + 0x200] ^= 0xff;
  click(".cgv-toast-dismiss");
  click('[data-action="screenshot"]');
  await until(() => document.querySelector("dialog[open]"), "the save's error");
  await read("the game in memory changed: nothing sent, the copy kept to download");
  closeErrors();
  await s.check("capture-checked");
});
