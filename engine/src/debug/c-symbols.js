import { readFile } from "node:fs/promises";
import { GameStudioProjectError } from "../project/project-error.js";
import { resolveProjectPath } from "../project/project-files.js";

export const C_SYMBOL_MAX_BYTES = 256;
const DEBUG_FOLDER = "build/game.gbc.debug";
const REGIONS = [
  { region: "sram", name: "cartridge RAM", start: 0xa000, end: 0xbfff },
  { region: "wram", name: "work RAM", start: 0xc000, end: 0xdfff },
  { region: "hram", name: "high RAM", start: 0xff80, end: 0xfffe },
];
const SUGGESTIONS = 3;
const CARTRIDGE_RAM_BANK_KIB = 8;
const WORK_RAM_BANK_OFFSET = 0x1000;

function refused(code, message, resourcePath) {
  return new GameStudioProjectError(code, message, resourcePath);
}
const hex = (address) => `0x${address.toString(16).padStart(4, "0")}`;

async function debugFile(root, name) {
  const file = await resolveProjectPath(root, `${DEBUG_FOLDER}/${name}`, { mustExist: true }).catch((error) => {
    if (error?.code === "RESOURCE_NOT_FOUND") {
      throw refused(
        "SYMBOLS_UNAVAILABLE",
        `The selected game has no ${DEBUG_FOLDER}/${name}: build it with rom_build, run build/game.gbc, then read again.`,
      );
    }
    throw error;
  });
  return readFile(file, "utf8");
}

/** The C variables game.noi names, by their C name, to their address (a banked one above 0xFFFF). */
export function noiVariables(text) {
  const variables = new Map();
  for (const [, name, address] of text.matchAll(/^DEF _([A-Za-z_][A-Za-z0-9_]*) 0x([0-9A-Fa-f]+)$/gm)) {
    variables.set(name, Number.parseInt(address, 16));
  }
  return variables;
}

function distance(left, right) {
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (const [row, letter] of [...left].entries()) {
    const current = [row + 1];
    for (const [column, other] of [...right].entries()) {
      current.push(
        Math.min(previous[column + 1] + 1, current[column] + 1, previous[column] + (letter === other ? 0 : 1)),
      );
    }
    previous = current;
  }
  return previous[right.length];
}

function nearest(variables, symbol) {
  return [...variables]
    .filter(([, address]) => REGIONS.some((region) => address >= region.start && address <= region.end))
    .map(([name]) => name)
    .sort((left, right) => distance(symbol, left) - distance(symbol, right) || left.localeCompare(right))
    .slice(0, SUGGESTIONS);
}

/**
 * Where a C variable of the selected game lies, for a read of `length` bytes from the ROM the emulator runs: refused
 * unless that ROM is the build the game's symbols describe and the variable lies wholly in RAM the read can reach.
 */
export async function cSymbolLocation(project, runningRomSha256, symbol, length) {
  if (project.format !== "c") {
    throw refused(
      "NOT_C_GAME",
      "symbol reads a variable of a game written in C; a GB Studio game's variables are read with emulator_debug.",
    );
  }
  if (length > C_SYMBOL_MAX_BYTES) {
    throw refused("INVALID_INPUT", `A read by symbol is 1 to ${C_SYMBOL_MAX_BYTES} bytes.`);
  }
  if (runningRomSha256 === undefined) {
    throw refused("EMULATOR_NOT_RUNNING", "No ROM is running: emulator_run the game's build/game.gbc first.");
  }
  let built;
  try {
    built = JSON.parse(await debugFile(project.projectRoot, "build.json")).romSha256;
  } catch (error) {
    if (error instanceof SyntaxError) built = undefined;
    else throw error;
  }
  if (built !== runningRomSha256) {
    throw refused(
      "SYMBOLS_DO_NOT_MATCH",
      `The running ROM (${runningRomSha256.slice(0, 12)}) is not the build the selected game's symbols describe (${String(built).slice(0, 12)}): build with rom_build, run build/game.gbc, then read again.`,
    );
  }
  const variables = noiVariables(await debugFile(project.projectRoot, "game.noi"));
  const address = variables.get(symbol);
  if (address === undefined) {
    const near = nearest(variables, symbol);
    throw refused(
      "SYMBOL_NOT_FOUND",
      `The build has no variable named ${symbol} (a static one has no symbol).${near.length > 0 ? ` Nearest: ${near.join(", ")}.` : ""}`,
    );
  }
  if (address > 0xffff) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${symbol} is in bank ${address >> 16} at ${hex(address & 0xffff)}: a banked symbol cannot be read by name, since the read cannot choose its bank.`,
    );
  }
  const region = REGIONS.find((candidate) => address >= candidate.start && address <= candidate.end);
  if (region === undefined) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${symbol} is at ${hex(address)}, outside work RAM, high RAM and cartridge RAM: a const or a function is in ROM, and only variables are read by name.`,
    );
  }
  if (address + length - 1 > region.end) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${length} bytes from ${symbol} (${hex(address)}) run past the end of ${region.name} at ${hex(region.end)}.`,
    );
  }
  return { region: region.region, offset: address - region.start, address: hex(address) };
}

/** Refuses a read of cartridge RAM the running cartridge has none of, whose bank the address does not name, or that
 * reads as switched off. */
function checkCartridgeRam(symbol, { kib, enabled }) {
  if (kib === 0) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${symbol} is in cartridge RAM, and this cartridge has none: give gbdk.json a saveKiB, build, run, then read again.`,
    );
  }
  if (kib > CARTRIDGE_RAM_BANK_KIB) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${symbol} is in cartridge RAM, and this cartridge has ${kib} KiB of it in ${kib / CARTRIDGE_RAM_BANK_KIB} banks: its window at 0xa000 shows whichever bank the game has selected, and the symbol does not say which bank holds ${symbol}, so it is not read by name. A variable in work RAM is (from 0xd000 on, on a frame where the game has work RAM bank 1 selected), and so is one in cartridge RAM with saveKiB 8, one bank.`,
    );
  }
  if (!enabled) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${symbol} is in cartridge RAM, whose window reads 0xFF in every byte on this frame, as it does while the game has it disabled: the tool cannot tell that it is enabled, so it is not read. It is read on a frame where the game has it enabled (after ENABLE_RAM, before DISABLE_RAM) and any byte of the window is not 0xFF.`,
    );
  }
}

/** Refuses a read reaching work RAM's switchable window at 0xd000 while it shows a bank other than 1, the bank GBDK
 * places a variable there in. */
function checkWorkRamBank(symbol, address, bank) {
  if (bank === 1) return;
  throw refused(
    "SYMBOL_NOT_READABLE",
    `${symbol} (${address}) reaches work RAM's window at 0xd000, which shows bank ${bank} on this frame: GBDK places a variable there in bank 1, the bank selected at start, so it is not read. It is read on a frame where the game has bank 1 selected (SVBK, 0xff70, at 0 or 1).`,
  );
}

/** A C variable of the selected game, `length` bytes read by name from the build the emulator runs, and its value
 * when it is 1 or 2 bytes. */
export async function readCSymbol(emulator, project, symbol, length) {
  const location = await cSymbolLocation(project, emulator.romDigest, symbol, length);
  const cartridge = location.region === "sram";
  const switched = location.region === "wram" && location.offset + length > WORK_RAM_BANK_OFFSET;
  const { cartridgeRam, workRamBank, ...read } = await emulator.inspect({
    view: "memory",
    region: location.region,
    offset: location.offset,
    length,
    ...(cartridge ? { cartridgeRam: true } : {}),
    ...(switched ? { workRamBank: true } : {}),
  });
  if (cartridge) checkCartridgeRam(symbol, cartridgeRam);
  if (switched) checkWorkRamBank(symbol, location.address, workRamBank);
  return { ...read, symbol, ...(length <= 2 ? { value: Buffer.from(read.hex, "hex").readUIntLE(0, length) } : {}) };
}
