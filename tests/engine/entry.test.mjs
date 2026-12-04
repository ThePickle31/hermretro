// engine/src/entry.js: the server the agent's tool calls reach, driven in this process over an in-memory MCP
// connection. Its tools are exactly the pinned contract (engine/contract/tools.json, which the plugin and Hermes rely
// on), and arguments a tool does not take are refused as a tool error, with the server still answering.
import assert from "node:assert/strict";
import { readFile, realpath } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";

import { createGbStudioServer } from "../../engine/src/entry.js";
import { copyStarter } from "./support.mjs";

const CONTRACT = JSON.parse(await readFile(new URL("../../engine/contract/tools.json", import.meta.url), "utf8"));
const FIELDS = ["title", "description", "inputSchema", "outputSchema", "annotations", "execution"];

async function connected(t) {
  const { server, close } = createGbStudioServer();
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-engine-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  return client;
}

test("the server names itself and lists exactly the pinned tools, field by field", async (t) => {
  const client = await connected(t);
  const { name, title } = client.getServerVersion();
  assert.deepEqual({ name, title }, CONTRACT.initialize.serverInfo);
  const { tools } = await client.listTools();
  assert.deepEqual(
    tools.map((tool) => tool.name),
    CONTRACT.tools.map((tool) => tool.name),
    "the same tools in the same order (FIX: python tools/engine/reconcile_schemas.py engine/contract/tools.json)",
  );
  const pinned = new Map(CONTRACT.tools.map((tool) => [tool.name, tool]));
  for (const tool of tools) {
    for (const field of FIELDS) {
      assert.deepEqual(tool[field], pinned.get(tool.name)[field], `${tool.name}'s ${field} is the pinned one`);
    }
  }
});

test("arguments a tool does not take are a tool error, and the server goes on answering", async (t) => {
  const client = await connected(t);
  const refused = await client.callTool({ name: "project_inventory", arguments: { projectPath: 42 } });
  assert.equal(refused.isError, true);
  assert.match(refused.content[0].text, /Invalid arguments for tool project_inventory/);
  const { tools } = await client.listTools();
  assert.equal(tools.length, CONTRACT.tools.length);
});

test("tool strings keep the pre-Zod-4 UTF-16 length boundaries", async (t) => {
  const client = await connected(t);
  const scene = await client.callTool({
    name: "scene_create",
    arguments: { name: "😀".repeat(101) },
  });
  assert.equal(scene.isError, true);
  assert.match(scene.content[0].text, /Invalid arguments for tool scene_create/);
  assert.match(scene.content[0].text, /name/);

  const dialogue = await client.callTool({
    name: "dialogue_update",
    arguments: { sceneId: "scene", text: "😀".repeat(5_001) },
  });
  assert.equal(dialogue.isError, true);
  assert.match(dialogue.content[0].text, /Invalid arguments for tool dialogue_update/);
  assert.match(dialogue.content[0].text, /text/);
});

test("settings reject an own __proto__ sprite-map key before Zod can discard it", async (t) => {
  const client = await connected(t);
  const sprites = JSON.parse('{"__proto__":"sprite"}');
  const refused = await client.callTool({
    name: "settings_update",
    arguments: { settings: { defaultPlayerSprites: sprites } },
  });
  assert.equal(refused.isError, true);
  assert.match(refused.content[0].text, /Invalid arguments for tool settings_update/);
  assert.match(refused.content[0].text, /defaultPlayerSprites/);

  const ordinary = await client.callTool({
    name: "settings_update",
    arguments: { settings: { defaultPlayerSprites: { TOPDOWN: "sprite" } } },
  });
  assert.equal(ordinary.isError, true);
  assert.doesNotMatch(ordinary.content[0].text, /Invalid arguments/);
  assert.match(ordinary.content[0].text, /PROJECT_SELECTION_REQUIRED/);
  assert.equal(Object.prototype.polluted, undefined);
});

test("setup puts the specific preflight refusal in the tool text and keeps the plan", async (t) => {
  const setupRoot = await realpath(path.dirname(await copyStarter(t)));
  const previous = process.env.GB_STUDIO_SETUP_ROOT;
  t.after(() => {
    if (previous === undefined) delete process.env.GB_STUDIO_SETUP_ROOT;
    else process.env.GB_STUDIO_SETUP_ROOT = previous;
  });
  process.env.GB_STUDIO_SETUP_ROOT = setupRoot;

  const client = await connected(t);
  const result = await client.callTool({ name: "toolchain_prepare", arguments: { components: ["build"] } });
  assert.equal(result.structuredContent.stage, "blocked");
  const { rootIssue } = result.structuredContent.plan;
  assert.match(rootIssue, /Refusing a nonempty unowned dependency root/);
  assert.equal(result.structuredContent.message, rootIssue);
  assert.equal(result.content[0].text, rootIssue);
});
