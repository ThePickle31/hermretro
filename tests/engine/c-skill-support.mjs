// What the C skill's real tests share: its pieces and sample game read from skills/c-game-development/templates/, as
// the agent copies them, and a C game made, built and played through the engine's own tools.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readdir, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { PNG } from "pngjs";

import { createGbStudioServer } from "../../engine/src/entry.js";
import { runtimeExecutablePaths } from "../../engine/src/platform.js";

export const TEMPLATES = fileURLToPath(new URL("../../skills/c-game-development/templates/", import.meta.url));
export const TOOLCHAIN = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
export const tools = TOOLCHAIN ? runtimeExecutablePaths(TOOLCHAIN) : undefined;
export const MISSING =
  tools && existsSync(tools.gbdkCompiler) && existsSync(tools.gbdkAssetConverter) && existsSync(tools.emulatorPython)
    ? false
    : `no GBDK and PyBoy in GB_STUDIO_TOOLCHAIN_ROOT (${TOOLCHAIN ?? "unset"})`;

/** The files of the pieces named, as `src/<file>`: each piece's .c and .h. */
export async function pieces(...names) {
  const files = {};
  for (const name of names) {
    for (const extension of [".c", ".h"]) {
      const file = path.join(TEMPLATES, "pieces", name + extension);
      if (existsSync(file)) files[`src/${name}${extension}`] = await readFile(file, "utf8");
    }
  }
  assert.ok(Object.keys(files).length >= names.length, `every piece exists: ${names.join(", ")}`);
  return files;
}

/** Every file of the sample game, by its path in the game. */
export async function sampleGame() {
  const root = path.join(TEMPLATES, "game");
  const files = {};
  for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
    if (entry.isFile()) {
      const file = path.join(entry.parentPath, entry.name);
      files[path.relative(root, file).split(path.sep).join("/")] = await readFile(file);
    }
  }
  return files;
}

/** A new C game made with project_create and selected, with `gbdk` merged into its gbdk.json. */
export async function cStudio(t, gbdk = {}) {
  const parent = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-c-skill-")));
  const { server, close } = createGbStudioServer();
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-engine-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.callTool({ name: "emulator_close", arguments: {} });
    await client.close();
    await close();
    await rm(parent, { recursive: true, force: true });
  });
  const attempt = (tool, input = {}) => client.callTool({ name: tool, arguments: input });
  const call = async (tool, input = {}) => {
    const result = await attempt(tool, input);
    assert.notEqual(result.isError, true, `${tool}: ${result.content[0]?.text}`);
    return result.structuredContent;
  };
  const root = path.join(parent, "Game");
  await call("project_create", { name: "Game", template: "c", destinationPath: root, select: true });
  const write = async (file, content) => {
    await mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await writeFile(path.join(root, file), content);
  };
  await write("gbdk.json", JSON.stringify({ name: "Game", author: "", ...gbdk }));
  const studio = { root, call, attempt, write };

  studio.writeAll = async (files) => {
    for (const [file, content] of Object.entries(files)) await write(file, content);
  };
  /** Builds; the build must succeed with nothing said by the compiler but the symbol file's conversion. */
  studio.build = async () => {
    const build = await call("rom_build");
    assert.equal(build.success, true, JSON.stringify(build.diagnostics) + build.stdout + build.stderr);
    assert.doesNotMatch(`${build.stdout}\n${build.stderr}`, /warning|error/i);
    return build;
  };
  studio.run = async (build, input = {}) => call("emulator_run", { romPath: build.rom.path, restart: true, ...input });
  studio.step = (buttons, frames) => call("emulator_step", { buttons, frames, includeImages: false });
  /** A C variable's bytes by name, and its value when it is one or two bytes. */
  studio.read = (symbol, length = 1) => call("emulator_inspect", { view: "memory", symbol, length });
  studio.value = async (symbol, length = 1) => (await studio.read(symbol, length)).value;
  studio.bytes = async (symbol, length) => Buffer.from((await studio.read(symbol, length)).hex, "hex");
  studio.vram = async (offset, length, bank = 0) =>
    Buffer.from((await call("emulator_inspect", { view: "vram", region: "vram", offset, length, bank })).hex, "hex");
  studio.objects = async () => (await call("emulator_inspect", { view: "oam", visibleOnly: true })).objects;
  studio.screen = async () => {
    const result = await attempt("emulator_observe", { includeImages: true });
    const image = result.content.find((item) => item.type === "image");
    return PNG.sync.read(Buffer.from(image.data, "base64"));
  };
  return studio;
}

/** A game's src/main.c around a piece: GBDK's headers, `includes`, `top` (globals, helpers), `setup` once with the
 * display off, then a frame loop running `loop` after vsync(). */
export function harness({ includes = [], top = "", setup = "", loop = "" }) {
  return [
    "#include <gb/gb.h>",
    "#include <gb/cgb.h>",
    "#include <stdint.h>",
    ...includes.map((name) => `#include "${name}"`),
    top,
    "void main(void) {",
    "    DISPLAY_OFF;",
    setup,
    "    SHOW_BKG; SHOW_SPRITES; DISPLAY_ON;",
    "    for (;;) {",
    "        vsync();",
    loop,
    "    }",
    "}",
    "",
  ].join("\n");
}

/** The colour of the screen's pixel at x, y, five bits a channel as the hardware holds it. */
export function pixel(png, x, y) {
  const offset = (y * png.width + x) * 4;
  return [png.data[offset] >> 3, png.data[offset + 1] >> 3, png.data[offset + 2] >> 3];
}

/** Every distinct colour in a rectangle of the screen. */
export function colours(png, left, top, width, height) {
  const found = new Set();
  for (let y = top; y < top + height; y += 1) {
    for (let x = left; x < left + width; x += 1) found.add(pixel(png, x, y).join(","));
  }
  return found;
}

/** A signed little-endian 16-bit value from bytes at `offset`. */
export const int16 = (bytes, offset) => bytes.readInt16LE(offset);
