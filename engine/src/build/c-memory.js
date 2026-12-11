const BANK_BYTES = 0x4000;
const WORK_RAM = { start: 0xc000, end: 0xe000 };
const AREA = /^(\S+)\s+([0-9A-F]{8})\s+([0-9A-F]{8})\s+=\s+\d+\. bytes \(([^)]*)\)$/i;

/** The areas of a linker map that take space: name, address (its bank in the bits above 16) and size. */
export function mapAreas(text) {
  return text.split(/\r?\n/).flatMap((line) => {
    const match = AREA.exec(line.trim());
    if (!match || match[4].split(",").includes("ABS")) return [];
    const size = Number.parseInt(match[3], 16);
    return size === 0 ? [] : [{ name: match[1], address: Number.parseInt(match[2], 16), size }];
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
  if (bank === 0 && offset >= WORK_RAM.start && offset < WORK_RAM.end) return { key: "ram", ...WORK_RAM };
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
        "Move data or code into banked files: start a file with #pragma bank 255 and move large const arrays (or functions marked BANKED) there, at most 16 KiB a file; code in the fixed bank reads banked data after SWITCH_ROM(BANK(name)). Then rebuild.",
    };
  }
  if (key === "ram") {
    return {
      severity: "error",
      code: "WORK_RAM_OVERFLOW",
      message: `The game's variables need ${needed} bytes of work RAM from 0xC000, ${over} more than the ${WORK_RAM.end - WORK_RAM.start} below 0xE000, where the stack starts. Nothing was replaced.`,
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

/** A diagnostic for each bank or work RAM a C build's linker map overfills. */
export function memoryDiagnostics(mapText) {
  return overflows(mapAreas(mapText)).map(overflowDiagnostic);
}
