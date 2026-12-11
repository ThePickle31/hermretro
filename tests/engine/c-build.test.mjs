import assert from "node:assert/strict";
import { mkdir, mkdtemp, readdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { LCC_FOLDER_MAX_BYTES, buildCGame } from "../../engine/src/build/c-build.js";
import { discoverProject } from "../../engine/src/project/project.js";
import {
  DESCRIPTOR,
  abortWhenCompiling,
  assertNoStaging,
  builtFiles,
  cGame,
  commandsTake,
  compiledAndLinked,
  replaceFsPromise,
  sha256,
  standInToolchain,
} from "./c-game-fixture.mjs";

const BASE_LINK = ["-autobank", "-Wb-ext=.rel", "-Wl-m", "-Wl-w", "-Wl-j", "-Wm-yS"];
const CARTRIDGES = [
  [0, ["-Wm-yt0x19"], 0x19, 0x00],
  [8, ["-Wm-yt0x1B", "-Wm-ya1"], 0x1b, 0x02],
  [32, ["-Wm-yt0x1B", "-Wm-ya4"], 0x1b, 0x03],
  [128, ["-Wm-yt0x1B", "-Wm-ya16"], 0x1b, 0x04],
];

for (const [colorMode, colorFlag, flagByte] of [
  ["gbc-only", "-Wm-yC", 0xc0],
  ["gbc", "-Wm-yc", 0x80],
]) {
  for (const [saveKiB, cartridgeFlags, cartridgeType, ramSizeCode] of CARTRIDGES) {
    test(`colorMode ${colorMode} with saveKiB ${saveKiB} compiles and links with exactly the engine's flags`, async (t) => {
      const game = await cGame(t, { "gbdk.json": JSON.stringify({ ...DESCRIPTOR, colorMode, saveKiB }) });
      const { result } = await game.build();
      assert.equal(result.success, true, result.stderr);
      const calls = await game.calls();
      assert.deepEqual(
        calls.map((call) => call.args),
        [
          ["-Isrc", "-Wf-MD", "-c", "-o", "build/obj/src/main.c.o", "src/main.c"],
          [
            ...BASE_LINK,
            colorFlag,
            "-Wm-yoA",
            ...cartridgeFlags,
            "-Wm-ynTEST GAME",
            "-o",
            "build/game.gbc",
            "build/obj/src/main.c.o",
          ],
        ],
      );
      for (const call of calls) {
        assert.equal(path.dirname(call.cwd), path.join(game.root, "build"));
        assert.match(path.basename(call.cwd), /^\.c-build-/);
      }
      assert.deepEqual(result.args, calls[1].args);
      assert.equal(result.command, game.lcc);
      assert.deepEqual(
        [result.rom.colorFlag, result.rom.cartridgeType, result.rom.ramSizeCode],
        [flagByte, cartridgeType, ramSizeCode],
      );
      await assertNoStaging(game.root);
    });
  }
}

test("the header title is the name in upper-case letters, digits and spaces, at most 15; none left means no flag", async (t) => {
  for (const [name, flag] of [
    ["Star Hopper: the Return!", "-Wm-ynSTAR HOPPER THE"],
    ["  ok 2  ", "-Wm-ynOK 2"],
    ["★ ☆", undefined],
    [undefined, undefined],
  ]) {
    const game = await cGame(t, { "gbdk.json": JSON.stringify({ ...DESCRIPTOR, name }) });
    assert.equal((await game.build()).result.success, true);
    const { linked } = compiledAndLinked(await game.calls());
    assert.equal(
      linked.args.find((arg) => arg.startsWith("-Wm-yn")),
      flag,
      `title of ${JSON.stringify(name)}`,
    );
  }
});

test("every .c and .s under src/ is compiled in the order of its path, then linked once in that order", async (t) => {
  const game = await cGame(t, {
    "src/main.c": undefined,
    "src/b.c": "int b;\n",
    "src/a/z.c": "int z;\n",
    "src/a.s": "; a\n",
    "src/a/deep/er.s": "; er\n",
    "src/lib/x.h": "#define X 1\n",
    "src/notes.txt": "not compiled\n",
    "assets/data.c": "not compiled either\n",
  });
  const { result } = await game.build();
  assert.equal(result.success, true, result.stderr);
  const { compiled, linked } = compiledAndLinked(await game.calls());
  const sources = ["src/a.s", "src/a/deep/er.s", "src/a/z.c", "src/b.c"];
  assert.deepEqual(compiled, sources);
  assert.deepEqual(
    linked.args.slice(linked.args.indexOf("build/game.gbc") + 1),
    sources.map((source) => `build/obj/${source}.o`),
  );
});

test("a successful build commits the debug folder with build.json naming the ROM, and the ROM", async (t) => {
  const game = await cGame(t);
  const { result } = await game.build();
  assert.equal(result.success, true);
  const rom = await readFile(path.join(game.root, "build/game.gbc"));
  assert.equal(result.outputPath, path.join(game.root, "build/game.gbc"));
  assert.equal(result.rom.path, result.outputPath);
  assert.equal(result.rom.sha256, sha256(rom));
  const debug = path.join(game.root, "build/game.gbc.debug");
  assert.deepEqual((await readdir(debug)).sort(), ["build.json", "game.map", "game.noi", "game.sym"]);
  assert.deepEqual(JSON.parse(await readFile(path.join(debug, "build.json"), "utf8")), { romSha256: sha256(rom) });
  assert.match(await readFile(path.join(debug, "game.noi"), "utf8"), /^noi\n/);
  assert.deepEqual((await readdir(path.join(game.root, "build"))).sort(), ["game.gbc", "game.gbc.debug", "logs"]);
  assert.equal(result.logPath, path.join(game.root, "build/logs/game.gbc.log"));
  assert.match(await readFile(result.logPath, "utf8"), /^\$ .*lcc -autobank /);
  assert.deepEqual(result.diagnostics, []);
  assert.equal(result.builder, "gbdk");
  assert.equal(result.exitCode, 0);
});

test("a ROM that cannot be replaced leaves the previous ROM and its debug folder byte for byte", async (t) => {
  const game = await cGame(t);
  assert.equal((await game.build()).result.success, true);
  const before = await builtFiles(game.root);
  await writeFile(path.join(game.root, "src/main.c"), "int changed;\n");
  const rom = path.join(game.root, "build/game.gbc");
  replaceFsPromise(t, "rename", (rename) => async (from, to) => {
    if (to === rom) throw Object.assign(new Error("EBUSY: the ROM is held"), { code: "EBUSY" });
    return rename(from, to);
  });
  await assert.rejects(game.build(), /the ROM is held/);
  assert.deepEqual(await builtFiles(game.root), before);
  await assertNoStaging(game.root);
});

test("an outputPath elsewhere in the game gets its own debug folder; one that is not a .gbc in the game is refused", async (t) => {
  const game = await cGame(t);
  const { result } = await game.build({ outputPath: "out/other.gbc" });
  assert.equal(result.success, true);
  assert.equal(result.outputPath, path.join(game.root, "out/other.gbc"));
  assert.deepEqual((await readdir(path.join(game.root, "out/other.gbc.debug"))).sort(), [
    "build.json",
    "game.map",
    "game.noi",
    "game.sym",
  ]);
  await assert.rejects(game.build({ outputPath: "build/game.gb" }), { code: "INVALID_INPUT", message: /\.gbc ROM/ });
  await assert.rejects(game.build({ outputPath: "../outside.gbc" }), /escapes the project root/);
  await assertNoStaging(game.root);
});

test("a compile failure reports every failing file where it fails, links nothing and replaces nothing", async (t) => {
  const game = await cGame(t);
  assert.equal((await game.build()).result.success, true);
  const before = await builtFiles(game.root);
  await writeFile(path.join(game.root, "src/main.c"), "void main(void) {\nFAIL Undefined identifier 'x'\n}\n");
  await mkdir(path.join(game.root, "src/levels"));
  await writeFile(path.join(game.root, "src/levels/one.c"), "FAIL syntax error: token -> '}'\n");
  await writeFile(path.join(game.root, "src/ok.c"), "int ok;\n");
  await writeFile(path.join(game.toolchainRoot, "calls.jsonl"), "");
  const { result } = await game.build();
  assert.equal(result.success, false);
  assert.equal(result.rom, null);
  assert.equal(result.exitCode, 1);
  const { compiled, linked } = compiledAndLinked(await game.calls());
  assert.deepEqual(compiled, ["src/levels/one.c", "src/main.c", "src/ok.c"], "every source is compiled");
  assert.equal(linked, undefined, "nothing is linked");
  const located = result.diagnostics.map(({ code, resourcePath, line }) => ({ code, resourcePath, line }));
  assert.deepEqual(located, [
    { code: "COMPILER_ERROR", resourcePath: "src/levels/one.c", line: 1 },
    { code: "COMPILER_ERROR", resourcePath: "src/main.c", line: 2 },
  ]);
  assert.match(result.diagnostics[0].suggestedAction, /named source file/);
  assert.deepEqual(await builtFiles(game.root), before, "the ROM and its debug folder are kept");
  assert.match(await readFile(result.logPath, "utf8"), /src\/main\.c:2: error 20/);
  await assertNoStaging(game.root);
});

test("a link failure is a failed build that replaces nothing", async (t) => {
  const game = await cGame(t);
  assert.equal((await game.build()).result.success, true);
  const before = await builtFiles(game.root);
  await writeFile(path.join(game.root, "src/main.c"), "LINK_FAIL\n");
  const { result } = await game.build();
  assert.equal(result.success, false);
  assert.match(result.stderr, /Undefined Global '_nope'/);
  assert.deepEqual(
    result.diagnostics.map(({ code, symbol }) => ({ code, symbol })),
    [{ code: "UNDEFINED_SYMBOL", symbol: "_nope" }],
  );
  assert.deepEqual(await builtFiles(game.root), before);
  await assertNoStaging(game.root);
});

for (const [marker, check] of [
  ["BAD_LOGO", /Nintendo logo/],
  ["BAD_HEADER_CHECKSUM", /header checksum/],
  ["BAD_GLOBAL_CHECKSUM", /global checksum/],
  ["BAD_SIZE", /16384 bytes, but its header declares 32768/],
  ["BAD_TYPE", /cartridge type is 0x01, not 0x19/],
  ["BAD_RAM", /RAM size code is 0x05, not 0x00/],
  ["BAD_COLOR", /color flag is 0x00, not 0xC0/],
]) {
  test(`a ROM that fails its cartridge check (${marker}) is a failed build naming the check`, async (t) => {
    const game = await cGame(t);
    assert.equal((await game.build()).result.success, true);
    const before = await builtFiles(game.root);
    await writeFile(path.join(game.root, "src/main.c"), `${marker}\n`);
    const { result } = await game.build();
    assert.equal(result.success, false);
    assert.equal(result.rom, null);
    const [diagnostic] = result.diagnostics;
    assert.equal(diagnostic.code, "CARTRIDGE_CHECK_FAILED");
    assert.match(diagnostic.message, check);
    assert.deepEqual(await builtFiles(game.root), before);
    await assertNoStaging(game.root);
  });
}

test("a cancelled build stops the compiler, reports it and replaces nothing", async (t) => {
  const game = await cGame(t);
  assert.equal((await game.build()).result.success, true);
  const before = await builtFiles(game.root);
  await writeFile(path.join(game.root, "src/main.c"), "SLEEP 30000\n");
  await writeFile(path.join(game.root, "src/second.c"), "int second;\n");
  await writeFile(path.join(game.toolchainRoot, "calls.jsonl"), "");
  const { result } = await game.build({ signal: abortWhenCompiling(t, game, "src/main.c") });
  assert.deepEqual([result.success, result.cancelled, result.exitCode], [false, true, null]);
  assert.equal(
    result.stderr,
    "src/main.c: what its compile printed is left out: the build was cancelled before the files it read were checked.",
    "the running compile was stopped, and nothing it printed is kept",
  );
  assert.equal(result.diagnostics[0].code, "BUILD_CANCELLED");
  assert.match(await readFile(result.logPath, "utf8"), /^exit code: none\nstopped: The build was cancelled\.$/m);
  const calls = await game.calls();
  const { pid } = calls.find((call) => call.args.at(-1) === "src/main.c");
  assert.throws(() => process.kill(pid, 0), { code: "ESRCH" }, "the stopped compiler has exited");
  const { compiled, linked } = compiledAndLinked(calls);
  assert.deepEqual([compiled.includes("src/second.c"), linked], [false, undefined], "nothing runs after the cancel");
  assert.deepEqual(await builtFiles(game.root), before);
  await assertNoStaging(game.root);
});

test("a build cancelled before it starts runs no compiler", async (t) => {
  const game = await cGame(t);
  const { result } = await game.build({ signal: AbortSignal.abort() });
  assert.deepEqual([result.success, result.cancelled, result.exitCode], [false, true, null]);
  assert.deepEqual(await game.calls(), []);
  await assertNoStaging(game.root);
});

test("one time limit covers every command of the build, though each alone would fit in it", async (t) => {
  const game = await cGame(t, { "src/second.c": "int second;\n", "src/third.c": "int third;\n" });
  commandsTake(t, game, 40_000);
  const { result } = await game.build({ timeoutMs: 60_000 });
  assert.deepEqual([result.success, result.exitCode], [false, null]);
  assert.equal(result.diagnostics[0].code, "BUILD_TIMEOUT");
  const { compiled, linked } = compiledAndLinked(await game.calls());
  assert.deepEqual([compiled, linked], [["src/main.c", "src/second.c"], undefined], "no command once time is up");
  assert.match(await readFile(result.logPath, "utf8"), /^exit code: none\nstopped: The compiler exceeded the requested time limit\.$/m);
  await assert.rejects(readFile(path.join(game.root, "build/game.gbc")), { code: "ENOENT" });
  await assertNoStaging(game.root);
});

test("a link that outlasts the time limit is a timeout too", async (t) => {
  const game = await cGame(t, { "src/main.c": "LINK_SLEEP 60000\n" });
  commandsTake(t, game, 59_000);
  const { result } = await game.build({ timeoutMs: 60_000 });
  assert.equal(result.diagnostics[0].code, "BUILD_TIMEOUT");
  assert.ok(compiledAndLinked(await game.calls()).linked, "the link was reached");
  assert.equal(result.exitCode, null);
  assert.match(result.stderr, /The compiler was terminated by SIG/, "the link was the command stopped");
  await assertNoStaging(game.root);
});

test("a toolchain folder longer than lcc can run from is refused before lcc runs", async (t) => {
  const short = await standInToolchain(t);
  const length = Buffer.byteLength(path.dirname(short.lcc));
  const longer = (bytes) => standInToolchain(t, `toolchain-${"x".repeat(LCC_FOLDER_MAX_BYTES - length + bytes - 1)}`);
  const long = await longer(1);
  assert.equal(Buffer.byteLength(path.dirname(long.lcc)), LCC_FOLDER_MAX_BYTES + 1);
  const fits = await longer(0);
  assert.equal(Buffer.byteLength(path.dirname(fits.lcc)), LCC_FOLDER_MAX_BYTES);
  const game = await cGame(t);
  const project = await discoverProject(game.root);
  await assert.rejects(buildCGame(project, { toolchainRoot: long.toolchainRoot }), {
    code: "TOOLCHAIN_PATH_TOO_LONG",
    message: /longer than 115 bytes.*shorter path/,
  });
  assert.deepEqual(await long.calls(), []);
  assert.equal((await buildCGame(project, { toolchainRoot: fits.toolchainRoot })).result.success, true);
});

test("a build folder that links out of the game is refused before anything is staged", async (t) => {
  const game = await cGame(t);
  const outside = await mkdtemp(path.join(tmpdir(), "hermretro-outside-"));
  t.after(() => rm(outside, { recursive: true, force: true }));
  await symlink(outside, path.join(game.root, "build"));
  await assert.rejects(game.build({ outputPath: "out/game.gbc" }), /resolves outside the project root/);
  assert.deepEqual(await readdir(outside), []);
  assert.deepEqual(await game.calls(), []);
});

test("a toolchain without lcc is refused", async (t) => {
  const game = await cGame(t);
  await assert.rejects(game.build({ toolchainRoot: path.join(game.root, "src") }), {
    code: "TOOLCHAIN_UNAVAILABLE",
  });
});

test("rom_build's GB Studio arguments are refused for a C game, and naming its own gbdk.json is not", async (t) => {
  const game = await cGame(t);
  await assert.rejects(game.build({ colorMode: "gbc" }), { code: "INVALID_INPUT", message: /gbdk\.json \(colorMode\)/ });
  await assert.rejects(game.build({ captureDebugArtifacts: true }), {
    code: "INVALID_INPUT",
    message: /always keeps its symbols/,
  });
  await assert.rejects(game.build({ projectPath: "other.gbsproj" }), { code: "INVALID_INPUT" });
  assert.deepEqual(await game.calls(), []);
  assert.equal((await game.build({ projectPath: "gbdk.json" })).result.success, true);
});
