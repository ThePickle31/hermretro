// A C game built by the real GBDK in the toolchain GB_STUDIO_TOOLCHAIN_ROOT names, and the starter played in the
// engine's emulator (PyBoy) from that toolchain. Skipped, saying so, without one: the fast checks skip it, and the
// acceptance check runs it with its toolchain (tests/acceptance/c_games.py). By hand:
//   GB_STUDIO_TOOLCHAIN_ROOT=<setup root>/toolchain node --import ./tests/engine/register.mjs --test tests/engine/c-game-real.test.mjs
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { cp, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises";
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

test("an assembly file and an INCBIN of a file in assets/ are built into the ROM", { skip: NO_GBDK }, async (t) => {
  const tiles = Buffer.from(Array.from({ length: 512 }, (_, index) => (index * 37 + 11) & 0xff));
  const folder = await temporaryFolder(t);
  await mkdir(path.join(folder, "assets"), { recursive: true });
  await writeFile(path.join(folder, "assets", "tiles.bin"), tiles);
  const result = await built(folder, {
    "src/answer.s": "\t.module answer\n\t.area _CODE\n_asm_answer::\n\tld a, #42\n\tret\n",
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

test("a source that includes a file from scratch/ fails to build, where it includes it", { skip: NO_GBDK }, async (t) => {
  const folder = await temporaryFolder(t);
  await mkdir(path.join(folder, "scratch"), { recursive: true });
  await writeFile(path.join(folder, "scratch", "helper.h"), "#define HELPER 1\n");
  const result = await built(folder, { "src/main.c": '#include "../scratch/helper.h"\nvoid main(void) {}\n' });
  assert.equal(result.success, false);
  assert.deepEqual(
    result.diagnostics.map(({ resourcePath, line }) => ({ resourcePath, line }))[0],
    { resourcePath: "src/main.c", line: 1 },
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

test("a game in a long folder with a space in its path builds", { skip: NO_GBDK }, async (t) => {
  const parent = await temporaryFolder(t);
  const folder = path.join(parent, "My Games", "x".repeat(120), "Space Game");
  await mkdir(folder, { recursive: true });
  const result = await built(folder);
  assert.equal(result.success, true, result.stderr);
  assert.equal(result.rom.valid, true);
});
