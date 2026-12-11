import assert from "node:assert/strict";
import { closeSync, constants, openSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { assemblerDirective, dependencyFiles } from "../../engine/src/build/c-dependencies.js";
import {
  assertNoStaging,
  builtFiles,
  cGame,
  compiledAndLinked,
  outsideFile,
  outsidePipe,
  replaceFsPromise,
} from "./c-game-fixture.mjs";

const PROMPTLY_MS = 15_000;
const NO_PIPES = process.platform === "win32" && "Windows has no named pipes that mkfifo makes";

/** `build`, failed if it has not ended within PROMPTLY_MS; `pipe` is then opened for writing, which ends a wait to
 * open it for reading. */
function promptly(build, pipe) {
  let timer;
  const late = new Promise((_, reject) => {
    timer = setTimeout(() => {
      try {
        if (pipe) closeSync(openSync(pipe, constants.O_WRONLY | constants.O_NONBLOCK));
      } finally {
        reject(new Error(`the build did not end within ${PROMPTLY_MS} ms`));
      }
    }, PROMPTLY_MS);
  });
  return Promise.race([build, late]).finally(() => clearTimeout(timer));
}

/** A game built once, then with `files` written over it and built with `options`: the failed result of that build,
 * which ended promptly, and that it kept the first. */
async function rebuilt(t, files, { options, pipe } = {}) {
  const game = await cGame(t);
  assert.equal((await game.build()).result.success, true);
  const before = await builtFiles(game.root);
  for (const [file, text] of Object.entries(files)) {
    await mkdir(path.dirname(path.join(game.root, file)), { recursive: true });
    await writeFile(path.join(game.root, file), text);
  }
  const { result } = await promptly(game.build(options), pipe);
  assert.deepEqual([result.success, result.rom], [false, null]);
  assert.deepEqual(await builtFiles(game.root), before, "the earlier ROM and debug folder are kept");
  await assertNoStaging(game.root);
  return { game, result };
}

/** The refusal of a game's second build, with `files` written over it. */
async function refused(t, files, pipe) {
  const { game, result } = await rebuilt(t, files, { pipe });
  const refusal = result.diagnostics.find((diagnostic) => diagnostic.code === "C_SOURCE_OUTSIDE_GAME");
  assert.ok(refusal, JSON.stringify(result.diagnostics));
  assert.match(refusal.suggestedAction, /Copy the file into src\/ or assets\//);
  return { game, result, refusal };
}

const located = ({ resourcePath, line, file }) => ({ resourcePath, line, file });
const climb = (file) => `../../../../${path.basename(path.dirname(file))}/${path.basename(file)}`;

test("a dependency list is read as GCC writes it: continued lines, escaped spaces, # and $", () => {
  assert.deepEqual(
    dependencyFiles("build/obj/src/main.c.o: src/main.c \\\n /gbdk/include/gb/gb.h \\\n src/my\\ header.h src/\\#1.h src/$$x.h\n"),
    ["src/main.c", "/gbdk/include/gb/gb.h", "src/my header.h", "src/#1.h", "src/$x.h"],
  );
});

test("an assembler statement's .incbin or .include is found in any case, after the labels sdas takes", () => {
  assert.deepEqual(assemblerDirective('\t.INCBIN "a.bin"'), { include: false, operand: '"a.bin"' });
  assert.deepEqual(assemblerDirective('_tiles:: .IncLude "b.inc" ; why'), { include: true, operand: '"b.inc" ; why' });
  assert.deepEqual(assemblerDirective("\t.incbin\t/a.bin/"), { include: false, operand: "/a.bin/" });
  for (const line of ['a: b:: 1$: .include "c.inc"', 'a:.include"c.inc"', ' a.b$c : .include "c.inc"', '_9::\t.include "c.inc"']) {
    assert.deepEqual(assemblerDirective(line), { include: true, operand: line.slice(line.indexOf('"')) }, line);
  }
});

test("data, comments and lines sdas does not take as a statement are never an .incbin or .include", () => {
  for (const line of [
    '; .incbin "/etc/x"',
    ';src/main.c:2: INCBIN(tiles, ".incbin")',
    "\t.includes x",
    "\tld a, #1",
    '\t.ascii "Use .include for data"',
    '_text:: .asciz ".incbin \\"/etc/x\\""',
    '\t.db 1 ; see .incbin "/etc/x"',
    'a .include "c.inc"',
    '9a: .include "c.inc"',
  ]) {
    assert.equal(assemblerDirective(line), undefined, line);
  }
});

test("what a compile reads inside the game and GBDK builds: src/ by any path, assets/, GBDK's headers", async (t) => {
  const game = await cGame(t, {
    "src/main.c": "READ src/levels/../common.h\nREAD src/my header.h\nASM \t.incbin \"assets/tiles.bin\"\n",
    "src/common.h": "\n",
    "src/my header.h": "\n",
    "assets/tiles.bin": "\n",
    "src/answer.s": '\t.include "global.s"\n\t.incbin "assets/tiles.bin"\n\t.include "inc/b.inc"\n; .incbin "/etc/x"\n',
    "src/inc/b.inc": '\t.incbin "assets/tiles.bin"\n',
    "src/audio/song.s": '\t.include "../common.inc"\n\t.incbin "wave.bin"\n\t.incbin "../audio/wave.bin"\n\t.ascii ".incbin /x/"\n',
    "src/common.inc": '\t.incbin "assets/tiles.bin"\n',
    "src/audio/wave.bin": "\n",
  });
  const header = path.join(game.toolchainRoot, ".local/gbdk/include/gb/gb.h");
  await mkdir(path.dirname(header), { recursive: true });
  await writeFile(header, "\n");
  await writeFile(path.join(game.root, "src/main.c"), `READ ${header}\n`, { flag: "a" });
  const { result } = await game.build();
  assert.equal(result.success, true, JSON.stringify(result.diagnostics));
});

test("a C source that reads a file outside the game is refused, naming the source and the file", async (t) => {
  const file = await outsideFile(t, "with space/secret #1.h");
  const { game, refusal } = await refused(t, { "src/main.c": `READ ${file}\n`, "src/z.c": "int z;\n" });
  assert.deepEqual(located(refusal), { resourcePath: "src/main.c", line: undefined, file });
  assert.match(refusal.message, /^src\/main\.c reads .*secret #1\.h, which is outside the game/);
  assert.equal(compiledAndLinked(await game.calls()).compiled.includes("src/z.c"), false, "no compile after it");
});

test("a C source that read a file outside the game is refused even when its compile failed", async (t) => {
  const file = await outsideFile(t);
  const { refusal } = await refused(t, { "src/main.c": `READ ${file}\nFAIL broken\n` });
  assert.deepEqual(located(refusal), { resourcePath: "src/main.c", line: undefined, file });
});

test("a C source whose failed compile wrote no dependency list is refused for the file outside the game its preprocessor alone lists", async (t) => {
  const file = await outsideFile(t);
  const { game, refusal } = await refused(t, { "src/main.c": `QUOTE ${file}\n` });
  assert.deepEqual(located(refusal), { resourcePath: "src/main.c", line: undefined, file });
  const { args, cwd } = (await game.calls()).at(-1);
  assert.deepEqual(args, [
    `-I${path.join(cwd, "src")}`,
    "-Wf-M",
    "-Wf-Wp-MG,-MF,build/preprocessed.d",
    "-c",
    "-o",
    "build/obj/src/main.c.o",
    path.join(cwd, "src/main.c"),
  ]);
});

test("an error a failed compile locates in a file outside the game, as a #line names it, is returned, not refused", async (t) => {
  const file = await outsideFile(t);
  const { result } = await rebuilt(t, { "src/main.c": `NAME ${file}\n` });
  assert.deepEqual(
    result.diagnostics.map(({ code, message }) => [code, message]),
    [["COMPILER_ERROR", `${file}:7: syntax error: token -> ';' ; column 9`]],
  );
});

/** What a failed build returns and logs, as one text. */
const everything = async (result) => `${JSON.stringify(result)}\n${await readFile(result.logPath, "utf8")}`;

test("a failed compile whose reads neither it nor the preprocessor alone listed keeps none of what it printed, only why", async (t) => {
  const { result } = await rebuilt(t, { "src/a.c": "FAIL earlier\n", "src/main.c": "UNLISTED\nSAY secret words\nFAIL broken\n" });
  assert.doesNotMatch(await everything(result), /secret words|broken/);
  assert.deepEqual(result.diagnostics.map(({ code, resourcePath }) => [code, resourcePath]), [
    ["COMPILER_ERROR", "src/a.c"],
    ["COMPILER_ERROR", undefined],
  ]);
  assert.equal(
    result.diagnostics[1].message,
    "src/main.c: error: its compile failed and the files it read could not be listed, so what it printed is left out.",
  );
});

for (const [stop, code, options, text, why] of [
  ["the time limit", "BUILD_TIMEOUT", { timeoutMs: 5_000 }, "SLEEP 60000", "the build's time limit passed"],
  ["the output budget", "BUILD_OUTPUT_LIMIT", {}, `SPAM ${9 * 1024 * 1024}`, "the build's output limit was reached"],
]) {
  test(`a compile stopped by ${stop} keeps none of what it printed, only why, and earlier compiles keep theirs`, async (t) => {
    const files = { "src/a.c": "FAIL earlier\n", "src/main.c": `SAY secret words\n${text}\n` };
    const { result } = await rebuilt(t, files, { options });
    const returned = await everything(result);
    assert.doesNotMatch(returned, /secret words|xxxx/);
    assert.match(returned, /src\/a\.c:1: error 20: earlier/);
    assert.ok(
      result.stderr.includes(`src/main.c: what its compile printed is left out: ${why} before the files it read were checked.`),
      result.stderr,
    );
    assert.deepEqual(result.diagnostics.map((diagnostic) => diagnostic.code), [code, "COMPILER_ERROR"]);
  });
}

for (const [name, text] of [
  ["read and printed", (file) => `READ ${file}\nSAY secret words\nFAIL broken\n`],
  ["quoted in an error", (file) => `QUOTE ${file}\n`],
]) {
  test(`what a compile prints after it ${name} a file outside the game is neither returned nor logged`, async (t) => {
    const file = await outsideFile(t);
    await writeFile(file, "secret words\n");
    const { result } = await refused(t, { "src/a.c": "FAIL earlier\n", "src/main.c": text(file) });
    const returned = JSON.stringify(result);
    assert.match(returned, /src\/a\.c:1: error 20: earlier/, "the earlier compile's output is kept");
    assert.doesNotMatch(returned, /secret words/);
    assert.doesNotMatch(await readFile(result.logPath, "utf8"), /secret words/);
  });
}

test("an .incbin outside the game in the assembly a C source generates is refused, naming the C source", async (t) => {
  const file = await outsideFile(t, "tiles.bin");
  const { refusal } = await refused(t, { "src/main.c": `ASM \t.INCBIN "${file}"\n` });
  assert.deepEqual(located(refusal), { resourcePath: "src/main.c", line: undefined, file });
});

for (const [name, text, line, named] of [
  ["an absolute .incbin", (file) => `\t.module a\n\t.incbin "${file}"\n`, 2, (file) => file],
  ["an absolute .include", (file) => `_a:: .Include "${file}"\n`, 1, (file) => file],
  ["a relative .incbin that climbs out of its folder", (file) => `\t.incbin "${climb(file)}"\n`, 1, climb],
]) {
  test(`${name} in an assembly source is refused with its line`, async (t) => {
    const file = await outsideFile(t);
    const { refusal } = await refused(t, { "src/a.s": text(file) });
    assert.deepEqual(located(refusal), { resourcePath: "src/a.s", line, file: named(file) });
  });
}

for (const [name, outside] of [
  ["a file", "OUTSIDE\n"],
  ["a folder", undefined],
]) {
  test(`a relative operand is refused when ${name} the assembler would open first is outside the copy`, async (t) => {
    const { refusal } = await refused(t, {
      "src/audio/song.s": '\t.module song\n\t.include "../common.inc"\n',
      "src/common.inc": "\n",
      ...(outside === undefined ? { "build/common.inc/x": "\n" } : { "build/common.inc": outside }),
    });
    assert.deepEqual(located(refusal), { resourcePath: "src/audio/song.s", line: 2, file: "../common.inc" });
  });
}

test("an .incbin whose operand is not a path in quotes is refused", async (t) => {
  const { refusal } = await refused(t, { "src/a.s": "\t.incbin /etc/hostname/\n" });
  assert.deepEqual(located(refusal), { resourcePath: "src/a.s", line: 1, file: "/etc/hostname/" });
  assert.match(refusal.message, /not a path in quotes/);
});

test("a file an assembly source includes from the game is checked too, where it names the file", async (t) => {
  const file = await outsideFile(t);
  const { refusal } = await refused(t, {
    "src/a.s": '\t.include "inc/b.inc"\n',
    "src/inc/b.inc": `\t.db 1\n\t.incbin "${file}"\n`,
  });
  assert.deepEqual(located(refusal), { resourcePath: "src/inc/b.inc", line: 2, file });
});

for (const directive of [".incbin", ".include"]) {
  for (const [how, named] of [["an absolute path", (pipe) => pipe], ["a relative path from its folder", climb]]) {
    for (const [when, earlier, own] of [
      ["", {}, ""],
      [" after a compile error", { "src/a.c": "FAIL broken\n" }, ""],
      [" when its own compile failed", {}, "FAIL broken\n"],
    ]) {
      test(`a ${directive} of a named pipe outside the game by ${how} is refused at once${when}`, { skip: NO_PIPES }, async (t) => {
        const pipe = await outsidePipe(t);
        const { result, refusal } = await refused(t, { ...earlier, "src/b.s": `${own}\t${directive} "${named(pipe)}"\n` }, pipe);
        assert.deepEqual(located(refusal), { resourcePath: "src/b.s", line: own ? 2 : 1, file: named(pipe) });
        const failed = result.diagnostics.filter((diagnostic) => diagnostic.code === "COMPILER_ERROR");
        assert.deepEqual(failed.map((diagnostic) => diagnostic.resourcePath), Object.keys(earlier), "what the refused compile printed is not kept");
      });
    }
  }
}

/** Calls `act` as the check of what a compile read starts reading the staged src/a.s. */
function whenChecking(t, act) {
  replaceFsPromise(t, "readFile", (original) => (file, ...rest) => {
    if (String(file).includes(".c-build-") && String(file).endsWith(path.join("src", "a.s"))) act();
    return original(file, ...rest);
  });
}

for (const [stop, code, cancelled, options] of [
  ["A cancel", "BUILD_CANCELLED", true, (t) => {
    const controller = new AbortController();
    whenChecking(t, () => controller.abort());
    return { signal: controller.signal };
  }],
  ["The time limit", "BUILD_TIMEOUT", undefined, (t) => {
    const now = performance.now.bind(performance);
    let late = false;
    t.mock.method(performance, "now", () => now() + (late ? 3_600_000 : 0));
    whenChecking(t, () => {
      late = true;
    });
    return { timeoutMs: 60_000 };
  }],
]) {
  test(`${stop} while what a compile read is checked ends the build before the next file, as a stopped command`, { skip: NO_PIPES }, async (t) => {
    const pipe = await outsidePipe(t);
    const files = { "src/a.s": '\t.include "inc/b.inc"\n', "src/inc/b.inc": `\t.incbin "${pipe}"\n`, "src/z.c": "int z;\n" };
    const { game, result } = await rebuilt(t, files, { options: options(t), pipe });
    assert.deepEqual([result.cancelled, result.exitCode], [cancelled, null]);
    assert.deepEqual(result.diagnostics.map((diagnostic) => diagnostic.code), [code]);
    assert.ok((await readFile(result.logPath, "utf8")).includes(`\nstopped: ${result.diagnostics[0].message}\n`));
    const { compiled, linked } = compiledAndLinked((await game.calls()).slice(2));
    assert.deepEqual([compiled, linked], [["src/a.s"], undefined], "the first build's two calls, then nothing after the stop");
  });
}
