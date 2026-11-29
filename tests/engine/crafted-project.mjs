// A project made for the engine's tests to reach every kind of authored resource and event the world index and its
// script graph read: the starter with three variables, reusable scripts, a prefab, two scenes, three actors and a
// trigger; a copy of an example; a project's files as the world index holds them; and a reviewed plugin event.
import { createHash } from "node:crypto";
import { cp, mkdir, mkdtemp, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { CUSTOM_EVENT_RESOLUTION_PROFILE, ReviewedEventRegistry } from "../../engine/src/world/custom-event-dependencies.js";

const EXAMPLES = fileURLToPath(new URL("../../engine/examples/", import.meta.url));

/** A copy of an example in a new temporary folder, removed after the test: its folder. */
export async function copyExample(t, name) {
  const folder = await mkdtemp(path.join(tmpdir(), "hermretro-graph-test-"));
  t.after(() => rm(folder, { recursive: true, force: true }));
  await cp(path.join(EXAMPLES, name), folder, { recursive: true });
  return folder;
}

/** Every file of the project as the world index holds it: its size, digest and, for a resource, its JSON. */
export async function filesByPath(root) {
  const files = new Map();
  for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const full = path.join(entry.parentPath, entry.name);
    const bytes = await readFile(full);
    const relative = path.relative(root, full).split(path.sep).join("/");
    const json = /\.(?:gbsres|gbsproj)$/.test(relative) ? JSON.parse(bytes.toString("utf8")) : undefined;
    files.set(relative, {
      relativePath: relative,
      identity: { size: BigInt((await stat(full)).size) },
      sha256: createHash("sha256").update(bytes).digest("hex"),
      ...(json ? { json } : {}),
    });
  }
  return new Map([...files].sort(([a], [b]) => a.localeCompare(b)));
}

export const write = async (root, relative, value) => {
  await mkdir(path.dirname(path.join(root, relative)), { recursive: true });
  await writeFile(path.join(root, relative), typeof value === "string" ? value : `${JSON.stringify(value, null, 2)}\n`);
};
export const event = (id, command, args = {}, children) => ({ id, command, args, ...(children === undefined ? {} : { children }) });

export const START = "12f07015-0a42-504a-8d39-3f689e13ad3a";
export const SECOND = "00000000-0000-4000-8000-000000000002";
export const ACTOR_A = "00000000-0000-4000-8000-0000000000a1";
export const ACTOR_B = "00000000-0000-4000-8000-0000000000b2";
export const ACTOR_C = "00000000-0000-4000-8000-0000000000c3";
export const TRIGGER = "00000000-0000-4000-8000-0000000000d4";

export function actor(id, name, script, extra = {}) {
  return {
    _resourceType: "actor",
    id,
    _index: 0,
    symbol: `actor_${name}`,
    prefabId: "",
    name,
    coordinateType: "tiles",
    x: 2,
    y: 2,
    frame: 0,
    animate: false,
    spriteSheetId: "",
    paletteId: "",
    direction: "down",
    moveSpeed: 1,
    animSpeed: 15,
    isPinned: false,
    persistent: false,
    collisionGroup: "",
    collisionExtraFlags: [],
    prefabScriptOverrides: {},
    script,
    startScript: [],
    updateScript: [],
    hit1Script: [],
    hit2Script: [],
    hit3Script: [],
    ...extra,
  };
}

/** The starter with three variables, reusable scripts, a prefab, two scenes, three actors and a trigger whose scripts
 * hold every kind of event the graph reads, each well formed and not. */
export async function craftedProject(t) {
  const root = await copyExample(t, "starter");
  await write(root, "project/variables.gbsres", {
    _resourceType: "variables",
    variables: ["0", "1", "2"].map((id) => ({ id, name: `Variable ${id}`, symbol: `var_${id}` })),
    constants: [],
  });
  const scene = JSON.parse(await readFile(path.join(root, "project/scenes/start/scene.gbsres"), "utf8"));
  scene.script = [
    event("s1", "EVENT_IF", { variable: "0" }, { true: [event("s2", "EVENT_IF", { variable: "1" }, { true: [event("s3", "EVENT_INC_VALUE", { variable: "2" })] })] }),
  ];
  await write(root, "project/scenes/start/scene.gbsres", scene);
  await write(root, "project/scenes/second/scene.gbsres", {
    ...scene,
    id: SECOND,
    name: "Second",
    symbol: "scene_second",
    type: "PLATFORM",
    paletteIds: ["default-bg-1", "default-bg-1"],
    spritePaletteIds: [],
    playerSpriteSheetId: "sprite-second-player",
    script: [event("x1", "EVENT_TEXT", { text: "Arrived." })],
  });
  await write(root, "project/scripts/helper.gbsres", {
    _resourceType: "script",
    id: "script-helper",
    name: "Helper",
    variables: { V0: { id: "V0", passByReference: true }, V1: { id: "V1", passByReference: false } },
    actors: { 0: { id: "0" } },
    script: [
      event("h1", "EVENT_SET_VALUE", { variable: "V0", value: { type: "variable", value: "V1" } }),
      event("h2", "EVENT_INC_VALUE", { variable: "V1" }),
      event("h3", "EVENT_ACTOR_MOVE_TO", { actorId: "0" }),
      event("h4", "EVENT_SET_VALUE", { variable: "L1" }),
    ],
  });
  await write(root, "project/scripts/loop.gbsres", {
    _resourceType: "script",
    id: "script-loop",
    script: [event("l1", "EVENT_CALL_CUSTOM_EVENT", { customEventId: "script-loop" })],
  });
  await write(root, "project/customEvents/broken.gbsres", { _resourceType: "customEvent", id: "script-broken", script: "none" });
  await write(root, "project/prefabs/actors/guard.gbsres", {
    _resourceType: "actorPrefab",
    id: "prefab-guard",
    spriteSheetId: "sprite-guard",
    paletteId: "palette-guard",
    script: [event("p1", "EVENT_SET_VALUE", { variable: "1" })],
    startScript: [event("p2", "EVENT_TEXT", { text: ["Halt.", 5, "Who goes there?"] })],
  });
  await write(
    root,
    "project/scenes/start/actors/a.gbsres",
    actor(ACTOR_A, "a", [
      event("a1", "EVENT_IF", { variable: "0", condition: { type: "variable", value: "1" } }, {
        true: [event("a2", "EVENT_INC_VALUE", { variable: "L0" })],
        false: [5, { command: "EVENT_TEXT" }],
        else: "not a branch",
      }),
      event("a3", "EVENT_SET_VALUE", { variable: "2", value: { type: "variable", value: "0" } }),
      event("a4", "EVENT_DEC_VALUE", { variable: { type: "variable", value: "1" } }),
      event("a5", "EVENT_VARIABLE_SET", { variable: { type: "number", value: 3 } }),
      event("a6", "EVENT_ENGINE_FIELD_STORE", {}),
      event("a7", "EVENT_ENGINE_FIELD_STORE", { engineFieldKey: "fieldA", value: "0" }),
      event("a8", "EVENT_ENGINE_FIELD_STORE", { engineFieldKey: "fieldOther", value: "1" }),
      event("a9", "EVENT_SWITCH_SCENE", {}),
      event("a10", "EVENT_SWITCH_SCENE", { sceneId: SECOND, x: 3, y: { type: "number", value: 4 } }),
      event("a11", "EVENT_ACTOR_GET_POSITION", { actorId: "$self$", vectorX: "0", variableY: "1" }),
      event("a12", "EVENT_RESET_VARIABLES"),
      event("a13", "EVENT_CALL_CUSTOM_EVENT", { customEventId: "script-helper", "$variable[V0]$": "0", "$variable[V1]$": "1", "$actor[0]$": "$self$" }),
      event("a14", "EVENT_CALL_CUSTOM_EVENT", {}),
      event("a15", "EVENT_CALL_CUSTOM_EVENT", { customEventId: "script-missing" }),
      event("a16", "EVENT_CALL_CUSTOM_EVENT", { customEventId: "script-loop" }),
      event("a17", "EVENT_CALL_CUSTOM_EVENT", { customEventId: "script-broken" }),
      event("a18", "EVENT_CALL_CUSTOM_EVENT", { customEventId: "script-helper", $variable: { type: "variable", value: "2" }, "$actor[0]$": { value: ACTOR_B } }),
      event("a19", "EVENT_CALL_CUSTOM_EVENT", { customEventId: "script-helper" }, { true: [event("a20", "EVENT_INC_VALUE", { variable: "0" })] }),
      event("a21", "EVENT_TEXT", { text: ["Hello", "there"] }),
      event("a22", "EVENT_TEXT", { text: 5 }),
      event("a23", "EVENT_CUSTOM_THING", { variable: "0", vectorX: "1", other: "2" }),
      event("a24", "EVENT_TEXT", { __comment: true, text: "unseen" }),
      event("a25", "EVENT_ACTOR_MOVE_TO", { actorId: ACTOR_B, otherActorId: "player", targetActorId: "" }),
      event("a26", "EVENT_ACTOR_SET_SPRITE", { actorId: "$self$", spriteSheetId: "sprite-x", playerSpriteSheetId: "sprite-y" }),
      event("a27", "EVENT_TEXT", { text: "children" }, []),
      event("a28", "EVENT_SET_VALUE", { variable: "V3" }),
      event("a29", "EVENT_SET_VALUE", { variable: 5 }),
      event("a30", "EVENT_ACTOR_MOVE_TO", { actorId: "0" }),
      event("a31", "EVENT_REVIEWED", { variable: "0", sceneId: SECOND }, { true: [event("a32", "EVENT_INC_VALUE", { variable: "1" })] }),
      event("a33", "EVENT_REVIEWED", { variable: "0", sceneId: SECOND, extra: 1 }),
      event("a34", "EVENT_REVIEWED", { variable: "99", sceneId: "scene-missing" }),
      event("a35", "EVENT_IF", { variable: "0", note: SECOND }),
    ]),
  );
  await write(root, "project/scenes/start/actors/b.gbsres", actor(ACTOR_B, "b", [], {
    prefabId: "prefab-guard",
    prefabScriptOverrides: { p1: { args: { variable: "2" } }, p9: "ignored" },
  }));
  await write(root, "project/scenes/second/actors/c.gbsres", actor(ACTOR_C, "c", [event("c1", "EVENT_ACTOR_MOVE_TO", { actorId: ACTOR_A })], {
    prefabId: "prefab-missing",
    spriteSheetId: "sprite-c",
    paletteId: "palette-c",
  }));
  await write(root, "project/scenes/start/triggers/t.gbsres", {
    _resourceType: "trigger",
    id: TRIGGER,
    _index: 0,
    symbol: "trigger_t",
    prefabId: "",
    name: "t",
    x: 1,
    y: 1,
    width: 1,
    height: 1,
    script: [event("t1", "EVENT_SWITCH_SCENE", { sceneId: SECOND, x: 1, y: 2 })],
    leaveScript: [event("t2", "EVENT_SET_VALUE", { variable: "0", value: { type: "variable", value: "L2" } })],
    prefabScriptOverrides: {},
  });
  await write(root, "plugins/example/engine/engine.json", { fields: [{ key: "fieldA", sceneType: "TOPDOWN" }, { key: "fieldOther", sceneType: "SHMUP" }] });
  await write(root, "plugins/example/events/eventReviewed.js", "module.exports = { id: 'EVENT_REVIEWED' };\n");
  return root;
}

/** A reviewed contract for the crafted plugin's EVENT_REVIEWED: a variable written, a scene shown, a native local of
 * actor A, the actor itself and its true branch. */
export async function reviewedRegistry(root) {
  const handler = "plugins/example/events/eventReviewed.js";
  const bytes = await readFile(path.join(root, handler));
  return new ReviewedEventRegistry([
    {
      id: "example.reviewed",
      version: 1,
      resolutionProfile: CUSTOM_EVENT_RESOLUTION_PROFILE,
      command: "EVENT_REVIEWED",
      handler: { path: handler, bytes: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex") },
      dependencies: [],
      fields: [
        { key: "variable", type: "variable" },
        { key: "sceneId", type: "scene" },
        { key: "true", type: "events" },
      ],
      // A call naming a scene the project lacks also names a native local of an actor it lacks: one review resolves
      // and one does not.
      extract: (input) => ({
        status: "complete",
        effects: [
          { kind: "variable", id: input.variable, access: "write" },
          { kind: "resource", type: "scene", id: input.sceneId, relation: "shows-scene" },
          { kind: "resource", type: "variable", id: "L0", ownerId: input.sceneId === SECOND ? ACTOR_A : "nobody", sceneId: START, relation: "native-local" },
          { kind: "resource", type: "actor", id: "$self$", relation: "acts-on" },
        ],
        childBranches: ["true"],
      }),
    },
  ]);
}
