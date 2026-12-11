// A C game's variables read by name from the build the engine's emulator (PyBoy) runs, built by the real GBDK, all
// from the toolchain GB_STUDIO_TOOLCHAIN_ROOT names. Skipped, saying so, without one: the fast checks skip it, and the
// acceptance check runs it with its toolchain (tests/acceptance/c_games.py). By hand:
//   GB_STUDIO_TOOLCHAIN_ROOT=<setup root>/toolchain node --import ./tests/engine/register.mjs --test tests/engine/c-symbols-real.test.mjs
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { runtimeExecutablePaths } from "../../engine/src/platform.js";
import { cMain, cStudio, shown } from "./c-game-fixture.mjs";

const TOOLCHAIN = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const tools = TOOLCHAIN ? runtimeExecutablePaths(TOOLCHAIN) : undefined;
const MISSING =
  tools && existsSync(tools.gbdkCompiler) && existsSync(tools.emulatorPython)
    ? false
    : `no GBDK and PyBoy in GB_STUDIO_TOOLCHAIN_ROOT (${TOOLCHAIN ?? "unset"})`;
if (MISSING) test(`C symbols with the real toolchain: skipped, ${MISSING}`, { skip: MISSING }, () => {});

test("a variable in cartridge RAM is refused while the cartridge has none, the game has it disabled, or it has more than one bank", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Saves");
  const saving = (body) => cMain(["__at(0xA010) uint8_t saved;"], body);
  const refusal = async (said) => {
    const result = await studio.attempt("emulator_inspect", { view: "memory", symbol: "saved", length: 1 });
    assert.equal(result.structuredContent.code, "SYMBOL_NOT_READABLE", result.structuredContent.error);
    assert.equal(result.structuredContent.value, undefined);
    assert.match(result.structuredContent.error, said);
  };
  await studio.write("src/main.c", saving("ENABLE_RAM; saved = 0x5A;"));
  await shown(studio);
  await refusal(/saved is in cartridge RAM, and this cartridge has none/);
  await studio.write("gbdk.json", JSON.stringify({ name: "Saves", author: "", saveKiB: 8 }));
  await studio.write("src/main.c", saving("ENABLE_RAM; saved = 0x5A; DISABLE_RAM;"));
  await shown(studio);
  await refusal(/reads 0xFF in every byte on this frame, as it does while the game has it disabled: the tool cannot tell/);
  await studio.write("gbdk.json", JSON.stringify({ name: "Saves", author: "", saveKiB: 32 }));
  await studio.write("src/main.c", saving("ENABLE_RAM; SWITCH_RAM(0); saved = 0x11; SWITCH_RAM(1); saved = 0x22;"));
  await shown(studio);
  await refusal(/has 32 KiB of it in 4 banks: its window at 0xa000 shows whichever bank the game has selected/);
  await studio.call("emulator_close");
});

test("a variable in work RAM's window at 0xd000 is read while the game has bank 1 selected, and refused while it has another", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Banks");
  const banking = (body) => cMain(["__at(0xCFFF) volatile uint8_t edge[2];", "__at(0xD010) volatile uint8_t marker;", "volatile uint8_t lives = 7;"], body);
  const read = (symbol, length = 1) => studio.attempt("emulator_inspect", { view: "memory", symbol, length });
  await studio.write("src/main.c", banking("edge[0] = 5; SVBK_REG = 2; marker = 0x22; SVBK_REG = 1; marker = 0x11; SVBK_REG = 0;"));
  await shown(studio);
  assert.equal((await read("marker")).structuredContent.value, 0x11, "bank 0 in SVBK selects bank 1");
  assert.equal((await read("edge", 2)).isError, undefined);
  await studio.write("src/main.c", banking("edge[0] = 5; SVBK_REG = 1; marker = 0x11; SVBK_REG = 2; marker = 0x22;"));
  await shown(studio);
  for (const [symbol, length, address] of [
    ["marker", 1, "0xd010"],
    ["edge", 2, "0xcfff"],
  ]) {
    const refused = (await read(symbol, length)).structuredContent;
    assert.equal(refused.code, "SYMBOL_NOT_READABLE", refused.error);
    assert.equal(refused.value, undefined);
    assert.match(refused.error, new RegExp(`${symbol} \\(${address}\\) reaches work RAM's window at 0xd000, which shows bank 2 on this frame`));
  }
  assert.equal((await read("edge")).structuredContent.value, 5);
  assert.equal((await read("lives")).structuredContent.value, 7);
  const held = await studio.call("emulator_inspect", { view: "memory", region: "wram", bank: 1, offset: 0x10, length: 1 });
  assert.equal(held.hex, "11", "bank 1 still holds the value the name was given");
  await studio.call("emulator_close");
});

const COUNTER = [
  cMain(
    ['#include "far.h"', "volatile uint16_t frames;", "volatile uint8_t lives = 3;", "volatile uint32_t big;", "uint8_t buffer[300];", "const uint8_t table[4] = {1, 2, 3, 4};", "__at(0xA010) uint8_t saved;"],
    "ENABLE_RAM; saved = 0x5A; big = 0x11223344; buffer[0] = 7; buffer[255] = 9;",
    "frames++;",
  ),
  "#pragma bank 255\n#include <gb/gb.h>\n#include <stdint.h>\nBANKREF(far_data)\nconst uint8_t far_data[4] = {1, 2, 3, 4};\n",
  "#include <gb/gb.h>\n#include <stdint.h>\nBANKREF_EXTERN(far_data)\nextern const uint8_t far_data[];\n",
];

test("a C variable is read by name from the running build, each width, and refused with why", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Counter");
  await studio.write("gbdk.json", JSON.stringify({ name: "Counter", author: "", saveKiB: 8 }));
  const [mainSource, far, farHeader] = COUNTER;
  await studio.write("src/main.c", mainSource);
  await studio.write("src/far.c", far);
  await studio.write("src/far.h", farHeader);
  await shown(studio);
  const read = (symbol, length) => studio.call("emulator_inspect", { view: "memory", symbol, length });
  const before = await read("frames", 2);
  assert.deepEqual([before.symbol, before.region, before.length], ["frames", "wram", 2]);
  await studio.call("emulator_step", { buttons: [], frames: 10 });
  assert.equal((await read("frames", 2)).value, before.value + 10, "ten frames counted ten");
  assert.equal((await read("lives", 1)).value, 3);
  const big = await read("big", 4);
  assert.deepEqual([big.hex, big.value], ["44332211", undefined]);
  const buffer = await read("buffer", 256);
  assert.deepEqual([buffer.hex.length, buffer.hex.slice(0, 2), buffer.hex.slice(-2)], [512, "07", "09"]);
  const saved = await read("saved", 1);
  assert.deepEqual([saved.region, saved.address, saved.value], ["sram", "0xa010", 0x5a]);
  const bank = await read("_current_bank", 1);
  assert.equal(bank.region, "hram");

  const refusal = async (input, code, said) => {
    const result = await studio.attempt("emulator_inspect", { view: "memory", length: 1, ...input });
    assert.equal(result.structuredContent.code, code, result.structuredContent.error);
    assert.match(result.structuredContent.error, said);
  };
  await refusal({ symbol: "frams" }, "SYMBOL_NOT_FOUND", /Nearest: frames/);
  await refusal({ symbol: "far_data" }, "SYMBOL_NOT_READABLE", /in bank \d+ at 0x4\w+: a banked symbol/);
  await refusal({ symbol: "table" }, "SYMBOL_NOT_READABLE", /outside work RAM, high RAM and cartridge RAM/);
  await refusal({ symbol: "buffer", length: 257 }, "INVALID_INPUT", /1 to 256 bytes/);

  const record = path.join(studio.root, "build/game.gbc.debug/build.json");
  const built = await readFile(record, "utf8");
  await writeFile(record, JSON.stringify({ romSha256: "0".repeat(64) }));
  await refusal({ symbol: "frames" }, "SYMBOLS_DO_NOT_MATCH", /not the build the selected game's symbols describe/);
  await writeFile(record, built);
  assert.equal((await read("lives", 1)).value, 3);

  await studio.write("scratch/other.c", "#include <gb/gb.h>\nvoid main(void) { for (;;) vsync(); }\n");
  const other = await studio.call("rom_build", { sourcePath: "scratch/other.c" });
  await studio.call("emulator_run", { romPath: other.outputPath });
  await refusal({ symbol: "frames" }, "SYMBOLS_DO_NOT_MATCH", /running ROM \(\w+\) is not the build/);
  await studio.call("emulator_close");
});

test("after a frame step the game is in its next update: a changed count says one completed, and a copy taken at its completion holds that update's value", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Updates");
  const update = (work) =>
    cMain(["volatile uint8_t level, copy, updates;", "volatile uint16_t sink;"], "", `level++; for (uint16_t i = 0; i < ${work}; i++) sink++; copy = level; updates++;`);
  const read = async (symbol) => (await studio.call("emulator_inspect", { view: "memory", symbol, length: 1 })).value;
  for (const [work, everyOther] of [
    [300, false],
    [900, true],
  ]) {
    await studio.write("src/main.c", update(work));
    await shown(studio);
    const counts = [await read("updates")];
    for (let step = 0; step < 8; step += 1) {
      await studio.call("emulator_step", { buttons: [], frames: 1 });
      const [level, copy, updates] = [await read("level"), await read("copy"), await read("updates")];
      assert.equal(level, (updates + 1) & 0xff, `${work}: the next update has already changed level`);
      assert.equal(copy, updates, `${work}: the copy taken as the last update completed holds its level`);
      counts.push(updates);
    }
    const advanced = counts.slice(1).map((count, index) => (count - counts[index]) & 0xff);
    const alternates = advanced.every((step, index) => step <= 1 && step !== advanced[index + 1]);
    assert.ok(everyOther ? alternates : advanced.every((step) => step === 1), `${work}: ${advanced}`);
    await studio.call("emulator_close");
  }
});

test("a C game asking for source debugging is told it does not apply, and what does", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Debug");
  const build = await studio.call("rom_build");
  const says = ({ code, error }, expected) => {
    assert.equal(code, expected, error);
    assert.match(error, /^This game is written in C: GB Studio's source debugging/);
    assert.match(error, /no rebuild changes that\. Read a variable by its C name with emulator_inspect/);
  };
  const told = async (tool, input, code) => says((await studio.attempt(tool, input)).structuredContent, code);
  await told("emulator_run", { romPath: build.rom.path, debugMode: "source" }, "SOURCE_DEBUG_UNAVAILABLE");
  await studio.call("emulator_run", { romPath: build.rom.path });
  await told("emulator_step", { buttons: [], frames: 2, until: [{ variable: "x", changes: true }] }, "SOURCE_DEBUG_DISABLED");
  await told("emulator_step", { buttons: [], frames: 2, watch: { scene: true } }, "SOURCE_DEBUG_DISABLED");
  await told("emulator_debug", {}, "SOURCE_DEBUG_DISABLED");
  says((await studio.call("emulator_step", { buttons: [], frames: 2, debug: {} })).debug, "SOURCE_DEBUG_DISABLED");
  await studio.call("emulator_close");
});
