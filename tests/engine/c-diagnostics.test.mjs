import assert from "node:assert/strict";
import { symlink, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { cOutputDiagnostics } from "../../engine/src/build/c-diagnostics.js";
import { C_OUTPUT_BUDGET_BYTES } from "../../engine/src/build/c-commands.js";
import { mapAreas, mapDiagnostics, memoryDiagnostics } from "../../engine/src/build/c-memory.js";
import { assertNoStaging, builtFiles, cGame, outsideFile } from "./c-game-fixture.mjs";

const area = (name, address, size) =>
  `${name.padEnd(36)}${address.toString(16).toUpperCase().padStart(8, "0")}    ${size.toString(16).toUpperCase().padStart(8, "0")} =  ${String(size).padStart(14)}. bytes (REL,CON)`;
const HEADER = "_HEADER0                            00000000    00000001 =           1. bytes (ABS,CON)";
/** GBDK 4.5.0's map of a game whose fixed bank reaches `end`, with `banked` bytes in bank 1 and `ram` in work RAM. */
const map = ({ end = 0x5085, banked = 0, ram = 0x12 }) =>
  [
    ".  .ABS.                            00000000    00000000 =           0. bytes (ABS,CON)",
    HEADER,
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

test("what the compiler and linker print is read as the cause it is", () => {
  const read = cOutputDiagnostics({
    success: false,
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
      { severity: "error", code: "SYMBOL_DEFINED_TWICE", resourcePath: undefined, line: undefined, symbol: "same" },
      { severity: "error", code: "UNDEFINED_SYMBOL", resourcePath: undefined, line: undefined, symbol: "nope" },
      { severity: "error", code: "ROM_OUT_OF_BANKS", resourcePath: undefined, line: undefined, symbol: undefined },
      { severity: "warning", code: "COMPILER_WARNING", resourcePath: "src/main.c", line: 3, symbol: undefined },
      { severity: "warning", code: "COMPILER_WARNING", resourcePath: "src/levels/one.c", line: 6, symbol: undefined },
      { severity: "error", code: "BANKED_FILE_TOO_LARGE", resourcePath: "src/big.c", line: undefined, symbol: undefined },
      { severity: "error", code: "COMPILER_ERROR", resourcePath: "src/bad.c", line: 2, symbol: undefined },
    ],
  );
  assert.match(read[0].message, /^same is defined more than once among the files the build linked: in more than one of the game's, or in one of them and in GBDK/);
  assert.match(read[0].suggestedAction, /if only one does, GBDK has that name: rename the game's/);
  assert.match(read[2].message, /no bank left for an area of 9000 bytes/);
  assert.match(read[5].message, /^src\/big\.c is banked and holds 17000 bytes, more than one bank's 16384/);
  assert.match(read[5].suggestedAction, /^Make what src\/big\.c holds fit in one bank, then rebuild: split hand-written data .* and convert a picture again with graphics_to_c in pieces/);
  assert.ok(read.every((diagnostic) => !/toolchain_doctor/.test(diagnostic.suggestedAction)));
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
