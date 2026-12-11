// A C game in a temporary folder, and a toolchain whose lcc and png2asset are stand-ins (lcc-stand-in.mjs,
// png2asset-stand-in.mjs): no GBDK is needed.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, watch } from "node:fs";
import fsPromises, { chmod, mkdir, mkdtemp, readdir, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { syncBuiltinESMExports } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { PNG } from "pngjs";

import { buildCGame } from "../../engine/src/build/c-build.js";
import { createGbStudioServer } from "../../engine/src/entry.js";
import { discoverProject } from "../../engine/src/project/project.js";

const STAND_IN = fileURLToPath(new URL("./lcc-stand-in.mjs", import.meta.url));
const CONVERTER_STAND_IN = fileURLToPath(new URL("./png2asset-stand-in.mjs", import.meta.url));
export const DESCRIPTOR = { name: "Test Game", author: "", colorMode: "gbc-only", saveKiB: 0 };
export const MAIN = "void main(void) {}\n";
/** The line graphics_to_c puts at the top of the .c and .h it makes as `name`. */
export const MARK = (name) => `// Made by hermretro's graphics_to_c as ${name}.c and ${name}.h: converting again replaces both.\n`;

const shellWord = (value) => `'${value.replaceAll("'", "'\\''")}'`;
export const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

async function temporaryFolder(t, prefix) {
  const folder = await realpath(await mkdtemp(path.join(tmpdir(), prefix)));
  t.after(() => rm(folder, { recursive: true, force: true }));
  return folder;
}

/** A file outside any game, at `name` in a temporary folder. */
export async function outsideFile(t, name = "secret.h") {
  const file = path.join(await temporaryFolder(t, "hermretro-outside-"), name);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, "OUTSIDE\n");
  return file;
}

/** A named pipe outside any game, at `name` in a temporary folder. */
export async function outsidePipe(t, name = "pipe") {
  const pipe = path.join(await temporaryFolder(t, "hermretro-outside-"), name);
  await promisify(execFile)("mkfifo", [pipe]);
  return pipe;
}

/** `bin/<name>` running `script`, which records each call in the toolchain's `<record>`; the reader of those calls. */
async function standIn(toolchainRoot, bin, name, script, recordName) {
  const record = path.join(toolchainRoot, recordName);
  await writeFile(record, "");
  const file = path.join(bin, name);
  await writeFile(file, `#!/bin/sh\nexec ${shellWord(process.execPath)} ${shellWord(script)} ${shellWord(record)} "$@"\n`);
  await chmod(file, 0o700);
  return async () =>
    (await readFile(record, "utf8"))
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line));
}

/** A toolchain at `<parent>/<folder>` whose `.local/gbdk/bin/lcc` and `png2asset` run the stand-ins; `calls()` and
 * `conversions()` read what each was run with. */
export async function standInToolchain(t, folder = "toolchain") {
  const toolchainRoot = path.join(await temporaryFolder(t, "hermretro-lcc-"), folder);
  const bin = path.join(toolchainRoot, ".local", "gbdk", "bin");
  await mkdir(bin, { recursive: true });
  const calls = await standIn(toolchainRoot, bin, "lcc", STAND_IN, "calls.jsonl");
  const conversions = await standIn(toolchainRoot, bin, "png2asset", CONVERTER_STAND_IN, "conversions.jsonl");
  return { toolchainRoot, lcc: path.join(bin, "lcc"), calls, conversions };
}

/** A C game holding `files` (path to text; gbdk.json and src/main.c unless given), selected as it was made, with a
 * stand-in toolchain. */
export async function cGame(t, files = {}) {
  const root = await temporaryFolder(t, "hermretro-c-build-");
  const all = { "gbdk.json": JSON.stringify(DESCRIPTOR), "src/main.c": MAIN, ...files };
  for (const [file, text] of Object.entries(all)) {
    if (text === undefined) continue;
    await mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await writeFile(path.join(root, file), text);
  }
  const toolchain = await standInToolchain(t);
  const project = await discoverProject(root);
  const build = (options = {}) => buildCGame(project, { toolchainRoot: toolchain.toolchainRoot, ...options });
  return { root, ...toolchain, build };
}

/** The compile calls' sources and the link call, in the order the build made them. */
export function compiledAndLinked(calls) {
  return {
    compiled: calls.filter((call) => call.args.includes("-c")).map((call) => call.args.at(-1)),
    linked: calls.find((call) => !call.args.includes("-c")),
  };
}

/** Every file of the game's ROM and debug folder, by path, to its SHA-256. */
export async function builtFiles(root, rom = "build/game.gbc") {
  const files = {};
  for (const file of [rom, ...(await readdir(path.join(root, `${rom}.debug`)).catch(() => [])).map((name) => `${rom}.debug/${name}`)]) {
    files[file] = await readFile(path.join(root, file)).then(sha256, () => null);
  }
  return files;
}

/** The build left no staging folder behind. */
export async function assertNoStaging(root) {
  const left = (await readdir(path.join(root, "build")).catch(() => [])).filter((name) => name.startsWith(".c-build-"));
  assert.deepEqual(left, [], "the staging folder is removed");
}

/** An engine server with `projectPath` selected and `toolchainRoot` as its toolchain; `call(name, input)` calls a tool
 * and gives its result. */
export async function engineServer(t, projectPath, toolchainRoot) {
  const previous = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
  process.env.GB_STUDIO_TOOLCHAIN_ROOT = toolchainRoot;
  t.after(() => {
    if (previous === undefined) delete process.env.GB_STUDIO_TOOLCHAIN_ROOT;
    else process.env.GB_STUDIO_TOOLCHAIN_ROOT = previous;
  });
  const { server, close } = createGbStudioServer({ projectRoot: projectPath });
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-engine-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  return (name, input = {}) => client.callTool({ name, arguments: input });
}

/** A new C game made with project_create and selected: its folder, `call` (which fails the test on an error),
 * `attempt` (which gives the result as it is) and `write` (a file in the game). */
export async function cStudio(t, name = "Art") {
  const { server, close } = createGbStudioServer();
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-engine-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  const attempt = (tool, input = {}) => client.callTool({ name: tool, arguments: input });
  const call = async (tool, input = {}) => {
    const result = await attempt(tool, input);
    assert.notEqual(result.isError, true, `${tool}: ${result.content[0]?.text}`);
    return result.structuredContent;
  };
  const root = path.join(await temporaryFolder(t, "hermretro-real-c-"), name);
  await call("project_create", { name, template: "c", destinationPath: root, select: true });
  const write = async (file, content) => {
    await mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await writeFile(path.join(root, file), content);
  };
  return { root, call, attempt, write };
}

/** The game's src/main.c: GBDK's headers, `includes`, then `body` once with the display off, then a frame loop. */
export function cMain(includes, body, loop = "") {
  return [
    "#include <gb/gb.h>",
    "#include <gb/cgb.h>",
    "#include <gb/metasprites.h>",
    "#include <stdint.h>",
    ...includes,
    "void main(void) {",
    "    DISPLAY_OFF;",
    `    ${body}`,
    "    SHOW_BKG; SHOW_SPRITES; DISPLAY_ON;",
    `    for (;;) { vsync(); ${loop} }`,
    "}",
    "",
  ].join("\n");
}

/** Builds the game, runs its ROM and gives the screen's pixels. */
export async function shown(studio) {
  const build = await studio.call("rom_build");
  assert.equal(build.success, true, JSON.stringify(build.diagnostics));
  await studio.call("emulator_run", { romPath: build.rom.path });
  return screen(studio);
}
export async function screen(studio) {
  const result = await studio.attempt("emulator_observe", { includeImages: true });
  const image = result.content.find((item) => item.type === "image");
  const png = PNG.sync.read(Buffer.from(image.data, "base64"));
  assert.deepEqual([png.width, png.height], [160, 144]);
  return png;
}

/** A PNG `width` by `height` whose pixel at (x, y) is `color(x, y)`, an [r, g, b, a]. */
export function pngOf(width, height, color) {
  const png = new PNG({ width, height });
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) png.data.set(color(x, y), (y * width + x) * 4);
  }
  return PNG.sync.write(png);
}

/** Replaces `node:fs/promises`'s `name`, in every module that imports it, with `make(original)` until the test ends. */
export function replaceFsPromise(t, name, make) {
  const original = fsPromises[name];
  fsPromises[name] = make(original);
  syncBuiltinESMExports();
  t.after(() => {
    fsPromises[name] = original;
    syncBuiltinESMExports();
  });
}

const recorded = (game) => readFileSync(path.join(game.toolchainRoot, "calls.jsonl"), "utf8");

/** Until the test ends, performance.now counts each command the stand-in starts from now on as taking `ms`, and time
 * passes only then. A timer set meanwhile runs from that clock as of the last call the test saw recorded, never its own
 * command's, and fires once a later call brings the clock to its time: a build's time limit is spent by its commands,
 * never by how fast this machine is. */
export function commandsTake(t, game, ms) {
  const before = recorded(game).split("\n").length;
  const start = performance.now();
  const clock = () => start + (recorded(game).split("\n").length - before) * ms;
  t.mock.method(performance, "now", clock);
  let seen = start;
  const timers = new Set();
  const clear = globalThis.clearTimeout;
  t.mock.method(globalThis, "setTimeout", (callback, delay) => {
    const timer = { at: seen + delay, callback, unref: () => timer, ref: () => timer };
    timers.add(timer);
    return timer;
  });
  t.mock.method(globalThis, "clearTimeout", (timer) => timers.delete(timer) || clear(timer));
  const watcher = watch(path.join(game.toolchainRoot, "calls.jsonl"), (event) => {
    if (event !== "change" || timers.size === 0) return;
    seen = clock();
    for (const timer of timers) {
      if (timer.at > seen) continue;
      timers.delete(timer);
      timer.callback();
    }
  });
  t.after(() => watcher.close());
}

/** A signal that aborts as soon as the stand-in starts compiling `source`. */
export function abortWhenCompiling(t, game, source) {
  const controller = new AbortController();
  const watcher = watch(path.join(game.toolchainRoot, "calls.jsonl"), (event) => {
    if (event !== "change" || !recorded(game).includes(`"${source}"]`)) return;
    controller.abort();
    watcher.close();
  });
  t.after(() => watcher.close());
  return controller.signal;
}
