import assert from "node:assert/strict";
import { mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { discoverProject } from "../../engine/src/project/project.js";
import { ProjectSession } from "../../engine/src/project/project-session.js";

const GB_STUDIO = { _resourceType: "project", name: "Studio" };
const C_GAME = { name: "C Game", author: "", colorMode: "gbc-only", saveKiB: 0 };

/** A new folder holding `files` (path to JSON value), removed after the test: its real path. */
async function folderWith(t, files) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-descriptor-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const [file, value] of Object.entries(files)) {
    await mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await writeFile(path.join(root, file), JSON.stringify(value));
  }
  return root;
}

/** What the engine finds from `start`, by both of its ways: discoverProject, and a session's bounded discovery. */
async function bothFind(root, start) {
  const found = await discoverProject(start);
  const session = new ProjectSession({ workspaceRoot: root });
  const bounded = await session.discover(start);
  assert.deepEqual(
    { projectPath: bounded.projectPath, format: bounded.format },
    { projectPath: found.projectPath, format: found.format },
  );
  return { projectPath: path.relative(root, found.projectPath), format: found.format };
}

async function bothRefuse(root, start, code) {
  await assert.rejects(discoverProject(start), { code });
  await assert.rejects(new ProjectSession({ workspaceRoot: root }).discover(start), { code });
}

test("a folder with only a .gbsproj is a GB Studio project", async (t) => {
  const root = await folderWith(t, { "game.gbsproj": GB_STUDIO });
  assert.deepEqual(await bothFind(root, root), { projectPath: "game.gbsproj", format: "distributed" });
});

test("a folder with only gbdk.json is a C game, format c", async (t) => {
  const root = await folderWith(t, { "gbdk.json": C_GAME });
  assert.deepEqual(await bothFind(root, root), { projectPath: "gbdk.json", format: "c" });
  assert.deepEqual(await bothFind(root, path.join(root, "gbdk.json")), { projectPath: "gbdk.json", format: "c" });
  const found = await discoverProject(root);
  assert.deepEqual(found.descriptor, C_GAME);
  assert.equal(found.version, null);
});

test("a folder with both is the GB Studio project", async (t) => {
  const root = await folderWith(t, { "game.gbsproj": GB_STUDIO, "gbdk.json": C_GAME, "src/x.json": {} });
  assert.deepEqual(await bothFind(root, root), { projectPath: "game.gbsproj", format: "distributed" });
  assert.deepEqual(await bothFind(root, path.join(root, "src")), { projectPath: "game.gbsproj", format: "distributed" });
});

test("naming gbdk.json beside a .gbsproj is refused, however it is reached", async (t) => {
  const root = await folderWith(t, { "game.gbsproj": GB_STUDIO, "gbdk.json": C_GAME });
  await bothRefuse(root, path.join(root, "gbdk.json"), "INVALID_INPUT");
  const session = new ProjectSession({});
  await assert.rejects(session.select({ projectPath: path.join(root, "gbdk.json") }), {
    code: "INVALID_INPUT",
    message: /GB Studio project: its \.gbsproj is its project file/,
  });
  assert.equal(session.selectedProject, undefined);
});

test("a folder with neither has no project", async (t) => {
  const root = await folderWith(t, { "notes.json": {} });
  await assert.rejects(new ProjectSession({ workspaceRoot: root }).discover(root), {
    code: "PROJECT_NOT_FOUND",
    message: /\.gbsproj or gbdk\.json/,
  });
});

test("two .gbsproj files are ambiguous, with or without a gbdk.json", async (t) => {
  const root = await folderWith(t, { "a.gbsproj": GB_STUDIO, "b.gbsproj": GB_STUDIO, "gbdk.json": C_GAME });
  await bothRefuse(root, root, "AMBIGUOUS_PROJECT");
});

test("the name is compared in lower case: GBDK.JSON is a C game's project file", async (t) => {
  const root = await folderWith(t, { "GBDK.JSON": C_GAME });
  assert.deepEqual(await bothFind(root, root), { projectPath: "GBDK.JSON", format: "c" });
  assert.deepEqual(await bothFind(root, path.join(root, "GBDK.JSON")), { projectPath: "GBDK.JSON", format: "c" });
});

test("only a top-level gbdk.json counts: one in a subfolder is not the folder's project", async (t) => {
  const root = await folderWith(t, { "notes.json": {}, "inner/gbdk.json": C_GAME });
  await assert.rejects(new ProjectSession({ workspaceRoot: root }).discover(root), { code: "PROJECT_NOT_FOUND" });
  assert.deepEqual(await bothFind(root, path.join(root, "inner")), { projectPath: "inner/gbdk.json", format: "c" });
});

test("a C game is found by walking up from its src/ folder, and from a file in it by discoverProject", async (t) => {
  const root = await folderWith(t, { "gbdk.json": C_GAME, "src/levels/one.json": {} });
  assert.deepEqual(await bothFind(root, path.join(root, "src", "levels")), { projectPath: "gbdk.json", format: "c" });
  const found = await discoverProject(path.join(root, "src", "levels", "one.json"));
  assert.equal(found.projectPath, path.join(root, "gbdk.json"));
});

test("another file named explicitly is not a project file", async (t) => {
  const root = await folderWith(t, { "gbdk.json": C_GAME, "other.json": {} });
  await assert.rejects(new ProjectSession({ workspaceRoot: root }).discover(path.join(root, "other.json")), {
    code: "INVALID_INPUT",
    message: /\.gbsproj or a gbdk\.json/,
  });
  await assert.rejects(new ProjectSession({}).select({ projectPath: path.join(root, "other.json") }), {
    code: "INVALID_INPUT",
  });
});

test("a session configured with a gbdk.json selects that C game and authorizes its folder", async (t) => {
  const root = await folderWith(t, { "gbdk.json": C_GAME });
  const session = new ProjectSession({ projectRoot: path.join(root, "gbdk.json") });
  assert.equal(session.workspaceRoot, root);
  const selected = await session.initialize();
  assert.equal(selected.format, "c");
  assert.equal(selected.projectPath, path.join(root, "gbdk.json"));
});
