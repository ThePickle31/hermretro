import assert from "node:assert/strict";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { cSymbolLocation, noiVariables, readCSymbol } from "../../engine/src/debug/c-symbols.js";
import { checkInspection } from "../../engine/src/emulator/emulator-validation.js";
import { discoverProject } from "../../engine/src/project/project.js";
import { DESCRIPTOR, cGame, engineServer } from "./c-game-fixture.mjs";
import { copyStarter } from "./support.mjs";

const ROM = "a".repeat(64);
const NOI = [
  "DEF .__.ABS. 0x0",
  "DEF l__BSS 0x0",
  "DEF _main 0x200",
  "DEF _table 0x222",
  "DEF ___bank_far_data 0x1",
  "DEF _frames 0xC0B1",
  "DEF _small 0xC0B3",
  "DEF _buffer 0xC0B4",
  "DEF _stack_top 0xDFFE",
  "DEF _saved 0xA010",
  "DEF __current_bank 0xFF90",
  "DEF _fast 0xFFFE",
  "DEF _far_data 0x14001",
  "",
].join("\n");

/** A C game holding `gameFiles` whose last build's debug folder holds `files` (build.json naming ROM and the game.noi
 * above unless given). */
async function built(t, files = {}, gameFiles = {}) {
  const game = await cGame(t, gameFiles);
  const debug = path.join(game.root, "build/game.gbc.debug");
  await mkdir(debug, { recursive: true });
  const all = { "build.json": JSON.stringify({ romSha256: ROM }), "game.noi": NOI, ...files };
  for (const [name, text] of Object.entries(all)) if (text !== undefined) await writeFile(path.join(debug, name), text);
  return { ...game, project: await discoverProject(game.root) };
}
async function refusal(promise, code, said) {
  await assert.rejects(promise, (error) => {
    assert.equal(error.code, code, error.message);
    if (said) assert.match(error.message, said);
    return true;
  });
}

test("game.noi's C variables are read by their C name, banked ones above 0xFFFF", () => {
  const variables = noiVariables(NOI);
  assert.deepEqual(
    [...variables],
    [
      ["main", 0x200],
      ["table", 0x222],
      ["__bank_far_data", 0x1],
      ["frames", 0xc0b1],
      ["small", 0xc0b3],
      ["buffer", 0xc0b4],
      ["stack_top", 0xdffe],
      ["saved", 0xa010],
      ["_current_bank", 0xff90],
      ["fast", 0xfffe],
      ["far_data", 0x14001],
    ],
  );
});

test("a variable of the running build is placed in work RAM, high RAM or cartridge RAM", async (t) => {
  const { project } = await built(t);
  for (const [symbol, length, location] of [
    ["frames", 2, { region: "wram", offset: 0xb1, address: "0xc0b1" }],
    ["small", 1, { region: "wram", offset: 0xb3, address: "0xc0b3" }],
    ["buffer", 256, { region: "wram", offset: 0xb4, address: "0xc0b4" }],
    ["stack_top", 2, { region: "wram", offset: 0x1ffe, address: "0xdffe" }],
    ["saved", 4, { region: "sram", offset: 0x10, address: "0xa010" }],
    ["_current_bank", 1, { region: "hram", offset: 0x10, address: "0xff90" }],
    ["fast", 1, { region: "hram", offset: 0x7e, address: "0xfffe" }],
  ]) {
    assert.deepEqual(await cSymbolLocation(project, ROM, symbol, length), location, symbol);
  }
});

test("a read by name is refused with why: another ROM, stale or missing symbols, a missing, banked or ROM symbol", async (t) => {
  const { project } = await built(t);
  await refusal(cSymbolLocation(project, undefined, "frames", 2), "EMULATOR_NOT_RUNNING", /emulator_run/);
  await refusal(
    cSymbolLocation(project, "b".repeat(64), "frames", 2),
    "SYMBOLS_DO_NOT_MATCH",
    /running ROM \(bbbbbbbbbbbb\) is not the build .* \(aaaaaaaaaaaa\): build with rom_build/,
  );
  await refusal(
    cSymbolLocation(project, ROM, "frams", 2),
    "SYMBOL_NOT_FOUND",
    /no variable named frams \(a static one has no symbol\)\. Nearest: frames, fast, small\./,
  );
  await refusal(cSymbolLocation(project, ROM, "far_data", 1), "SYMBOL_NOT_READABLE", /bank 1 at 0x4001: a banked symbol/);
  await refusal(cSymbolLocation(project, ROM, "table", 1), "SYMBOL_NOT_READABLE", /at 0x0222, outside work RAM.*only variables/);
  await refusal(cSymbolLocation(project, ROM, "main", 1), "SYMBOL_NOT_READABLE", /outside work RAM/);
  await refusal(cSymbolLocation(project, ROM, "fast", 2), "SYMBOL_NOT_READABLE", /2 bytes from fast \(0xfffe\) run past the end of high RAM at 0xfffe/);
  await refusal(cSymbolLocation(project, ROM, "stack_top", 3), "SYMBOL_NOT_READABLE", /past the end of work RAM/);
  await refusal(cSymbolLocation(project, ROM, "buffer", 257), "INVALID_INPUT", /1 to 256 bytes/);

  const stale = await built(t, { "build.json": JSON.stringify({ romSha256: "c".repeat(64) }) });
  await refusal(cSymbolLocation(stale.project, ROM, "frames", 2), "SYMBOLS_DO_NOT_MATCH", /\(cccccccccccc\)/);
  const broken = await built(t, { "build.json": "{" });
  await refusal(cSymbolLocation(broken.project, ROM, "frames", 2), "SYMBOLS_DO_NOT_MATCH");
  const unbuilt = await built(t);
  await rm(path.join(unbuilt.root, "build"), { recursive: true });
  await refusal(cSymbolLocation(unbuilt.project, ROM, "frames", 2), "SYMBOLS_UNAVAILABLE", /no build\/game\.gbc\.debug\/build\.json/);
  const noSymbols = await built(t, { "game.noi": undefined });
  await refusal(cSymbolLocation(noSymbols.project, ROM, "frames", 2), "SYMBOLS_UNAVAILABLE", /game\.noi/);

  const studio = await discoverProject(await copyStarter(t));
  await refusal(cSymbolLocation(studio, ROM, "frames", 2), "NOT_C_GAME", /emulator_debug/);
});

test("a variable in cartridge RAM is read only when the cartridge has one bank of RAM and the game has it enabled", async (t) => {
  const { project } = await built(t);
  const asked = [];
  const emulator = (cartridgeRam) => ({
    romDigest: ROM,
    inspect: async (options) => {
      asked.push(options.cartridgeRam);
      const read = { view: "memory", region: options.region, offset: options.offset, length: options.length };
      return { ...read, hex: "5a01".slice(0, options.length * 2), ...(options.cartridgeRam ? { cartridgeRam } : {}) };
    },
  });
  await refusal(
    readCSymbol(emulator({ kib: 0, enabled: false }), project, "saved", 1),
    "SYMBOL_NOT_READABLE",
    /saved is in cartridge RAM, and this cartridge has none: give gbdk\.json a saveKiB/,
  );
  await refusal(
    readCSymbol(emulator({ kib: 8, enabled: false }), project, "saved", 1),
    "SYMBOL_NOT_READABLE",
    /reads 0xFF in every byte on this frame, as it does while the game has it disabled: the tool cannot tell that it is enabled/,
  );
  for (const [kib, banks] of [
    [32, 4],
    [128, 16],
  ]) {
    await refusal(
      readCSymbol(emulator({ kib, enabled: true }), project, "saved", 1),
      "SYMBOL_NOT_READABLE",
      new RegExp(`has ${kib} KiB of it in ${banks} banks: its window at 0xa000 shows whichever bank the game has selected.*A variable in work RAM is \\(from 0xd000 on, on a frame where the game has work RAM bank 1 selected\\), and so is one in cartridge RAM with saveKiB 8, one bank\\.`),
    );
  }
  const saved = await readCSymbol(emulator({ kib: 8, enabled: true }), project, "saved", 1);
  assert.deepEqual([saved.symbol, saved.region, saved.value, "cartridgeRam" in saved], ["saved", "sram", 0x5a, false]);
  assert.equal((await readCSymbol(emulator({ kib: 0, enabled: false }), project, "frames", 2)).value, 0x015a);
  assert.deepEqual(asked, [true, true, true, true, true, undefined]);
  const wram = { view: "memory", region: "wram", offset: 0, length: 1 };
  assert.throws(() => checkInspection({ ...wram, cartridgeRam: true }), /cartridgeRam is true, with the sram region/);
  assert.throws(() => checkInspection({ ...wram, region: "sram", cartridgeRam: 1 }), /cartridgeRam is true/);
});

test("a variable reaching work RAM's window at 0xd000 is read only while the game has bank 1 selected there", async (t) => {
  const { project } = await built(t, { "game.noi": `${NOI}DEF _edge 0xCFFF\n` });
  const asked = [];
  const emulator = (workRamBank) => ({
    romDigest: ROM,
    inspect: async (options) => {
      asked.push(options.workRamBank);
      const read = { view: "memory", region: options.region, offset: options.offset, length: options.length };
      return { ...read, hex: "5a01".slice(0, options.length * 2), ...(options.workRamBank ? { workRamBank } : {}) };
    },
  });
  for (const [symbol, address] of [
    ["stack_top", "0xdffe"],
    ["edge", "0xcfff"],
  ]) {
    await refusal(
      readCSymbol(emulator(2), project, symbol, 2),
      "SYMBOL_NOT_READABLE",
      new RegExp(`${symbol} \\(${address}\\) reaches work RAM's window at 0xd000, which shows bank 2 on this frame: GBDK places a variable there in bank 1.*bank 1 selected \\(SVBK, 0xff70, at 0 or 1\\)`),
    );
  }
  const edge = await readCSymbol(emulator(1), project, "edge", 2);
  assert.deepEqual([edge.value, "workRamBank" in edge], [0x015a, false]);
  assert.equal((await readCSymbol(emulator(1), project, "stack_top", 2)).value, 0x015a);
  assert.equal((await readCSymbol(emulator(2), project, "edge", 1)).value, 0x5a);
  assert.equal((await readCSymbol(emulator(2), project, "small", 1)).value, 0x5a);
  assert.deepEqual(asked, [true, true, true, true, undefined, undefined]);
  const wram = { view: "memory", region: "wram", offset: 0, length: 1 };
  assert.throws(() => checkInspection({ ...wram, region: "sram", workRamBank: true }), /workRamBank is true, with the wram region/);
  assert.throws(() => checkInspection({ ...wram, workRamBank: 1 }), /workRamBank is true/);
});

test("emulator_inspect takes symbol with length alone, and needs a running build", async (t) => {
  const game = await built(t);
  const call = await engineServer(t, path.join(game.root, "gbdk.json"), game.toolchainRoot);
  const inspect = (input) => call("emulator_inspect", { view: "memory", symbol: "frames", length: 2, ...input });
  for (const extra of [{ region: "wram" }, { offset: 0 }, { bank: 0 }, { view: "vram" }, { view: "oam" }, { length: undefined }]) {
    const result = await inspect(extra);
    assert.equal(result.isError, true, JSON.stringify(extra));
    assert.match(result.structuredContent.error, /symbol and length, and no region, offset or bank/);
  }
  const result = await inspect({});
  assert.equal(result.structuredContent.code, "EMULATOR_NOT_RUNNING");
  assert.equal((await inspect({ symbol: "not-a-name" })).isError, true);
});

test("a game whose project file is GBDK.JSON has its variables read by name", async (t) => {
  const game = await built(t, {}, { "gbdk.json": undefined, "GBDK.JSON": JSON.stringify(DESCRIPTOR) });
  if (!(await readdir(game.root)).includes("GBDK.JSON")) {
    return t.skip("this filesystem does not keep the case of GBDK.JSON");
  }
  assert.equal((await cSymbolLocation(game.project, ROM, "frames", 2)).address, "0xc0b1");
  const call = await engineServer(t, path.join(game.root, "GBDK.JSON"), game.toolchainRoot);
  const result = await call("emulator_inspect", { view: "memory", symbol: "frames", length: 2 });
  assert.equal(result.structuredContent.code, "EMULATOR_NOT_RUNNING");
});
