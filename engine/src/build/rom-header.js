// A ROM's header read and checked: its title, cartridge type, sizes, logo and checksums (rom_inspect).
import fs from "node:fs/promises";
import { realpath } from "node:fs/promises";
import path from "node:path";
import { resolveExistingWithinRoot } from "./build-paths.js";
import { constants } from "node:fs";
import { createHash } from "node:crypto";
const HEADER_MINIMUM_BYTES = 0x150;
const MAX_ROM_BYTES = 8 * 1024 * 1024;
const NINTENDO_LOGO = Buffer.from(
  (
    "ce ed 66 66 cc 0d 00 0b 03 73 00 83 00 0c 00 0d " +
    "00 08 11 1f 88 89 00 0e dc cc 6e e6 dd dd d9 99 " +
    "bb bb 67 63 6e 0e ec cc dd dc 99 9f bb b9 33 3e"
  ).replace(/\s+/g, ""),
  "hex",
);
const CARTRIDGE_TYPES = {
  0x00: { name: "ROM ONLY", mapper: "none" },
  0x01: { name: "MBC1", mapper: "MBC1" },
  0x02: { name: "MBC1+RAM", mapper: "MBC1" },
  0x03: { name: "MBC1+RAM+BATTERY", mapper: "MBC1" },
  0x05: { name: "MBC2", mapper: "MBC2" },
  0x06: { name: "MBC2+BATTERY", mapper: "MBC2" },
  0x08: { name: "ROM+RAM", mapper: "none" },
  0x09: { name: "ROM+RAM+BATTERY", mapper: "none" },
  0x0b: { name: "MMM01", mapper: "MMM01" },
  0x0c: { name: "MMM01+RAM", mapper: "MMM01" },
  0x0d: { name: "MMM01+RAM+BATTERY", mapper: "MMM01" },
  0x0f: { name: "MBC3+TIMER+BATTERY", mapper: "MBC3" },
  0x10: { name: "MBC3+TIMER+RAM+BATTERY", mapper: "MBC3" },
  0x11: { name: "MBC3", mapper: "MBC3" },
  0x12: { name: "MBC3+RAM", mapper: "MBC3" },
  0x13: { name: "MBC3+RAM+BATTERY", mapper: "MBC3" },
  0x19: { name: "MBC5", mapper: "MBC5" },
  0x1a: { name: "MBC5+RAM", mapper: "MBC5" },
  0x1b: { name: "MBC5+RAM+BATTERY", mapper: "MBC5" },
  0x1c: { name: "MBC5+RUMBLE", mapper: "MBC5" },
  0x1d: { name: "MBC5+RUMBLE+RAM", mapper: "MBC5" },
  0x1e: { name: "MBC5+RUMBLE+RAM+BATTERY", mapper: "MBC5" },
  0x20: { name: "MBC6", mapper: "MBC6" },
  0x22: { name: "MBC7+SENSOR+RUMBLE+RAM+BATTERY", mapper: "MBC7" },
  0xfc: { name: "POCKET CAMERA", mapper: "camera" },
  0xfd: { name: "BANDAI TAMA5", mapper: "TAMA5" },
  0xfe: { name: "HuC3", mapper: "HuC3" },
  0xff: { name: "HuC1+RAM+BATTERY", mapper: "HuC1" },
};
const RAM_SIZES = {
  0x00: 0,
  0x01: 2 * 1024,
  0x02: 8 * 1024,
  0x03: 32 * 1024,
  0x04: 128 * 1024,
  0x05: 64 * 1024,
};
function romSizeFromCode(code) {
  if (code >= 0x00 && code <= 0x08) {
    return 32 * 1024 * 2 ** code;
  }
  return { 0x52: 72 * 16 * 1024, 0x53: 80 * 16 * 1024, 0x54: 96 * 16 * 1024 }[code] ?? null;
}
/** Read and validate the bytes the Game Boy boot ROM actually checks. */
export async function inspectRom(romPath, projectRoot) {
  let absolute;
  if (projectRoot) {
    const root = await realpath(path.resolve(projectRoot));
    absolute = await resolveExistingWithinRoot(root, romPath);
  } else {
    absolute = await realpath(path.resolve(romPath));
  }
  const before = await fs.lstat(absolute);
  if (!before.isFile() || before.size > MAX_ROM_BYTES) {
    throw new Error("ROM must be a regular file no larger than 8 MiB");
  }
  const sameFile = (a, b) =>
    ["dev", "ino", "size", "mode", "nlink", "uid", "gid", "mtimeMs", "ctimeMs"].every((key) => a[key] === b[key]);
  const handle = await fs.open(
    absolute,
    constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0),
  );
  let bytes;
  try {
    const opened = await handle.stat();
    if (!opened.isFile() || !sameFile(before, opened)) throw new Error("ROM changed while opening");
    bytes = Buffer.alloc(before.size);
    let offset = 0;
    while (offset < bytes.length) {
      const read = await handle.read(bytes, offset, bytes.length - offset, offset);
      if (read.bytesRead === 0) throw new Error("ROM changed while reading");
      offset += read.bytesRead;
    }
    const extra = await handle.read(Buffer.alloc(1), 0, 1, offset);
    if (
      extra.bytesRead !== 0 ||
      !sameFile(opened, await handle.stat()) ||
      !sameFile(opened, await fs.lstat(absolute)) ||
      (await realpath(absolute)) !== absolute
    ) {
      throw new Error("ROM changed while reading");
    }
  } finally {
    await handle.close();
  }
  if (bytes.length < HEADER_MINIMUM_BYTES) {
    throw new Error(`ROM is too small to contain a complete Game Boy cartridge header: ${bytes.length} bytes`);
  }
  const colorFlag = bytes[0x143];
  const colorMode = colorFlag === 0xc0 ? "gbc-only" : colorFlag === 0x80 ? "gbc" : "dmg";
  const titleEnd = colorFlag === 0xc0 || colorFlag === 0x80 ? 0x143 : 0x144;
  const title = bytes.subarray(0x134, titleEnd).toString("ascii").replace(/\0.*$/, "");
  const cartridgeType = bytes[0x147];
  const cartridge = CARTRIDGE_TYPES[cartridgeType] ?? {
    name: `UNKNOWN (0x${cartridgeType.toString(16).padStart(2, "0")})`,
    mapper: "unknown",
  };
  const romSizeCode = bytes[0x148];
  const ramSizeCode = bytes[0x149];
  const headerChecksum = bytes[0x14d];
  let computedHeaderChecksum = 0;
  for (let index = 0x134; index <= 0x14c; index += 1) {
    computedHeaderChecksum = (computedHeaderChecksum - bytes[index] - 1) & 0xff;
  }
  const nintendoLogoValid = bytes.subarray(0x104, 0x134).equals(NINTENDO_LOGO);
  const headerChecksumValid = headerChecksum === computedHeaderChecksum;
  return {
    path: absolute,
    sizeBytes: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    title,
    colorMode,
    colorFlag,
    cartridgeType,
    cartridgeTypeName: cartridge.name,
    mapper: cartridge.mapper,
    romSizeCode,
    declaredRomSizeBytes: romSizeFromCode(romSizeCode),
    ramSizeCode,
    declaredRamSizeBytes: RAM_SIZES[ramSizeCode] ?? null,
    nintendoLogoValid,
    headerChecksum,
    computedHeaderChecksum,
    headerChecksumValid,
    valid: nintendoLogoValid && headerChecksumValid,
  };
}
