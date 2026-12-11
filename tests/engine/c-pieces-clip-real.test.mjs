// The sprites piece's sprites_clip after a sheet's own show_<name>, as the C skill draws an actor that can leave the
// screen, built by the real GBDK and played in the engine's emulator (PyBoy). Skipped, saying so, without the toolchain
// GB_STUDIO_TOOLCHAIN_ROOT names; the acceptance stage CG1 runs it.
import assert from "node:assert/strict";
import test from "node:test";

import { pngOf } from "./c-game-fixture.mjs";
import { cStudio, harness, MISSING, pieces } from "./c-skill-support.mjs";

if (MISSING) test(`the C skill's sprites_clip: skipped, ${MISSING}`, { skip: MISSING }, () => {});

const FRAMES = [
  { width: 32, height: 40, spriteMode: "8x8", first: 4 },
  { width: 128, height: 8, spriteMode: "8x8", first: 4 },
  { width: 8, height: 128, spriteMode: "8x16", first: 4 },
  { width: 32, height: 16, spriteMode: "8x8", first: 32 },
];
const FAR = 300;

/** Where each of a full frame's objects truly is with its pivot at x, y, and which the screen shows. */
function expected(frame, x, y) {
  const rows = frame.spriteMode === "8x16" ? 16 : 8;
  const columns = frame.width / 8;
  const shown = [];
  for (let index = 0; index < columns * (frame.height / rows); index += 1) {
    const [left, top] = [x - frame.width / 2 + 8 * (index % columns), y - frame.height / 2 + rows * Math.floor(index / columns)];
    if (left > -8 && left < 160 && top > -rows && top < 144) shown.push([frame.first + index, left, top]);
  }
  return shown;
}

/** The lines the pivot is swept along: a row at its `y` from FAR before the left edge to FAR past the right, a column
 * at its `x` from FAR above the top to FAR below the bottom, both less a line's `shift`, for a sheet drawn that far
 * from the pivot. */
const ROW_AND_COLUMN = [{ y: 72 }, { x: 80 }];
const along = ({ x, y, shift = 0 }) => (y !== undefined ? ["right", (place) => [place - shift, y]] : ["down", (place) => [x, place - shift]]);

/** The C that moves the pivot: right or down a pixel a press, and start to the next line's start. */
function pivot(lines) {
  const starts = lines.map((line) => along(line)[1](-FAR));
  return {
    top: [
      `static const int16_t xs[${starts.length}] = {${starts.map(([x]) => x).join(", ")}};`,
      `static const int16_t ys[${starts.length}] = {${starts.map(([, y]) => y).join(", ")}};`,
      `uint8_t line;`,
      `int16_t x = ${starts[0][0]}, y = ${starts[0][1]};`,
    ].join("\n"),
    loop: [
      "input_update();",
      "if (input_pressed & J_START) { line++; x = xs[line]; y = ys[line]; }",
      "if (input_pressed & J_RIGHT) x++;",
      "if (input_pressed & J_DOWN) y++;",
    ],
  };
}

const MOVES = pivot(ROW_AND_COLUMN);

/** Moves the pivot a pixel at a time along each line, checking the objects shown against `shownAt(x, y)` at each
 * place. */
async function sweep(studio, shownAt, lines = ROW_AND_COLUMN) {
  for (const [index, line] of lines.entries()) {
    if (index > 0) {
      await studio.step(["start"], 1);
      await studio.step([], 2);
    }
    const [button, at] = along(line);
    for (let place = -FAR; place <= FAR; place += 1) {
      const [x, y] = at(place);
      const objects = (await studio.objects()).map((object) => [object.index, object.x, object.y]);
      assert.deepEqual(objects, shownAt(x, y), `pivot at (${x}, ${y})`);
      await studio.step([button], 1);
      await studio.step([], 2);
    }
  }
}

for (const frame of FRAMES) {
  test(`sprites: a ${frame.width} × ${frame.height} frame from slot ${frame.first} drawn by show_<name> and sprites_clip shows each object where it truly is, from ${FAR} pixels before each edge to ${FAR} past it, and none while it is off`, { skip: MISSING }, async (t) => {
    const studio = await cStudio(t);
    await studio.write("assets/actor.png", pngOf(frame.width, frame.height, () => [200, 24, 160, 255]));
    const actor = await studio.call("graphics_to_c", { sourcePath: "assets/actor.png", outputPath: "src/actor.c", kind: "sprite", frameWidth: frame.width, frameHeight: frame.height, spriteMode: frame.spriteMode });
    await studio.writeAll({
      ...(await pieces("input", "sprites")),
      "src/main.c": harness({
        includes: ["input.h", "sprites.h", "actor.h"],
        top: [actor.use, MOVES.top].join("\n"),
        setup: "load_actor(0, 0);",
        loop: [...MOVES.loop, `show_actor(0, ${frame.first}, x + 8, y + 16);`, `sprites_clip(${frame.first}, ${actor.objects}, x, y);`].join("\n"),
      }),
    });
    await studio.run(await studio.build());
    await studio.step([], 3);
    await sweep(studio, (x, y) => expected(frame, x, y));
  });
}

/** A banked file in a bank of its own (it holds 16,300 bytes) that shows the banked actor and clips it, and records
 * its bank and the bank mapped after the two calls. */
const ACTOR_CALLER = (objects) =>
  [
    "#pragma bank 255",
    "#include <gb/gb.h>",
    "#include <stdint.h>",
    '#include "sprites.h"',
    "BANKREF(caller)",
    "const uint8_t caller_padding[16300] = {1};",
    "uint8_t caller_bank, bank_after;",
    "void show_actor(uint16_t frame, uint8_t first, uint8_t x, uint8_t y);",
    "void draw_actor(int16_t x, int16_t y) BANKED {",
    "    caller_bank = CURRENT_BANK;",
    "    show_actor(0, 4, x + 8, y + 16);",
    `    sprites_clip(4, ${objects}, x, y);`,
    "    bank_after = CURRENT_BANK;",
    "}",
    "",
  ].join("\n");

test(`sprites: a banked sheet's show_<name> and sprites_clip, called from code in another bank, show each object of a 32 × 40 frame where it truly is, from ${FAR} pixels before each edge to ${FAR} past it, and put the caller's bank back`, { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  const frame = FRAMES[0];
  await studio.write("assets/actor.png", pngOf(frame.width, frame.height, () => [200, 24, 160, 255]));
  const actor = await studio.call("graphics_to_c", { sourcePath: "assets/actor.png", outputPath: "src/actor.c", kind: "sprite", frameWidth: frame.width, frameHeight: frame.height, banked: true });
  await studio.writeAll({
    ...(await pieces("input", "sprites")),
    "src/caller.c": ACTOR_CALLER(actor.objects),
    "src/main.c": harness({
      includes: ["input.h", "actor.h"],
      top: [actor.use, "void draw_actor(int16_t x, int16_t y) BANKED;", "uint8_t actor_bank;", MOVES.top].join("\n"),
      setup: "load_actor(0, 0); actor_bank = BANK(actor);",
      loop: [...MOVES.loop, "draw_actor(x, y);"].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  await studio.step([], 3);
  const [actorBank, callerBank] = [await studio.value("actor_bank"), await studio.value("caller_bank")];
  assert.ok(actorBank >= 1 && callerBank >= 1 && actorBank !== callerBank, `the sheet in bank ${actorBank}, its caller in ${callerBank}`);
  assert.equal(await studio.value("bank_after"), callerBank);
  await sweep(studio, (x, y) => expected(frame, x, y));
});

/** Three sheets in consecutive slots that fill all 40, each 150 pixels from the one before, right then up, past what a
 * byte reaches: a clip that read the next sheet's slots would misplace and hide them while they show. The pivot is
 * swept along each sheet's own row and column, so every sheet crosses the screen both ways. */
const SHEETS = [
  { name: "tall", width: 32, height: 40, first: 0, dx: 0, dy: 0, colour: [200, 24, 160, 255] },
  { name: "small", width: 16, height: 16, first: 20, dx: 150, dy: 0, colour: [24, 200, 160, 255] },
  { name: "wide", width: 128, height: 8, first: 24, dx: 150, dy: -150, colour: [160, 200, 24, 255] },
];

test(`sprites: three sheets in consecutive slots that fill the 40, each shown at its own place and then each clipped, show each object where it truly is and each clip touches only its own sheet's slots, each sheet from ${FAR} pixels before each edge to ${FAR} past it`, { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  const draws = [];
  for (const sheet of SHEETS) {
    await studio.write(`assets/${sheet.name}.png`, pngOf(sheet.width, sheet.height, () => sheet.colour));
    const converted = await studio.call("graphics_to_c", { sourcePath: `assets/${sheet.name}.png`, outputPath: `src/${sheet.name}.c`, kind: "sprite", frameWidth: sheet.width, frameHeight: sheet.height });
    assert.equal(converted.objects, (sheet.width / 8) * (sheet.height / 8));
    draws.push({ ...sheet, use: converted.use, objects: converted.objects });
  }
  assert.equal(draws.at(-1).first + draws.at(-1).objects, 40);
  const lines = [...SHEETS.map(({ dx, dy }) => ({ y: 72 - dy, shift: dx })), ...SHEETS.map(({ dx, dy }) => ({ x: 80 - dx, shift: dy }))];
  const moves = pivot(lines);
  await studio.writeAll({
    ...(await pieces("input", "sprites")),
    "src/main.c": harness({
      includes: ["input.h", "sprites.h", ...SHEETS.map((sheet) => `${sheet.name}.h`)],
      top: [...draws.map((draw) => draw.use), moves.top].join("\n"),
      setup: draws.map((draw, index) => `load_${draw.name}(${index}, ${index});`).join(" "),
      loop: [
        ...moves.loop,
        ...draws.map(({ name, first, dx, dy }) => `show_${name}(0, ${first}, x + ${dx + 8}, y + ${dy + 16});`),
        ...draws.map(({ first, objects, dx, dy }) => `sprites_clip(${first}, ${objects}, x + ${dx}, y + ${dy});`),
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  await studio.step([], 3);
  await sweep(studio, (x, y) => draws.flatMap((draw) => expected({ ...draw, spriteMode: "8x8" }, x + draw.dx, y + draw.dy)), lines);
});

test("sprites: past the 40th slot, where show_<name> draws nothing, sprites_clip changes no byte of shadow_OAM or the RAM after it", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  const edgeFrame = FRAMES.at(-1);
  await studio.write("assets/edge.png", pngOf(edgeFrame.width, edgeFrame.height, () => [24, 200, 160, 255]));
  await studio.write("assets/actor.png", pngOf(32, 32, () => [200, 24, 160, 255]));
  const edge = await studio.call("graphics_to_c", { sourcePath: "assets/edge.png", outputPath: "src/edge.c", kind: "sprite", frameWidth: edgeFrame.width, frameHeight: edgeFrame.height });
  const actor = await studio.call("graphics_to_c", { sourcePath: "assets/actor.png", outputPath: "src/actor.c", kind: "sprite", frameWidth: 32, frameHeight: 32 });
  assert.deepEqual([edge.objects, actor.objects], [8, 16]);
  await studio.writeAll({
    ...(await pieces("input", "sprites")),
    "src/main.c": harness({
      includes: ["input.h", "sprites.h", "edge.h", "actor.h"],
      top: ["#include <string.h>", edge.use, actor.use, "uint8_t first_changed = 0xFF;"].join("\n"),
      setup: "load_edge(0, 0); load_actor(8, 1);",
      loop: [
        "input_update();",
        `show_edge(0, ${edgeFrame.first}, 80 + 8, 72 + 16);`,
        "if (input_pressed & J_A) {",
        "    const uint8_t *ram = (const uint8_t *)shadow_OAM;",
        "    uint8_t before[0xC0], index;",
        "    memcpy(before, ram, sizeof before);",
        `    show_actor(0, 32, ${FAR} + 8, 72 + 16);`,
        `    sprites_clip(32, ${actor.objects}, ${FAR}, 72);`,
        "    for (index = 0; index < sizeof before && before[index] == ram[index]; index++) {}",
        "    first_changed = index;",
        "}",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  await studio.step([], 3);
  const edgeShown = expected(edgeFrame, 80, 72);
  assert.equal(edgeShown.length, edge.objects);
  assert.deepEqual((await studio.objects()).map((object) => [object.index, object.x, object.y]), edgeShown);
  await studio.step(["a"], 1);
  await studio.step([], 2);
  assert.equal(await studio.value("first_changed"), 0xc0, "the first changed byte from shadow_OAM; 0xC0 is none");
  assert.deepEqual((await studio.objects()).map((object) => [object.index, object.x, object.y]), edgeShown);
});
