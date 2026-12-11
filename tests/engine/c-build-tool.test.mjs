import assert from "node:assert/strict";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";

import { createGbStudioServer } from "../../engine/src/entry.js";
import { sourcesDigest } from "../../engine/src/build/c-sources.js";
import { DESCRIPTOR, cGame, compiledAndLinked, sha256 } from "./c-game-fixture.mjs";

/** A C game whose project file is `descriptor`, selected on a server whose toolchain is the stand-in's. */
async function studio(t, descriptor = "gbdk.json") {
  const game = await cGame(t, { "gbdk.json": undefined, [descriptor]: JSON.stringify(DESCRIPTOR) });
  const previous = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
  process.env.GB_STUDIO_TOOLCHAIN_ROOT = game.toolchainRoot;
  t.after(() => {
    if (previous === undefined) delete process.env.GB_STUDIO_TOOLCHAIN_ROOT;
    else process.env.GB_STUDIO_TOOLCHAIN_ROOT = previous;
  });
  const { server, close } = createGbStudioServer({ projectRoot: path.join(game.root, descriptor) });
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-engine-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  const build = (input = {}) => client.callTool({ name: "rom_build", arguments: input });
  return { ...game, build };
}

async function stagedDigest(root, descriptor = "gbdk.json") {
  const files = [];
  for (const file of [descriptor, "src/main.c"]) {
    files.push({ path: file, sha256: sha256(await readFile(path.join(root, file))) });
  }
  return sourcesDigest(files);
}

test("rom_build builds the selected C game and puts the digest of its sources in _meta", async (t) => {
  const game = await studio(t);
  const result = await game.build();
  assert.notEqual(result.isError, true, result.content[0].text);
  const built = result.structuredContent;
  assert.deepEqual([built.success, built.builder, built.outputPath], [true, "gbdk", path.join(game.root, "build/game.gbc")]);
  assert.equal(built.rom.sha256, sha256(await readFile(path.join(game.root, "build/game.gbc"))));
  assert.equal(result._meta["hermretro/build-sources"], await stagedDigest(game.root));
  assert.equal(result._meta["hermretro/direct-player"], undefined);
  // No timeoutMs: how long the stand-in's commands take depends on the machine, and a limit here would test that.
  assert.equal((await game.build({ detail: "full" })).structuredContent.success, true);
});

test("a game whose project file is GBDK.JSON builds, its digest naming the file as it is named on disk", async (t) => {
  const game = await studio(t, "GBDK.JSON");
  if (!(await readdir(game.root)).includes("GBDK.JSON")) {
    return t.skip("this filesystem does not keep the case of GBDK.JSON");
  }
  const result = await game.build();
  assert.notEqual(result.isError, true, result.content[0].text);
  assert.equal(result.structuredContent.success, true, JSON.stringify(result.structuredContent.diagnostics));
  assert.equal(result._meta["hermretro/build-sources"], await stagedDigest(game.root, "GBDK.JSON"));
});

test("a failed C build reports no sources digest", async (t) => {
  const game = await studio(t);
  await writeFile(path.join(game.root, "src/main.c"), "FAIL nope\n");
  const result = await game.build();
  assert.equal(result.structuredContent.success, false);
  assert.equal(result._meta?.["hermretro/build-sources"], undefined);
});

test("rom_build refuses a C game's GB Studio arguments with a sentence saying why", async (t) => {
  const game = await studio(t);
  for (const [input, said] of [
    [{ colorMode: "gbc" }, /sets its color mode in gbdk\.json/],
    [{ captureDebugArtifacts: false }, /always keeps its symbols/],
    [{ projectPath: "other/gbdk.json" }, /builds only its selected project/],
  ]) {
    const result = await game.build(input);
    assert.equal(result.isError, true, JSON.stringify(input));
    assert.match(result.content[0].text, said);
  }
  assert.deepEqual(await game.calls(), []);
});

test("a single-file sourcePath build in a C game is the standalone build it always was", async (t) => {
  const game = await studio(t);
  await mkdir(path.join(game.root, "scratch"));
  await writeFile(path.join(game.root, "scratch/probe.c"), "int probe;\n");
  const result = await game.build({ sourcePath: "scratch/probe.c" });
  assert.notEqual(result.isError, true, result.content[0].text);
  const { linked } = compiledAndLinked(await game.calls());
  assert.equal(linked.args.at(-1), path.join(game.root, "scratch/probe.c"));
  assert.equal(linked.args.includes("-autobank"), false);
  assert.equal(result.structuredContent.outputPath, path.join(game.root, "build/probe.gb"));
  assert.equal(result._meta?.["hermretro/build-sources"], undefined);
});
