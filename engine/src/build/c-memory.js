import { readRegularBytes } from "./build-paths.js";
import { C_OUTPUT_BUDGET_BYTES } from "./c-commands.js";

const BANK_BYTES = 0x4000;
const STACK = 0xe000;
// GBDK 4.5.0's start-up and its vblank interrupt, taken during vsync(), write the stack down to 0xDFEE (measured).
const STACK_FLOOR_BYTES = 18;
const WORK_RAM = { start: 0xc000, end: STACK - STACK_FLOOR_BYTES };
const AREA = /^(.+?)\s+([0-9A-F]{8})\s+([0-9A-F]{8})\s+=\s+\d+\. bytes \(([^)]*)\)$/i;
const DEFINED = /^([0-9A-F]{8})\s+(\S+)\s+\S+$/i;
const hex = (value) => `0x${value.toString(16).toUpperCase()}`;

/** The areas of a linker map that take space: name, address (its bank in the bits above 16) and size. */
export function mapAreas(text) {
  return text.split(/\r?\n/).flatMap((line) => {
    const match = AREA.exec(line.trim());
    if (!match || match[4].split(",").includes("ABS")) return [];
    const size = Number.parseInt(match[3], 16);
    return size === 0 ? [] : [{ name: match[1], address: Number.parseInt(match[2], 16), size }];
  });
}

/** The symbols a module defines in a linker map's absolute areas, which a game places by address (C's __at): name, as
 * the linker spells it, and address. */
export function placedSymbols(text) {
  let absolute = false;
  return text.split(/\r?\n/).flatMap((line) => {
    const area = AREA.exec(line.trim());
    if (area) absolute = area[4].split(",").includes("ABS");
    const symbol = absolute && DEFINED.exec(line.trim());
    return symbol ? [{ name: symbol[2], address: Number.parseInt(symbol[1], 16) }] : [];
  });
}

/** The fixed bank, a switchable bank or work RAM that an area at `address` is placed in; none for the rest. */
function regionOf(address) {
  const bank = Math.floor(address / 0x10000);
  const offset = address % 0x10000;
  if (bank === 0 && offset < 2 * BANK_BYTES) return { key: "fixed", start: 0, end: BANK_BYTES };
  if (offset >= BANK_BYTES && offset < 2 * BANK_BYTES) {
    return { key: `bank ${bank}`, bank, start: address - offset + BANK_BYTES, end: address - offset + 2 * BANK_BYTES };
  }
  if (bank === 0 && offset >= WORK_RAM.start && offset < STACK) return { key: "ram", ...WORK_RAM };
  return undefined;
}

/** Each region whose areas reach past its end: what it is, the bytes it needs and how many of them are over. */
export function overflows(areas) {
  const reach = new Map();
  for (const { address, size } of areas) {
    const region = regionOf(address);
    if (!region) continue;
    const end = Math.max(address + size, reach.get(region.key)?.reached ?? 0);
    reach.set(region.key, { ...region, reached: end });
  }
  return [...reach.values()]
    .filter((region) => region.reached > region.end)
    .map(({ key, bank, start, end, reached }) => ({ key, bank, needed: reached - start, over: reached - end }));
}

function overflowDiagnostic({ key, bank, needed, over }) {
  if (key === "fixed") {
    return {
      severity: "error",
      code: "ROM_BANK_OVERFLOW",
      bank: 0,
      message: `The fixed bank (bank 0) needs ${needed} bytes, ${over} more than its ${BANK_BYTES}: it holds the code and data of every file without #pragma bank, and GBDK's own. Nothing was replaced.`,
      suggestedAction:
        "Move data or code into banked files of at most 16 KiB each, then rebuild: start a hand-written one with #pragma bank 255 (large const arrays, or functions marked BANKED; fixed-bank code reads its data between SWITCH_ROM(BANK(name)) and switching back to the CURRENT_BANK it saved), and convert a picture again with graphics_to_c and banked: true, in pieces whose tables each fit in a bank (a background's take 2 bytes a map tile and 16 a distinct tile).",
    };
  }
  if (key === "ram") {
    return {
      severity: "error",
      code: "WORK_RAM_OVERFLOW",
      message: `The game's variables need ${needed} bytes of work RAM from ${hex(WORK_RAM.start)}, ${over} more than the ${WORK_RAM.end - WORK_RAM.start} below ${hex(WORK_RAM.end)}: the stack starts at ${hex(STACK)} and grows down, and GBDK's start-up and vblank interrupt alone take its top ${STACK_FLOOR_BYTES} bytes. Nothing was replaced.`,
      suggestedAction:
        "Make tables that never change const (they stay in ROM), and make large arrays smaller or share one between uses, then rebuild.",
    };
  }
  return {
    severity: "error",
    code: "ROM_BANK_OVERFLOW",
    bank,
    message: `ROM bank ${bank} needs ${needed} bytes, ${over} more than its ${BANK_BYTES}: the files given #pragma bank ${bank} do not fit in it together. Nothing was replaced.`,
    suggestedAction: `Give some of those files #pragma bank 255, so the build places each in a bank with room, then rebuild.`,
  };
}

function stackDiagnostic({ name, address, size, resourcePath }) {
  const where =
    size === undefined ? `at ${hex(address)}, in` : `from ${hex(address)} to ${hex(address + size - 1)}, reaching into`;
  return {
    severity: "error",
    code: "WORK_RAM_OVERFLOW",
    symbol: name,
    ...(resourcePath === undefined ? {} : { resourcePath }),
    message: `${name} is placed ${where} the ${STACK_FLOOR_BYTES} bytes below ${hex(STACK)} that the stack takes: it starts at ${hex(STACK)} and grows down, and GBDK's start-up and vblank interrupt alone write down to ${hex(WORK_RAM.end)}. Nothing was replaced.`,
    suggestedAction: `Give it an address where its last byte is at ${hex(WORK_RAM.end - 1)} or below, or drop its __at and let the linker place it, then rebuild.`,
  };
}

/** A diagnostic for each bank or work RAM a C build's linker map overfills, each variable it places in the stack's
 * room, and each of the `placed` variables (name, address, size) that starts in work RAM below it and reaches into it;
 * a map that lists no area of the fixed bank is not one the check can read. */
export function memoryDiagnostics(mapText, placed = []) {
  const areas = mapAreas(mapText);
  if (!areas.some(({ address }) => regionOf(address)?.key === "fixed")) {
    throw new Error("The linker's map lists no area of the fixed bank");
  }
  const inStack = ({ address }) => address >= WORK_RAM.end && address < STACK;
  const intoStack = ({ address, size }) =>
    address >= WORK_RAM.start && address < WORK_RAM.end && address + size > WORK_RAM.end;
  return [
    ...overflows(areas).map(overflowDiagnostic),
    ...placedSymbols(mapText).filter(inStack).map(stackDiagnostic),
    ...placed.filter(intoStack).map(stackDiagnostic),
  ];
}

/** What the linker's map at `mapPath` and the `placed` variables show overfilled, the map read within a limit of its
 * own as large as the commands' output budget (8 MiB) and apart from it; a map that cannot be read so, or checked, is
 * a failure of its own. */
export async function mapDiagnostics(mapPath, placed) {
  try {
    return memoryDiagnostics(
      (await readRegularBytes(mapPath, C_OUTPUT_BUDGET_BYTES, "The linker's map")).toString("utf8"),
      placed,
    );
  } catch (error) {
    return [
      {
        severity: "error",
        code: "BUILD_FAILED",
        message: `What each bank and work RAM hold could not be checked: ${error instanceof Error ? error.message : String(error)}. Nothing was replaced.`,
        suggestedAction:
          'Read the build log; if the linker wrote no map, run toolchain_doctor with tasks:["cBuild"], then rebuild.',
      },
    ];
  }
}
