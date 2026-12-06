import path from "node:path";
import { SCRIPT_KEYS, MAXIMUM_EVENT_DEPTH, DEFERRED_SCRIPT_EVENTS } from "./native-script-events.js";
import { supplementalResources } from "../world/world-script-graph.js";
import { isObject } from "../shared/values.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { catalogShown, compiledBranches, eventCatalog } from "./event-definitions.js";
import { scriptTiming } from "./script-timing-warnings.js";
import { textOverflow } from "./text-overflow.js";

const EVENT_LIST_LIMIT = 40;
const EVENT_UNCATEGORIZED = "Uncategorized";
const EVENT_FIELD_TYPES = {
  value:
    'A typed ScriptValue object, never a bare number or string: {"type":"number","value":3}, {"type":"variable","value":"<variable id>"}, {"type":"direction","value":"up"}, {"type":"expression","value":"$00$ + 1"}, or an operator such as {"type":"add","valueA":{...},"valueB":{...}} (eq, ne, lt, lte, gt, gte, and, or, not, add, sub, mul, div, mod, min, max, rnd). A condition is true for any value but 0.',
  constvalue: 'A constant ScriptValue: {"type":"number","value":3}.',
  union: 'A {"type":<one of types>,"value":...} object.',
  variable:
    'A variable id string: a global variable\'s id ("0", "12"; variable_inspect lists them), "L0"… for the actor\'s or trigger\'s locals, "T0"/"T1" for temporaries, "V0"…"V9" for a custom script\'s parameters.',
  actor: 'An actor id, "player", or "$self$" (the actor whose script runs).',
  number: "A plain number.",
  checkbox: "true or false.",
  select: "One of options.",
  togglebuttons: "One of options; with multiple:true an array of them (e.g. [0, 2]), never a single value.",
  units: "One of options: the units of this event's coordinate, distance or time args.",
  textarea:
    "A string. A field with multiple:true also takes an array of strings, one per text box. $00$ prints global variable 0 and $12$ variable 12; $L0$ a local, $T0$ a temporary, $V0$ a custom script's parameter. GB Studio drops one leading zero, so $1$ and $01$ both print variable 1 but $0$ prints the script's default variable (local L0, or V0 in a custom script), not global 0.",
  text: "A string.",
  direction:
    'A plain string: "up", "down", "left" or "right" ("" keeps the current direction); with multiple:true an array of them.',
  scene: "A scene id (project_inventory).",
  sprite: "A sprite asset id (project_inventory).",
  avatar:
    'An avatar asset id (project_inventory, type avatar: a 16 × 16 image under assets/avatars, not a sprite), or "" for none.',
  music: "A music asset id.",
  soundEffect: '"beep", "crash", "tone", or a sound asset id.',
  input: 'An array of buttons: "a", "b", "start", "select", "up", "down", "left", "right".',
  collisionMask:
    'A collision group from options ("player", "1", "2", "3"): one string such as "3", or with multiple:true an array such as ["1"].',
  dataTable:
    '{"variables":[<variable id per column>],"rows":[{"label":"","values":[{"type":"number","value":0}, …one per column]}]}: the index variable picks a row (from 0) and each column\'s value goes into that column\'s variable.',
  palette: "A palette id (palette_inspect).",
  engineField: "An engine field key (engine_field_inspect).",
  customEvent: "A custom script id (project_inventory's scripts).",
};
const EVENT_NOTES = {
  EVENT_SWITCH_SCENE: "Create it with script_transition, which checks the destination scene and landing tile.",
};
function eventCategories(entry) {
  return entry.groups.length > 0 ? entry.groups : [EVENT_UNCATEGORIZED];
}
function eventSummaryLine(entry) {
  const summary = entry.summary ?? entry.name;
  const sentence = /^.*?[.!?](?=\s|$)/.exec(summary)?.[0] ?? summary;
  return sentence.length > 140 ? `${sentence.slice(0, 139)}…` : sentence;
}
function eventListing(id, entry) {
  return {
    event: id,
    name: entry.name,
    summary: eventSummaryLine(entry),
    ...(entry.deprecated ? { deprecated: true, ...(entry.replacement ? { replacement: entry.replacement } : {}) } : {}),
    ...(entry.unavailable ? { unavailable: true } : {}),
  };
}
function searchWords(text) {
  return text
    .toLowerCase()
    .split(/[^a-z0-9$]+/)
    .filter(Boolean);
}
function eventSearchWords(id, entry) {
  return searchWords(
    [id, entry.name, entry.summary ?? "", ...eventCategories(entry), ...entry.fields.map((field) => field.key)].join(
      " ",
    ),
  );
}
function compactEvent(id, entry) {
  const field = ({ description, when, whenAny, sceneTypes, ...kept }) => kept;
  return {
    event: id,
    name: entry.name,
    ...(entry.deprecated
      ? {
          deprecated: true,
          ...(entry.replacement ? { replacement: entry.replacement } : {}),
          migration: entry.migration,
        }
      : {}),
    ...(entry.unavailable ? { unavailable: entry.unavailable } : {}),
    ...(entry.requires ? { requires: entry.requires } : {}),
    fields: entry.fields.map(field),
    ...(entry.branches ? { branches: entry.branches.map((branch) => branch.key) } : {}),
    example: entry.example,
  };
}
const SIMILAR_EVENT_LIMIT = 12;
function eventWords(id) {
  return id
    .toLowerCase()
    .replace(/^event_/, "")
    .split("_")
    .filter((word) => word.length > 1);
}
// An asked word inside an event's word (WA in WAIT), or an event's word of three letters or more inside an asked one.
function wordContains(asked, word) {
  return word.includes(asked) || (word.length > 2 && asked.includes(word));
}
// The events closest to the unknown names: those sharing the most whole words first, then those with the most of
// the other words inside one of theirs or the reverse (MOVE and MOVEMENT, WAIT and AWAIT), then in the catalog's order.
function similarEvents(unknown, ids) {
  const asked = [...new Set(unknown.flatMap(eventWords))];
  return ids
    .map((id) => {
      const words = eventWords(id);
      const other = asked.filter((word) => !words.includes(word));
      return {
        id,
        shared: asked.length - other.length,
        close: other.filter((word) => words.some((candidate) => wordContains(word, candidate))).length,
      };
    })
    .filter((match) => match.shared + match.close > 0)
    .sort((first, second) => second.shared - first.shared || second.close - first.close)
    .slice(0, SIMILAR_EVENT_LIMIT)
    .map((match) => match.id);
}
export function describeEvents(input) {
  const { gbStudioVersion, events } = eventCatalog();
  if (input.events !== undefined) {
    if (
      input.query !== undefined ||
      input.category !== undefined ||
      input.includeDeprecated !== undefined ||
      input.cursor !== undefined
    ) {
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "Give events to describe them, or query/category/includeDeprecated/cursor to list; not both.",
      );
    }
    const unknown = input.events.filter((id) => !Object.hasOwn(events, id.toUpperCase()));
    if (unknown.length > 0) {
      const near = similarEvents(unknown, Object.keys(events));
      throw new GameStudioProjectError(
        "EVENT_NOT_FOUND",
        `GB Studio ${gbStudioVersion} has no event ${unknown.join(", ")}${near.length > 0 ? `; similar: ${near.join(", ")}` : ""}. Search with query.`,
      );
    }
    const compact = input.detail === "compact";
    const described = [...new Set(input.events.map((id) => id.toUpperCase()))].map((id) => {
      if (compact) return compactEvent(id, events[id]);
      const { groups, ...entry } = events[id];
      return {
        event: id,
        ...entry,
        categories: eventCategories({ groups }),
        ...(EVENT_NOTES[id] ? { note: EVENT_NOTES[id] } : {}),
      };
    });
    const types = new Set(described.flatMap((entry) => entry.fields.map((field) => field.type)));
    return {
      gbStudioVersion,
      events: described,
      fieldTypes: Object.fromEntries(
        [...types]
          .filter((type) => Object.hasOwn(EVENT_FIELD_TYPES, type))
          .map((type) => [type, EVENT_FIELD_TYPES[type]]),
      ),
      ...(described.some((entry) => entry.branches)
        ? {
            branches:
              "Each branch is an array of events under the event's children, e.g. children.true; a branch with when is compiled only when its conditions hold.",
          }
        : {}),
      ...(compact
        ? {}
        : {
            conditions:
              'A field or branch with when is used only when every condition holds (whenAny: when one list holds in full). Each condition names an arg (key) and a test (eq, ne, in, gt, gte, lt, lte, set), or where the script is: parallaxEnabled (the scene has parallax), entityType/entityTypeNot (the script belongs to "scene", "actor", "trigger" or "customEvent").',
          }),
      ids: "Omit event ids: script_edit, scene_apply and dialogue_update give every event, nested ones included, a unique id.",
    };
  }
  if (
    input.query === undefined &&
    input.category === undefined &&
    input.includeDeprecated === undefined &&
    input.cursor === undefined
  ) {
    const counts = new Map();
    for (const entry of Object.values(events)) {
      if (entry.deprecated) continue;
      for (const group of eventCategories(entry)) counts.set(group, (counts.get(group) ?? 0) + 1);
    }
    return {
      gbStudioVersion,
      eventCount: Object.keys(events).length,
      deprecatedCount: Object.values(events).filter((entry) => entry.deprecated).length,
      categories: [...counts]
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([name, count]) => ({ name, count })),
      nextStep: "List with category, query or includeDeprecated, then describe up to 5 events by name.",
    };
  }
  const category = input.category?.toLowerCase();
  const words = searchWords(input.query ?? "");
  const matches = [];
  let deprecatedHidden = 0;
  for (const [id, entry] of Object.entries(events)) {
    if (category !== undefined && !eventCategories(entry).some((group) => group.toLowerCase() === category)) continue;
    const text = eventSearchWords(id, entry);
    if (!words.every((word) => text.some((candidate) => candidate.startsWith(word)))) continue;
    if (entry.deprecated && input.includeDeprecated !== true && id !== input.query?.toUpperCase()) {
      deprecatedHidden += 1;
      continue;
    }
    const title = searchWords(`${id} ${entry.name}`);
    matches.push({ id, entry, score: words.filter((word) => title.includes(word)).length, length: title.length });
  }
  matches.sort(
    (left, right) => right.score - left.score || left.length - right.length || left.id.localeCompare(right.id),
  );
  if (
    matches.length === 0 &&
    category !== undefined &&
    !Object.values(events).some((entry) => eventCategories(entry).some((group) => group.toLowerCase() === category))
  ) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      `No category ${input.category}; call event_describe with no arguments to list them.`,
    );
  }
  const start = Number(input.cursor ?? 0);
  const end = start + EVENT_LIST_LIMIT;
  return {
    matches: matches.slice(start, end).map(({ id, entry }) => eventListing(id, entry)),
    total: matches.length,
    ...(end < matches.length
      ? { nextCursor: String(end), nextStep: "Call again with the same arguments and this cursor for the rest." }
      : {}),
    ...(deprecatedHidden > 0 ? { deprecatedHidden } : {}),
  };
}
const MENU_RIGHT_COLUMN = 10;
const SCREEN_TILES_WIDE = 20;
const SCREEN_TILES_HIGH = 18;
const TILE_PIXELS = 8;
const AUTHORING_WARNINGS_PER_CODE = 3;
const AUTHORING_EVENT_BUDGET = 100_000;
const AUTHORING_SCRIPT_CALL_DEPTH = 16;
const ZERO_TOKEN = /\$0\$/;
const PLAYER_PLACING_EVENTS = new Set([
  "EVENT_ACTOR_MOVE_RELATIVE",
  "EVENT_ACTOR_MOVE_TO",
  "EVENT_ACTOR_MOVE_TO_VALUE",
  "EVENT_ACTOR_PUSH",
  "EVENT_ACTOR_SET_POSITION",
  "EVENT_ACTOR_SET_POSITION_RELATIVE",
  "EVENT_ACTOR_SET_POSITION_TO_VALUE",
]);
const PLAYER_SHAPING_EVENTS = new Set(["EVENT_ACTOR_SET_COLLISION_BOX", "EVENT_ACTOR_SET_SPRITE"]);
function textArgValues(value) {
  return typeof value === "string"
    ? [value]
    : Array.isArray(value)
      ? value.filter((item) => typeof item === "string")
      : [];
}
function tilePosition(resource) {
  const scale = resource.coordinateType === "pixels" ? TILE_PIXELS : 1;
  const x = Number(resource.x) / scale;
  const y = Number(resource.y) / scale;
  return Number.isFinite(x) && Number.isFinite(y) ? { x: Math.floor(x), y: Math.floor(y) } : undefined;
}
// A 16 px sprite at tile (x, y) covers x..x+1 and y-1..y; the menu covers columns 10-19 from row 18 - items - 2 down.
function underMenu(position, items) {
  return position.x + 1 >= MENU_RIGHT_COLUMN && position.y >= SCREEN_TILES_HIGH - items - 2;
}
function mayBePlayer(place, actorId) {
  const actors = place.scene.actors ?? [];
  return actorId === "$self$"
    ? place.inScript || !actors.includes(place.owner)
    : !actors.some((actor) => actor.id === actorId);
}
function scriptOwnerName(kind, resource) {
  return `${kind} ${resource.name || resource.id}`;
}
// Where the player stands when a scene starts: the project's start position and every scene switch's landing tile.
function playerPositions(inventory, owners, scripts) {
  const positions = new Map();
  const add = (sceneId, x, y) => {
    if (typeof sceneId !== "string" || !Number.isFinite(x) || !Number.isFinite(y)) return;
    positions.set(sceneId, [...(positions.get(sceneId) ?? []), { x, y }]);
  };
  const settings = inventory.settings ?? {};
  add(settings.startSceneId, Number(settings.startX), Number(settings.startY));
  const numberOf = (value) =>
    isObject(value) && value.type === "number" ? Number(value.value) : typeof value === "number" ? value : NaN;
  const walk = (events, depth) => {
    if (!Array.isArray(events) || depth > MAXIMUM_EVENT_DEPTH) return;
    for (const event of events) {
      if (!isObject(event)) continue;
      if (event.command === "EVENT_SWITCH_SCENE" && isObject(event.args))
        add(event.args.sceneId, numberOf(event.args.x), numberOf(event.args.y));
      if (isObject(event.children)) for (const branch of Object.values(event.children)) walk(branch, depth + 1);
    }
  };
  for (const owner of owners)
    for (const [key, events] of Object.entries(owner.resource)) if (SCRIPT_KEYS.test(key)) walk(events, 0);
  for (const script of scripts.values()) walk(script.resource.script, 0);
  return positions;
}
export function authoringWarnings(inventory, shared = {}) {
  const { events: catalog } = eventCatalog();
  const settings = inventory.settings ?? {};
  const colorProject = settings.colorMode === "color" || settings.colorMode === "mixed";
  const scripts = shared.scripts ?? new Map();
  const prefabs = shared.prefabs ?? new Map();
  const found = new Map();
  const deprecated = new Map();
  const placed = new Set();
  let budget = AUTHORING_EVENT_BUDGET;
  let opaque = false;
  let fontChanged = false;
  let playerChanged = false;
  const owners = [];
  for (const scene of inventory.scenes ?? []) {
    const sceneName = scene.name || scene.id;
    const place = {
      scene,
      sceneType: String(scene.type || settings.defaultSceneTypeId || "TOPDOWN").toUpperCase(),
      fixedCamera: Number(scene.width) <= SCREEN_TILES_WIDE && Number(scene.height) <= SCREEN_TILES_HIGH,
      callStack: [],
      inScript: false,
    };
    owners.push({
      place: { ...place, owner: scene, where: `scene ${sceneName}`, resourcePath: scene.resourcePath },
      resource: scene,
    });
    for (const [kind, resources, prefabType] of [
      ["actor", scene.actors ?? [], "actorPrefab"],
      ["trigger", scene.triggers ?? [], "triggerPrefab"],
    ]) {
      for (const resource of resources) {
        const prefab = prefabs.get(resource.prefabId);
        const inherited = prefab?.type === prefabType ? prefab : undefined;
        const where = `${scriptOwnerName(kind, resource)}${inherited ? ` (prefab ${inherited.resource.name || inherited.id})` : ""} in scene ${sceneName}`;
        owners.push({
          place: {
            ...place,
            owner: resource,
            where,
            resourcePath: inherited?.resourcePath ?? resource.resourcePath,
            ...(inherited && isObject(resource.prefabScriptOverrides)
              ? { overrides: resource.prefabScriptOverrides }
              : {}),
          },
          resource: inherited?.resource ?? resource,
        });
      }
    }
  }
  const players = playerPositions(inventory, owners, scripts);
  const timing = scriptTiming(inventory, prefabs);
  function warn(place, event, code, message, suggestedAction) {
    const key = `${code}\0${place.resourcePath}\0${event.id ?? place.where}\0${place.scene.id}`;
    if (!found.has(key))
      found.set(key, {
        severity: "warning",
        code,
        message,
        suggestedAction,
        event: event.command,
        resourcePath: place.resourcePath,
      });
  }
  function check(place, event, args, entry, hidden) {
    if (place.sceneType === "LOGO" && entry.warnings?.some((warning) => warning.sceneTypes?.includes("LOGO"))) {
      warn(
        place,
        event,
        "TEXT_IN_LOGO_SCENE",
        `${event.command} in ${place.where} shows text in a LOGO scene, which GB Studio draws with glitches.`,
        "Give the scene another type (scene_update type TOPDOWN), or show the text in a scene that is not LOGO.",
      );
    }
    // The text the compiler prints: no comment, no menu option past the menu's items.
    const texts =
      event.command === "EVENT_COMMENT"
        ? []
        : entry.fields.filter((field) => field.type === "textarea" && catalogShown(field, args));
    if (texts.some((field) => textArgValues(args[field.key]).some((text) => ZERO_TOKEN.test(text)))) {
      warn(
        place,
        event,
        "TEXT_VARIABLE_TOKEN",
        `${event.command} in ${place.where} prints $0$, which GB Studio reads as ${place.inScript ? "the custom script's parameter V0" : "the local variable L0"}, not global variable 0.`,
        "Write $00$ for global variable 0: GB Studio drops one leading zero, so $01$ and $1$ both print variable 1.",
      );
    }
    if (event.command === "EVENT_LOOP" && timing.freezes(place, event)) {
      warn(
        place,
        event,
        "LOOP_WITHOUT_WAIT",
        `EVENT_LOOP in ${place.where} never waits, so the game freezes: GB Studio draws the next frame only once every script waits.`,
        "Put an EVENT_WAIT in every pass of the loop.",
      );
    }
    const overflow = shared.font && !timing.dropped.has(place.owner) && textOverflow(shared.font, event.command, args);
    if (overflow)
      warn(
        place,
        event,
        "TEXT_OVERFLOW",
        `${event.command} in ${place.where} draws "${overflow.line}" ${overflow.width} px wide where ${overflow.limit} px fit, so its last glyph ${overflow.past}.`,
        "Shorten the line or break it with a newline.",
      );
    opaque ||= event.command === "EVENT_GBVM_SCRIPT";
    fontChanged ||= event.command === "EVENT_SET_FONT";
    if (PLAYER_PLACING_EVENTS.has(event.command) && mayBePlayer(place, args.actorId)) placed.add(place.scene.id);
    playerChanged ||=
      event.command === "EVENT_PLAYER_SET_SPRITE" ||
      (PLAYER_SHAPING_EVENTS.has(event.command) && mayBePlayer(place, args.actorId)) ||
      (event.command === "EVENT_SET_INPUT_SCRIPT" && [args.input].flat().includes("left"));
    if (entry.deprecated) {
      const uses = deprecated.get(event.command) ?? {
        authored: new Set(),
        where: place.where,
        resourcePath: place.resourcePath,
        entry,
      };
      uses.authored.add(`${place.resourcePath}\0${event.id ?? uses.authored.size}`);
      deprecated.set(event.command, uses);
    }
    // GB Studio's compiler draws a menu without a layout as the right-hand menu.
    if (
      event.command === "EVENT_MENU" &&
      (args.layout ?? "menu") === "menu" &&
      colorProject &&
      place.fixedCamera &&
      !hidden
    ) {
      const items = Math.min(8, Math.max(0, Number(args.items) || 0));
      const covered = (place.scene.actors ?? [])
        .filter((actor) => {
          const position = tilePosition(actor);
          return position && underMenu(position, items);
        })
        .map((actor) => actor.name || actor.id);
      if ((players.get(place.scene.id) ?? []).some((position) => underMenu(position, items)))
        covered.unshift("the player");
      if (covered.length > 0) {
        warn(
          place,
          event,
          "ACTORS_OVER_MENU",
          `The menu in ${place.where} opens over ${covered.slice(0, 4).join(", ")}${covered.length > 4 ? ` and ${covered.length - 4} more` : ""}; on Game Boy Color, actor sprites draw over a menu with layout menu.`,
          "Put EVENT_HIDE_SPRITES before the menu on every path to it and EVENT_SHOW_SPRITES after it, or use layout dialogue (full width, which hides the sprites below it).",
        );
      }
    }
  }
  function callScript(place, args, hidden, depth) {
    const script = scripts.get(args.customEventId);
    if (!script || place.callStack.includes(script.id) || place.callStack.length >= AUTHORING_SCRIPT_CALL_DEPTH)
      return hidden;
    const name = script.resource.name || script.id;
    return visit(
      {
        ...place,
        where: `custom script ${name} (called from ${place.where})`,
        resourcePath: script.resourcePath,
        callStack: [...place.callStack, script.id],
        overrides: undefined,
        inScript: true,
      },
      script.resource.script,
      hidden,
      depth + 1,
    );
  }
  // Whether sprites are hidden after this event on every path through it, given that they were before it (hidden).
  function after(place, event, args, entry, hidden, depth) {
    if (event.command === "EVENT_HIDE_SPRITES") return true;
    if (event.command === "EVENT_SHOW_SPRITES") return false;
    if (event.command === "EVENT_CALL_CUSTOM_EVENT") return callScript(place, args, hidden, depth);
    const branches = compiledBranches(entry, args, isObject(event.children) ? event.children : {});
    if (branches.length === 0) return hidden;
    if (DEFERRED_SCRIPT_EVENTS.has(event.command)) {
      for (const [, events] of branches) visit(place, events, false, depth + 1);
      return hidden;
    }
    const ends = branches.map(([, events]) => visit(place, events, hidden, depth + 1));
    if (event.command === "EVENT_GROUP") return ends[0];
    // An if or a switch with its false branch runs exactly one branch.
    if (branches.some(([key]) => key === "false")) return ends.every(Boolean);
    // A loop or a rate limit runs its body any number of times: a later pass starts where the first one ended.
    branches.forEach(([, events], index) => {
      if (hidden && !ends[index]) visit(place, events, false, depth + 1);
    });
    return hidden && ends.every(Boolean);
  }
  function visit(place, events, hidden, depth) {
    if (!Array.isArray(events) || depth > MAXIMUM_EVENT_DEPTH) return hidden;
    for (const event of events) {
      if (--budget < 0) return hidden;
      if (!isObject(event) || typeof event.command !== "string") continue;
      let args = isObject(event.args) ? event.args : {};
      const override = place.overrides?.[event.id];
      if (isObject(override) && isObject(override.args)) args = { ...args, ...override.args };
      if (args.__comment) continue;
      const entry = catalog[event.command];
      if (entry) check(place, event, args, entry, hidden);
      else opaque = true;
      hidden = after(place, event, args, entry, hidden, depth);
    }
    return hidden;
  }
  for (const { place, resource } of owners) {
    for (const [key, events] of Object.entries(resource)) {
      if (SCRIPT_KEYS.test(key)) visit(place, events, false, 0);
    }
  }
  for (const [command, uses] of deprecated) {
    found.set(`DEPRECATED_EVENT\0${command}`, {
      severity: "warning",
      code: "DEPRECATED_EVENT",
      message: `${command} is deprecated in GB Studio (${uses.authored.size} in the project, first in ${uses.where}).`,
      suggestedAction: uses.entry.replacement
        ? `Replace it with ${uses.entry.replacement}: ${uses.entry.migration}`
        : uses.entry.migration,
      event: command,
      resourcePath: uses.resourcePath,
    });
  }
  const complete = budget >= 0 && !opaque;
  const warnings = [...found.values()].filter(
    (warning) => warning.code !== "TEXT_OVERFLOW" || (complete && !fontChanged),
  );
  const scenes = complete && !playerChanged ? (inventory.scenes ?? []).map((scene) => scene.id) : [];
  return {
    warnings: capAuthoringWarnings([...warnings, ...timing.warnings]),
    untouchedPlayerScenes: new Set(scenes.filter((id) => !placed.has(id))),
  };
}
// A few warnings of each kind and one line for the rest, so a pattern repeated across a project names its places
// without filling the build's diagnostics.
function capAuthoringWarnings(warnings) {
  const byCode = new Map();
  for (const warning of warnings) byCode.set(warning.code, [...(byCode.get(warning.code) ?? []), warning]);
  return [...byCode.values()].flatMap((same) => {
    if (same.length <= AUTHORING_WARNINGS_PER_CODE) return same;
    const kept = same.slice(0, AUTHORING_WARNINGS_PER_CODE - 1);
    const rest = same.slice(kept.length);
    const places = [...new Set(rest.map((warning) => warning.resourcePath))];
    return [
      ...kept,
      {
        severity: "warning",
        code: same[0].code,
        message: `${rest.length} more ${same[0].code} warnings, in ${places.slice(0, 5).join(", ")}${places.length > 5 ? ` and ${places.length - 5} more files` : ""}.`,
        suggestedAction: same[0].suggestedAction,
      },
    ];
  });
}
export async function authoringScripts(inventory) {
  const supplemental = await supplementalResources(inventory.projectRoot, {});
  const scripts = new Map(
    supplemental.filter((resource) => resource.type === "script").map((resource) => [resource.id, resource]),
  );
  if (inventory.format === "legacy") {
    for (const script of Array.isArray(inventory.descriptor?.customEvents) ? inventory.descriptor.customEvents : []) {
      if (isObject(script) && typeof script.id === "string" && script.id && !scripts.has(script.id))
        scripts.set(script.id, {
          type: "script",
          id: script.id,
          resourcePath: path.basename(inventory.projectPath),
          resource: script,
        });
    }
  }
  const prefabs = new Map(
    supplemental
      .filter((resource) => resource.type === "actorPrefab" || resource.type === "triggerPrefab")
      .map((resource) => [resource.id, resource]),
  );
  return { scripts, prefabs };
}
