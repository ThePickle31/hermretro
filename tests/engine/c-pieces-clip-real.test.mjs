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

for (const frame of FRAMES) {
  test(`sprites: a ${frame.width} × ${frame.height} frame from slot ${frame.first} drawn by show_<name> and sprites_clip shows each object where it truly is, from ${FAR} pixels before each edge to ${FAR} past it, and none while it is off`, { skip: MISSING }, async (t) => {
    const studio = await cStudio(t);
    await studio.write("assets/actor.png", pngOf(frame.width, frame.height, () => [200, 24, 160, 255]));
    const actor = await studio.call("graphics_to_c", { sourcePath: "assets/actor.png", outputPath: "src/actor.c", kind: "sprite", frameWidth: frame.width, frameHeight: frame.height, spriteMode: frame.spriteMode });
    await studio.writeAll({
      ...(await pieces("input", "sprites")),
      "src/main.c": harness({
        includes: ["input.h", "sprites.h", "actor.h"],
        top: [actor.use, `int16_t x = -${FAR}, y = 72;`].join("\n"),
        setup: "load_actor(0, 0);",
        loop: [
          "input_update();",
          "if (input_pressed & J_RIGHT) x++;",
          `if (input_pressed & J_START) { x = 80; y = -${FAR}; }`,
          "if (input_pressed & J_DOWN) y++;",
          `show_actor(0, ${frame.first}, x + 8, y + 16);`,
          `sprites_clip(${frame.first}, ${actor.objects}, x, y);`,
        ].join("\n"),
      }),
    });
    await studio.run(await studio.build());
    await studio.step([], 3);
    const sweep = async (button, x, y) => {
      for (let place = -FAR; place <= FAR; place += 1) {
        const [px, py] = button === "right" ? [place, y] : [x, place];
        const objects = (await studio.objects()).map((object) => [object.index, object.x, object.y]);
        assert.deepEqual(objects, expected(frame, px, py), `pivot at (${px}, ${py})`);
        await studio.step([button], 1);
        await studio.step([], 2);
      }
    };
    await sweep("right", undefined, 72);
    await studio.step(["start"], 1);
    await studio.step([], 2);
    await sweep("down", 80, undefined);
  });
}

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
