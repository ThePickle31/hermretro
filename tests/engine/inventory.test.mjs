// engine/src/project/inventory.js: a project's inventory is the same from both its builders, project.js's
// inventoryProject, which reads the project's files, and the world index's, which reads them from its census, on
// projects that reach every check the inventory makes (and a legacy project, whose resources are in its descriptor).
import assert from "node:assert/strict";
import { cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { inventoryProject } from "../../engine/src/project/project.js";
import { ProjectWorldIndex } from "../../engine/src/world/project-world-index.js";

const EXAMPLES = fileURLToPath(new URL("../../engine/examples/", import.meta.url));
const json = (value) => JSON.parse(JSON.stringify(value));
async function copy(t, name) {
  const folder = await mkdtemp(path.join(tmpdir(), "inv-"));
  t.after(() => rm(folder, { recursive: true, force: true }));
  await cp(path.join(EXAMPLES, name), folder, { recursive: true });
  return folder;
}
async function edit(file, change) {
  await writeFile(file, JSON.stringify(change(JSON.parse(await readFile(file, "utf8"))), null, 2));
}
// The first scene of a distributed project.
async function scene(root) {
  for (const e of await readdir(path.join(root, "project"), { recursive: true, withFileTypes: true }))
    if (e.name === "scene.gbsres") return path.join(e.parentPath, e.name);
}
const FIXTURES = {
  starter: async () => {},
  "dogfood-signal-lost": async () => {},
  "everything wrong": async (root) => {
    const sceneFile = await scene(root);
    await edit(sceneFile, (s) => ({
      ...s,
      backgroundId: "missing-bg",
      collisions: "not base64 !!",
      width: 4,
      height: 4,
    }));
    const actors = path.join(path.dirname(sceneFile), "actors");
    await mkdir(actors, { recursive: true });
    await writeFile(
      path.join(actors, "a.gbsres"),
      JSON.stringify({
        _resourceType: "actor",
        id: "a1",
        name: "A",
        x: 9,
        y: 9,
        spriteSheetId: "nope",
        symbol: "actor_dup",
      }),
    );
    await writeFile(
      path.join(actors, "b.gbsres"),
      JSON.stringify({ _resourceType: "actor", id: "a2", name: "B", x: 1, y: 1, symbol: "actor_dup" }),
    );
    const triggers = path.join(path.dirname(sceneFile), "triggers");
    await mkdir(triggers, { recursive: true });
    await writeFile(
      path.join(triggers, "t.gbsres"),
      JSON.stringify({ _resourceType: "trigger", id: "t1", name: "T", x: 3, y: 3, width: 5, height: 5 }),
    );
    await mkdir(path.join(root, "project", "palettes"), { recursive: true });
    await writeFile(
      path.join(root, "project", "palettes", "p.gbsres"),
      JSON.stringify({ _resourceType: "palette", id: "p1", name: "P", colors: ["#000000", "#ffffff", "#888888"] }),
    );
    await edit(path.join(root, "project", "settings.gbsres"), (s) => ({
      ...s,
      startX: 99,
      startY: 99,
      defaultPlayerSprites: {},
    }));
    await edit(path.join(root, "project.gbsproj"), (d) => {
      const { _version, ...rest } = d;
      return rest;
    });
    await writeFile(path.join(root, "assets", "orphan.png.gbsres"), "{}");
  },
  "a collision map larger than its scene": async (root) => {
    // A valid run of 0x11 tiles in a 4 by 4 scene: one more value than it holds.
    await edit(await scene(root), (current) => ({ ...current, width: 4, height: 4, collisions: "0011+" }));
  },
  "a missing start scene": async (root) => {
    await edit(path.join(root, "project", "settings.gbsres"), (s) => ({ ...s, startSceneId: "gone" }));
    await edit(path.join(root, "project.gbsproj"), (d) => ({ ...d, _version: "3.0.0" }));
  },
  legacy: async (root) => {
    await rm(path.join(root, "project"), { recursive: true, force: true });
    await writeFile(
      path.join(root, "project.gbsproj"),
      JSON.stringify({
        name: "Legacy",
        author: "me",
        _version: "2.0.0",
        settings: { startSceneId: "s1", startX: 1, startY: 1 },
        customEvents: [
          { id: "c1", name: "Custom", symbol: "script_dup" },
          { id: "c2", name: "Other", symbol: "script_dup" },
        ],
        scenes: [
          {
            id: "s1",
            name: "One",
            width: 2,
            height: 2,
            backgroundId: "x",
            actors: [{ id: "a", name: "A", x: 5, y: 0 }],
            triggers: [{ id: "t", x: 0, y: 0, width: 3, height: 1 }],
          },
          "skip",
        ],
        palettes: [{ id: "p", name: "P" }, 7],
      }),
    );
  },
};
for (const [name, mutate] of Object.entries(FIXTURES)) {
  test(`${name}: both builders give the same inventory`, async (t) => {
    const root = await copy(t, name === "dogfood-signal-lost" ? name : "starter");
    await mutate(root);
    const project = path.join(root, "project.gbsproj");
    const direct = json(await inventoryProject(project));
    const index = new ProjectWorldIndex(project, 1, {});
    t.after(() => index.dispose());
    await index.ensureFresh();
    assert.deepEqual(json(await index.legacyInventory()), direct);
  });
}

test("the projects that reach every check do reach them", async (t) => {
  const codes = new Set();
  for (const name of ["everything wrong", "a collision map larger than its scene", "a missing start scene", "legacy"]) {
    const root = await copy(t, "starter");
    await FIXTURES[name](root);
    for (const { code } of (await inventoryProject(path.join(root, "project.gbsproj"))).diagnostics) codes.add(code);
  }
  for (const code of [
    "INVALID_PALETTE_SIZE",
    "ASSET_FILE_MISSING",
    "BACKGROUND_NOT_FOUND",
    "INVALID_COLLISION_MAP",
    "COLLISION_MAP_TOO_LARGE",
    "SPRITE_NOT_FOUND",
    "ACTOR_OUT_OF_BOUNDS",
    "TRIGGER_OUT_OF_BOUNDS",
    "START_POSITION_OUT_OF_BOUNDS",
    "PLAYER_SPRITE_NOT_FOUND",
    "START_SCENE_NOT_FOUND",
    "VERSION_MISSING",
    "UNEXPECTED_PROJECT_VERSION",
    "DUPLICATE_SYMBOL",
  ])
    assert.ok(codes.has(code), `a fixture reaches ${code}`);
});

test("a legacy project's scripts are its descriptor's custom events, under the descriptor's path", async (t) => {
  const root = await copy(t, "starter");
  await FIXTURES.legacy(root);
  const { scripts } = await inventoryProject(path.join(root, "project.gbsproj"));
  assert.deepEqual(scripts, [
    { id: "c1", name: "Custom", symbol: "script_dup", resourcePath: "project.gbsproj" },
    { id: "c2", name: "Other", symbol: "script_dup", resourcePath: "project.gbsproj" },
  ]);
});
