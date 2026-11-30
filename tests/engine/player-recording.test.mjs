// engine/src/web-annotations/recording.js: the player's screenshot and recording controls in a browser (jsdom,
// player-browser.mjs, with media-stand-ins.mjs for what records the game). A screenshot saved (its toast, its links,
// its path copied or shown to copy, dismissed, reopened from Last capture), a recording saved, the ways a capture fails
// (the browser unable to record, no game audio, a track ended, the recorder failing, an empty recording, a save not
// confirmed, a screenshot refused), a recording asked for over the preview's connection (started, stopped by its
// caller, saved, settled), and what the page is told when it would leave. Each scenario's steps (what the page shows,
// what was saved, what the recording state is) are compared with their expected copy in tests/engine/player-recording/
// (expected.mjs).
import assert from "node:assert/strict";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";

import { expectedCopies } from "./expected.mjs";
import { recordingMedia } from "./media-stand-ins.mjs";
import { until } from "./native-capture-fixture.mjs";
import { playerWindow, steps, treeReader } from "./player-browser.mjs";

const matches = expectedCopies(new URL("./player-recording/", import.meta.url));
const { mountRecordingControl } = await import("../../engine/src/web-annotations/recording.js");
const PAGE =
  '<!doctype html><html><head><title>Hello Color</title></head><body><canvas id="mainCanvas" width="160" height="144"></canvas><div class="cgv-recording"></div><div class="cgv-notices"></div><button id="last-capture" type="button" disabled>Last capture</button></body></html>';
const IDENTITY = { romSha256: "a".repeat(64), runtimeSha256: "b".repeat(64), sourceRevision: "c".repeat(40) };
const RECORDING = "6f0c5a2e-1d3b-4c5a-8e7f-9a0b1c2d3e4f";
const CAPTURE = "0a1b2c3d-4e5f-4a6b-8c7d-8e9fa0b1c2d3";

// What changes with the clock: a blob's address, a time, a duration and the elapsed time shown.
const normalize = (value) =>
  value
    .replace(/blob:[^\s"]+/g, "<blob>")
    .replace(/\d{4}-\d\d-\d\dT\d\d[-:]\d\d[-:]\d\d[-.]\d{3}Z/g, "<time>")
    // A duration in JSON, or in JSON quoted inside a text (the error dialog's diagnostics).
    .replace(/(\\?")(elapsedMs|monotonicMs|receivedAtMs|eventTimestamp|observedDurationMs)\1: ?[\d.e+-]+/g, "$1$2$1: $1<ms>$1")
    .replace(/^\d+:\d\d$/, "<elapsed>")
    .replace(/^PT\d+S$/, "PT<n>S")
    .replace(/Elapsed time \d+:\d\d/, "Elapsed time <elapsed>");

/** A capture's metadata as a test reads it: its times and durations by their kind, not their values. */
const shaped = (value) => JSON.parse(normalize(JSON.stringify(value, null, 1)));

/** The control mounted on the game's page; `save` answers each save (the preview's), or with none, saving is off. */
function mounted(t, { save = "ok", visible = () => true } = {}) {
  const browser = playerWindow(t, { page: PAGE });
  const media = recordingMedia(t, browser);
  const saves = [];
  const errorsOpened = [];
  let answer = save;
  let release;
  // Saves asked for and not yet answered, but for one the test holds.
  let saving = 0;
  const saveCapture =
    save &&
    (async (capture) => {
      const id = capture.managed ? CAPTURE : `0f0f0f0f-0000-4000-8000-${String(saves.length + 1).padStart(12, "0")}`;
      saves.push({
        kind: capture.kind,
        media: { bytes: capture.media.size, type: capture.media.type },
        metadata: shaped(capture.metadata),
        origin: capture.origin,
        ...(capture.managed ? { managed: capture.managed } : {}),
      });
      if (answer === "hold") await new Promise((resolve) => (release = resolve));
      else {
        saving++;
        await delay(0);
        saving--;
        if (answer !== "ok") throw new Error(answer);
      }
      return {
        id,
        kind: capture.kind,
        mimeType: capture.media.type,
        bytes: capture.media.size,
        sha256: "d".repeat(64),
        createdAt: "2026-11-29T00:00:00.000Z",
        path: `/projects/hello/captures/${capture.kind}-${saves.length}.${capture.kind === "video" ? "webm" : "png"}`,
        metadataPath: `/projects/hello/captures/${capture.kind}-${saves.length}.json`,
        url: `./codex-captures/${id}/media`,
        metadataUrl: `./codex-captures/${id}/metadata`,
      };
    });
  const control = mountRecordingControl(
    document.querySelector("#mainCanvas"),
    media.audioCapture,
    document.querySelector(".cgv-recording"),
    IDENTITY,
    saveCapture || undefined,
    document.querySelector("#last-capture"),
    () => errorsOpened.push("opened"),
    visible,
    document.querySelector(".cgv-notices"),
  );
  browser.unload.push(() => control.dispose());
  const page = treeReader(document, { normalize });
  const s = steps(matches);
  let saved = 0;
  const read = async (step) => {
    await media.settle();
    await until(() => saving === 0, "the saves asked for to be answered");
    await delay(10);
    const state = control.recordingState();
    // A retirement's id is new each time: that there is one is read.
    if (state.retireId) state.retireId = "<id>";
    s.add(step, { page: page.changes(), saved: saves.slice(saved), state });
    saved = saves.length;
  };
  const element = (selector) => document.querySelector(selector);
  // A user's click: on a control the page shows and has enabled.
  const click = (selector) => {
    const control = element(selector);
    if (control.hidden || control.disabled || control.closest("[hidden], dialog:not([open])"))
      throw new Error(`${selector} is not shown and enabled`);
    control.click();
  };
  const toastLink = (text) => Array.from(document.querySelectorAll(".cgv-capture-toast a, .cgv-capture-toast button")).find((link) => link.textContent === text);
  const closeError = () => {
    for (const dialog of document.querySelectorAll("dialog[open]")) dialog.close();
  };
  return {
    browser,
    media,
    control,
    s,
    read,
    click,
    element,
    toastLink,
    closeError,
    errorsOpened,
    answer: (value) => (answer = value),
    /** The save held (`answer("hold")`) let through. */
    release: () => release(),
  };
}

test("a screenshot saved, its path copied, dismissed and opened again", async (t) => {
  const { browser, media, s, read, click, toastLink, element, answer, release } = mounted(t);
  // The page's long timers (the toast's own: a second or more) are the test's: each step reads those waiting, by how
  // long they would wait, and the test fires them when it chooses.
  const held = new Map();
  const { setTimeout: set, clearTimeout: clear } = globalThis;
  globalThis.setTimeout = (callback, ms, ...rest) => {
    if (!(ms >= 1000)) return set(callback, ms, ...rest);
    const id = { ms };
    held.set(id, callback);
    return id;
  };
  globalThis.clearTimeout = (id) => (held.has(id) ? held.delete(id) : clear(id));
  t.after(() => Object.assign(globalThis, { setTimeout: set, clearTimeout: clear }));
  const waiting = () => [...held.keys()].map((id) => id.ms);
  const step = async (name) => {
    await read(name);
    s.add("its timers waiting", waiting());
  };
  const elapse = () => {
    const due = [...held.values()];
    held.clear();
    for (const callback of due) callback();
  };
  await read("mounted");
  answer("hold");
  click('[data-action="screenshot"]');
  await read("a screenshot taken, saving");
  answer("ok");
  release();
  await step("saved: its toast waits eight seconds to close");
  s.add("encoded as", media.toBlob);
  toastLink("Copy path").click();
  await read("its path copied");
  s.add("copied", browser.copied);
  Object.defineProperty(navigator.clipboard, "writeText", {
    configurable: true,
    value: async () => {
      throw new Error("not allowed");
    },
  });
  toastLink("Copy path").click();
  await step("its path not copied: shown to select, the field focused, the toast kept open");
  s.add("the path shown", element(".cgv-copy-path").value);
  click(".cgv-toast-dismiss");
  await step("dismissed");
  click("#last-capture");
  await step("opened again from Last capture, its link focused: kept open");
  const toast = element(".cgv-capture-toast");
  toast.dispatchEvent(new window.Event("pointerenter"));
  toast.dispatchEvent(new window.Event("pointerleave"));
  await step("the pointer over it and gone, its link still focused: still kept open");
  element('[data-action="screenshot"]').focus();
  await step("focus moved out of it: eight seconds to close");
  toast.dispatchEvent(new window.Event("pointerenter"));
  await step("the pointer over it: the wait stopped");
  elapse();
  await step("time passes with the pointer over it: still open");
  toast.dispatchEvent(new window.Event("pointerleave"));
  await step("the pointer gone: eight seconds again");
  elapse();
  await step("the eight seconds up: closed");
  await s.check("screenshot");
});

test("a recording made and saved", async (t) => {
  const { media, s, read, click } = mounted(t);
  click('[data-action="record-video"]');
  await read("recording");
  media.recorder().data(64);
  media.recorder().data(0);
  await read("two chunks encoded");
  s.add("the recorder", { mimeType: media.recorder().mimeType, timeslice: media.recorder().timeslice });
  click('[data-action="record-video"]');
  await read("stopped: saved");
  s.add("audio released", media.released);
  media.types = ["video/webm;codecs=vp8,opus", "video/mp4"];
  click('[data-action="record-video"]');
  click('[data-action="record-video"]');
  await read("a browser without VP9: recorded and saved as VP8");
  await s.check("recording");
});

test("the ways a capture fails", async (t) => {
  const { media, s, read, click, closeError, toastLink, answer, browser } = mounted(t);
  media.types = [];
  media.audio = "unavailable";
  click('[data-action="record-video"]');
  await read("no game audio: recording video only, as video/webm");
  media.recorder().fail();
  await read("the recorder failed: what it recorded saved as partial");
  closeError();
  media.audio = "ended";
  click('[data-action="record-video"]');
  await read("the game audio track ended: recording refused");
  closeError();
  media.audio = "missing";
  click('[data-action="record-video"]');
  await read("game audio without its track, and no reason given: recording refused");
  closeError();
  media.audio = "live";
  click('[data-action="record-video"]');
  media.recorder().stop(0);
  await read("an empty recording");
  closeError();
  answer("The preview could not write the capture.");
  click('[data-action="screenshot"]');
  await read("a save not confirmed: the browser's copy kept to download");
  const beforeUnload = new window.Event("beforeunload", { cancelable: true });
  window.dispatchEvent(beforeUnload);
  s.add("leaving with an unsaved capture is held", beforeUnload.defaultPrevented);
  closeError();
  toastLink("Discard unsaved").click();
  await read("the unsaved copy discarded");
  answer("ok");
  media.screenshot = null;
  click('[data-action="screenshot"]');
  await read("the canvas gave no screenshot");
  closeError();
  media.screenshot = new Blob(["not a png"], { type: "image/jpeg" });
  click('[data-action="screenshot"]');
  await read("a screenshot that is not a PNG");
  closeError();
  media.capture = false;
  click('[data-action="record-video"]');
  await read("a canvas that cannot stream");
  closeError();
  assert.ok(browser);
  await s.check("failures");
});

test("captures with saving off", async (t) => {
  const { s, read, click, toastLink } = mounted(t, { save: false });
  click('[data-action="screenshot"]');
  await read("a screenshot kept in the browser to download");
  toastLink("Discard unsaved").click();
  await read("discarded");
  await s.check("unsaved");
});

test("a recording asked for over the preview's connection", async (t) => {
  const { media, control, s, read } = mounted(t);
  const now = Date.now();
  control.bindView("view-1");
  control.recordingReply({
    start: { id: RECORDING, generation: 0, durationMs: 5000, startBy: now + 60_000, stopBy: now + 60_000 },
  });
  await read("started for its caller");
  control.recordingReply({ lease: RECORDING });
  media.recorder().data(32);
  control.recordingReply({ stop: RECORDING });
  await until(() => control.recordingState().phase === "finished", "the recording to be saved");
  await read("stopped by its caller: saved");
  control.recordingReply({ settled: RECORDING });
  await read("settled: the control free again");
  const timed = "8f0c5a2e-1d3b-4c5a-8e7f-9a0b1c2d3e4f";
  control.recordingReply({
    start: { id: timed, generation: 1, durationMs: 1000, startBy: now + 60_000, stopBy: now + 60_000 },
  });
  await read("a second one, for one second");
  await until(() => control.recordingState().phase === "finished", "the recording to end on its own", 5000);
  await read("its second reached: stopped and saved");
  control.recordingReply({ settled: timed });
  control.recordingReply({
    start: { id: "7f0c5a2e-1d3b-4c5a-8e7f-9a0b1c2d3e4f", generation: 0, durationMs: 5000, startBy: now + 60_000, stopBy: now + 60_000 },
  });
  await read("a start for a generation already used: refused");
  await s.check("managed");
});

test("a recording stopped when the preview closes, and the control taken down", async (t) => {
  const { control, s, read, click } = mounted(t);
  click('[data-action="record-video"]');
  await read("recording");
  control.recordingReply({ close: RECORDING, terminalClose: true });
  await read("the preview closing: the recording stopped and saved, new captures held");
  control.recordingReply({ cancelClose: RECORDING });
  await read("the close cancelled");
  click('[data-action="record-video"]');
  assert.throws(() => control.beginRetirement(), /Finish the original recording/);
  click('[data-action="record-video"]');
  await read("a recording made and stopped while the view could not be retired");
  control.beginRetirement();
  await read("the view retiring: captures held");
  control.dispose();
  await read("taken down");
  await s.check("closing");
});
