import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";

import { createGbStudioServer } from "../../engine/src/entry.js";
import { copyStarter } from "./support.mjs";

const SOURCE = "assets/sprites/workshop_player.png";
const METADATA = `${SOURCE}.gbsres`;
const LEGACY_NAME = `${"😀".repeat(100)}x`;
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");

async function connected(t, project) {
  const { server, close } = createGbStudioServer({ projectRoot: project });
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-native-sprite-upgrade-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  return client;
}

async function successful(client, name, arguments_) {
  const result = await client.callTool({ name, arguments: arguments_ });
  assert.notEqual(result.isError, true, result.content[0]?.text);
  return result.structuredContent;
}

function nativeImport(assetPath, sourcePath, metadataPath, sourceBytes, metadataBytes, revision) {
  return {
    assetPath,
    kind: "sprite",
    sourcePath,
    name: path.basename(assetPath, ".png"),
    sprite: {
      profile: "native_metadata",
      metadataPath,
      sourceSha256: digest(sourceBytes),
      metadataSha256: digest(metadataBytes),
    },
    expectedRevision: revision,
  };
}

test("project-indexed 2.0.58 native sprite names remain reusable without widening unindexed input", async (t) => {
  const project = await realpath(await copyStarter(t));
  const root = path.dirname(project);
  const sourceBytes = await readFile(path.join(root, SOURCE));
  const metadata = JSON.parse(await readFile(path.join(root, METADATA), "utf8"));
  metadata.states[0].name = LEGACY_NAME;
  const metadataBytes = Buffer.from(`${JSON.stringify(metadata, null, 2)}\n`);
  await writeFile(path.join(root, METADATA), metadataBytes);

  await mkdir(path.join(root, "imports"), { recursive: true });
  await cp(path.join(root, SOURCE), path.join(root, "imports/source.png"));
  await writeFile(path.join(root, "imports/source.json"), metadataBytes);

  const client = await connected(t, project);
  let revision = (await successful(client, "project_refresh", { mode: "strong" })).revision;
  const imported = await successful(
    client,
    "asset_import",
    nativeImport(
      "assets/sprites/reused.png",
      SOURCE,
      METADATA,
      sourceBytes,
      metadataBytes,
      revision,
    ),
  );
  revision = imported.revision;
  const output = JSON.parse(await readFile(path.join(root, "assets/sprites/reused.png.gbsres"), "utf8"));
  assert.equal(output.name, "reused");
  assert.equal(output.states[0].name, LEGACY_NAME);

  const refused = await client.callTool({
    name: "asset_import",
    arguments: nativeImport(
      "assets/sprites/refused.png",
      "imports/source.png",
      "imports/source.json",
      sourceBytes,
      metadataBytes,
      revision,
    ),
  });
  assert.equal(refused.isError, true);
  assert.equal(refused.structuredContent?.code, "INVALID_NATIVE_SPRITE_METADATA");
  assert.match(refused.structuredContent?.error ?? "", /UTF-16 code units/);
});
