import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { C_OUTPUT_BUDGET_BYTES } from "../../engine/src/build/c-commands.js";
import { assertNoStaging, builtFiles, cGame, compiledAndLinked } from "./c-game-fixture.mjs";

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
  const { result } = await game.build({ timeoutMs: 10_000 });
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
