import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, rename, rm, symlink, truncate, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { C_SOURCE_LIMITS, sourcesDigest } from "../../engine/src/build/c-sources.js";
import {
  DESCRIPTOR,
  MAIN,
  assertNoStaging,
  cGame,
  compiledAndLinked,
  replaceFsPromise,
  sha256,
} from "./c-game-fixture.mjs";

/** The digest of `files` (path in the game to its bytes), computed here by the library's own formula. */
function expectedDigest(files) {
  const lines = Object.entries(files)
    .map(([file, bytes]) => [Buffer.from(file), `${file}\0${sha256(bytes)}\0`])
    .sort(([left], [right]) => Buffer.compare(left, right))
    .map(([, line]) => line);
  return sha256(`hermretro\0export-sources\0v1\0${lines.join("")}`);
}

test("the sources digest has the library's fixed value (backend/library/freshness.py digest_from)", () => {
  const files = [
    { path: "src/é.c", sha256: sha256("int e;") },
    { path: "gbdk.json", sha256: sha256("{}") },
    { path: "src/a/z.c", sha256: sha256("int z;") },
    { path: "assets/tiles.bin", sha256: sha256(Buffer.from([0, 1])) },
    { path: "src/a.s", sha256: sha256("; a") },
  ];
  assert.equal(sourcesDigest(files), "e9717eb1afbbc696a58ebaf09a567e17b222f3f58e23c9de6826d1c74998f6dc");
  assert.equal(sourcesDigest([...files].reverse()), sourcesDigest(files), "in the order of each path's UTF-8 bytes");
  const named = files.map((file) => (file.path === "gbdk.json" ? { ...file, path: "GBDK.JSON" } : file));
  assert.equal(sourcesDigest(named), "1552b2182a6373e1744a7c4eb457d8254aa3618c86672067f18b17fefc566fae", "its real name");
});

test("a build stages gbdk.json, src/ and assets/ alone, skipping hidden names, __pycache__, .bak and .new", async (t) => {
  const staged = {
    "gbdk.json": JSON.stringify(DESCRIPTOR),
    "src/main.c": MAIN,
    "src/lib/util.h": "#define U 1\n",
    "assets/tiles.bin": "\u0000\u0001",
    "assets/music/song.txt": "do re mi\n",
  };
  const game = await cGame(t, {
    ...staged,
    "src/.hidden.c": "FAIL hidden\n",
    "src/.git/x.c": "FAIL hidden folder\n",
    "src/__pycache__/x.c": "FAIL python cache\n",
    "src/old.c.bak": "FAIL bak\n",
    "src/new.c.new": "FAIL new\n",
    "assets/.DS_Store": "x",
    "scratch/probe.c": "FAIL scratch\n",
    "README.md": "# Test\n",
    "game.json": "{}",
  });
  const { result, sourcesDigest: digest } = await game.build();
  assert.equal(result.success, true, result.stderr);
  assert.deepEqual(compiledAndLinked(await game.calls()).compiled, ["src/main.c"]);
  assert.equal(digest, expectedDigest(staged));
  await assertNoStaging(game.root);
});

test("a source that includes a file outside what is staged does not find it", async (t) => {
  const game = await cGame(t, { "scratch/data.h": "#define DATA 1\n", "src/main.c": "#include \"../scratch/data.h\"\n" });
  const { result } = await game.build();
  assert.equal(result.success, true);
  const [compile] = await game.calls();
  await assert.rejects(readFile(path.join(compile.cwd, "scratch/data.h")), { code: "ENOENT" });
});

test("a link anywhere in what a build reads is refused, naming it", async (t) => {
  for (const [link, target, named] of [
    ["src/linked.c", "src/main.c", "src/linked.c"],
    ["assets/folder", "src", "assets/folder"],
  ]) {
    const game = await cGame(t);
    await mkdir(path.join(game.root, path.dirname(link)), { recursive: true });
    await symlink(path.join(game.root, target), path.join(game.root, link));
    await assert.rejects(game.build(), {
      code: "INVALID_C_SOURCES",
      message: new RegExp(`^${named} is a link`),
      resourcePath: named,
    });
    assert.deepEqual(await game.calls(), []);
    await assertNoStaging(game.root);
  }
  const game = await cGame(t);
  await symlink(path.join(game.root, "elsewhere"), path.join(game.root, "assets"));
  await assert.rejects(game.build(), { code: "INVALID_C_SOURCES", message: /^assets is a link/ });
});

test("a special file is refused, naming it", { skip: process.platform === "win32" }, async (t) => {
  const game = await cGame(t);
  execFileSync("mkfifo", [path.join(game.root, "src", "pipe.c")]);
  await assert.rejects(game.build(), {
    code: "INVALID_C_SOURCES",
    message: /^src\/pipe\.c is not a regular file or folder/,
  });
  await assertNoStaging(game.root);
});

test("more files than a build reads is refused", async (t) => {
  const game = await cGame(t);
  await mkdir(path.join(game.root, "assets", "many"), { recursive: true });
  for (let index = 0; index < C_SOURCE_LIMITS.files - 2; index += 1) {
    await writeFile(path.join(game.root, "assets", "many", `${index}.bin`), "");
  }
  assert.equal((await game.build()).result.success, true, "gbdk.json, src/main.c and the rest: exactly the limit");
  await writeFile(path.join(game.root, "assets", "one-more.bin"), "");
  await assert.rejects(game.build(), { code: "INVALID_C_SOURCES", message: /at most 5000 files/ });
  await assertNoStaging(game.root);
});

test("a file larger than a build's limit for one file is refused", async (t) => {
  const game = await cGame(t, { "assets/huge.bin": "" });
  await truncate(path.join(game.root, "assets/huge.bin"), C_SOURCE_LIMITS.fileBytes + 1);
  await assert.rejects(game.build(), {
    code: "INVALID_C_SOURCES",
    message: /^assets\/huge\.bin is larger than 20971520 bytes/,
  });
  await assertNoStaging(game.root);
});

test("more bytes in all than a build's limit is refused", async (t) => {
  const game = await cGame(t, { "assets/a.bin": "", "assets/b.bin": "", "assets/c.bin": "" });
  for (const name of ["a", "b", "c"]) await truncate(path.join(game.root, `assets/${name}.bin`), C_SOURCE_LIMITS.fileBytes);
  await assert.rejects(game.build(), { code: "INVALID_C_SOURCES", message: /more than 52428800 bytes/ });
  await assertNoStaging(game.root);
});

test("the limit in all counts the bytes copied: a file that grows after the scan counts at its copied size", async (t) => {
  const game = await cGame(t, { "assets/a.bin": "", "assets/b.bin": "", "assets/c.bin": "" });
  for (const name of ["a", "c"]) await truncate(path.join(game.root, `assets/${name}.bin`), C_SOURCE_LIMITS.fileBytes);
  let grown = false;
  replaceFsPromise(t, "mkdir", (mkdir) => async (folder, options) => {
    if (!grown && folder.includes(`${path.sep}.c-build-`)) {
      grown = true;
      await truncate(path.join(game.root, "assets/b.bin"), C_SOURCE_LIMITS.fileBytes);
    }
    return mkdir(folder, options);
  });
  await assert.rejects(game.build(), { code: "INVALID_C_SOURCES", message: /more than 52428800 bytes/ });
  assert.equal(grown, true);
  await assertNoStaging(game.root);
});

test("a game with no .c or .s under src/ is refused", async (t) => {
  const game = await cGame(t, { "src/main.c": undefined, "src/only.h": "#define X\n" });
  await assert.rejects(game.build(), { code: "INVALID_C_SOURCES", message: /at least one \.c or \.s file/ });
  await assertNoStaging(game.root);
});

for (const [name, act] of [
  ["removed", (file) => rm(file)],
  ["renamed GBDK.JSON", (file) => rename(file, path.join(path.dirname(file), "GBDK.JSON"))],
]) {
  test(`a gbdk.json ${name} after the game was selected is a project not found, unless the disk still opens it`, async (t) => {
    const game = await cGame(t);
    const descriptor = path.join(game.root, "gbdk.json");
    await act(descriptor);
    if (existsSync(descriptor)) {
      assert.equal((await game.build()).result.success, true, "a disk that ignores letter case opens it");
    } else {
      await assert.rejects(game.build(), {
        code: "PROJECT_NOT_FOUND",
        message: `The selected project does not exist: ${descriptor}`,
        resourcePath: descriptor,
      });
      assert.deepEqual(await game.calls(), []);
    }
    await assertNoStaging(game.root);
  });
}

for (const [name, text, message] of [
  ["not JSON", "{ name: ", /gbdk\.json is not valid JSON/],
  ["an array", "[]", /must hold a JSON object/],
  ["colorMode dmg", JSON.stringify({ colorMode: "dmg" }), /colorMode must be one of "gbc-only", "gbc"/],
  ["colorMode null", JSON.stringify({ colorMode: null }), /colorMode must be one of "gbc-only", "gbc"/],
  ["saveKiB 16", JSON.stringify({ saveKiB: 16 }), /saveKiB must be one of 0, 8, 32, 128/],
  ["saveKiB as text", JSON.stringify({ saveKiB: "8" }), /saveKiB must be one of 0, 8, 32, 128/],
]) {
  test(`a gbdk.json with ${name} is refused, naming the key and what it allows`, async (t) => {
    const game = await cGame(t);
    await writeFile(path.join(game.root, "gbdk.json"), text);
    await assert.rejects(game.build(), { code: "INVALID_C_SETTINGS", message, resourcePath: "gbdk.json" });
    assert.deepEqual(await game.calls(), []);
    await assertNoStaging(game.root);
  });
}

test("gbdk.json's unknown keys are ignored and missing settings take their defaults", async (t) => {
  const game = await cGame(t, { "gbdk.json": JSON.stringify({ name: "Plain", extra: { anything: true } }) });
  const { result } = await game.build();
  assert.equal(result.success, true);
  assert.deepEqual([result.rom.colorFlag, result.rom.cartridgeType, result.rom.ramSizeCode], [0xc0, 0x19, 0x00]);
});

test("the build reads the staged gbdk.json and reports the digest of what it staged, not of a later edit", async (t) => {
  const game = await cGame(t);
  const main = path.join(game.root, "src/main.c");
  const text = `EDIT ${main}\nEDIT ${path.join(game.root, "gbdk.json")}\nint main;\n`;
  await writeFile(main, text);
  const { result, sourcesDigest: digest } = await game.build();
  assert.equal(result.success, true);
  assert.equal(digest, expectedDigest({ "gbdk.json": JSON.stringify(DESCRIPTOR), "src/main.c": text }));
  assert.match(await readFile(main, "utf8"), /edited while building/);
  assert.notEqual(
    digest,
    expectedDigest({
      "gbdk.json": await readFile(path.join(game.root, "gbdk.json")),
      "src/main.c": await readFile(main),
    }),
  );
});
