import path from "node:path";
import { textBoxFields } from "../authoring/dialogue.js";
import { TILE_SIZE, loadDialogueFont } from "../authoring/dialogue-font.js";
import { gameBringsCompilerInput } from "../build/build-directories.js";
import { readProjectJson } from "../project/project-files.js";
import { isObject } from "../shared/values.js";

const SCREEN_WIDTH = 160;
const FRAME_COLUMN = 19;
const PAGE_CONTROL = /[#%\\]|!F:/u;
const LINE_CONTROL = /\$|![SW]/u;

function transparent({ data, width }, x, y) {
  const offset = (width * y + x) * 4;
  return data[offset + 1] > 249 || (data[offset] > 249 && data[offset + 2] > 249);
}
function compiledWidth(image, index) {
  const left = (index % (image.width / TILE_SIZE)) * TILE_SIZE;
  const top = Math.floor(index / (image.width / TILE_SIZE)) * TILE_SIZE;
  const inked = Array.from({ length: TILE_SIZE }, (_, x) =>
    Array.from({ length: TILE_SIZE }, (_, y) => !transparent(image, left + x, top + y)).some(Boolean),
  );
  return inked.includes(true) ? inked.lastIndexOf(true) - inked.indexOf(true) + 1 : 0;
}
export async function compiledFont(inventory) {
  if (await gameBringsCompilerInput(inventory.projectRoot)) return undefined;
  const { id, image, resourcePath } = await loadDialogueFont(inventory);
  const sidecar = await readProjectJson(
    inventory.projectRoot,
    path.join(inventory.projectRoot, resourcePath.replace(/\.png$/iu, ".json")),
  ).catch(() => ({}));
  const asset = inventory.assets.find((candidate) => candidate.id === id);
  if ([asset?.mapping, sidecar.mapping, sidecar.table].some((map) => isObject(map) && Object.keys(map).length > 0))
    return undefined;
  const glyphs = (image.width / TILE_SIZE) * (image.height / TILE_SIZE);
  return {
    firstCode: image.height / TILE_SIZE < 16 ? 32 : 0,
    widths: Array.from({ length: glyphs }, (_, index) => compiledWidth(image, index)),
  };
}
function room(command, args) {
  if (command === "EVENT_TEXT" && !args.avatarId) {
    const { textX, showFrame } = textBoxFields(args);
    const column = Math.max(0, textX);
    return showFrame && args.clearPrevious !== false && args.clearPrevious !== "false"
      ? { limit: (FRAME_COLUMN - column) * TILE_SIZE, past: "covers the box's frame" }
      : { limit: SCREEN_WIDTH - column * TILE_SIZE, past: "is off the screen" };
  }
  if (command === "EVENT_TEXT_DRAW" && args.location === "overlay" && Number.isSafeInteger(args.x))
    return { limit: SCREEN_WIDTH - args.x * TILE_SIZE, past: "is off the screen" };
  return undefined;
}
function glyphWidths(font, line) {
  const codes = [...line].map((character) => character.codePointAt(0));
  return codes.every((code) => code >= 32 && code < 127)
    ? codes.map((code) => font.widths[code - font.firstCode]).filter((width) => width !== 0)
    : [];
}
export function textOverflow(font, command, args) {
  const space = room(command, args);
  if (!space) return undefined;
  const lines = [args.text]
    .flat()
    .filter((page) => typeof page === "string" && !PAGE_CONTROL.test(page))
    .flatMap((page) => page.split("\n").map((line) => line.trimEnd()))
    .filter((line) => !LINE_CONTROL.test(line));
  for (const line of lines) {
    const widths = glyphWidths(font, line);
    if (widths.length === 0 || widths.includes(undefined)) continue;
    const width = widths.reduce((sum, each) => sum + each, 0);
    if (width - widths.at(-1) >= space.limit) return { line, width, ...space };
  }
  return undefined;
}
