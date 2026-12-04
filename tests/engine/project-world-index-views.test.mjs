// engine/src/world/project-world-index.js: everything the world index answers, after it reads the crafted project
// (crafted-project.mjs) and after each kind of change it takes in: an actor edited in place (moved, its prefab cleared, a sprite given), a file no resource reads,
// an actor added, a trigger removed, a scene edited, a plugin edited, a scene folder added and a full rescan. Each answer
// is compared with its expected copy in tests/engine/project-world-index-views/ (expected.mjs). The watcher never fires
// here: each change is reported as a tool reports what it wrote, so every step is the same on every system.
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { readdir, readFile, realpath, rm } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { ProjectWorldIndex } from "../../engine/src/world/project-world-index.js";
import { ACTOR_A, START, actor, craftedProject, event, write } from "./crafted-project.mjs";
import { expectedCopies } from "./expected.mjs";

const matches = expectedCopies(new URL("./project-world-index-views/", import.meta.url));
const KINDS = ["scene", "actor", "trigger", "palette", "asset", "variable"];

/** A watcher that is open and never reports a change. */
const quietWatcher = () => Object.assign(new EventEmitter(), { close() {} });

/** Every file the index observes, by its path from the project's folder. */
async function observedFiles(root) {
  const found = [];
  for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const relative = path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep).join("/");
    if (/^(?:project|assets|plugins)\//.test(relative) || relative.endsWith(".gbsproj")) found.push(relative);
  }
  return found.sort();
}

/** A reference as the line that names it: its owner and event, its relation and its target. The graph test pins each
 * reference whole; this one pins which of them each of the index's maps holds. */
const named = (references) =>
  references.map(
    (item) =>
      `${item.owner.resourcePath ?? item.owner.resourceId}#${item.event?.id ?? ""} ${item.relation} ${item.target.type}:${item.target.id}${item.propertyPath ? ` ${item.propertyPath.join(".")}` : ""}`,
  );
/** A resource a lookup found, as its path and what an edit of it in place changes. */
const brief = (item) => item && { path: item.resourcePath, x: item.x, y: item.y, prefabId: item.prefabId };
/** An asset lookup as its status and the paths of what it matched. */
const found = (lookup) => ({ status: lookup.status, matches: lookup.matches.map((item) => item.resourcePath) });
/** A snapshot with its maps (frozen ones too) as their keys: the resources themselves are in its inventory. */
const keyed = (snapshot) =>
  Object.fromEntries(
    Object.entries(snapshot).map(([key, item]) => [key, typeof item?.keys === "function" ? [...item.keys()] : item]),
  );

/** What the index answers now: its stats first, then every query. The stats leave out the cache hits, which count
 * the queries this function makes. */
async function answers(index, root) {
  const { cacheHits: _, ...stats } = index.stats();
  const snapshot = await index.snapshot();
  const { scenes, actors, triggers, assets, palettes } = snapshot.inventory;
  const identities = [
    ...scenes.map((item) => ({ type: "scene", id: item.id })),
    ...actors.map((item) => ({ type: "actor", id: item.id, sceneId: index.sceneForResource(item.resourcePath)?.id })),
    ...triggers.map((item) => ({ type: "trigger", id: item.id, sceneId: index.sceneForResource(item.resourcePath)?.id })),
    ...assets.map((item) => ({ type: "asset", id: item.id })),
    ...palettes.map((item) => ({ type: "palette", id: item.id })),
    ...[...snapshot.variablesById.keys()].map((id) => ({ type: "variable", id })),
    { type: "script", id: "script-helper" },
    { type: "actorPrefab", id: "prefab-guard" },
  ];
  const files = await observedFiles(root);
  return {
    stats,
    revision: index.revision,
    coverage: index.coverage,
    inspection: index.projectInspection(),
    inventory: index.normalizedInventory(),
    sceneInventory: index.normalizedInventory({ sceneId: START, resourceTypes: ["variable", "diagnostic"] }),
    snapshot: keyed(snapshot),
    settings: index.settings(),
    kinds: Object.fromEntries(KINDS.map((kind) => [kind, index.resourcesByKind(kind).map((item) => item.resourcePath)])),
    scenes: scenes.map((scene) => ({
      scene: index.scene(scene.id)?.resourcePath,
      resources: index.resourcesByScene(scene.id).map((item) => item.resourcePath),
      actors: scene.actors.map((item) => brief(index.actor(scene.id, item.id))),
      triggers: scene.triggers.map((item) => brief(index.trigger(scene.id, item.id))),
    })),
    assets: assets.map((asset) => ({
      byId: found(index.asset({ assetId: asset.id })),
      byPath: found(index.asset({ assetPath: asset.resourcePath })),
      byBoth: found(index.asset({ assetId: asset.id, assetPath: asset.filename })),
      users: named(index.assetUsers(asset.id)),
    })),
    missingAsset: found(index.asset({})),
    variables: [...snapshot.variablesById.keys()].map((id) => index.variable(id)),
    palettes: palettes.map((palette) => index.palette(palette.id)),
    resources: identities.map((identity) => ({
      identity,
      resource: brief(index.resource(identity)),
      incoming: named(index.effectiveReferences(identity)),
      outgoing: named(index.effectiveOutgoingReferences(identity)),
      structural: named(index.structuralReferences(identity)),
    })),
    files: files.map((relative) => {
      const file = index.authoredFile(relative);
      return file && { path: file.relativePath, category: file.category, sha256: file.sha256, json: "json" in file, png: file.pngHeader };
    }),
  };
}

/** The answers as JSON, each top-level entry on its lines: maps as their entries, a file's identity (its inode and
 * times) left out, and the project's temporary folder named <root>. */
async function listed(value, root) {
  const replacer = (key, item) => {
    if (key === "identity" && item && typeof item === "object" && "ino" in item) return undefined;
    if (item instanceof Map) return { entries: [...item] };
    if (typeof item === "bigint") return `${item}n`;
    return item;
  };
  const roots = [...new Set([await realpath(root), root])].sort((a, b) => b.length - a.length);
  let text = `{\n${Object.entries(value)
    .map(([key, item]) => `${JSON.stringify(key)}: ${JSON.stringify(item, replacer)}`)
    .join(",\n")}\n}\n`;
  for (const each of roots) text = text.split(JSON.stringify(each).slice(1, -1)).join("<root>");
  return text;
}

/** A value with every list in one order: a warm update appends what it replaced, so only a list's contents compare. */
const unordered = (value) => {
  if (Array.isArray(value)) return value.map(unordered).sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1));
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, unordered(item)]));
  return value;
};

test("the world index answers as expected after it reads a project and after each kind of change", async (t) => {
  const root = await craftedProject(t);
  const index = new ProjectWorldIndex(path.join(root, "project.gbsproj"), 1, { watcherFactory: quietWatcher });
  t.after(() => index.dispose());
  const step = async (name) => {
    const text = await listed(await answers(index, root), root);
    await matches(name, text);
    const { stats, revision, ...warm } = JSON.parse(text);
    const fresh = new ProjectWorldIndex(path.join(root, "project.gbsproj"), 1, { watcherFactory: quietWatcher });
    try {
      await fresh.ensureFresh();
      const { stats: _, revision: __, ...read } = JSON.parse(await listed(await answers(fresh, root), root));
      assert.deepEqual(unordered(warm), unordered(read), `after ${name} the index answers as an index that reads the project afresh`);
    } finally {
      fresh.dispose();
    }
    return { stats, revision, ...warm };
  };

  await index.ensureFresh();
  await step("1-read");

  const b = "project/scenes/start/actors/b.gbsres";
  const edited = JSON.parse(await readFile(path.join(root, b), "utf8"));
  edited.x = 30;
  edited.prefabId = "";
  edited.spriteSheetId = "581d34d0-9591-4e6e-a609-1d94f203b0cd"; // the starter's player sprite: a reference the update must add
  edited.script = [event("b1", "EVENT_SET_VALUE", { variable: "0" })];
  await write(root, b, edited);
  await index.noteCommittedPaths([b]);
  await step("2-actor-edited");

  await write(root, "project/notes.txt", "a note\n");
  await index.noteCommittedPaths(["project/notes.txt"]);
  await step("3-other-file");

  const added = "project/scenes/start/actors/d.gbsres";
  await write(root, added, actor("00000000-0000-4000-8000-0000000000e5", "d", [event("d1", "EVENT_ACTOR_MOVE_TO", { actorId: ACTOR_A })]));
  await index.noteCommittedPaths([added]);
  await step("4-actor-added");

  await rm(path.join(root, "project/scenes/start/triggers/t.gbsres"));
  await index.noteCommittedPaths(["project/scenes/start/triggers/t.gbsres"]);
  await step("5-trigger-removed");

  const scenePath = "project/scenes/start/scene.gbsres";
  const scene = JSON.parse(await readFile(path.join(root, scenePath), "utf8"));
  scene.width = 4;
  scene.script = [event("s9", "EVENT_SET_VALUE", { variable: "1" })];
  await write(root, scenePath, scene);
  await index.noteCommittedPaths([scenePath]);
  await step("6-scene-edited");

  await write(root, "plugins/example/events/eventReviewed.js", "module.exports = { id: 'EVENT_REVIEWED', v: 2 };\n");
  await index.noteCommittedPaths(["plugins/example/events/eventReviewed.js"]);
  await step("7-plugin-edited");

  const third = JSON.parse(await readFile(path.join(root, "project/scenes/second/scene.gbsres"), "utf8"));
  await write(root, "project/scenes/third/scene.gbsres", { ...third, id: "00000000-0000-4000-8000-000000000003", name: "Third", symbol: "scene_third" });
  await write(root, "project/scenes/third/actors/e.gbsres", actor("00000000-0000-4000-8000-0000000000f6", "e", [], { x: 99 }));
  await index.noteCommittedPaths(["project/scenes/third"]);
  await step("8-scene-folder-added");

  const u = "project/scenes/second/triggers/u.gbsres";
  const trigger = (id) => ({
    _resourceType: "trigger",
    id,
    _index: 0,
    symbol: "trigger_u",
    prefabId: "",
    name: "u",
    x: 2,
    y: 2,
    width: 1,
    height: 1,
    script: [event("u1", "EVENT_SET_VALUE", { variable: "1" })],
    prefabScriptOverrides: {},
  });
  await write(root, u, trigger("00000000-0000-4000-8000-0000000000a8"));
  await index.noteCommittedPaths([u]);
  await step("9-trigger-added");

  // An edit in place that gives the trigger another ID: its scene's edge to it is replaced with its own references.
  await write(root, u, trigger("00000000-0000-4000-8000-0000000000a9"));
  await index.noteCommittedPaths([u]);
  await step("10-trigger-renumbered");

  // An actor whose script moves an actor that does not exist yet, then that actor: the first one's reference resolves.
  const f = "project/scenes/start/actors/f.gbsres";
  await write(root, f, actor("00000000-0000-4000-8000-0000000000f7", "f", [event("f1", "EVENT_ACTOR_MOVE_TO", { actorId: "00000000-0000-4000-8000-0000000000f8" })]));
  await index.noteCommittedPaths([f]);
  await step("11-actor-awaiting-its-target");
  const g = "project/scenes/start/actors/g.gbsres";
  await write(root, g, actor("00000000-0000-4000-8000-0000000000f8", "g", []));
  await index.noteCommittedPaths([g]);
  const warm = await step("12-awaited-actor-added");

  // A full rescan reads every file again (its stats count that) and answers as the changes before it left the index.
  await index.strongRefresh();
  const { stats, ...rescanned } = JSON.parse(await listed(await answers(index, root), root));
  await matches("13-rescanned-stats", `${JSON.stringify(stats, null, 1)}\n`);
  const { stats: _, ...updated } = warm;
  assert.deepEqual(rescanned, updated, "a full rescan answers as the warm updates did");
});
