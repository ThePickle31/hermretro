// The sprites piece's sprites_clip after a sheet's own show_<name>, as the C skill draws an actor that can leave the
// screen, built by the real GBDK and played in the engine's emulator (PyBoy). Skipped, saying so, without the toolchain
// GB_STUDIO_TOOLCHAIN_ROOT names; the acceptance stage CG1 runs it.
import assert from "node:assert/strict";
import test from "node:test";

import { pngOf } from "./c-game-fixture.mjs";
import { cStudio, harness, MISSING, pieces } from "./c-skill-support.mjs";

if (MISSING) test(`the C skill's sprites_clip: skipped, ${MISSING}`, { skip: MISSING }, () => {});

const FRAMES = [
  { width: 32, height: 40, spriteMode: "8x8" },
  { width: 128, height: 8, spriteMode: "8x8" },
  { width: 8, height: 128, spriteMode: "8x16" },
];
const FIRST = 4;
const FAR = 300;

/** Where each of a full frame's objects truly is with its pivot at x, y, and which the screen shows. */
function expected(frame, x, y) {
  const rows = frame.spriteMode === "8x16" ? 16 : 8;
  const columns = frame.width / 8;
  const shown = [];
  for (let index = 0; index < columns * (frame.height / rows); index += 1) {
    const [left, top] = [x - frame.width / 2 + 8 * (index % columns), y - frame.height / 2 + rows * Math.floor(index / columns)];
    if (left > -8 && left < 160 && top > -rows && top < 144) shown.push([FIRST + index, left, top]);
  }
  return shown;
}

for (const frame of FRAMES) {
  test(`sprites: a ${frame.width} × ${frame.height} frame drawn by show_<name> and sprites_clip shows each object where it truly is, from ${FAR} pixels before each edge to ${FAR} past it, and none while it is off`, { skip: MISSING }, async (t) => {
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
          `show_actor(0, ${FIRST}, x + 8, y + 16);`,
          `sprites_clip(${FIRST}, ${actor.objects}, x, y);`,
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
