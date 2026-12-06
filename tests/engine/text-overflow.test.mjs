import assert from "node:assert/strict";
import test from "node:test";

import { authoringWarnings } from "../../engine/src/events/event-catalog.js";
import { actor, event } from "./crafted-project.mjs";

const PRINTABLE = Array.from({ length: 95 }, (_, index) => String.fromCodePoint(32 + index));
const FONT = { mapping: new Map(PRINTABLE.map((character, index) => [character, index])), glyphWidths: PRINTABLE.map((character) => (character === "i" ? 4 : 8)) };
const BANNER = "THUNDERHEAD! +1 LIFE";
const LINE = "Hold A: shoot seeds";

const say = (text, args = {}) => event("say", "EVENT_TEXT", { text, ...args });
const overlay = (text, x = 1, location = "overlay") => event("draw", "EVENT_TEXT_DRAW", { text, x, y: 0, location });

function authored(script, { font = FONT, actors = [] } = {}) {
  const inventory = {
    settings: {},
    assets: [{ type: "sprite", id: "sprite-figure" }],
    scenes: [
      {
        id: "scene-title",
        name: "Title",
        resourcePath: "project/scenes/title/scene.gbsres",
        autoFadeSpeed: 1,
        triggers: [],
        actors,
        script,
      },
    ],
  };
  return authoringWarnings(inventory, { scripts: new Map(), prefabs: new Map(), font });
}
function overflows(script, options) {
  return authored(script, options).warnings.filter((warning) => warning.code === "TEXT_OVERFLOW");
}

test("a line whose last glyph lies past its box's frame or the screen's edge is reported with its widths", () => {
  const found = overflows([say(`Short\n${LINE}`), overlay(BANNER)]);
  assert.deepEqual(
    found.map((warning) => [warning.event, warning.resourcePath]),
    [
      ["EVENT_TEXT", "project/scenes/title/scene.gbsres"],
      ["EVENT_TEXT_DRAW", "project/scenes/title/scene.gbsres"],
    ],
  );
  assert.equal(
    found[0].message,
    `EVENT_TEXT in scene Title draws "${LINE}" 152 px wide where 144 px fit, so its last glyph covers the box's frame.`,
  );
  assert.equal(
    found[1].message,
    `EVENT_TEXT_DRAW in scene Title draws "${BANNER}" 160 px wide where 152 px fit, so its last glyph is off the screen.`,
  );
});

test("the box comes from the event's own fields: an avatar narrows it, no frame widens it", () => {
  assert.equal(overflows([say(LINE.slice(2), { avatarId: "face" })]).length, 1);
  assert.equal(overflows([say(LINE.slice(3), { avatarId: "face" })]).length, 0);
  assert.equal(overflows([say(LINE, { showFrame: false })]).length, 0);
  assert.equal(overflows([say(`${LINE}!`, { showFrame: false })]).length, 1);
  assert.equal(overflows([say(LINE, { textX: 2 })]).length, 1);
  assert.equal(overflows([say(LINE.slice(1), { textX: 2 })]).length, 1);
});

test("a line that fits, or whose last glyph starts inside the box, is not reported", () => {
  assert.deepEqual(overflows([say(LINE.slice(1)), say(`${LINE.slice(1)}   `), overlay(BANNER.slice(1)), overlay(BANNER, 0)]), []);
  assert.deepEqual(overflows([say(`${"i".repeat(35)}W`)]), []);
  assert.equal(overflows([say(`${"i".repeat(36)}W`)]).length, 1);
});

test("a long page in a short box scrolls, and background text is not judged", () => {
  assert.deepEqual(overflows([say("One\nTwo\nThree\nFour\nFive", { textHeight: 3 }), overlay(BANNER, 1, "background")]), []);
});

test("a line the font cannot measure exactly is not reported", () => {
  for (const line of [`${LINE}$00$`, `${LINE}%D2$00$`, `${LINE}#`, `!S3!${LINE}`, `${LINE}\\012`, `!F:font!${LINE}`, `${LINE}é`])
    assert.deepEqual(overflows([say(line)]), [], line);
  assert.deepEqual(overflows([say(LINE)], { font: null }), []);
});

test("a project that changes its font, or runs a script that cannot be read, is not judged", () => {
  assert.deepEqual(overflows([say(LINE), event("font", "EVENT_SET_FONT", { fontId: "other" })]), []);
  assert.deepEqual(overflows([say(LINE), event("asm", "EVENT_GBVM_SCRIPT", { script: "" })]), []);
  assert.deepEqual(overflows([say(LINE), event("plugin", "EVENT_PLUGIN_ONLY")]), []);
});

test("text of an actor the compiler leaves out is not reported", () => {
  const ghost = actor("ghost", "Ghost", [say(LINE)]);
  const guard = actor("guard", "Guard", [say(LINE)], { spriteSheetId: "sprite-figure" });
  assert.deepEqual(
    overflows([], { actors: [ghost, guard] }).map((warning) => warning.message.split(" draws")[0]),
    ["EVENT_TEXT in actor Guard in scene Title"],
  );
});

test("a walk cut short by its event budget judges neither the text nor the player", () => {
  const idle = Array.from({ length: 100_000 }, (_, index) => event(`idle${index}`, "EVENT_IDLE"));
  assert.equal(overflows([say(LINE)]).length, 1);
  assert.deepEqual([...authored([say(LINE)]).untouchedPlayerScenes], ["scene-title"]);
  const cut = authored([say(LINE), ...idle]);
  assert.deepEqual(cut.warnings.filter((warning) => warning.code === "TEXT_OVERFLOW"), []);
  assert.deepEqual([...cut.untouchedPlayerScenes], []);
});
