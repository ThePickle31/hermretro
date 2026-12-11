import assert from "node:assert/strict";
import { cp, mkdtemp, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";

import { createGbStudioServer } from "../../engine/src/entry.js";
import { projectFiles } from "./support.mjs";

const EXAMPLES = fileURLToPath(new URL("../../engine/examples/", import.meta.url));
const TEMPLATE = path.join(EXAMPLES, "c");
const HELLO_ROM = path.join(EXAMPLES, "hello-color", "hello-color.gbc");

async function temporaryFolder(t) {
  const folder = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-c-game-")));
  t.after(() => rm(folder, { recursive: true, force: true }));
  return folder;
}

async function connected(t, options) {
  const { server, close } = createGbStudioServer(options);
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-engine-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  const call = async (name, input = {}) => {
    const result = await client.callTool({ name, arguments: input });
    assert.notEqual(result.isError, true, `${name}: ${result.content[0]?.text}`);
    return result.structuredContent;
  };
  return { client, call };
}

/** A copy of the bundled C template, selected on a new server. */
async function selectedCGame(t) {
  const root = await temporaryFolder(t);
  await cp(TEMPLATE, root, { recursive: true });
  return { root, ...(await connected(t, { projectRoot: path.join(root, "gbdk.json") })) };
}

test("project_create with template c makes the C game with its name and author, and selects it", async (t) => {
  const parent = await temporaryFolder(t);
  const before = await projectFiles(path.join(TEMPLATE, "gbdk.json"));
  const { call } = await connected(t);
  const destination = path.join(parent, "Star Hopper");
  const created = await call("project_create", {
    name: "  Star Hopper ",
    author: "Ada",
    template: "c",
    destinationPath: destination,
    select: true,
  });
  assert.equal(created.format, "c");
  assert.equal(created.projectPath, path.join(destination, "gbdk.json"));
  assert.deepEqual([...(await projectFiles(created.projectPath)).keys()], ["gbdk.json", path.join("src", "main.c")]);
  assert.deepEqual(created.descriptor, { name: "Star Hopper", author: "Ada", colorMode: "gbc-only", saveKiB: 0 });
  const status = await call("session_status");
  assert.deepEqual([status.selected, status.format, status.projectPath], [true, "c", created.projectPath]);
  assert.deepEqual(await projectFiles(path.join(TEMPLATE, "gbdk.json")), before, "the bundled template is unchanged");
  const copied = await projectFiles(created.projectPath);
  assert.equal(copied.get(path.join("src", "main.c")), before.get(path.join("src", "main.c")));
});

test("a created C game is selectable later, and project_create_blank still makes a GB Studio game", async (t) => {
  const parent = await temporaryFolder(t);
  const { call } = await connected(t, { workspaceRoot: parent });
  await call("project_create", { name: "Later", template: "c", destinationPath: "later" });
  assert.equal((await call("session_status")).selected, false);
  const selected = await call("project_select", { projectPath: "later" });
  assert.deepEqual([selected.format, path.basename(selected.projectPath)], ["c", "gbdk.json"]);
  assert.equal(selected.descriptor.author, "");
  const blank = await call("project_create_blank", { name: "Blank", destinationPath: "blank" });
  assert.equal(path.extname(blank.projectPath), ".gbsproj");
});

test("the template guards hold for the c template: no destination inside it, no selection without allowStarter", async (t) => {
  const { client, call } = await connected(t);
  const inside = await client.callTool({
    name: "project_create",
    arguments: { name: "Inside", template: "c", destinationPath: path.join(TEMPLATE, "inside") },
  });
  assert.equal(inside.isError, true);
  assert.match(inside.content[0].text, /must not be inside a bundled template/);
  const refused = await client.callTool({ name: "project_select", arguments: { projectPath: TEMPLATE } });
  assert.equal(refused.structuredContent?.code, "STARTER_SELECTION_REQUIRES_OPT_IN", refused.content[0].text);
  assert.equal((await call("project_select", { projectPath: TEMPLATE, allowStarter: true })).format, "c");
});

test("a new game is pointed at the C template, and GB Studio's creators at a user who asks for GB Studio", async (t) => {
  const { client } = await connected(t);
  const { tools } = await client.listTools();
  const described = Object.fromEntries(tools.map((tool) => [tool.name, tool.description]));
  const create = described.project_create;
  assert.ok(create.indexOf("c, a game written in C") < create.indexOf("starter, a GB Studio game"), create);
  assert.match(create, /the template for a new game; or starter, a GB Studio game, when the user asks for GB Studio/);
  assert.match(described.project_create_blank, /GB Studio project, for a user who asks for GB Studio.*template c/s);
  assert.match(client.getInstructions(), /^Use project_create with template c for a new game, a game written in C;/);
});

test("an unknown template is refused", async (t) => {
  const parent = await temporaryFolder(t);
  const { client } = await connected(t);
  const refused = await client.callTool({
    name: "project_create",
    arguments: { name: "X", template: "gbdk", destinationPath: path.join(parent, "x") },
  });
  assert.equal(refused.isError, true);
  assert.match(refused.content[0].text, /Invalid arguments for tool project_create/);
});

// One tool of each way a GB Studio tool reaches the project: a read, a mutation, a transaction, an artifact.
const GB_STUDIO_CALLS = [
  ["project_inspect", {}],
  ["project_inventory", {}],
  ["project_refresh", { mode: "strong" }],
  ["scene_inspect", { sceneId: "scene" }],
  ["script_inspect", { sceneId: "scene" }],
  ["variable_inspect", {}],
  ["tilemap_inspect", {}],
  ["scene_create", { name: "Room" }],
  ["settings_update", { settings: { defaultPlayerSprites: { TOPDOWN: "sprite" } } }],
  ["palette_create", { name: "P", colors: ["#000000", "#555555", "#aaaaaa", "#ffffff"] }],
  ["tilemap_compile", { recipePath: "project/tilemaps/a.room.json", expectedRevision: "0".repeat(64) }],
  ["web_build", {}],
  ["web_preview", {}],
];

test("every way to GB Studio data refuses a C game with C_GAME, and no project index is built", async (t) => {
  const { root, client, call } = await selectedCGame(t);
  const before = await projectFiles(path.join(root, "gbdk.json"));
  for (const [name, input] of GB_STUDIO_CALLS) {
    const result = await client.callTool({ name, arguments: input });
    assert.equal(result.isError, true, `${name} is refused`);
    assert.equal(result.structuredContent?.code, "C_GAME", `${name}: ${result.content[0]?.text}`);
    assert.match(result.content[0].text, /written in C.*no GB Studio data.*src\/.*graphics_to_c.*rom_build/s);
  }
  assert.equal((await call("session_status", { includeIndexStats: true })).indexStats, null);
  assert.deepEqual(await projectFiles(path.join(root, "gbdk.json")), before, "nothing was written");
});

test("the tools that need no GB Studio data work with a C game selected", async (t) => {
  const { root, call } = await selectedCGame(t);
  await cp(HELLO_ROM, path.join(root, "hello.gbc"));
  const status = await call("session_status");
  assert.deepEqual([status.format, status.projectRoot], ["c", root]);
  assert.equal((await call("project_discover")).format, "c");
  assert.equal((await call("project_discover", { projectPath: "src" })).projectPath, path.join(root, "gbdk.json"));
  assert.equal((await call("project_select", { projectPath: "gbdk.json" })).format, "c");
  assert.equal((await call("rom_inspect", { romPath: "hello.gbc" })).valid, true);
  assert.equal((await call("emulator_close")).closed, true);
  assert.equal((await call("emulator_recording", { action: "access_diagnostic" })).readOnly, true);
  assert.equal((await call("device_capture", { action: "status" })).active, false);
  assert.equal((await call("session_status", { includeIndexStats: true })).indexStats, null);
});
