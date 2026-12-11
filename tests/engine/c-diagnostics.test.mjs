import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { symlink, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { cOutputDiagnostics } from "../../engine/src/build/c-diagnostics.js";
import { C_OUTPUT_BUDGET_BYTES } from "../../engine/src/build/c-commands.js";
import { mapAreas, mapDiagnostics, memoryDiagnostics } from "../../engine/src/build/c-memory.js";
import { placedVariables } from "../../engine/src/build/c-placed.js";
import { assertNoStaging, builtFiles, cGame, outsideFile } from "./c-game-fixture.mjs";

const area = (name, address, size) =>
  `${name.padEnd(36)}${address.toString(16).toUpperCase().padStart(8, "0")}    ${size.toString(16).toUpperCase().padStart(8, "0")} =  ${String(size).padStart(14)}. bytes (REL,CON)`;
const HEADER = "_HEADER0                            00000000    00000001 =           1. bytes (ABS,CON)";
const global = (address, name, module = "") =>
  `     ${address.toString(16).toUpperCase().padStart(8, "0")}  ${name.padEnd(32)}   ${module}`.trimEnd();
/** GBDK 4.5.0's map of a game whose fixed bank reaches `end`, with `banked` bytes in bank 1, `ram` in work RAM and the
 * `placed` globals in its absolute area. */
const map = ({ end = 0x5085, banked = 0, ram = 0x12, placed = [] }) =>
  [
    ".  .ABS.                            00000000    00000000 =           0. bytes (ABS,CON)",
    "      Value  Global                              Global Defined In Module",
    ...placed,
    HEADER,
    global(0x20, ".call_hl", "Runtime"),
    area("_CODE", 0x200, end - 0x200 - 0x4b),
    area("_HOME", end - 0x4b, 0x3e),
    area("_GSINIT", end - 0xd, 0xc),
    area("_GSFINAL", end - 1, 1),
    area("_DATA", 0xc0a0, ram),
    area("_HRAM", 0xff80, 0x13),
    ...(banked ? [area("_CODE_1", 0x14000, banked)] : []),
  ].join("\n");
const codes = (diagnostics) => diagnostics.map(({ code, bank }) => ({ code, bank }));

test("a map's areas are read with their bank, leaving out the absolute and the empty", () => {
  assert.deepEqual(mapAreas(map({ end: 0x4000, banked: 0x3e80 })), [
    { name: "_CODE", address: 0x200, size: 0x4000 - 0x200 - 0x4b },
    { name: "_HOME", address: 0x4000 - 0x4b, size: 0x3e },
    { name: "_GSINIT", address: 0x4000 - 0xd, size: 0xc },
    { name: "_GSFINAL", address: 0x4000 - 1, size: 1 },
    { name: "_DATA", address: 0xc0a0, size: 0x12 },
    { name: "_HRAM", address: 0xff80, size: 0x13 },
    { name: "_CODE_1", address: 0x14000, size: 0x3e80 },
  ]);
});

test("the fixed bank and a switchable bank are full at 16384 bytes and over at one more", () => {
  assert.deepEqual(memoryDiagnostics(map({ end: 0x4000, banked: 0x4000 })), []);
  const fixed = memoryDiagnostics(map({ end: 0x4001 }));
  assert.deepEqual(codes(fixed), [{ code: "ROM_BANK_OVERFLOW", bank: 0 }]);
  assert.match(fixed[0].message, /^The fixed bank \(bank 0\) needs 16385 bytes, 1 more than its 16384/);
  assert.match(fixed[0].suggestedAction, /#pragma bank 255/);
  const banked = memoryDiagnostics(map({ end: 0x4000, banked: 0x4001 }));
  assert.deepEqual(codes(banked), [{ code: "ROM_BANK_OVERFLOW", bank: 1 }]);
  assert.match(banked[0].message, /^ROM bank 1 needs 16385 bytes, 1 more than its 16384/);
});

test("the fixed bank spilling into bank 1's place, as GBDK 4.5.0 links it, is over by what spills", () => {
  const [fixed] = memoryDiagnostics(map({ end: 0x5085, banked: 0x3e80 }));
  assert.match(fixed.message, /needs 20613 bytes, 4229 more than its 16384/);
});

test("variables up to 18 bytes below 0xE000, where the stack starts, fit, and one byte more overfills work RAM", () => {
  assert.deepEqual(memoryDiagnostics(map({ end: 0x300, ram: 0xdfee - 0xc0a0 })), []);
  const [ram] = memoryDiagnostics(map({ end: 0x300, ram: 0xdfef - 0xc0a0 }));
  assert.equal(ram.code, "WORK_RAM_OVERFLOW");
  assert.match(ram.message, /need 8175 bytes of work RAM from 0xC000, 1 more than the 8174 below 0xDFEE: the stack starts at 0xE000/);
});

test("a variable placed by address in the 18 bytes below 0xE000 overfills work RAM, and one ending by 0xDFEE fits", () => {
  const placed = (address, name = "_edge") =>
    memoryDiagnostics(map({ end: 0x300, placed: [global(address, name, "main"), global(0xdfee, "s__HEAP_END")] }));
  assert.deepEqual(placed(0xdfed), []);
  for (const address of [0xdfee, 0xdfff]) {
    const [ram, ...rest] = placed(address);
    assert.deepEqual([ram.code, ram.symbol, rest], ["WORK_RAM_OVERFLOW", "_edge", []]);
    assert.match(ram.message, new RegExp(`^_edge is placed at 0x${address.toString(16).toUpperCase()}, in the 18 bytes below 0xE000 that the stack takes`));
    assert.match(ram.suggestedAction, /its last byte is at 0xDFED or below, or drop its __at/);
  }
  assert.deepEqual(placed(0xe000), []);
  const both = memoryDiagnostics(map({ end: 0x300, ram: 0xdfef - 0xc0a0, placed: [global(0xdff0, "_edge", "main")] }));
  assert.deepEqual(both.map(({ code, symbol }) => [code, symbol]), [["WORK_RAM_OVERFLOW", undefined], ["WORK_RAM_OVERFLOW", "_edge"]]);
});

test("the variables a C source places by address are read from sdcc's debug assembly and information, global, static and local", () => {
  const assembly = [
    "G$big$0_0$0 == 0xdfe0",
    "_big\t=\t0xdfe0",
    "Fk$st$0_0$0 == 0xc200",
    "Lk.main$loc$1_0$2 == 0xc300",
    "G$main$0$0 ==.",
    "Fk$gone$0_0$0 == 0xc400",
  ].join("\n");
  const information = [
    "M:k",
    "S:G$big$0_0$0({32}DA32d,SC:U),E,0,0",
    "S:Fk$st$0_0$0({4}DA4d,SC:U),E,0,0",
    "S:Lk.main$loc$1_0$2({3}DA3d,SC:U),E,0,0",
    "S:G$main$0_0$0({2}DF,SV:S),C,0,0",
  ].join("\n");
  assert.deepEqual(placedVariables(assembly, information), [
    { name: "big", address: 0xdfe0, size: 32 },
    { name: "st", address: 0xc200, size: 4 },
    { name: "loc", address: 0xc300, size: 3 },
  ]);
});

test("a variable placed by address below 0xDFEE that reaches into the stack's 18 bytes overfills work RAM, naming it and its range", () => {
  const placed = (address, size) => memoryDiagnostics(map({ end: 0x300 }), [{ name: "big", address, size, resourcePath: "src/main.c" }]);
  assert.deepEqual(placed(0xdfe0, 14), []);
  assert.deepEqual(placed(0xbff0, 32), [], "one that does not start in work RAM is not the stack's");
  const [ram, ...rest] = placed(0xdfe0, 32);
  assert.deepEqual([ram.code, ram.symbol, ram.resourcePath, rest], ["WORK_RAM_OVERFLOW", "big", "src/main.c", []]);
  assert.match(ram.message, /^big is placed from 0xDFE0 to 0xDFFF, reaching into the 18 bytes below 0xE000 that the stack takes/);
  assert.match(ram.suggestedAction, /its last byte is at 0xDFED or below, or drop its __at/);
  assert.equal(placed(0xdfe0, 15)[0].code, "WORK_RAM_OVERFLOW");
  assert.deepEqual(placed(0xdfee, 1), [], "one that starts in the stack's room is the map's to name");
});

test("a map with no area table, or none of the fixed bank, cannot be checked and fails the build", async (t) => {
  const file = await outsideFile(t, "game.map");
  for (const text of ["", "ASxxxx Linker V03.00/V05.40 + sdld,  page 1.\n", area("_CODE_1", 0x14000, 0x100), map({}).replace(/^_(CODE|HOME|GSINIT|GSFINAL) .*$/gm, "")]) {
    await writeFile(file, text);
    const [failed, ...rest] = await mapDiagnostics(file);
    assert.deepEqual([failed.code, rest], ["BUILD_FAILED", []]);
    assert.match(failed.message, /^What each bank and work RAM hold could not be checked: The linker's map lists no area of the fixed bank\. Nothing was replaced\.$/);
  }
  await writeFile(file, map({ end: 0x300 }));
  assert.deepEqual(await mapDiagnostics(file), []);
});

test("a map larger than the build's output budget, or not a regular file, is not read and fails the build", async (t) => {
  const big = await outsideFile(t, "big.map");
  await writeFile(big, Buffer.alloc(C_OUTPUT_BUDGET_BYTES + 1, 0x20));
  const linked = `${big}.link`;
  await symlink(await outsideFile(t, "game.map"), linked);
  for (const file of [big, linked]) {
    const [failed, ...rest] = await mapDiagnostics(file);
    assert.deepEqual([failed.code, rest], ["BUILD_FAILED", []]);
    assert.match(failed.message, /^What each bank and work RAM hold could not be checked: The linker's map must be a real regular file no larger than 8388608 bytes/);
  }
  await writeFile(big, map({ end: 0x4001 }));
  assert.deepEqual(codes(await mapDiagnostics(big)), [{ code: "ROM_BANK_OVERFLOW", bank: 0 }]);
});

test("what the compiler and linker print is read as the cause it is", async () => {
  const read = await cOutputDiagnostics({
    success: false,
    staged: ["gbdk.json", "src/main.c", "src/levels/one.c", "src/big.c", "src/bad.c"],
    stderr: [
      "Multiple definition of _same",
      "?ASlink-Warning-Undefined Global '_nope' referenced by module 'main'",
      "BankPack: ERROR! Failed to assign bank for Area _CODE_, bank 255, size 9000. Out of banks!",
    ].join("\n"),
    stdout: [
      "src/main.c:3:2: warning: #warning look here",
      "src/levels/one.c:6: warning 158: overflow in implicit constant conversion",
      "BankPack: ERROR! Area _CODE_, bank 255, size 17000 is too large for bank size 16384 (file build/obj/src/big.c.o)",
      "Problem with filename or unable to open file! build/game.ihx",
      "Warning: Possible overflow from Bank 0 into Bank 1",
      "src/bad.c:2: syntax error: token -> '}' ; column 1",
    ].join("\n"),
  });
  assert.deepEqual(
    read.map(({ severity, code, resourcePath, line, symbol }) => ({ severity, code, resourcePath, line, symbol })),
    [
      { severity: "error", code: "SYMBOL_DEFINED_TWICE", resourcePath: undefined, line: undefined, symbol: "_same" },
      { severity: "error", code: "UNDEFINED_SYMBOL", resourcePath: undefined, line: undefined, symbol: "_nope" },
      { severity: "error", code: "ROM_OUT_OF_BANKS", resourcePath: undefined, line: undefined, symbol: undefined },
      { severity: "warning", code: "COMPILER_WARNING", resourcePath: "src/main.c", line: 3, symbol: undefined },
      { severity: "warning", code: "COMPILER_WARNING", resourcePath: "src/levels/one.c", line: 6, symbol: undefined },
      { severity: "error", code: "BANKED_FILE_TOO_LARGE", resourcePath: "src/big.c", line: undefined, symbol: undefined },
      { severity: "error", code: "COMPILER_ERROR", resourcePath: "src/bad.c", line: 2, symbol: undefined },
    ],
  );
  assert.match(read[0].message, /^_same is defined more than once among the files the build linked: in more than one of the game's, or in one of them and in GBDK/);
  assert.match(read[0].suggestedAction, /^If several of the game's files define it \(as same in a \.c file or _same:: in a \.s file\), keep one definition/);
  assert.match(read[0].suggestedAction, /if only one does, GBDK has that name: rename the game's/);
  assert.match(read[1].message, /^_nope is used in module main but defined in none of the files the build linked/);
  assert.match(read[1].suggestedAction, /^Define it once under src\/, as nope in a \.c file or _nope:: in a \.s file, correct its name/);
  assert.match(read[2].message, /no bank left for an area of 9000 bytes/);
  assert.match(read[5].message, /^src\/big\.c is banked and holds 17000 bytes, more than one bank's 16384/);
  assert.match(read[5].suggestedAction, /^Make what src\/big\.c holds fit in one bank, then rebuild: split hand-written data .* and convert a picture again with graphics_to_c in pieces/);
  assert.ok(read.every((diagnostic) => !/toolchain_doctor/.test(diagnostic.suggestedAction)));
});

test("a symbol the linker spells without C's leading _, used by an assembly file without a module name, is named as spelled", async () => {
  const [undefinedSymbol, twice] = await cOutputDiagnostics({
    success: false,
    staged: [],
    stdout: "",
    stderr: "?ASlink-Warning-Undefined Global 'table' referenced by module ''\nMultiple definition of __cpu",
  });
  assert.deepEqual([undefinedSymbol.code, undefinedSymbol.symbol, twice.code, twice.symbol], ["UNDEFINED_SYMBOL", "table", "SYMBOL_DEFINED_TWICE", "__cpu"]);
  assert.match(undefinedSymbol.message, /^table is used in an assembly file but defined in none/);
  assert.match(undefinedSymbol.suggestedAction, /^Define it once under src\/, as table:: in a \.s file, correct/);
  assert.match(twice.suggestedAction, /\(as _cpu in a \.c file or __cpu:: in a \.s file\)/);
});

test("a warning in any file the build staged is listed with its file and line, and one in GBDK's headers is not", async () => {
  const staged = ["src/main.c", "src/levels.def", "src/odd (dir)/x y.h", "assets/a.h"];
  const read = await cOutputDiagnostics({
    success: true,
    staged,
    stdout: "",
    stderr: [
      "In file included from src/main.c:3:",
      "src/levels.def:3:2: warning: #warning look here",
      "src/odd (dir)/x y.h:1:2: warning: #warning odd",
      "src/sub/../levels.def:4:2: warning: #warning from a folder",
      "src/../assets/a.h:2:2: warning: #warning in assets",
      "/toolchain/.local/gbdk/include/gb/gb.h:880: warning: \"DISPLAY_ON\" redefined",
      "src/gone.c:1: warning 158: not staged",
    ].join("\n"),
  });
  assert.deepEqual(
    read.map(({ code, resourcePath, line }) => [code, resourcePath, line]),
    [
      ["COMPILER_WARNING", "src/levels.def", 3],
      ["COMPILER_WARNING", "src/odd (dir)/x y.h", 1],
      ["COMPILER_WARNING", "src/levels.def", 4],
      ["COMPILER_WARNING", "assets/a.h", 2],
    ],
  );
});

test("an error in any file the build staged is located with its file and line, and one in GBDK's headers or not staged is not", async () => {
  const read = await cOutputDiagnostics({
    success: false,
    staged: ["src/main.c", "src/data.txt", "src/odd (dir)/x y.h", "assets/level.def"],
    stdout: [
      "src/data.txt:1: syntax error: token -> ';' ; column 9",
      "src/odd (dir)/x y.h:2:10: fatal error: missing.h: No such file or directory",
      "src/sub/../../assets/level.def:3: error 20: Undefined identifier 'x'",
      "/toolchain/.local/gbdk/include/gb/hardware.h:19: syntax error: token -> 'x' ; column 22",
      "src/gone.txt:1: syntax error: not staged",
    ].join("\n"),
    stderr: "",
  });
  assert.deepEqual(
    read.map(({ code, resourcePath, line }) => [code, resourcePath, line]),
    [
      ["COMPILER_ERROR", "src/data.txt", 1],
      ["COMPILER_ERROR", "src/odd (dir)/x y.h", 2],
      ["COMPILER_ERROR", "assets/level.def", 3],
      ["COMPILER_ERROR", undefined, undefined],
      ["COMPILER_ERROR", undefined, undefined],
    ],
  );
});

test("a warning in a staged file the compiler spells otherwise is listed by its staged spelling where the disk ignores letter case, and not where it keeps case apart", async () => {
  const staged = ["src/main.c", "src/levels.h"];
  const folded = (name) => name.toLowerCase();
  const read = async (onDisk) =>
    (
      await cOutputDiagnostics({
        success: true,
        staged,
        onDisk,
        stdout: "",
        stderr: "src/Levels.h:3:2: warning: #warning check this level\nsrc/Gone.h:1:2: warning: #warning not staged",
      })
    ).map(({ code, resourcePath, line }) => [code, resourcePath, line]);
  assert.deepEqual(await read(async (name) => staged.some((file) => folded(file) === folded(name))), [["COMPILER_WARNING", "src/levels.h", 3]]);
  assert.deepEqual(await read(async (name) => staged.includes(name)), []);
});

/** A built C game, then its `src/main.c` replaced by `main` and built again: the second result, and the built files
 * before and after it. */
async function rebuilt(t, main) {
  const game = await cGame(t);
  assert.equal((await game.build()).result.success, true);
  const before = await builtFiles(game.root);
  await writeFile(path.join(game.root, "src/main.c"), main);
  const { result } = await game.build();
  await assertNoStaging(game.root);
  return { result, before, after: await builtFiles(game.root) };
}

for (const [name, main, expected] of [
  [
    "a fixed bank its map shows overfilled",
    `LINK_SAY Warning: Possible overflow from Bank 0 into Bank 1\nMAP ${area("_CODE", 0x200, 0x3e01)}\n`,
    [{ code: "ROM_BANK_OVERFLOW", bank: 0 }],
  ],
  [
    "a switchable bank its map shows overfilled",
    `MAP ${area("_CODE_2", 0x24000, 0x4001)}\n`,
    [{ code: "ROM_BANK_OVERFLOW", bank: 2 }],
  ],
  ["work RAM its map shows overfilled", `MAP ${area("_BSS", 0xd000, 0x1001)}\n`, [{ code: "WORK_RAM_OVERFLOW" }]],
  [
    "a banked file BankPack refuses",
    "LINK_SAY BankPack: ERROR! Area _CODE_, bank 255, size 17000 is too large for bank size 16384 (file build/obj/src/main.c.o)\nLINK_STOP\n",
    [{ code: "BANKED_FILE_TOO_LARGE" }],
  ],
  ["a symbol defined twice", "LINK_SAY Multiple definition of _same\nLINK_STOP\n", [{ code: "SYMBOL_DEFINED_TWICE" }]],
  ["a map without the fixed bank's area", "BARE_MAP\n", [{ code: "BUILD_FAILED" }]],
]) {
  test(`${name} fails the build with that cause alone and replaces nothing`, async (t) => {
    const { result, before, after } = await rebuilt(t, main);
    assert.deepEqual([result.success, result.rom], [false, null]);
    assert.deepEqual(codes(result.diagnostics), expected.map((item) => ({ bank: undefined, ...item })));
    assert.deepEqual(after, before);
  });
}

test("a full fixed bank and a full switchable bank build", async (t) => {
  const { result } = await rebuilt(t, `MAP ${area("_CODE", 0x200, 0x3e00)}\nMAP ${area("_CODE_1", 0x14000, 0x4000)}\n`);
  assert.equal(result.success, true, JSON.stringify(result.diagnostics));
  assert.deepEqual(result.diagnostics, []);
});

test("a link failure the build cannot name keeps the toolchain advice", async (t) => {
  const { result } = await rebuilt(t, "LINK_STOP\n");
  assert.deepEqual(codes(result.diagnostics), [{ code: "BUILD_FAILED", bank: undefined }]);
  assert.match(result.diagnostics[0].suggestedAction, /toolchain_doctor/);
});

const warnings = (count) =>
  Array.from({ length: count }, (_, index) => `SAY src/main.c:${index + 1}: warning 158: overflow ${index}`).join("\n");

test("a successful build lists its compiler warnings with their file and line", async (t) => {
  const { result } = await rebuilt(t, `${warnings(2)}\n`);
  assert.equal(result.success, true);
  assert.deepEqual(
    result.diagnostics.map(({ severity, code, resourcePath, line, message }) => ({ severity, code, resourcePath, line, message })),
    [1, 2].map((line) => ({
      severity: "warning",
      code: "COMPILER_WARNING",
      resourcePath: "src/main.c",
      line,
      message: `src/main.c:${line}: warning 158: overflow ${line - 1}`,
    })),
  );
});

test("a build lists a warning in a file of the game it staged, and none in GBDK's headers", async (t) => {
  const game = await cGame(t, {
    "src/main.c": "SAY src/levels.def:2:2: warning: #warning here\nSAY /gbdk/include/gb/gb.h:880: warning: redefined\n",
    "src/levels.def": "#warning here\n",
  });
  const { result } = await game.build();
  assert.equal(result.success, true);
  assert.deepEqual(
    result.diagnostics.map(({ code, resourcePath, line }) => ({ code, resourcePath, line })),
    [{ code: "COMPILER_WARNING", resourcePath: "src/levels.def", line: 2 }],
  );
});

test("a build lists a warning in a staged header named in other letter case by the game's spelling where the disk ignores case", async (t) => {
  const game = await cGame(t, {
    "src/main.c": "SAY src/Levels.h:2:2: warning: #warning here\n",
    "src/levels.h": "#warning here\n",
  });
  if (!existsSync(path.join(game.root, "src/Levels.h"))) return t.skip("this disk keeps letter case apart");
  const { result } = await game.build();
  assert.equal(result.success, true);
  assert.deepEqual(
    result.diagnostics.map(({ code, resourcePath, line }) => ({ code, resourcePath, line })),
    [{ code: "COMPILER_WARNING", resourcePath: "src/levels.h", line: 2 }],
  );
});

test("warnings are bounded as errors are, and never crowd out an error or what stopped the build", async (t) => {
  const many = await rebuilt(t, `${warnings(40)}\n`);
  assert.equal(many.result.success, true);
  assert.equal(many.result.diagnostics.length, 16);
  assert.equal(many.result.diagnosticsTruncated, true);
  const failed = await rebuilt(t, `${warnings(40)}\nFAIL nope\n`);
  assert.equal(failed.result.success, false);
  assert.deepEqual(
    failed.result.diagnostics.slice(0, 1).map(({ code, resourcePath, line }) => ({ code, resourcePath, line })),
    [{ code: "COMPILER_ERROR", resourcePath: "src/main.c", line: 41 }],
  );
  const stopped = await rebuilt(t, `${warnings(40)}\nSPAM 9000000\n`);
  assert.equal(stopped.result.diagnostics[0].code, "BUILD_OUTPUT_LIMIT");
});
