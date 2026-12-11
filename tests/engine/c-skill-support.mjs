// What the C skill's real tests share: its pieces and sample game read from skills/c-game-development/templates/, as
// the agent copies them, into a C game the fixture (c-game-fixture.mjs) makes, built and read through the engine's tools.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { runtimeExecutablePaths } from "../../engine/src/platform.js";
import { cMain, cStudio as cGame, screen } from "./c-game-fixture.mjs";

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

/** The fixture's C game with `gbdk` merged into its gbdk.json, and the build and reads the skill's tests use. */
export async function cStudio(t, gbdk = {}) {
  const studio = await cGame(t, "Game");
  const { call } = studio;
  await studio.write("gbdk.json", JSON.stringify({ name: "Game", author: "", ...gbdk }));
  studio.writeAll = async (files) => {
    for (const [file, content] of Object.entries(files)) await studio.write(file, content);
  };
  /** Builds; the build must succeed with no diagnostic and nothing said by the compiler but the symbol file's conversion. */
  studio.build = async () => {
    const build = await call("rom_build");
    assert.equal(build.success, true, JSON.stringify(build.diagnostics) + build.stdout + build.stderr);
    assert.deepEqual(build.diagnostics, []);
    assert.doesNotMatch(`${build.stdout}\n${build.stderr}`, /warning|error/i);
    return build;
  };
  studio.run = async (build, input = {}) => call("emulator_run", { romPath: build.rom.path, restart: true, ...input });
  studio.step = (buttons, frames) => call("emulator_step", { buttons, frames, includeImages: false });
  /** A C variable's bytes by name, and its value when it is one or two bytes. */
  studio.read = (symbol, length = 1) => call("emulator_inspect", { view: "memory", symbol, length });
  studio.value = async (symbol, length = 1) => (await studio.read(symbol, length)).value;
  studio.bytes = async (symbol, length) => Buffer.from((await studio.read(symbol, length)).hex, "hex");
  studio.objects = async () => (await call("emulator_inspect", { view: "oam", visibleOnly: true })).objects;
  studio.screen = () => screen(studio);
  return studio;
}

/** A game's src/main.c around a piece, by the fixture's cMain: the game's own headers `includes`, `top` (globals,
 * helpers), `setup` once with the display off, then `loop` each frame after vsync(). */
export const harness = ({ includes = [], top = "", setup = "", loop = "" }) =>
  cMain([...includes.map((name) => `#include "${name}"`), top], setup, loop);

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
