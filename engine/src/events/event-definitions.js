// GB Studio's events as its catalog lists them (gb-studio-events.json), and what the catalog says of a command: whether
// GB Studio can build it, and why not. It imports none of the engine's project modules, so any of them can use it.
import path from "node:path";
import { readdirSync, readFileSync, realpathSync, statSync } from "node:fs";
import { engineUrl } from "../engine-root.js";
import { isObject } from "../shared/values.js";

// "../src/" reaches the catalog from this module and from the bundle in dist/ alike.
const EVENT_CATALOG_URL = engineUrl("src/events/gb-studio-events.json");
let eventCatalogCache;
export function eventCatalog() {
  eventCatalogCache ??= JSON.parse(readFileSync(EVENT_CATALOG_URL, "utf8"));
  return eventCatalogCache;
}
// Commands GB Studio's compiler handles itself, without an event definition.
export const COMPILER_EVENT_COMMANDS = new Set([
  "EVENT_END",
  "INTERNAL_SET_CONTEXT",
  "INTERNAL_IF_PARAM",
  "INTERNAL_SET_SPRITE_MODE",
]);
const PLUGIN_EVENT_DIRECTORY = /^events$/i;
const PLUGIN_EVENT_FILE = /^event.*\.js$/i;
// GB Studio loads a plugin's events from plugins/*/**/events/event*.js and registers the id each one's code returns
// when run, which reading the source cannot tell. A project with any such file (looked for more widely than GB Studio
// does: hidden folders, symbolic links, any letter case) keeps every command on write; its build reports one GB Studio
// has no compiler for. That includes an event GB Studio cannot compile, which a plugin may register again with a
// compile that works: if none does, its build stops with SCRIPT_EVENT_COMPILE_FAILED naming the replacement.
function projectHasPluginEvents(projectRoot) {
  const visited = new Set();
  const visit = (directory) => {
    let real;
    let entries;
    try {
      real = realpathSync(directory);
      if (visited.has(real)) return false;
      visited.add(real);
      entries = readdirSync(directory, { withFileTypes: true });
    } catch {
      return false;
    }
    const events = PLUGIN_EVENT_DIRECTORY.test(path.basename(directory));
    for (const entry of entries) {
      const child = path.join(directory, entry.name);
      if (events && PLUGIN_EVENT_FILE.test(entry.name)) return true;
      let folder = entry.isDirectory();
      if (entry.isSymbolicLink()) {
        try {
          folder = statSync(child).isDirectory();
        } catch {
          folder = false;
        }
      }
      if (folder && visit(child)) return true;
    }
    return false;
  };
  return visit(path.join(projectRoot, "plugins"));
}
// Why GB Studio cannot build a script event, or undefined when it can: a command it has no event for (it builds the
// game without it) or an event whose compile helper its compiler no longer has (the build fails), unless GB Studio's
// legacy migration converts it in this project. A project with plugin events keeps every command.
export function unbuildableEventMessage(command, where, project = {}) {
  const entry =
    typeof command === "string" && Object.hasOwn(eventCatalog().events, command)
      ? eventCatalog().events[command]
      : undefined;
  if ((entry && !entry.unavailable) || COMPILER_EVENT_COMMANDS.has(command)) return undefined;
  if (legacyMigrationConverts(command, project.legacyDescriptor)) return undefined;
  if (typeof command === "string" && project.projectRoot !== undefined && projectHasPluginEvents(project.projectRoot))
    return undefined;
  return entry
    ? unavailableEventMessage(command, where)
    : `${unknownEventMessage(command, where)} GB Studio would build the game without it.`;
}
function editDistance(left, right) {
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let row = 1; row <= left.length; row += 1) {
    const current = [row];
    for (let column = 1; column <= right.length; column += 1) {
      current[column] = Math.min(
        previous[column] + 1,
        current[column - 1] + 1,
        previous[column - 1] + (left[row - 1] === right[column - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[right.length];
}
// The current events closest to an unknown command: the most shared words, then the fewest edits.
function nearestEvents(command, limit = 3) {
  const words = (value) =>
    value
      .toLowerCase()
      .replace(/^event_/, "")
      .split("_")
      .filter(Boolean);
  const wanted = new Set(words(command));
  return Object.entries(eventCatalog().events)
    .filter(([, entry]) => !entry.deprecated && !entry.unavailable)
    .map(([id]) => ({
      id,
      shared: words(id).filter((word) => wanted.has(word)).length,
      distance: editDistance(command.toUpperCase(), id),
    }))
    .sort(
      (left, right) => right.shared - left.shared || left.distance - right.distance || left.id.localeCompare(right.id),
    )
    .slice(0, limit)
    .map(({ id }) => id);
}
export function unknownEventMessage(command, where) {
  if (typeof command !== "string" || command.length === 0) return `${where} has no command.`;
  return `${where} uses ${command}, which is not a GB Studio ${eventCatalog().gbStudioVersion} event or one of the project's plugin events. Nearest events: ${nearestEvents(command).join(", ")} (event_describe describes them).`;
}
// GB Studio's legacy migration (migrateLegacyProjectVersions.ts) turns EVENT_WEAPON_ATTACK into EVENT_LAUNCH_PROJECTILE
// when it loads a single-file project from before 2.0.0 r14, so such a project builds it. As in its migrateProject,
// versions 1.x reach 2.0.0 r2, and every 2.0.0 release from r1 to r13 passes the r13 to r14 step.
function legacyMigrationConverts(command, descriptor) {
  if (command !== "EVENT_WEAPON_ATTACK" || !isObject(descriptor) || descriptor._resourceType === "project")
    return false;
  const version = descriptor._version === "1" ? "1.0.0" : descriptor._version || "1.0.0";
  if (["1.0.0", "1.1.0", "1.2.0"].includes(version)) return true;
  const release = descriptor._release || "1";
  return version === "2.0.0" && typeof release === "string" && /^(?:[1-9]|1[0-3])$/.test(release);
}
// How to replace an event GB Studio deprecates, or undefined for one it does not.
export function deprecatedEventGuidance(command) {
  const entry = Object.hasOwn(eventCatalog().events, command) ? eventCatalog().events[command] : undefined;
  if (!entry?.deprecated) return undefined;
  return entry.replacement
    ? `Use ${entry.replacement} instead (event_describe describes it): ${entry.migration}`
    : entry.migration;
}
// For an event GB Studio lists but cannot compile (always one it deprecates): why, and how to replace it.
export function unavailableEventMessage(command, where) {
  const entry = Object.hasOwn(eventCatalog().events, command) ? eventCatalog().events[command] : undefined;
  if (!entry?.unavailable) return undefined;
  return `${where} uses ${command}. ${entry.unavailable} ${deprecatedEventGuidance(command)}`;
}
function catalogHolds(condition, args) {
  if ("parallaxEnabled" in condition || "entityType" in condition || "entityTypeNot" in condition) return true;
  const value = args[condition.key];
  if ("soundType" in condition) return true;
  if ("in" in condition && !condition.in.some((option) => option === value || (option === null && value === undefined)))
    return false;
  if ("eq" in condition && value !== condition.eq) return false;
  if ("ne" in condition && value === condition.ne) return false;
  if ("gt" in condition && !(value > condition.gt)) return false;
  if ("gte" in condition && !(value >= condition.gte)) return false;
  if ("lt" in condition && !(value < condition.lt)) return false;
  if ("lte" in condition && !(value <= condition.lte)) return false;
  if ("set" in condition && Boolean(value) !== condition.set) return false;
  return true;
}
export function catalogShown(record, args) {
  return (record.whenAny ?? [record.when ?? []]).some((alternative) =>
    alternative.every((condition) => catalogHolds(condition, args)),
  );
}
// The branches the compiler builds: those it declares for these args (a switch's first `choices` cases, no false
// branch when __disableElse), or every branch of an event the catalog does not know.
export function compiledBranches(entry, args, children) {
  return Object.entries(children).filter(([key, events]) => {
    if (!Array.isArray(events)) return false;
    if (!entry) return true;
    const branch = entry.branches?.find((candidate) => candidate.key === key);
    return branch !== undefined && catalogShown(branch, args);
  });
}
