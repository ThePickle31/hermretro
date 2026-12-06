import { dialogueTextBox, measureLine, textBoxFields } from "../authoring/dialogue.js";
import { TILE_SIZE } from "../authoring/dialogue-font.js";

const SCREEN_WIDTH = 160;
const CONTROL = /[$#%\\@{]|![FSW]/u;

function room(command, args) {
  if (command === "EVENT_TEXT") {
    const box = dialogueTextBox({ box: textBoxFields(args), avatarId: args.avatarId });
    return { limit: box.maxWidthPx, past: box.showFrame ? "covers the box's frame" : "is off the screen" };
  }
  if (command === "EVENT_TEXT_DRAW" && args.location === "overlay" && Number.isSafeInteger(args.x))
    return { limit: SCREEN_WIDTH - args.x * TILE_SIZE, past: "is off the screen" };
  return undefined;
}
export function textOverflow(font, command, args) {
  const space = room(command, args);
  if (!space) return undefined;
  const lines = [args.text]
    .flat()
    .filter((text) => typeof text === "string")
    .flatMap((text) => text.split("\n").map((line) => line.trimEnd()));
  for (const line of lines) {
    const last = [...line].at(-1);
    if (!last || CONTROL.test(line)) continue;
    const { width, missing } = measureLine(font, line);
    if (missing.length === 0 && width - measureLine(font, last).width >= space.limit) return { line, width, ...space };
  }
  return undefined;
}
