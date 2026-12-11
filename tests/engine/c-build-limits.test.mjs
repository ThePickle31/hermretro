import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { C_OUTPUT_BUDGET_BYTES } from "../../engine/src/build/c-commands.js";
import {
  abortWhenCompiling,
  assertNoStaging,
  builtFiles,
  cGame,
  commandsTake,
  compiledAndLinked,
} from "./c-game-fixture.mjs";

const MiB = 1024 * 1024;
const codes = (result) => result.diagnostics.map(({ code, resourcePath }) => ({ code, resourcePath }));

test("the output of every command counts against one budget: the build stops once it is spent", async (t) => {
  const files = { "src/a.c": "FAIL broken here\n" };
  for (const name of ["b", "c", "d", "e", "f", "g"]) files[`src/${name}.c`] = `SPAM ${2 * MiB}\n`;
  const game = await cGame(t, files);
  const { result } = await game.build();
  assert.deepEqual([result.success, result.outputTruncated, result.rom], [false, true, null]);
  const { compiled, linked } = compiledAndLinked(await game.calls());
  assert.deepEqual(compiled, ["src/a.c", "src/b.c", "src/c.c", "src/d.c", "src/e.c"], "no compile once it is spent");
  assert.equal(linked, undefined);
  assert.ok(Buffer.byteLength(result.stdout + result.stderr) <= C_OUTPUT_BUDGET_BYTES + 1024);
  assert.ok((await readFile(result.logPath)).length <= C_OUTPUT_BUDGET_BYTES + 4096);
  assert.deepEqual(codes(result).slice(0, 2), [
    { code: "BUILD_OUTPUT_LIMIT", resourcePath: undefined },
    { code: "COMPILER_ERROR", resourcePath: "src/a.c" },
  ]);
  assert.match(result.diagnostics[0].message, /counted across every command/);
  await assertNoStaging(game.root);
});

test("a build stopped by the budget alone reports no exit code, and its log says why it stopped", async (t) => {
  const game = await cGame(t, { "src/b.c": `SPAM ${9 * MiB}\n` });
  const { result } = await game.build();
  assert.deepEqual([result.success, result.outputTruncated, result.exitCode], [false, true, null]);
  assert.match(await readFile(result.logPath, "utf8"), /^exit code: none\nstopped: The compilers' output passed/m);
});

test("a compile error and a later command that overflows the budget are both reported", async (t) => {
  const game = await cGame(t, { "src/a.c": "FAIL broken here\n", "src/b.c": `SPAM ${9 * MiB}\n`, "src/c.c": "int c;\n" });
  const { result } = await game.build();
  assert.deepEqual([result.success, result.outputTruncated, result.cancelled], [false, true, undefined]);
  assert.deepEqual(codes(result).slice(0, 2), [
    { code: "BUILD_OUTPUT_LIMIT", resourcePath: undefined },
    { code: "COMPILER_ERROR", resourcePath: "src/a.c" },
  ]);
  assert.equal(compiledAndLinked(await game.calls()).compiled.includes("src/c.c"), false);
});

test("a compile error and a later compile that uses up the time are both reported", async (t) => {
  const game = await cGame(t, { "src/a.c": "FAIL broken here\n", "src/b.c": "SLEEP 60000\n", "src/c.c": "int c;\n" });
  commandsTake(t, game, 59_000);
  const { result } = await game.build({ timeoutMs: 60_000 });
  assert.deepEqual([result.success, result.outputTruncated, result.cancelled], [false, undefined, undefined]);
  assert.deepEqual(codes(result), [
    { code: "BUILD_TIMEOUT", resourcePath: undefined },
    { code: "COMPILER_ERROR", resourcePath: "src/a.c" },
  ]);
  assert.equal(result.exitCode, 1, "the compile error's exit code");
  const { compiled, linked } = compiledAndLinked(await game.calls());
  assert.deepEqual([compiled.includes("src/c.c"), linked], [false, undefined]);
  await assertNoStaging(game.root);
});

test("a deadline that passes after the link, during the cartridge check, fails the build and replaces nothing", async (t) => {
  const game = await cGame(t);
  assert.equal((await game.build()).result.success, true);
  const before = await builtFiles(game.root);
  const build = path.join(game.root, "build");
  const linked = () =>
    readdirSync(build)
      .filter((name) => name.startsWith(".c-build-"))
      .some((name) => existsSync(path.join(build, name, "build", "game.gbc")));
  const now = performance.now.bind(performance);
  t.mock.method(performance, "now", () => now() + (linked() ? 3_600_000 : 0));
  const { result } = await game.build({ timeoutMs: 60_000 });
  t.mock.restoreAll();
  assert.deepEqual([result.success, result.rom], [false, null]);
  assert.deepEqual(codes(result), [{ code: "BUILD_TIMEOUT", resourcePath: undefined }]);
  assert.ok(compiledAndLinked(await game.calls()).linked);
  assert.deepEqual(await builtFiles(game.root), before);
  await assertNoStaging(game.root);
});

const SEVENTEEN = Array.from({ length: 17 }, (_, index) => `e${String(index).padStart(2, "0")}`);

async function outsideFile(t) {
  const folder = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-outside-")));
  t.after(() => rm(folder, { recursive: true, force: true }));
  await writeFile(path.join(folder, "secret.h"), "\n");
  return path.join(folder, "secret.h");
}

for (const [stop, code, last, run] of [
  ["a file read from outside the game", "C_SOURCE_OUTSIDE_GAME", async (t) => `READ ${await outsideFile(t)}\n`],
  ["the time limit", "BUILD_TIMEOUT", () => "int z;\n", (t, game) => {
    commandsTake(t, game, Math.ceil(60_000 / 18));
    return { timeoutMs: 60_000 };
  }],
  ["a cancel", "BUILD_CANCELLED", () => "SLEEP 30000\n", (t, game) => ({ signal: abortWhenCompiling(t, game, "src/z.c") })],
  ["the output budget", "BUILD_OUTPUT_LIMIT", () => `SPAM ${9 * MiB}\n`],
]) {
  test(`${stop} after more compile errors than are listed comes first, and the build log says it`, async (t) => {
    const files = Object.fromEntries(SEVENTEEN.map((name) => [`src/${name}.c`, `FAIL broken ${name}\n`]));
    const game = await cGame(t, { ...files, "src/z.c": await last(t) });
    const { result } = await game.build(run?.(t, game));
    assert.equal(result.success, false);
    assert.equal(result.diagnosticsTruncated, true);
    assert.equal(result.diagnostics[0].code, code, JSON.stringify(result.diagnostics[0]));
    assert.ok(result.diagnostics.slice(1).every((diagnostic) => diagnostic.code === "COMPILER_ERROR"));
    const log = await readFile(result.logPath, "utf8");
    assert.ok(log.includes(`\nstopped: ${result.diagnostics[0].message}\n`), log.slice(0, 400));
  });
}

test("a failed cartridge check after more error lines than are listed comes first, and the build log says it", async (t) => {
  const said = SEVENTEEN.map((name) => `SAY src/main.c:1: error 20: ${name}`).join("\n");
  const game = await cGame(t, { "src/main.c": `${said}\nBAD_LOGO\n` });
  const { result } = await game.build();
  assert.deepEqual([result.success, result.diagnosticsTruncated, result.exitCode], [false, true, 0]);
  assert.equal(result.diagnostics[0].code, "CARTRIDGE_CHECK_FAILED");
  assert.match(await readFile(result.logPath, "utf8"), /^exit code: 0\nstopped: The built ROM failed its cartridge check/m);
});
