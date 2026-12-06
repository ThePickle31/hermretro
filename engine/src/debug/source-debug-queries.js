// What a source debugging query selects and how its answer is shaped: its limits, the actors and variables a
// selector names, their labels, an authored collision rectangle and the WRAM ranges read together.
import { fail } from "./source-debug-error.js";
import { decodeResourceBytes } from "../project/resource-codec.js";
import { MAX_EMULATOR_INSPECTION_BYTES } from "../emulator/emulator-limits.js";
export const MAX_SOURCE_DEBUG_VARIABLES = 32;
export const MAX_SOURCE_DEBUG_COLLISION_CELLS = 256;
export const MAX_SOURCE_DEBUG_REFERENCES = 64;
const MAX_ACTOR_MATCHES = 8;
export function validSelector(value) {
  return typeof value === "string" && value.length > 0 && value.length <= 256 && !value.includes("\0");
}
export function variableSummary(variable, reason) {
  return {
    id: variable.id,
    variableId: variable.id,
    name: variable.name,
    ...(typeof variable.symbol === "string" ? { symbol: variable.symbol } : {}),
    reason,
  };
}
export function sourceScene(scene, symbol) {
  return {
    id: scene.id,
    sceneId: scene.id,
    name: scene.name,
    symbol,
    resourcePath: scene.resourcePath,
    type: typeof scene.type === "string" ? scene.type : null,
    width: typeof scene.width === "number" ? scene.width : null,
    height: typeof scene.height === "number" ? scene.height : null,
  };
}
export function collisionRegion(scene, region) {
  const width = scene.width;
  const height = scene.height;
  if (
    typeof width !== "number" ||
    typeof height !== "number" ||
    !Number.isInteger(width) ||
    !Number.isInteger(height) ||
    width < 1 ||
    height < 1 ||
    width > 255 ||
    height > 255 ||
    typeof scene.collisions !== "string"
  ) {
    fail("SOURCE_DEBUG_COLLISIONS_UNAVAILABLE", "This scene does not have a supported authored collision grid.");
  }
  if (
    !region ||
    typeof region !== "object" ||
    ![region.x, region.y, region.width, region.height].every(Number.isInteger) ||
    region.x < 0 ||
    region.y < 0 ||
    region.width < 1 ||
    region.height < 1 ||
    region.x + region.width > width ||
    region.y + region.height > height ||
    region.width * region.height > MAX_SOURCE_DEBUG_COLLISION_CELLS
  ) {
    fail(
      "SOURCE_DEBUG_INVALID_QUERY",
      `Collision rectangles must fit inside the current scene and contain at most ${MAX_SOURCE_DEBUG_COLLISION_CELLS} tiles.`,
    );
  }
  const decoded = decodeResourceBytes(scene.collisions, { maximumValues: width * height, allowImplicitZeroGrid: true });
  const cells = [];
  for (let y = region.y; y < region.y + region.height; y++) {
    for (let x = region.x; x < region.x + region.width; x++) cells.push(decoded[y * width + x] ?? 0);
  }
  return { source: "authored", sceneId: scene.id, resourcePath: scene.resourcePath, ...region, cells };
}
export async function readWramRanges(readWram, ranges) {
  const spans = [];
  for (const range of [...ranges].sort((a, b) => a.address - b.address)) {
    const end = range.address + range.length;
    const span = spans.at(-1);
    if (span && end - span.start <= MAX_EMULATOR_INSPECTION_BYTES) span.end = Math.max(span.end, end);
    else spans.push({ start: range.address, end });
  }
  for (const span of spans) span.bytes = await readWram(span.start, span.end - span.start);
  return (address, length) => {
    const span = spans.find((candidate) => address >= candidate.start && address + length <= candidate.end);
    return span.bytes.subarray(address - span.start, address - span.start + length);
  };
}
export function authoredActorsSelected(snapshot, selector) {
  const placed = [...snapshot.scenesById.values()].flatMap((scene) =>
    Array.isArray(scene.actors) ? scene.actors.map((actor) => ({ actor, scene })) : [],
  );
  const exact = placed.filter(
    ({ actor }) => actor.id === selector || actor.symbol === selector || actor.name === selector,
  );
  return exact.length > 0 ? exact : placed.filter(({ actor }) => lowerCase(actor.name) === selector.toLowerCase());
}
export function actorIdentity(actor) {
  return {
    id: actor.id,
    name: typeof actor.name === "string" ? actor.name : "",
    symbol: typeof actor.symbol === "string" ? actor.symbol : null,
  };
}
function sceneLabel(scene) {
  return scene.name || scene.symbol || scene.id;
}
export function actorElsewhere(selector, placed) {
  if (placed.length === 1) {
    const [{ actor, scene }] = placed;
    return {
      ...actorIdentity(actor),
      sceneId: scene.id,
      unavailable: `not in the current scene (it is in ${sceneLabel(scene)})`,
    };
  }
  return {
    name: selector,
    unavailable: `not in the current scene; ${placed.length} actors of other scenes match it, so select one by ID`,
    matches: placed
      .slice(0, MAX_ACTOR_MATCHES)
      .map(({ actor, scene }) => ({ ...actorIdentity(actor), sceneId: scene.id, scene: sceneLabel(scene) })),
    ...(placed.length > MAX_ACTOR_MATCHES ? { moreMatches: placed.length - MAX_ACTOR_MATCHES } : {}),
  };
}
export function variableLabel(variable) {
  return `${variable.name || variable.symbol || variable.id} (ID ${variable.id})`;
}
/** A variable by its name, its symbol (which selects it wherever a name does) and its ID. */
export function symbolLabel(variable) {
  return `${variable.name} (${variable.symbol ? `${variable.symbol}, ` : ""}ID ${variable.id})`;
}
export function boundedList(labels) {
  const shown = labels.slice(0, MAX_SOURCE_DEBUG_VARIABLES).join(", ");
  return labels.length > MAX_SOURCE_DEBUG_VARIABLES
    ? `${shown} and ${labels.length - MAX_SOURCE_DEBUG_VARIABLES} more`
    : shown || "none";
}
/**
 * The authored variables a name selects, as emulator_debug's variableNames and a step's watch match them: an exact
 * symbol (a symbol names one variable, so it selects that one even where another variable's name is the same text),
 * then an exact name, then either without case, then the short symbol.
 */
export function variablesNamed(authored, selector) {
  const variables = [...authored];
  const folded = selector.toLowerCase();
  const tiers = [
    (variable) => variable.symbol === selector,
    (variable) => variable.name === selector,
    (variable) => lowerCase(variable.name) === folded || lowerCase(variable.symbol) === folded,
    (variable) => shortVariableSymbol(variable.symbol) === shortVariableSymbol(selector),
  ];
  for (const matches of tiers) {
    const found = variables.filter(matches);
    if (found.length > 0) return found;
  }
  return [];
}
export function lowerCase(value) {
  return typeof value === "string" ? value.toLowerCase() : undefined;
}
export function shortVariableSymbol(value) {
  return lowerCase(value)?.replace(/^var_/, "");
}
