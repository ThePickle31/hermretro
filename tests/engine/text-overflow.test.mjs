import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { PNG } from "pngjs";

import { authoringWarnings } from "../../engine/src/events/event-catalog.js";
import { compiledFont } from "../../engine/src/events/text-overflow.js";
import { inventoryProject } from "../../engine/src/project/project.js";
import { actor, event } from "./crafted-project.mjs";
import { copyStarter } from "./support.mjs";

const FONT = {
  firstCode: 32,
  widths: Array.from({ length: 95 }, (_, index) => ({ i: 4, "~": 0 })[String.fromCodePoint(32 + index)] ?? 8),
};
const BANNER = "THUNDERHEAD! +1 LIFE";
const LINE = "Hold A: shoot seeds";
const TITLE = "project/scenes/title/scene.gbsres";

const say = (text, args = {}) => event("say", "EVENT_TEXT", { text, ...args });
const overlay = (text, x = 1, location = "overlay") => event("draw", "EVENT_TEXT_DRAW", { text, x, y: 0, location });
const nested = (depth, inner) => (depth === 0 ? inner : [event(`group${depth}`, "EVENT_GROUP", {}, { true: nested(depth - 1, inner) })]);

function authored(script, { font = FONT, actors = [], scripts = new Map() } = {}) {
  const inventory = {
    settings: {},
    assets: [{ type: "sprite", id: "sprite-figure" }],
    scenes: [{ id: "scene-title", name: "Title", resourcePath: TITLE, autoFadeSpeed: 1, triggers: [], actors, script }],
  };
  return authoringWarnings(inventory, { scripts, prefabs: new Map(), font });
}
function overflows(script, options) {
  return authored(script, options).textOverflows;
}

test("a line whose last glyph lies past its box's frame or the screen's edge is reported with its widths", () => {
  const found = overflows([say(`Short\n${LINE}`), overlay(BANNER)]);
  assert.deepEqual(
    found.map((warning) => [warning.code, warning.event, warning.resourcePath]),
    [
      ["TEXT_OVERFLOW", "EVENT_TEXT", TITLE],
      ["TEXT_OVERFLOW", "EVENT_TEXT_DRAW", TITLE],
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

test("text warnings come apart from the other authoring warnings, so the build can add them after the rest", () => {
  const result = authored([say(LINE), event("loop", "EVENT_LOOP", {}, { true: [] })]);
  assert.deepEqual(
    result.warnings.map((warning) => warning.code),
    ["ENDLESS_LOOP_IN_START_SCRIPT"],
  );
  assert.deepEqual(
    result.textOverflows.map((warning) => warning.code),
    ["TEXT_OVERFLOW"],
  );
});

test("the box comes from the event's own fields, as GB Studio places the text", () => {
  assert.equal(overflows([say(LINE, { showFrame: false })]).length, 0);
  assert.equal(overflows([say(`${LINE}!`, { showFrame: false })]).length, 1);
  assert.equal(overflows([say(LINE.slice(1), { textX: 2 })]).length, 1);
  assert.equal(overflows([say(LINE.slice(2), { textX: 2 })]).length, 0);
  assert.equal(overflows([say(LINE, { textX: -1 })]).length, 0);
  assert.equal(overflows([say(`${LINE}!`, { textX: -1 })]).length, 1);
});

test("a box drawn over the previous one has no frame of its own, so only the screen's edge counts", () => {
  assert.deepEqual(overflows([say(LINE, { clearPrevious: false })]), []);
  assert.equal(overflows([say(`${LINE}!`, { clearPrevious: false })])[0].message.endsWith("is off the screen."), true);
});

test("a box with an avatar is not judged", () => {
  assert.deepEqual(overflows([say(`${LINE}!!`, { avatarId: "face", showFrame: false, textX: -1 })]), []);
});

test("a line that fits, or whose last glyph starts inside the box, is not reported", () => {
  assert.deepEqual(overflows([say(LINE.slice(1)), say(`${LINE.slice(1)}   `), overlay(BANNER.slice(1)), overlay(BANNER, 0)]), []);
  assert.deepEqual(overflows([say(`${"i".repeat(35)}W`)]), []);
  assert.equal(overflows([say(`${"i".repeat(36)}W`)]).length, 1);
});

test("a glyph with no pixels at the end of a line draws nothing, so it does not count as the last glyph", () => {
  assert.deepEqual(overflows([overlay(`${"A".repeat(19)}~`)]), []);
  assert.equal(overflows([overlay(`${"A".repeat(19)}~A`)]).length, 1);
});

test("a long page in a short box scrolls, and background text is not judged", () => {
  assert.deepEqual(overflows([say("One\nTwo\nThree\nFour\nFive", { textHeight: 3 }), overlay(BANNER, 1, "background")]), []);
});

test("a line with a token or control, or a glyph outside the font, is not reported", () => {
  for (const line of [`${LINE}$00$`, `${LINE}%D2$00$`, `${LINE}#`, `!S3!${LINE}`, `${LINE}\\012`, `${LINE}é`])
    assert.deepEqual(overflows([say(line)]), [], line);
  assert.deepEqual(overflows([say(LINE)], { font: null }), []);
});

test("a font or position control earlier in a page leaves the page's later lines unjudged", () => {
  for (const control of ["!F:narrow!", "%f$00$", "\\003\\001\\001"])
    assert.deepEqual(overflows([say(`${control}SMALL\n${LINE}`), overlay(`${control}A\n${BANNER}`)]), [], control);
  for (const character of ["#00#", "%c$00$"])
    assert.deepEqual(overflows([say(`${character}\n${LINE}`)]), [], character);
  assert.equal(overflows([say(`HAVE $00$\n${LINE}`)]).length, 1);
  assert.equal(overflows([say([`!F:narrow!SMALL`, LINE])]).length, 1);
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

test("a walk that cannot see every event judges neither the text nor the player", () => {
  const idle = Array.from({ length: 100_000 }, (_, index) => event(`idle${index}`, "EVENT_IDLE"));
  const call = (customEventId) => event("call", "EVENT_CALL_CUSTOM_EVENT", { customEventId });
  const deep = { id: "deep", resourcePath: "project/scripts/deep.gbsres", resource: { name: "Deep", script: nested(40, []) } };
  assert.equal(overflows([say(LINE)]).length, 1);
  assert.deepEqual([...authored([say(LINE)]).untouchedPlayerScenes], ["scene-title"]);
  assert.equal(overflows([say(LINE), ...nested(40, [])]).length, 1);
  for (const [name, script, scripts] of [
    ["budget", [say(LINE), ...idle]],
    ["depth", [say(LINE), ...nested(70, [])]],
    ["depth through a call", [say(LINE), ...nested(40, [call("deep")])], new Map([["deep", deep]])],
    ["missing script", [say(LINE), call("gone")]],
  ]) {
    const cut = authored(script, { scripts });
    assert.deepEqual(cut.textOverflows, [], name);
    assert.deepEqual([...cut.untouchedPlayerScenes], [], name);
  }
});

async function fontProject(t, paint, sidecar) {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  const png = new PNG({ width: 128, height: 112 });
  for (let y = 0; y < png.height; y += 1)
    for (let x = 0; x < png.width; x += 1) png.data.set([...paint(x % 8, y % 8), 255], (png.width * y + x) * 4);
  await writeFile(path.join(root, "assets/fonts/bench-mono.png"), PNG.sync.write(png));
  if (sidecar) await writeFile(path.join(root, "assets/fonts/bench-mono.json"), JSON.stringify(sidecar));
  return inventoryProject(project);
}
const INK = [7, 24, 33];
const PAPER = [224, 248, 207];

test("glyph widths are the compiler's: transparent columns are trimmed from both sides", async (t) => {
  const centred = await compiledFont(await fontProject(t, (x) => (x < 2 || x > 5 ? [255, 0, 255] : INK)));
  assert.equal(centred.widths[33], 4);
  assert.deepEqual(overflows([say("A".repeat(25))], { font: centred }), []);
  const white = await compiledFont(await fontProject(t, (x) => (x === 0 || x === 7 ? [255, 255, 255] : PAPER)));
  assert.equal(white.widths[33], 6);
  const stock = await compiledFont(await inventoryProject(await copyStarter(t)));
  assert.deepEqual([stock.firstCode, stock.widths[33]], [32, 8]);
  assert.equal(overflows([say(LINE.toUpperCase())], { font: stock }).length, 1);
});

test("a game that brings its own engine code or a plugin may draw text its own way, so it is not measured", async (t) => {
  for (const folder of ["assets/engine", "plugins/kit"]) {
    const project = await copyStarter(t);
    await mkdir(path.join(path.dirname(project), folder), { recursive: true });
    assert.equal(await compiledFont(await inventoryProject(project)), undefined, folder);
  }
});

test("a font that maps its characters itself is not measured", async (t) => {
  const mapped = await fontProject(t, () => INK, { name: "Mapped", mapping: { A: 66 } });
  assert.equal(await compiledFont(mapped), undefined);
  const tabled = await fontProject(t, () => INK, { name: "Tabled", mapping: {}, table: { A: 3 } });
  assert.equal(await compiledFont(tabled), undefined);
});
