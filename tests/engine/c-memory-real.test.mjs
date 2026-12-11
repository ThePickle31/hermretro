// A C game that overfills a bank or work RAM, fails to link or draws the compiler's warnings, built by the real GBDK
// and played in the engine's emulator (PyBoy), both from the toolchain GB_STUDIO_TOOLCHAIN_ROOT names. Skipped, saying
// so, without one: the fast checks skip it, and the acceptance check runs it with its toolchain
// (tests/acceptance/c_games.py). By hand:
//   GB_STUDIO_TOOLCHAIN_ROOT=<setup root>/toolchain node --import ./tests/engine/register.mjs --test tests/engine/c-memory-real.test.mjs
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile, rm } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { mapAreas } from "../../engine/src/build/c-memory.js";
import { runtimeExecutablePaths } from "../../engine/src/platform.js";
import { builtFiles, cStudio } from "./c-game-fixture.mjs";

const TOOLCHAIN = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const tools = TOOLCHAIN ? runtimeExecutablePaths(TOOLCHAIN) : undefined;
const MISSING =
  tools && existsSync(tools.gbdkCompiler) && existsSync(tools.emulatorPython)
    ? false
    : `no GBDK and PyBoy in GB_STUDIO_TOOLCHAIN_ROOT (${TOOLCHAIN ?? "unset"})`;
if (MISSING) test(`C memory limits with the real toolchain: skipped, ${MISSING}`, { skip: MISSING }, () => {});

const HEADERS = "#include <gb/gb.h>\n#include <stdint.h>\n";
/** A file that starts with `#pragma bank <bank>` and holds `name`, `size` bytes starting 1, 2, 3. */
const banked = (name, size, bank = 255) =>
  `#pragma bank ${bank}\n${HEADERS}BANKREF(${name})\nconst uint8_t ${name}[${size}] = { 1, 2, 3 };\n`;
/** src/main.c with `home` (`size` bytes starting 7, 8, 9) in the fixed bank, which adds home[1] and each banked
 * array's [1], reached by switching to its bank, into `total`. */
function main(size, names = []) {
  const reads = names.map((name) => `SWITCH_ROM(BANK(${name})); total += ${name}[1]; `).join("");
  return [
    HEADERS,
    ...names.map((name) => `BANKREF_EXTERN(${name})\nextern const uint8_t ${name}[];\n`),
    `const uint8_t home[${size}] = { 7, 8, 9 };\n`,
    "volatile uint8_t total;\n",
    `void main(void) { ${reads}total += home[1]; for (;;) vsync(); }\n`,
  ].join("");
}

/** A C game in which the starter has been built: `build(files)` writes the files and builds; `kept()` checks the
 * starter's build is still the one there. */
async function game(t) {
  const studio = await cStudio(t, "Memory");
  assert.equal((await studio.call("rom_build")).success, true);
  const starter = await builtFiles(studio.root);
  const build = async (files) => {
    for (const [file, text] of Object.entries(files)) await studio.write(file, text);
    return studio.call("rom_build");
  };
  const kept = async () => assert.deepEqual(await builtFiles(studio.root), starter);
  return { ...studio, build, kept };
}

const errors = (result) => result.diagnostics.filter((diagnostic) => diagnostic.severity === "error");
const fields = ({ code, bank, resourcePath, line, symbol }) => ({ code, bank, resourcePath, line, symbol });
const OVERFLOW = /needs (\d+) bytes, (\d+) more than its 16384/;

/** The ROM boots and its main ran: `total` read by name after a few frames. */
async function plays(studio, result, total) {
  await studio.call("emulator_run", { romPath: result.rom.path });
  await studio.call("emulator_step", { buttons: [], frames: 4 });
  const read = await studio.call("emulator_inspect", { view: "memory", symbol: "total", length: 1 });
  assert.equal(read.value, total);
}

/** The highest address the build's map shows the fixed bank's areas reach. */
async function fixedBankEnd(root) {
  const areas = mapAreas(await readFile(path.join(root, "build/game.gbc.debug/game.map"), "utf8"));
  return Math.max(...areas.filter(({ address }) => address < 0x8000).map(({ address, size }) => address + size));
}

/** The highest address the build's map shows the game's variables reach. */
async function workRamEnd(root) {
  const areas = mapAreas(await readFile(path.join(root, "build/game.gbc.debug/game.map"), "utf8"));
  return Math.max(...areas.filter(({ address }) => address >= 0xc000 && address < 0xe000).map(({ address, size }) => address + size));
}

test("an unbanked array that overfills the fixed bank, beside a banked file or alone, fails and replaces nothing", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  const fails = async (files) => {
    const result = await studio.build(files);
    assert.deepEqual([result.success, result.rom], [false, null]);
    assert.deepEqual(errors(result).map(fields), [{ code: "ROM_BANK_OVERFLOW", bank: 0 }].map(fields));
    const [, needed, over] = OVERFLOW.exec(errors(result)[0].message).map(Number);
    assert.equal(over, needed - 16384);
    assert.ok(over > 3000, errors(result)[0].message);
    assert.match(errors(result)[0].suggestedAction, /#pragma bank 255/);
    await studio.kept();
  };
  await fails({ "src/main.c": main(20000, ["far"]), "src/far.c": banked("far", 16000) });
  await rm(path.join(studio.root, "src/far.c"));
  await fails({ "src/main.c": main(20000) });
});

test("a fixed bank filled to its last byte builds and plays, and one byte more fails", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  const far = { "src/far.c": banked("far", 100) };
  assert.equal((await studio.build({ ...far, "src/main.c": main(15000, ["far"]) })).success, true);
  const full = 15000 + 0x4000 - (await fixedBankEnd(studio.root));
  const filled = await studio.build({ "src/main.c": main(full, ["far"]) });
  assert.equal(filled.success, true, JSON.stringify(filled.diagnostics));
  assert.equal(await fixedBankEnd(studio.root), 0x4000);
  await plays(studio, filled, 2 + 8);
  const over = await studio.build({ "src/main.c": main(full + 1, ["far"]) });
  assert.deepEqual([over.success, errors(over).map(fields)], [false, [{ code: "ROM_BANK_OVERFLOW", bank: 0 }].map(fields)]);
  assert.match(errors(over)[0].message, /needs 16385 bytes, 1 more than its 16384/);
});

test("a switchable bank filled to its last byte by two files builds and plays, and one byte more fails", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  const filled = await studio.build({
    "src/main.c": main(4, ["one", "two"]),
    "src/one.c": banked("one", 10000, 1),
    "src/two.c": banked("two", 6384, 1),
  });
  assert.equal(filled.success, true, JSON.stringify(filled.diagnostics));
  await plays(studio, filled, 2 + 2 + 8);
  const over = await studio.build({ "src/two.c": banked("two", 6385, 1) });
  assert.deepEqual([over.success, errors(over).map(fields)], [false, [{ code: "ROM_BANK_OVERFLOW", bank: 1 }].map(fields)]);
  assert.match(errors(over)[0].message, /^ROM bank 1 needs 16385 bytes, 1 more than its 16384/);
});

test("a banked file of a whole bank builds, and one larger is named with what to do", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  const fits = await studio.build({ "src/main.c": main(4, ["big"]), "src/big.c": banked("big", 16384) });
  assert.equal(fits.success, true, JSON.stringify(fits.diagnostics));
  await plays(studio, fits, 2 + 8);
  const starter = await builtFiles(studio.root);
  const result = await studio.build({ "src/big.c": banked("big", 17000) });
  assert.deepEqual([result.success, result.rom], [false, null]);
  assert.deepEqual(errors(result).map(fields), [{ code: "BANKED_FILE_TOO_LARGE", resourcePath: "src/big.c" }].map(fields));
  assert.match(errors(result)[0].message, /holds 17000 bytes, more than one bank's 16384/);
  assert.match(errors(result)[0].suggestedAction, /^Make what src\/big\.c holds fit in one bank, then rebuild: split hand-written data into several files/);
  assert.deepEqual(await builtFiles(studio.root), starter);
});

test("an undefined symbol, a symbol defined twice and variables past work RAM each fail with their cause", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  for (const [files, expected] of [
    [
      { "src/main.c": `${HEADERS}extern void nope(void);\nvoid main(void) { nope(); for (;;) vsync(); }\n` },
      { code: "UNDEFINED_SYMBOL", symbol: "_nope" },
    ],
    [
      {
        "src/main.c": `${HEADERS}uint8_t same = 1;\nvoid main(void) { same++; for (;;) vsync(); }\n`,
        "src/other.c": `${HEADERS}uint8_t same = 2;\n`,
      },
      { code: "SYMBOL_DEFINED_TWICE", symbol: "_same" },
    ],
    [
      { "src/main.c": `${HEADERS}uint8_t _cpu = 1;\nvoid main(void) { _cpu++; for (;;) vsync(); }\n`, "src/other.c": "\n" },
      { code: "SYMBOL_DEFINED_TWICE", symbol: "__cpu" },
    ],
    [
      {
        "src/main.c": `${HEADERS}uint8_t cells[9000];\nvoid main(void) { cells[8999] = 1; for (;;) vsync(); }\n`,
        "src/other.c": "\n",
      },
      { code: "WORK_RAM_OVERFLOW" },
    ],
  ]) {
    const result = await studio.build(files);
    assert.deepEqual([result.success, errors(result).map(fields)], [false, [fields(expected)]]);
    assert.doesNotMatch(errors(result)[0].suggestedAction, /toolchain_doctor/);
    if (expected.symbol === "__cpu") assert.match(errors(result)[0].message, /or in one of them and in GBDK/);
    await studio.kept();
  }
  const fits = await studio.build({
    "src/main.c": `${HEADERS}uint8_t cells[6000];\nvolatile uint8_t total;\nvoid main(void) { cells[5999] = 5; total = cells[5999]; for (;;) vsync(); }\n`,
  });
  assert.equal(fits.success, true, JSON.stringify(fits.diagnostics));
  await plays(studio, fits, 5);
});

test("a symbol an assembly file leaves undefined or defines twice is named as the linker spells it, and following the advice builds", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  const label = (name) => `.area _DATA\n${name}\n.ds 1\n`;
  const fails = async (files, expected, said) => {
    const result = await studio.build(files);
    assert.deepEqual([result.success, errors(result).map(fields)], [false, [fields(expected)]]);
    for (const [key, pattern] of Object.entries(said)) assert.match(errors(result)[0][key], pattern);
    await studio.kept();
  };
  const main = `${HEADERS}extern uint8_t asm_answer;\nvolatile uint8_t total;\nvoid main(void) { asm_answer = 6; total = asm_answer; for (;;) vsync(); }\n`;
  await fails({ "src/main.c": main, "src/answer.s": label("asm_answer::") }, { code: "UNDEFINED_SYMBOL", symbol: "_asm_answer" }, {
    message: /^_asm_answer is used in module main but defined in none/,
    suggestedAction: /as asm_answer in a \.c file or _asm_answer:: in a \.s file/,
  });
  await fails({ "src/answer.s": `${label("_asm_answer::")}.area _CODE\n_use::\ncall _missing_fn\nret\n` }, { code: "UNDEFINED_SYMBOL", symbol: "_missing_fn" }, {
    message: /^_missing_fn is used in an assembly file but defined in none/,
  });
  await fails({ "src/answer.s": label("_asm_answer::"), "src/again.s": label("_asm_answer::") }, { code: "SYMBOL_DEFINED_TWICE", symbol: "_asm_answer" }, {
    message: /^_asm_answer is defined more than once/,
    suggestedAction: /\(as asm_answer in a \.c file or _asm_answer:: in a \.s file\).* a label with one colon in a \.s file/,
  });
  const fixed = await studio.build({ "src/again.s": label("_asm_answer:") });
  assert.equal(fixed.success, true, JSON.stringify(fixed.diagnostics));
  await plays(studio, fixed, 6);
});

test("a variable placed by address ending by 0xDFEE builds and keeps its value as the game runs, and one at 0xDFEE fails naming it", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  const source = (address) =>
    `${HEADERS}volatile uint8_t total;\nvolatile uint8_t __at(${address}) edge;\nvoid main(void) { edge = 9; for (;;) { vsync(); total = edge; } }\n`;
  const fits = await studio.build({ "src/main.c": source("0xDFED") });
  assert.equal(fits.success, true, JSON.stringify(fits.diagnostics));
  await plays(studio, fits, 9);
  await studio.call("emulator_step", { buttons: [], frames: 30 });
  assert.equal((await studio.call("emulator_inspect", { view: "memory", symbol: "edge", length: 1 })).value, 9);
  await studio.call("emulator_close");
  const built = await builtFiles(studio.root);
  const over = await studio.build({ "src/main.c": source("0xDFEE") });
  assert.deepEqual([over.success, errors(over).map(fields)], [false, [{ code: "WORK_RAM_OVERFLOW", symbol: "_edge" }].map(fields)]);
  assert.match(errors(over)[0].message, /^_edge is placed at 0xDFEE, in the 18 bytes below 0xE000 that the stack takes/);
  assert.deepEqual(await builtFiles(studio.root), built);
});

test("arrays placed by address that end by 0xDFEE build, and one that starts below it and reaches past fails naming it and its range", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  const source = (size) =>
    `${HEADERS}volatile uint8_t total;\nvolatile uint8_t __at(0xDFE0) cells[${size}];\n` +
    `void main(void) { static uint8_t __at(0xC800) kept[${size}]; cells[1] = 7; kept[1] = cells[1]; for (;;) { vsync(); total = kept[1]; } }\n`;
  const fits = await studio.build({ "src/main.c": source(14) });
  assert.equal(fits.success, true, JSON.stringify(fits.diagnostics));
  await plays(studio, fits, 7);
  await studio.call("emulator_close");
  const built = await builtFiles(studio.root);
  const over = await studio.build({ "src/main.c": source(32) });
  assert.deepEqual(
    [over.success, errors(over).map(fields)],
    [false, [{ code: "WORK_RAM_OVERFLOW", resourcePath: "src/main.c", symbol: "cells" }].map(fields)],
  );
  assert.match(errors(over)[0].message, /^cells is placed from 0xDFE0 to 0xDFFF, reaching into the 18 bytes below 0xE000 that the stack takes/);
  assert.deepEqual(await builtFiles(studio.root), built);
  const local = await studio.build({
    "src/main.c": `${HEADERS}void main(void) { static uint8_t __at(0xDFE8) last[7]; last[0] = 1; for (;;) vsync(); }\n`,
  });
  assert.deepEqual(errors(local).map(fields), [{ code: "WORK_RAM_OVERFLOW", resourcePath: "src/main.c", symbol: "last" }].map(fields));
  assert.match(errors(local)[0].message, /^last is placed from 0xDFE8 to 0xDFEE,/);
});

test("the smallest game's map lists the fixed bank's areas, and it builds", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  const result = await studio.build({ "src/main.c": "void main(void) {}\n" });
  assert.equal(result.success, true, JSON.stringify(result.diagnostics));
  assert.ok((await fixedBankEnd(studio.root)) > 0x200);
});

test("variables up to 18 bytes below the stack's 0xE000 build and keep their values as the game runs, and one byte more fails", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  const source = (size) =>
    `${HEADERS}volatile uint8_t total;\nuint8_t cells[${size}];\nuint8_t top[4] = { 1, 2, 3, 4 };\nvoid main(void) { cells[${size - 1}] = 9; total = top[3]; for (;;) vsync(); }\n`;
  assert.equal((await studio.build({ "src/main.c": source(100) })).success, true);
  const full = 100 + 0xdfee - (await workRamEnd(studio.root));
  const filled = await studio.build({ "src/main.c": source(full) });
  assert.equal(filled.success, true, JSON.stringify(filled.diagnostics));
  assert.equal(await workRamEnd(studio.root), 0xdfee);
  await plays(studio, filled, 4);
  await studio.call("emulator_step", { buttons: [], frames: 30 });
  assert.equal((await studio.call("emulator_inspect", { view: "memory", symbol: "top", length: 4 })).hex, "01020304");
  await studio.call("emulator_close");
  const built = await builtFiles(studio.root);
  const over = await studio.build({ "src/main.c": source(full + 1) });
  assert.deepEqual([over.success, errors(over).map(fields)], [false, [{ code: "WORK_RAM_OVERFLOW" }].map(fields)]);
  assert.match(errors(over)[0].message, /need 8175 bytes of work RAM from 0xC000, 1 more than the 8174 below 0xDFEE: the stack starts at 0xE000/);
  assert.deepEqual(await builtFiles(studio.root), built);
});

test("banked files that fill the 255 banks GBDK's bank packer gives build and play, and one more is out of banks", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  const filler = (index) => [`src/fill/f${index}.s`, `.area _CODE_255\n_f${index}::\n.ds 8999\n.db ${index}\n`];
  const filled = await studio.build({ "src/main.c": main(4), ...Object.fromEntries(Array.from({ length: 255 }, (_, index) => filler(index))) });
  assert.equal(filled.success, true, JSON.stringify(filled.diagnostics));
  assert.equal(filled.rom.sizeBytes, 256 * 16384);
  await plays(studio, filled, 8);
  await studio.call("emulator_close");
  const built = await builtFiles(studio.root);
  const over = await studio.build(Object.fromEntries([filler(255)]));
  assert.deepEqual([over.success, errors(over).map(fields)], [false, [{ code: "ROM_OUT_OF_BANKS" }].map(fields)]);
  assert.match(errors(over)[0].message, /more than the 255 switchable banks .* no bank left for an area of 9000 bytes/);
  assert.doesNotMatch(errors(over)[0].suggestedAction, /toolchain_doctor/);
  assert.deepEqual(await builtFiles(studio.root), built);
});

test("a compiler warning in any of the game's files is listed with its file and line, none of GBDK's, and the ROM is built", { skip: MISSING }, async (t) => {
  const studio = await game(t);
  const result = await studio.build({
    "src/main.c": `#define DISPLAY_ON 1\n${HEADERS}#include "levels.def"\n#include "odd (dir)/x y.h"\nvolatile uint8_t total;\nvoid main(void) {\n  uint8_t x = 300;\n  total = x;\n  for (;;) vsync();\n}\n`,
    "src/levels.def": "\n#warning in a level\n",
    "src/odd (dir)/x y.h": "#warning in an odd path\n",
  });
  assert.equal(result.success, true);
  assert.match(`${result.stdout}\n${result.stderr}`, /gb\.h:\d+: warning: "DISPLAY_ON" redefined/);
  assert.deepEqual(
    result.diagnostics.map(({ severity, code, resourcePath, line }) => ({ severity, code, resourcePath, line })),
    [
      { severity: "warning", code: "COMPILER_WARNING", resourcePath: "src/levels.def", line: 2 },
      { severity: "warning", code: "COMPILER_WARNING", resourcePath: "src/odd (dir)/x y.h", line: 1 },
      { severity: "warning", code: "COMPILER_WARNING", resourcePath: "src/main.c", line: 8 },
    ],
  );
  assert.match(result.diagnostics[2].message, /warning 158: overflow in implicit constant conversion/);
  await plays(studio, result, 300 & 0xff);
});
