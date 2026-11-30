// Dialogue is measured against the text box each EVENT_TEXT draws, laid out as GB Studio's textDialogue lays it
// out: 144 pixels and five lines with the event's defaults, two tiles less with an avatar, and the event's own
// textX, textY, textHeight, maxHeight and frame when it changes them. The conservative profile keeps a 128-pixel,
// three-line box; maxWidthPx and maxVisibleLines override either.
import assert from "node:assert/strict";
import test from "node:test";

import { analyzeDialogue, dialogueTextBox } from "../../engine/src/authoring/dialogue.js";
import { copyStarter } from "./support.mjs";

const box = (fields = {}) => ({
  box: { textX: 1, textY: 1, textHeight: 5, minHeight: 4, maxHeight: 7, showFrame: true, ...fields },
});

test("an event left at GB Studio's defaults shows five lines of 144 pixels", () => {
  const layout = dialogueTextBox(box());
  assert.equal(layout.maxWidthPx, 144);
  assert.equal(layout.maxVisibleLines, 5);
  assert.equal(layout.textX, 1);
  assert.equal(dialogueTextBox(undefined).maxWidthPx, 144);
});

test("an avatar takes two tiles of the width", () => {
  const layout = dialogueTextBox({ ...box(), avatarId: "avatar" });
  assert.equal(layout.maxWidthPx, 128);
  assert.equal(layout.textX, 3);
});

test("the event's own fields shape the box", () => {
  assert.equal(dialogueTextBox(box({ textX: 3 })).maxWidthPx, 128);
  assert.equal(dialogueTextBox(box({ showFrame: false })).maxWidthPx, 152);
  assert.equal(dialogueTextBox(box({ textHeight: 3 })).maxVisibleLines, 3);
  assert.equal(dialogueTextBox(box({ maxHeight: 5 })).maxVisibleLines, 3);
});

test("the box is as tall as its page, within the event's minimum and maximum", () => {
  assert.equal(dialogueTextBox(box(), {}, 1).heightTiles, 4);
  assert.equal(dialogueTextBox(box(), {}, 4).heightTiles, 6);
  assert.equal(dialogueTextBox(box(), {}, 9).heightTiles, 7);
});

test("the conservative profile and the overrides", () => {
  const conservative = dialogueTextBox({ ...box(), avatarId: "avatar" }, { profile: "conservative" });
  assert.deepEqual([conservative.maxWidthPx, conservative.maxVisibleLines], [104, 3]);
  const overridden = dialogueTextBox(box(), { maxWidthPx: 100, maxVisibleLines: 2 });
  assert.deepEqual([overridden.maxWidthPx, overridden.maxVisibleLines], [100, 2]);
});

test("five lines that fit the default box are not reported", async (t) => {
  const project = await copyStarter(t);
  const text = ["one", "two", "three", "four", "five"].join("\n");
  const fits = await analyzeDialogue(project, { text });
  assert.equal(fits.valid, true, JSON.stringify(fits.diagnostics));
  assert.deepEqual([fits.layout.maxWidthPx, fits.layout.maxVisibleLines], [144, 5]);
  const conservative = await analyzeDialogue(project, { text, profile: "conservative" });
  assert.equal(conservative.diagnosticCounts.PAGE_OVERFLOW, 1);
});
