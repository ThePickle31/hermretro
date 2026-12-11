// Pictures shown by graphics_to_c's own use, as the C skill's art page says, and the skill's scroll piece, each copied
// into a game as the agent copies it, built by the real GBDK and played in the engine's emulator (PyBoy). Skipped,
// saying so, without the toolchain GB_STUDIO_TOOLCHAIN_ROOT names; the acceptance stage CG1 runs it.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { pngOf } from "./c-game-fixture.mjs";
import { cStudio, harness, MISSING, pieces, pixel, TEMPLATES } from "./c-skill-support.mjs";

if (MISSING) test(`the C skill's pictures and scroll piece: skipped, ${MISSING}`, { skip: MISSING }, () => {});

/** Where the picture's pixels and the screen's differ: how many, and the first few. */
function differences(png, expected) {
  const found = [];
  for (let y = 0; y < 144; y += 1) {
    for (let x = 0; x < 160; x += 1) {
      const want = expected(x, y).join(",");
      const got = pixel(png, x, y).join(",");
      if (want !== got) found.push(`(${x}, ${y}) ${got} not ${want}`);
    }
  }
  return { count: found.length, first: found.slice(0, 5) };
}
const fivebit = (colour) => colour.slice(0, 3).map((channel) => channel >> 3);

const PALETTES = Array.from({ length: 6 }, (_, p) => [
  [255, 255, 255, 255],
  [255 - p * 30, 40 * p, 0, 255],
  [0, 100 + p * 20, 255 - p * 25, 255],
  [p * 10, 0, 40, 255],
]);
const PAINTED = (x, y) => PALETTES[((x >> 3) + (y >> 3) * 3) % 6][(x * (1 + ((x >> 3) % 3)) + y) % 4];
/** 256 different tiles, none a mirror of another (a corner mark only one way up), then repeats. */
const MANY = (x, y) => {
  const tile = ((y >> 3) * 20 + (x >> 3)) % 256;
  const [px, py] = [x & 7, y & 7];
  if (py === 0) return PALETTES[0][(tile >> px) & 1];
  return PALETTES[0][py === 7 && px === 0 ? 3 : 2];
};

/** A banked file of its own, in another bank than the picture's (it holds 15.5 KiB), that shows the picture through
 * the declaration the page gives and records the bank it is in after the call. */
const SCREEN = [
  "#pragma bank 255",
  "#include <gb/gb.h>",
  "#include <stdint.h>",
  "BANKREF(screen)",
  "const uint8_t screen_padding[15872] = {1};",
  "void show_title(void);",
  "extern uint8_t bank_in_screen;",
  "void open_title(void) BANKED { show_title(); bank_in_screen = CURRENT_BANK; }",
  "",
].join("\n");

test("picture: the use graphics_to_c returns for a banked picture in six palettes, called from banked code, shows it as drawn and puts the caller's bank back", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write("assets/title.png", pngOf(160, 144, PAINTED));
  const title = await studio.call("graphics_to_c", { sourcePath: "assets/title.png", outputPath: "src/title.c", kind: "background", banked: true });
  await studio.writeAll({
    "src/screen.c": SCREEN,
    "src/main.c": harness({
      includes: ["title.h"],
      top: [title.use, "BANKREF_EXTERN(screen)", "void open_title(void) BANKED;", "uint8_t bank_in_screen, screen_bank, title_bank, bank_after;"].join("\n"),
      setup: "screen_bank = BANK(screen); title_bank = BANK(title); open_title(); bank_after = CURRENT_BANK;",
    }),
  });
  await studio.run(await studio.build());
  assert.deepEqual(differences(await studio.screen(), (x, y) => fivebit(PAINTED(x, y))), { count: 0, first: [] });
  const [screenBank, titleBank] = [await studio.value("screen_bank"), await studio.value("title_bank")];
  assert.ok(titleBank >= 1 && screenBank >= 1 && titleBank !== screenBank, `the picture in bank ${titleBank}, its caller in ${screenBank}`);
  assert.equal(await studio.value("bank_in_screen"), screenBank);
  assert.equal(await studio.value("bank_after"), 1);
});

test("picture: the use graphics_to_c returns for a picture of all 256 tiles in the fixed bank shows it as drawn", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write("assets/title.png", pngOf(160, 144, MANY));
  const title = await studio.call("graphics_to_c", { sourcePath: "assets/title.png", outputPath: "src/title.c", kind: "background" });
  assert.equal(title.tiles, 256);
  await studio.write("src/main.c", harness({ includes: ["title.h"], setup: title.use }));
  await studio.run(await studio.build());
  assert.deepEqual(differences(await studio.screen(), (x, y) => fivebit(MANY(x, y))), { count: 0, first: [] });
});

const WORLD = { width: 64, height: 40 };
const COLOURS = [
  [31, 31, 31],
  [24, 8, 4],
  [4, 20, 8],
  [2, 4, 18],
  [30, 26, 4],
  [10, 2, 22],
  [2, 26, 28],
  [0, 0, 0],
];
const cell = (x, y) => (x * 3 + y * 5 + ((x * y) >> 2)) % 8;

test("scroll: a banked map graphics_to_c made, larger than the screen and the hardware's map, follows the camera in every direction and stops at its edges", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write(
    "assets/world.png",
    pngOf(WORLD.width * 8, WORLD.height * 8, (x, y) => [...COLOURS[cell(x >> 3, y >> 3)].map((channel) => channel << 3), 255]),
  );
  const world = await studio.call("graphics_to_c", { sourcePath: "assets/world.png", outputPath: "src/world.c", kind: "background", banked: true });
  assert.deepEqual([world.mapWidth, world.mapHeight], [WORLD.width, WORLD.height]);
  const scrollMap = /scroll_map\(BANK\(world\)[^;]*;/.exec(await readFile(path.join(TEMPLATES, "pieces", "scroll.h"), "utf8"))[0];
  await studio.writeAll({
    ...(await pieces("input", "scroll")),
    "src/main.c": harness({
      includes: ["input.h", "scroll.h", "world.h"],
      top: [world.use, "int16_t camera_x, camera_y;", "uint16_t shown_x, shown_y;"].join("\n"),
      setup: `show_world(); ${scrollMap}`,
      loop: [
        "input_update();",
        "if (input_held & J_RIGHT) camera_x += 3;",
        "if (input_held & J_LEFT) camera_x -= 3;",
        "if (input_held & J_DOWN) camera_y += 2;",
        "if (input_held & J_UP) camera_y -= 2;",
        "scroll_to(camera_x, camera_y);",
        "camera_x = (int16_t)scroll_x; camera_y = (int16_t)scroll_y;",
        "shown_x = scroll_x; shown_y = scroll_y;",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  const shows = async (expected) => {
    await studio.step([], 2);
    const camera = [await studio.value("shown_x", 2), await studio.value("shown_y", 2)];
    assert.deepEqual(camera, expected);
    const result = differences(await studio.screen(), (x, y) => {
      const [wx, wy] = [camera[0] + x, camera[1] + y];
      return COLOURS[cell(wx >> 3, wy >> 3)];
    });
    assert.deepEqual(result, { count: 0, first: [] }, `the camera at ${camera}`);
  };
  await shows([0, 0]);
  await studio.step(["right"], 40);
  await shows([120, 0]);
  await studio.step(["down", "right"], 13);
  await shows([159, 26]);
  await studio.step(["down"], 40);
  await shows([159, 106]);
  await studio.step(["right"], 100);
  await shows([352, 106]);
  await studio.step(["left", "up"], 20);
  await shows([292, 66]);
  await studio.step(["left"], 200);
  await shows([0, 66]);
  await studio.step(["down"], 100);
  await shows([0, 176]);
  await studio.step(["up"], 20);
  await shows([0, 136]);
});

const PLAIN = [
  [20, 20, 20],
  [4, 8, 30],
];
const plainTile = (x, y) => (x + y * 3) % 2;

test("scroll: a map without attributes after one with them shows every cell in palette 0, wherever the camera goes", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write(
    "assets/world.png",
    pngOf(WORLD.width * 8, WORLD.height * 8, (x, y) => [...COLOURS[cell(x >> 3, y >> 3)].map((channel) => channel << 3), 255]),
  );
  const world = await studio.call("graphics_to_c", { sourcePath: "assets/world.png", outputPath: "src/world.c", kind: "background", banked: true });
  assert.ok(world.palettes > 1);
  await studio.writeAll({
    ...(await pieces("input", "scroll")),
    "src/main.c": harness({
      includes: ["input.h", "scroll.h", "world.h"],
      top: [
        world.use,
        "static const uint8_t plain_tiles[32] = {0xFF,0x00,0xFF,0x00,0xFF,0x00,0xFF,0x00,0xFF,0x00,0xFF,0x00,0xFF,0x00,0xFF,0x00,",
        "                                        0x00,0xFF,0x00,0xFF,0x00,0xFF,0x00,0xFF,0x00,0xFF,0x00,0xFF,0x00,0xFF,0x00,0xFF};",
        `static const palette_color_t plain_colors[4] = {RGB(0, 0, 0), RGB(${PLAIN[0]}), RGB(${PLAIN[1]}), RGB(0, 0, 0)};`,
        "uint8_t plain_map[40 * 40];",
        "int16_t camera_x, camera_y;",
        "uint16_t shown_x, shown_y;",
        "uint8_t x, y;",
      ].join("\n"),
      setup: [
        "for (y = 0; y < 40; y++) for (x = 0; x < 40; x++) plain_map[y * 40 + x] = (x + y * 3) & 1;",
        "show_world(); scroll_map(BANK(world), world_map, world_map_attributes, world_WIDTH / world_TILE_W, world_HEIGHT / world_TILE_H); scroll_to(100, 60);",
      ].join("\n"),
      loop: [
        "input_update();",
        "if (input_pressed & J_A) {",
        "    set_bkg_data(0, 2, plain_tiles);",
        "    set_bkg_palette(0, 1, plain_colors);",
        "    scroll_map(CURRENT_BANK, plain_map, 0, 40, 40);",
        "    camera_x = camera_y = 0;",
        "}",
        "if (input_held & J_RIGHT) camera_x += 3;",
        "if (input_held & J_DOWN) camera_y += 2;",
        "if (input_held & (J_RIGHT | J_DOWN)) scroll_to(camera_x, camera_y);",
        "shown_x = scroll_x; shown_y = scroll_y;",
      ].join("\n"),
    }),
  });
  await studio.run(await studio.build());
  const shows = async (expected) => {
    await studio.step([], 2);
    const camera = [await studio.value("shown_x", 2), await studio.value("shown_y", 2)];
    assert.deepEqual(camera, expected);
    const result = differences(await studio.screen(), (x, y) => PLAIN[plainTile((camera[0] + x) >> 3, (camera[1] + y) >> 3)]);
    assert.deepEqual(result, { count: 0, first: [] }, `the camera at ${camera}`);
  };
  await studio.step(["a"], 2);
  await studio.step([], 10);
  await shows([0, 0]);
  await studio.step(["right", "down"], 60);
  await shows([160, 120]);
  await studio.step(["down"], 40);
  await shows([160, 176]);
});
