// engine/src/web-annotations/view.js: the player's view in a browser (jsdom, player-browser.mjs) on a game's page.
// Mounting it around the game's canvas and taking it down again (the page as it was), what each of its setters shows,
// the More panel and the saved-states menu (by pointer and by keyboard), the device's colors (decoded, refused, chosen
// twice before either has loaded, remembered, one loading while the live view is shown, a pick still loading kept as
// the live view comes and goes, or given up for a newer one there) and the tooltips on its
// controls. Each scenario's steps are compared with their expected copy in tests/engine/player-view/ (expected.mjs).
import assert from "node:assert/strict";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";

import { expectedCopies } from "./expected.mjs";
import { heldDecodes, playerWindow, steps, treeReader } from "./player-browser.mjs";

const matches = expectedCopies(new URL("./player-view/", import.meta.url));
const { createPlayerView } = await import("../../engine/src/web-annotations/view.js");
const { numberClick, rememberPick } = await import("../../engine/src/web-annotations/view-colors.js");
const COLOR_KEY = "codex-gb-studio:device-color:v1";

/** The view mounted on a game's page (`page`), with what changes on it read after each step. */
function mounted(t, options = {}) {
  const browser = playerWindow(t, options);
  if (options.stored) localStorage.setItem(COLOR_KEY, options.stored);
  const before = options.before?.(browser);
  const view = createPlayerView(document.querySelector("#mainCanvas"), document.title.trim());
  browser.unload.push(() => view.destroy());
  const page = treeReader(document);
  const s = steps(matches);
  const read = (step) => s.add(step, page.changes());
  page.changes();
  return { browser, view, page, s, read, before };
}

const key = (target, name, options = {}) =>
  target.dispatchEvent(new KeyboardEvent("keydown", { key: name, bubbles: true, cancelable: true, ...options }));
const pointer = (target, type, options = {}) =>
  target.dispatchEvent(
    new window.PointerEvent(type, { bubbles: true, composed: true, pointerType: "mouse", ...options }),
  );
const swatch = (id) => document.querySelector(`button[data-device-color="${id}"]`);

test("the view mounts around the game's canvas and leaves the page as it was", async (t) => {
  const { view, page, read, s, before } = mounted(t, {
    stored: "midnight",
    before: () => {
      document.body.style.setProperty("--cgv-ink", "red", "important");
      return {
        page: document.body.innerHTML,
        style: document.body.getAttribute("style"),
        game: document.querySelector("#game"),
        canvas: document.querySelector("#mainCanvas"),
      };
    },
  });
  s.add("mounted", page.read());
  // The game's own element, the one running (not a copy), its canvas still in it, in the handheld's screen.
  assert.ok(document.querySelector("#game") === before.game, "the game element is preserved");
  assert.equal(before.game.parentElement.className, "cgv-screen");
  assert.ok(before.canvas.parentElement === before.game, "the canvas stays in the game element");
  // The canvas the page finds (the frame's screenshots read the first) is that one, and the only one.
  const canvases = document.querySelectorAll("#mainCanvas");
  assert.ok(canvases.length === 1 && canvases[0] === before.canvas, "the only canvas is the original one");
  assert.match(document.body.outerHTML, /<!--Official browser player location-->/);
  view.destroy();
  read("destroyed");
  assert.deepEqual({ page: document.body.innerHTML, style: document.body.getAttribute("style") }, {
    page: before.page,
    style: before.style,
  });
  // The same game back where it was, before what followed it.
  assert.ok(before.game.nextElementSibling === document.querySelector("#after"), "the game stays in its original position");
  assert.ok(before.canvas.parentElement === before.game, "the canvas stays in the game element");
  view.destroy();
  read("destroyed twice");
  await s.check("mounting");
  assert.equal(document.head.querySelectorAll("style").length, 0);
});

test("the view keeps a body class it did not add, and needs the game's canvas mounted", (t) => {
  const browser = playerWindow(t);
  document.body.classList.add("codex-game-view-mounted");
  const view = createPlayerView(document.querySelector("#mainCanvas"), "Game");
  view.destroy();
  assert.equal(document.body.className, "codex-game-view-mounted");
  const loose = document.createElement("canvas");
  assert.throws(() => createPlayerView(loose, "Game"), {
    message: "The official game canvas must be mounted before creating the player view.",
  });
  assert.ok(browser);
});

test("each of the view's setters shows its state", async (t) => {
  const { view, read, s } = mounted(t);
  view.setPaused(true);
  view.setMuted(true);
  view.setAnnotating(true);
  read("paused, muted and annotating");
  view.setPaused(false);
  view.setMuted(false);
  view.setAnnotating(false);
  read("playing, with sound, not annotating");
  view.setKeyboardHints(["ArrowLeft", "ArrowUp", "ArrowDown", "ArrowRight", "z", "x", "Enter", "p"]);
  read("every keyboard hint");
  view.setKeyboardHints(["z", "x"]);
  read("two keyboard hints");
  view.setKeyboardHints([]);
  read("no keyboard hints");
  view.setDeviceUnavailable("Device capture is not available here.");
  read("the device unavailable");
  view.setDeviceUnavailable(undefined);
  read("the device available");
  const status = document.querySelector(".cgv-status");
  view.show("Saved.");
  read("a message");
  status.click();
  read("the message dismissed by a click");
  view.show("Saved.");
  read("the same message, still dismissed");
  view.show("");
  view.show("Saved.");
  read("the message shown again after a clear");
  key(status, "Enter");
  read("the message dismissed by Enter");
  view.show("Another.");
  key(status, " ");
  read("another message dismissed by Space");
  view.show("Kept.");
  key(status, "a");
  read("a message a key does not dismiss");
  view.deviceMode.focus();
  view.rememberSourceFocus();
  view.setSourceMode("device");
  read("the device's view");
  // A browser moves focus off a control it hides; jsdom leaves it there.
  view.deviceMode.blur();
  view.restoreSourceFocus();
  read("focus moved to the emulation button");
  view.setSourceMode("emulator");
  view.emulationMode.blur();
  view.restoreSourceFocus();
  read("the emulator's view, focus back on the device button");
  view.history.focus();
  view.rememberSourceFocus();
  view.setSourceMode("device");
  view.restoreSourceFocus();
  read("the device's view, focus not on a source button");
  view.setSourceMode("emulator");
  read("the emulator's view again");
  await s.check("setters");
});

test("the More panel and the saved-states menu open, move and close", async (t) => {
  const { view, read, s } = mounted(t);
  const chosen = [];
  const choose = (id) => chosen.push(id);
  const menu = document.querySelector("#codex-history-menu");
  const states = [
    { id: "a".repeat(64), createdAt: "2026-01-02T03:04:05.000Z" },
    { id: "b".repeat(64), createdAt: "not a date" },
    { id: "c".repeat(64), createdAt: "2026-03-04T05:06:07.000Z" },
  ];
  view.showHistory(states, choose);
  read("the menu not shown while More is closed");
  view.toggleMore();
  read("More opened");
  pointer(document.querySelector("#after"), "pointerdown");
  read("More closed by a press outside it");
  view.toggleMore();
  view.toggleMore();
  read("More opened and closed by its toggle");
  view.toggleMore();
  key(view.moreToggle, "Escape");
  read("More closed by Escape, focus on its toggle");
  view.toggleMore();
  window.dispatchEvent(new Event("blur"));
  read("More closed when the window loses focus");
  view.toggleMore();
  // Last capture is enabled once a capture has been saved (recording.js).
  view.lastCapture.disabled = false;
  read("More opened, with a capture saved");
  view.lastCapture.click();
  read("More closed by Last capture");
  view.toggleMore();
  read("More opened again");
  view.restart.focus();
  read("Restart focused");
  view.restart.click();
  read("More closed by Restart, focus on its toggle");
  view.toggleMore();
  const asked = view.beginHistoryRequest();
  assert.equal(asked(), true);
  view.showHistory(states, choose);
  read("the menu: newest first, a date it cannot read last");
  key(menu, "ArrowDown");
  read("ArrowDown");
  key(menu, "ArrowDown");
  key(menu, "ArrowDown");
  read("ArrowDown past the end, back to the first");
  key(menu, "ArrowUp");
  read("ArrowUp from the first, to the last");
  key(menu, "Home");
  read("Home");
  key(menu, "End");
  read("End");
  view.showHistory(states.slice(1), choose);
  read("the menu shown again, focus kept on its state");
  assert.equal(asked(), false);
  key(menu, "Escape");
  read("the menu closed by Escape, focus on Saved states");
  view.showHistory(states, choose);
  key(menu, "Tab");
  read("the menu closed by Tab");
  view.showHistory(states, choose);
  pointer(document.querySelector("#after"), "pointerdown");
  read("the menu and More closed by a press outside");
  view.toggleMore();
  view.showHistory(states, choose);
  window.dispatchEvent(new Event("blur"));
  read("the menu and More closed when the window loses focus");
  view.toggleMore();
  view.showHistory(states, choose);
  key(menu, "ArrowDown");
  document.activeElement.click();
  read("a state chosen");
  assert.deepEqual(chosen, ["a".repeat(64)]);
  view.showHistory([], choose);
  read("no saved states");
  key(menu, "ArrowDown");
  read("ArrowDown with no states");
  view.hideHistory();
  read("the menu hidden, focus on Saved states");
  view.showHistory(states, choose);
  const stale = menu.querySelector("button");
  view.showHistory(states, choose);
  stale.click();
  assert.deepEqual(chosen, ["a".repeat(64)], "a row the menu no longer shows does nothing");
  view.setSourceMode("device");
  read("the device's view closes More and the menu");
  view.destroy();
  s.add("the menu's rows once the view is taken down", menu.children.length);
  await s.check("menus");
});

test("the device's colors decode, fail, are chosen twice and are remembered", async (t) => {
  const { browser, view, read, s } = mounted(t, { stored: "wave" });
  const decodes = heldDecodes(browser);
  swatch("leaf").click();
  read("Leaf chosen, decoding");
  s.add("decoding", decodes.waiting());
  decodes.settle(true);
  await delay(0);
  read("Leaf shown");
  s.add("stored", localStorage.getItem(COLOR_KEY));
  swatch("leaf").click();
  read("Leaf chosen again: nothing to load");
  swatch("inferno").click();
  await delay(0);
  decodes.settle(false);
  await delay(0);
  read("Inferno could not load");
  document.querySelector(".cgv-color-feedback").click();
  read("the color's message dismissed");
  swatch("volt").click();
  swatch("cloud").click();
  s.add("both decoding", decodes.waiting());
  decodes.settle(true);
  await delay(0);
  read("Volt decoded after Cloud was chosen: not shown");
  decodes.settle(true);
  await delay(0);
  read("Cloud shown");
  swatch("midnight").click();
  decodes.settle(false);
  swatch("volt").click();
  await delay(0);
  read("Midnight failed after Volt was chosen: no message");
  decodes.settle(true);
  await delay(0);
  localStorage.setItem(COLOR_KEY, "bubblegum");
  view.setSourceMode("device");
  // The device's view paints the page in its own colors while it is shown.
  document.body.style.setProperty("--cgv-background", "#000000");
  view.setSourceMode("emulator");
  read("back in the emulator: its colors painted again");
  s.add("back in the emulator, the stored color decoding", decodes.waiting());
  decodes.settle(true);
  await delay(0);
  read("the stored color shown");
  const leaf = swatch("leaf");
  leaf.click();
  view.destroy();
  decodes.settle(true);
  await delay(0);
  read("destroyed while a color decoded");
  leaf.click();
  s.add("a color chosen once the view is taken down", {
    decoding: decodes.waiting(),
    busy: leaf.parentElement.getAttribute("aria-busy"),
  });
  await s.check("colors");
});

test("a color that loads while the live view is shown leaves the page in the live view's colors", async (t) => {
  const { browser, view, read, s } = mounted(t, { stored: "wave" });
  const decodes = heldDecodes(browser);
  swatch("leaf").click();
  view.setSourceMode("device");
  // The device's view paints the page in its own colors while it is shown.
  document.body.style.setProperty("--cgv-background", "#000000");
  document.body.style.setProperty("--cgv-ink", "#ffffff");
  read("Leaf chosen, then the live view shown");
  decodes.settle(true);
  await delay(0);
  read("Leaf loaded in the live view");
  assert.equal(document.body.style.getPropertyValue("--cgv-background"), "#000000");
  assert.equal(document.body.style.getPropertyValue("--cgv-ink"), "#ffffff");
  s.add("stored", localStorage.getItem(COLOR_KEY));
  view.setSourceMode("emulator");
  read("back in the emulator: Leaf painted");
  s.add("back in the emulator, decoding", decodes.waiting());
  await s.check("colors-in-live-view");
});

test("a pick still loading is kept as the live view comes and goes, and gives way to a newer one there", async (t) => {
  const { browser, view, read, s } = mounted(t, { stored: "wave" });
  const decodes = heldDecodes(browser);
  // A pick in the live view, remembered there once it loaded.
  const pickedThere = (id) => rememberPick(window, id, numberClick(window));
  swatch("leaf").click();
  view.setSourceMode("device");
  view.setSourceMode("emulator");
  s.add("back before Leaf loaded: still decoding, nothing else, nothing remembered yet", {
    decoding: decodes.waiting(),
    remembered: localStorage.getItem(COLOR_KEY),
  });
  decodes.settle(true);
  await delay(0);
  read("Leaf shown");
  s.add("Leaf remembered once loaded", localStorage.getItem(COLOR_KEY));
  swatch("inferno").click();
  view.setSourceMode("device");
  pickedThere("cloud");
  view.setSourceMode("emulator");
  s.add("back after the live view's pick: Cloud decoding after Inferno", decodes.waiting());
  decodes.settle(true);
  await delay(0);
  decodes.settle(true);
  await delay(0);
  read("Inferno decoded after the live view's pick: Cloud shown");
  s.add("Cloud still remembered", localStorage.getItem(COLOR_KEY));
  swatch("midnight").click();
  view.setSourceMode("device");
  // The color remembered, picked again there.
  pickedThere("cloud");
  decodes.settle(true);
  await delay(0);
  s.add("Midnight loaded after the live view picked Cloud again: not remembered", localStorage.getItem(COLOR_KEY));
  view.setSourceMode("emulator");
  s.add("back in the emulator: Cloud decoding", decodes.waiting());
  decodes.settle(true);
  await delay(0);
  read("Cloud shown again");
  assert.equal(swatch("cloud").getAttribute("aria-pressed"), "true");
  swatch("leaf").click();
  // The live view's pick loads while Leaf loads here, and Leaf is picked again after it.
  pickedThere("wave");
  swatch("leaf").click();
  s.add("Leaf picked twice: one decode", decodes.waiting());
  decodes.settle(true);
  await delay(0);
  s.add("Leaf, picked last, remembered", localStorage.getItem(COLOR_KEY));
  // A click in the live view, its color still loading there when Inferno is clicked here, and loaded first.
  const earlier = numberClick(window);
  swatch("inferno").click();
  rememberPick(window, "midnight", earlier);
  s.add("the live view's earlier click loaded first: remembered for now", localStorage.getItem(COLOR_KEY));
  decodes.settle(true);
  await delay(0);
  s.add("Inferno, clicked after it, remembered once loaded", localStorage.getItem(COLOR_KEY));
  swatch("volt").click();
  s.add("Volt decoding: Inferno still remembered", localStorage.getItem(COLOR_KEY));
  decodes.settle(false);
  await delay(0);
  read("Volt could not load");
  s.add("Inferno still remembered after it", localStorage.getItem(COLOR_KEY));
  await s.check("colors-across-views");
});

test("the colors work when the browser's storage does not", async (t) => {
  const { read, s } = mounted(t, {
    before: () =>
      Object.defineProperty(window, "localStorage", {
        configurable: true,
        get() {
          throw new Error("storage is off");
        },
      }),
  });
  swatch("leaf").click();
  await delay(0);
  read("Leaf shown, not stored");
  await s.check("colors-without-storage");
});

test("the controls' tooltips follow the pointer and the keyboard", async (t) => {
  const { browser, view, read, s } = mounted(t);
  const tip = () => document.querySelector(".cgv-tooltip");
  pointer(view.sound, "pointerover");
  read("hovered, waiting");
  await delay(300);
  read("the tooltip shown");
  view.setMuted(true);
  await delay(0);
  read("the control's label changed under it");
  pointer(view.sound, "pointerout", { relatedTarget: tip() });
  pointer(tip(), "pointerover");
  await delay(200);
  read("the pointer on the tooltip keeps it");
  pointer(tip(), "pointerout", { relatedTarget: document.querySelector("#after") });
  await delay(200);
  read("the pointer gone");
  pointer(view.sound, "pointerover", { pointerType: "touch" });
  await delay(300);
  read("a touch shows nothing");
  pointer(view.play, "pointerover");
  await delay(300);
  pointer(view.play, "pointerdown");
  read("a press dismisses it");
  pointer(view.sound, "pointerover");
  await delay(300);
  key(document.body, "Escape");
  read("Escape dismisses it");
  pointer(view.play, "pointerover");
  await delay(300);
  view.play.disabled = true;
  await delay(0);
  read("its control disabled");
  view.play.disabled = false;
  browser.keyboard = true;
  view.sound.focus();
  read("focus from the keyboard shows it at once");
  view.play.focus();
  read("focus moved by the keyboard");
  window.dispatchEvent(new Event("resize"));
  read("a resize dismisses it");
  document.dispatchEvent(new Event("scroll"));
  view.toggleMore();
  view.restart.focus();
  read("focus on a control in More");
  view.toggleMore();
  await delay(0);
  read("More closed under the tooltip hides it");
  browser.keyboard = false;
  view.sound.focus();
  read("focus from a pointer: the control still hovered shows its own");
  await s.check("tooltips");
});
