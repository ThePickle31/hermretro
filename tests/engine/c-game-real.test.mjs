// A C game built by the real GBDK in the toolchain GB_STUDIO_TOOLCHAIN_ROOT names, and the starter played in the
// engine's emulator (PyBoy) from that toolchain. Skipped, saying so, without one: the fast checks skip it, and the
// acceptance check runs it with its toolchain (tests/acceptance/c_games.py). By hand:
//   GB_STUDIO_TOOLCHAIN_ROOT=<setup root>/toolchain node --import ./tests/engine/register.mjs --test tests/engine/c-game-real.test.mjs
// (the setup root is the one backend/system/paths.py setup_root names; its toolchain is the child folder toolchain/)
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { cp, mkdir, mkdtemp, readdir, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { PNG } from "pngjs";

import { buildCGame } from "../../engine/src/build/c-build.js";
import { createGbStudioServer } from "../../engine/src/entry.js";
import { runtimeExecutablePaths } from "../../engine/src/platform.js";
import { discoverProject } from "../../engine/src/project/project.js";
import { builtFiles } from "./c-game-fixture.mjs";

const TEMPLATE = fileURLToPath(new URL("../../engine/examples/c/", import.meta.url));
const TOOLCHAIN = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const tools = TOOLCHAIN ? runtimeExecutablePaths(TOOLCHAIN) : undefined;
const NO_GBDK = tools && existsSync(tools.gbdkCompiler) ? false : `no GBDK lcc in GB_STUDIO_TOOLCHAIN_ROOT (${TOOLCHAIN ?? "unset"})`;
const NO_PYBOY = tools && existsSync(tools.emulatorPython) ? false : `no PyBoy in GB_STUDIO_TOOLCHAIN_ROOT (${TOOLCHAIN ?? "unset"})`;
if (NO_GBDK) test(`the real C build: skipped, ${NO_GBDK}`, { skip: NO_GBDK }, () => {});

async function temporaryFolder(t, prefix = "hermretro-real-c-") {
  const folder = await realpath(await mkdtemp(path.join(tmpdir(), prefix)));
  t.after(() => rm(folder, { recursive: true, force: true }));
  return folder;
}

/** The C template copied to `folder` with `files` written over it, built: the result. */
async function built(folder, files = {}) {
  await cp(TEMPLATE, folder, { recursive: true });
  for (const [file, text] of Object.entries(files)) {
    await mkdir(path.dirname(path.join(folder, file)), { recursive: true });
    await writeFile(path.join(folder, file), text);
  }
  return (await buildCGame(await discoverProject(folder), { toolchainRoot: TOOLCHAIN })).result;
}

const settings = (values) => JSON.stringify({ name: "Real C", author: "", ...values });

test("the starter builds to a valid colour ROM, boots to a picture and the D-pad moves its marker", { skip: NO_GBDK }, async (t) => {
  const parent = await temporaryFolder(t);
  const { server, close } = createGbStudioServer();
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-engine-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  const call = async (name, input = {}) => {
    const result = await client.callTool({ name, arguments: input });
    assert.notEqual(result.isError, true, `${name}: ${result.content[0]?.text}`);
    return result;
  };
  const destination = path.join(parent, "Starter");
  await call("project_create", { name: "Starter", template: "c", destinationPath: destination, select: true });
  const build = await call("rom_build");
  const { success, rom } = build.structuredContent;
  assert.equal(success, true, JSON.stringify(build.structuredContent.diagnostics));
  assert.match(build._meta["hermretro/build-sources"], /^[0-9a-f]{64}$/);
  assert.deepEqual(
    [rom.valid, rom.colorFlag, rom.cartridgeType, rom.ramSizeCode, rom.sizeBytes, rom.title],
    [true, 0xc0, 0x19, 0x00, 32768, "STARTER"],
  );
  if (NO_PYBOY) return t.skip(NO_PYBOY);
  await call("emulator_run", { romPath: rom.path });
  const marker = async () => {
    const { structuredContent } = await call("emulator_inspect", { view: "oam", visibleOnly: true });
    return structuredContent.objects.find((object) => object.index === 0);
  };
  const start = await marker();
  const frame = (await call("emulator_observe", { includeImages: true })).content.find((item) => item.type === "image");
  const png = PNG.sync.read(Buffer.from(frame.data, "base64"));
  const colours = new Set();
  for (let index = 0; index < png.data.length; index += 4) colours.add(png.data.readUInt32BE(index));
  assert.ok(colours.size > 1, "the screen is not one colour");
  await call("emulator_step", { buttons: ["right"], frames: 30 });
  const moved = await marker();
  assert.ok(moved.x > start.x, `the marker moved right: ${start.x} to ${moved.x}`);
  assert.equal(moved.y, start.y);
  await call("emulator_close");
});

test("a game of several files with banked data larger than 32 KiB autobanks and grows the ROM", { skip: NO_GBDK }, async (t) => {
  const files = {
    "src/data/data.h": ["one", "two", "three"]
      .map((name) => `BANKREF_EXTERN(data_${name})\nextern const uint8_t data_${name}[];\n`)
      .join(""),
    "src/main.c": [
      "#include <gb/gb.h>",
      "#include <stdint.h>",
      '#include "data/data.h"',
      "volatile uint8_t total;",
      "void main(void) {",
      "    SWITCH_ROM(BANK(data_one)); total = data_one[1];",
      "    SWITCH_ROM(BANK(data_two)); total += data_two[1];",
      "    SWITCH_ROM(BANK(data_three)); total += data_three[1];",
      "    for (;;) vsync();",
      "}",
    ].join("\n"),
  };
  for (const name of ["one", "two", "three"]) {
    files[`src/data/${name}.c`] =
      `#pragma bank 255\n#include <gb/gb.h>\n#include <stdint.h>\nBANKREF(data_${name})\nconst uint8_t data_${name}[12000] = { 1, 2, 3 };\n`;
  }
  const result = await built(await temporaryFolder(t), files);
  assert.equal(result.success, true, result.stderr);
  assert.ok(result.rom.sizeBytes > 32768, `the ROM grew past 32 KiB: ${result.rom.sizeBytes}`);
  assert.equal(result.rom.sizeBytes, result.rom.declaredRomSizeBytes);
});

for (const [saveKiB, ramSizeCode] of [
  [0, 0x00],
  [8, 0x02],
  [32, 0x03],
  [128, 0x04],
]) {
  test(`saveKiB ${saveKiB} gives a cartridge with RAM size code ${ramSizeCode}`, { skip: NO_GBDK }, async (t) => {
    const result = await built(await temporaryFolder(t), { "gbdk.json": settings({ saveKiB, colorMode: "gbc" }) });
    assert.equal(result.success, true, result.stderr);
    assert.deepEqual(
      [result.rom.cartridgeType, result.rom.ramSizeCode, result.rom.colorFlag],
      [saveKiB === 0 ? 0x19 : 0x1b, ramSizeCode, 0x80],
    );
  });
}

test("an assembly file including GBDK's global.s and an INCBIN of a file in assets/ are built into the ROM", { skip: NO_GBDK }, async (t) => {
  const tiles = Buffer.from(Array.from({ length: 512 }, (_, index) => (index * 37 + 11) & 0xff));
  const folder = await temporaryFolder(t);
  await mkdir(path.join(folder, "assets"), { recursive: true });
  await writeFile(path.join(folder, "assets", "tiles.bin"), tiles);
  const result = await built(folder, {
    "src/answer.s": '\t.include "global.s"\n\t.module answer\n\t.area _CODE\n_asm_answer::\n\tld a, #42\n\tret\n',
    "src/main.c": [
      "#include <gb/gb.h>",
      "#include <stdint.h>",
      "#include <gbdk/incbin.h>",
      'INCBIN(tiles, "assets/tiles.bin")',
      "INCBIN_EXTERN(tiles)",
      "extern uint8_t asm_answer(void);",
      "volatile uint8_t total;",
      "void main(void) { total = asm_answer() + tiles[0]; for (;;) vsync(); }",
    ].join("\n"),
  });
  assert.equal(result.success, true, result.stderr);
  assert.ok((await readFile(result.outputPath)).includes(tiles), "the ROM holds the included bytes");
  assert.match(await readFile(path.join(folder, "build/game.gbc.debug/game.noi"), "utf8"), /_asm_answer/);
});

test("an assembly file in a sub-folder of src/ includes and INCBINs files beside it by paths from its own folder", { skip: NO_GBDK }, async (t) => {
  const common = Buffer.from("48524d5452304d4d4f4e", "hex");
  const wave = Buffer.from(Array.from({ length: 64 }, (_, index) => (index * 53 + 7) & 0xff));
  const folder = await temporaryFolder(t);
  await mkdir(path.join(folder, "src", "audio"), { recursive: true });
  await writeFile(path.join(folder, "src", "audio", "wave.bin"), wave);
  const result = await built(folder, {
    "src/common.inc": `\t.db ${[...common].map((byte) => `0x${byte.toString(16)}`).join(", ")}\n`,
    "src/audio/song.s": '\t.module song\n\t.area _CODE\n_song::\n\t.include "../common.inc"\n\t.incbin "wave.bin"\n',
    "src/main.c": [
      "#include <gb/gb.h>",
      "#include <stdint.h>",
      "extern const uint8_t song[];",
      "volatile uint8_t total;",
      "void main(void) { total = song[0]; for (;;) vsync(); }",
    ].join("\n"),
  });
  assert.equal(result.success, true, JSON.stringify(result.diagnostics));
  const rom = await readFile(result.outputPath);
  assert.ok(rom.includes(Buffer.concat([common, wave])), "the ROM holds the included bytes");
});

test("data and comments that mention .include and .incbin, in assembly and in C's __asm, build", { skip: NO_GBDK }, async (t) => {
  const result = await built(await temporaryFolder(t), {
    "src/text.s": [
      "\t.module text",
      "\t.area _CODE",
      '_text:: .ascii "Use .include for data"',
      '\t.db 1 ; see .incbin "/no/such/file"',
      'note: .ascii ".incbin"',
      "",
    ].join("\n"),
    "src/main.c": [
      "#include <gb/gb.h>",
      "#include <stdint.h>",
      "extern const uint8_t text[];",
      "void words(void) __naked {",
      "__asm",
      '\t.ascii "an .include line"',
      '\t; .incbin "/no/such/file"',
      "\tret",
      "__endasm;",
      "}",
      "volatile uint8_t total;",
      "void main(void) { total = text[0]; for (;;) vsync(); }",
    ].join("\n"),
  });
  assert.equal(result.success, true, JSON.stringify(result.diagnostics));
  assert.ok((await readFile(result.outputPath)).includes("Use .include for data"));
});

test("a source that includes a file from scratch/ fails to build, where it includes it, even with a build/scratch/ of that name", { skip: NO_GBDK }, async (t) => {
  const folder = await temporaryFolder(t);
  const result = await built(folder, {
    "scratch/helper.h": "#define HELPER 1\n",
    "build/scratch/helper.h": "#define HELPER 1\n",
    "src/main.c": '#include "../scratch/helper.h"\nvoid main(void) {}\n',
  });
  assert.equal(result.success, false);
  assert.deepEqual(
    result.diagnostics.map(({ code, resourcePath, line }) => ({ code, resourcePath, line }))[0],
    { code: "COMPILER_ERROR", resourcePath: "src/main.c", line: 1 },
  );
  assert.match(`${result.stdout}\n${result.stderr}`, /scratch\/helper\.h: No such file/);
});

test("a syntax error is reported with its file and line", { skip: NO_GBDK }, async (t) => {
  const result = await built(await temporaryFolder(t), {
    "src/levels/bad.c": "int f(void) {\n  return 1\n}\n",
  });
  assert.equal(result.success, false);
  assert.deepEqual(
    result.diagnostics.map(({ code, resourcePath, line }) => ({ code, resourcePath, line })),
    [{ code: "COMPILER_ERROR", resourcePath: "src/levels/bad.c", line: 3 }],
  );
});

test("an error in any file the game includes from src/ is reported with its file and line", { skip: NO_GBDK }, async (t) => {
  const result = await built(await temporaryFolder(t), {
    "src/main.c": '#include "levels/data.txt"\nvoid main(void) {}\n',
    "src/levels/data.txt": "int x = ;\n",
  });
  assert.equal(result.success, false);
  assert.deepEqual(
    result.diagnostics.map(({ code, resourcePath, line }) => ({ code, resourcePath, line })),
    [{ code: "COMPILER_ERROR", resourcePath: "src/levels/data.txt", line: 1 }],
  );
});

test("an error a #line directive places in a file outside the game is reported, not taken for a read of it", { skip: NO_GBDK }, async (t) => {
  const result = await built(await temporaryFolder(t), {
    "src/levels/made.c": '#line 7 "/made/level.c"\nint x = ;\n#include <gb/gb.h>\n#include <gb/cgb.h>\n#include <stdio.h>\n',
  });
  assert.equal(result.success, false);
  assert.deepEqual(
    result.diagnostics.map(({ code, message }) => ({ code, message })),
    [{ code: "COMPILER_ERROR", message: "/made/level.c:7: syntax error: token -> ';' ; column 9" }],
  );
});

test("a file outside the game included after an #error is refused", { skip: NO_GBDK }, async (t) => {
  const outside = path.join(await temporaryFolder(t), "notes.txt");
  await writeFile(outside, "secretwords\n");
  const result = await built(await temporaryFolder(t), {
    "src/main.c": `#error stop here\n#include "${outside}"\nvoid main(void) {}\n`,
  });
  assert.deepEqual(
    result.diagnostics.map(({ code, resourcePath, file }) => ({ code, resourcePath, file })),
    [{ code: "C_SOURCE_OUTSIDE_GAME", resourcePath: "src/main.c", file: outside }],
  );
});

test("a file outside the game included before GBDK's headers is refused, and nothing the build returns quotes it", { skip: NO_GBDK }, async (t) => {
  const outside = path.join(await temporaryFolder(t), "notes.txt");
  await writeFile(outside, "secretwords\n");
  const folder = await temporaryFolder(t);
  await cp(TEMPLATE, folder, { recursive: true });
  const main = path.join(folder, "src/main.c");
  await writeFile(main, `#include "${outside}"\n${await readFile(main, "utf8")}`);
  const result = (await buildCGame(await discoverProject(folder), { toolchainRoot: TOOLCHAIN })).result;
  assert.equal(result.success, false);
  assert.deepEqual(
    result.diagnostics.map(({ code, resourcePath, file }) => ({ code, resourcePath, file })),
    [{ code: "C_SOURCE_OUTSIDE_GAME", resourcePath: "src/main.c", file: outside }],
  );
  assert.doesNotMatch(JSON.stringify(result), /secretwords/);
  assert.doesNotMatch(await readFile(result.logPath, "utf8"), /secretwords/);
});

test("a game in a long folder with a space in its path builds", { skip: NO_GBDK }, async (t) => {
  const parent = await temporaryFolder(t);
  const folder = path.join(parent, "My Games", "x".repeat(120), "Space Game");
  await mkdir(folder, { recursive: true });
  const result = await built(folder);
  assert.equal(result.success, true, result.stderr);
  assert.equal(result.rom.valid, true);
});

test("headers in src/ and its sub-folders build, however a source reaches them", { skip: NO_GBDK }, async (t) => {
  const result = await built(await temporaryFolder(t), {
    "src/common.h": "#define LEVELS 2\n",
    "src/levels/level.h": '#include "../common.h"\nextern const unsigned char level_count;\n',
    "src/levels/one.c": '#include "../common.h"\n#include "level.h"\nconst unsigned char level_count = LEVELS;\n',
    "src/main.c": '#include <gb/gb.h>\n#include "levels/level.h"\nvolatile unsigned char n;\nvoid main(void) { n = level_count; for (;;) vsync(); }\n',
  });
  assert.equal(result.success, true, JSON.stringify(result.diagnostics));
});

const SECRET = "HERMRETRO-OUTSIDE-7F3A";
const MAIN = "#include <gb/gb.h>\nvoid main(void) { for (;;) vsync(); }\n";

/** Every file under `folder` but `except` that holds `text`. */
async function holding(folder, text, except) {
  const found = [];
  for (const entry of await readdir(folder, { recursive: true, withFileTypes: true })) {
    const file = path.join(entry.parentPath, entry.name);
    if (entry.isFile() && file !== except && (await readFile(file)).includes(text)) found.push(file);
  }
  return found;
}

for (const [name, outside, files, where, named] of [
  [
    "an absolute #include of a file outside the game",
    ["secret.h", `#define SECRET "${SECRET}"\n`],
    (file) => ({ "src/main.c": `#include "${file}"\nconst char secret[] = SECRET;\n${MAIN}` }),
    { resourcePath: "src/main.c" },
  ],
  [
    "a #include that climbs out of the game's copy with ../",
    ["scratch/secret.h", `#define SECRET "${SECRET}"\n`],
    () => ({ "src/main.c": `#include "../../../scratch/secret.h"\nconst char secret[] = SECRET;\n${MAIN}` }),
    { resourcePath: "src/main.c" },
  ],
  [
    "a #include whose path a macro builds",
    ["secret.h", `#define SECRET "${SECRET}"\n`],
    (file) => ({ "src/main.c": `#define LEAK "${file}"\n#include LEAK\nconst char secret[] = SECRET;\n${MAIN}` }),
    { resourcePath: "src/main.c" },
  ],
  [
    "an absolute INCBIN",
    ["secret.bin", SECRET],
    (file) => ({ "src/main.c": `#include <gbdk/incbin.h>\nINCBIN(secret, "${file}")\n${MAIN}` }),
    { resourcePath: "src/main.c" },
  ],
  [
    "an absolute .incbin in an assembly source",
    ["secret.bin", SECRET],
    (file) => ({ "src/leak.s": `\t.module leak\n\t.area _CODE\n_leak::\n\t.incbin "${file}"\n` }),
    { resourcePath: "src/leak.s", line: 4 },
  ],
  [
    "an absolute .include in an assembly source",
    ["secret.inc", `\t.ascii "${SECRET}"\n`],
    (file) => ({ "src/leak.s": `\t.module leak\n\t.area _CODE\n_leak::\n\t.include "${file}"\n` }),
    { resourcePath: "src/leak.s", line: 4 },
  ],
  [
    "a .include from a sub-folder of src/ whose path, from the working directory, names a file outside the game's copy",
    ["build/common.inc", `\t.ascii "${SECRET}"\n`],
    () => ({ "src/common.inc": "\t.db 1\n", "src/audio/song.s": '\t.module song\n\t.include "../common.inc"\n' }),
    { resourcePath: "src/audio/song.s", line: 2 },
    "../common.inc",
  ],
  [
    "an .incbin from a sub-folder of src/ whose path, from the working directory, names a file outside the game's copy",
    ["build/wave.bin", SECRET],
    () => ({ "src/wave.bin": "1", "src/audio/song.s": '\t.module song\n\t.incbin "../wave.bin"\n' }),
    { resourcePath: "src/audio/song.s", line: 2 },
    "../wave.bin",
  ],
]) {
  test(`${name} fails the build, keeps the earlier ROM and leaves its bytes nowhere in the game`, { skip: NO_GBDK }, async (t) => {
    const parent = await temporaryFolder(t);
    const folder = path.join(parent, "game");
    assert.equal((await built(folder)).success, true);
    const before = await builtFiles(folder);
    const secret = path.join(/^(?:scratch|build)\//.test(outside[0]) ? folder : parent, outside[0]);
    await mkdir(path.dirname(secret), { recursive: true });
    await writeFile(secret, outside[1]);
    for (const [file, text] of Object.entries(files(secret))) {
      await mkdir(path.dirname(path.join(folder, file)), { recursive: true });
      await writeFile(path.join(folder, file), text);
    }
    const result = (await buildCGame(await discoverProject(folder), { toolchainRoot: TOOLCHAIN })).result;
    assert.deepEqual([result.success, result.rom], [false, null]);
    const refusal = result.diagnostics.find((diagnostic) => diagnostic.code === "C_SOURCE_OUTSIDE_GAME");
    assert.ok(refusal, JSON.stringify(result.diagnostics));
    assert.deepEqual({ resourcePath: refusal.resourcePath, line: refusal.line }, { line: undefined, ...where });
    const file = named ? refusal.file : await realpath(refusal.file).catch(() => refusal.file);
    assert.equal(file, named ?? (await realpath(secret)));
    assert.deepEqual(await builtFiles(folder), before);
    assert.deepEqual(await holding(folder, SECRET, secret), []);
  });
}
