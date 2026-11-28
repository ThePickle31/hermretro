// A song or a sound read and checked by its format (UGE, MOD, WAV, VGM): what it holds, and whether GB Studio can
// play it within bounds.
import { gunzipSync } from "node:zlib";
import { GameStudioProjectError } from "../project/project-error.js";
import { assetError } from "./asset-common.js";
const UGE_NOTES = 72;
const UGE_NO_NOTE = 90;
// Compiled sizes from GB Studio's exportToC and hUGEDriver.h: a pattern row is DN(note, instrument, effect), three
// bytes; an instrument is six; a subpattern is 32 rows; the waves are 16 of 16 bytes; the song header is 21 bytes.
const UGE_PATTERN_BYTES = 64 * 3;
const UGE_SUBPATTERN_BYTES = 32 * 3;
const UGE_INSTRUMENT_BYTES = 6;
const UGE_FIXED_BYTES = 16 * 16 + 21 + 1;
// Walks a .uge as GB Studio's loadUGESong reads it and counts the bytes exportToC compiles into the song's one bank.
export function inspectUge(bytes) {
  let offset = 0;
  const need = (count) => {
    if (offset + count > bytes.length) throw new Error("the file ends early.");
  };
  const u8 = () => (need(1), bytes[offset++]);
  const u32 = () => (need(4), (offset += 4), bytes.readUInt32LE(offset - 4));
  const i32 = () => (need(4), (offset += 4), bytes.readInt32LE(offset - 4));
  const skip = (count) => (need(count), (offset += count));
  const text = () => {
    need(256);
    const value = bytes.subarray(offset + 1, offset + 1 + Math.min(bytes[offset], 255)).toString("utf8");
    offset += 256;
    return value;
  };
  const version = u32();
  if (version > 6) throw new Error(`UGE version ${version} is newer than GB Studio reads (6).`);
  const name = text();
  text();
  text();
  const instruments = [];
  for (let index = 0; index < (version < 3 ? 15 : 45); index++) {
    const type = u32();
    if (type > 2) throw new Error(`instrument ${index} has an unknown type ${type}.`);
    skip(256 + 4 + 1 + 1 + 4 + 1 + 4 + 4 + 4 + 1 + 4 + 4);
    let subpattern = null;
    if (version >= 6) {
      skip(4);
      const enabled = u8();
      const rows = Array.from({ length: 64 }, () => {
        const note = u32();
        skip(4);
        return [note, u32(), u32(), u8()].join(",");
      });
      subpattern = enabled ? rows.join(";") : null;
    } else {
      skip(12);
      if (version >= 4) {
        need(6);
        subpattern = type === 2 ? `macro:${bytes.subarray(offset, offset + 6).toString("hex")}` : null;
        offset += 6;
      }
    }
    instruments.push({ type, subpattern });
  }
  skip(16 * (version < 3 ? 33 : 32));
  const ticksPerRow = u32();
  if (version >= 6) skip(5);
  const patternCount = u32();
  if (offset + patternCount * 13 * 64 > bytes.length)
    throw new Error(`it claims ${patternCount} patterns, more than the file holds.`);
  const patterns = new Map();
  for (let index = 0; index < patternCount; index++) {
    const id = version >= 5 ? u32() : index;
    const rows = [];
    for (let row = 0; row < 64; row++) {
      const note = i32(),
        instrument = i32();
      if (version >= 6) skip(4);
      const effectCode = i32(),
        effectParam = u8();
      if (note !== UGE_NO_NOTE && (note < 0 || note >= UGE_NOTES))
        throw new Error(`pattern ${id} row ${row} plays note ${note}; GB Studio compiles notes 0–71 (C3–B8) only.`);
      if (instrument < 0 || instrument > 15 || effectCode < 0 || effectCode > 15)
        throw new Error(
          `pattern ${id} row ${row} names instrument ${instrument} or effect ${effectCode}; both run 0–15.`,
        );
      rows.push({ note, instrument, cell: `${note},${instrument},${effectCode},${effectParam}` });
    }
    // GB Studio 3.0.2 and earlier saved version 5 songs without unique pattern IDs; the loader keeps a repeat in its own slot.
    patterns.set(version === 5 && patterns.has(id) ? index : id, rows);
  }
  const orders = [];
  for (let track = 0; track < 4; track++) {
    const count = u32();
    if (count < 2) throw new Error("a channel has no pattern order.");
    need(4 * count);
    orders.push(Array.from({ length: count - 1 }, (_, index) => bytes.readUInt32LE(offset + 4 * index)));
    offset += 4 * count;
  }
  const length = orders[0].length;
  if (orders.some((order) => order.length < length))
    throw new Error("a channel's order is shorter than the first channel's.");
  const slots = patterns.size === 0 ? 0 : Math.max(...patterns.keys()) + 1;
  const sequence = orders.map((order) => order.slice(0, length));
  const missing = sequence.flat().find((pattern) => pattern >= slots);
  if (missing !== undefined) throw new Error(`the order names pattern ${missing}, which the file does not hold.`);
  const emptyPattern = Array(64).fill(`${UGE_NO_NOTE},0,0,0`).join(";");
  const compiled = new Set();
  for (const block of new Set(sequence.flat().map((pattern) => Math.floor(pattern / 4)))) {
    for (let id = block * 4; id < Math.min(block * 4 + 4, slots); id++) {
      compiled.add(
        patterns
          .get(id)
          ?.map((row) => row.cell)
          .join(";") ?? emptyPattern,
      );
    }
  }
  const types = instruments.map((instrument) => instrument.type);
  const byType = (type, index) => instruments.filter((instrument) => instrument.type === type)[index];
  const subpatterns = new Set();
  sequence.forEach((order, track) =>
    order.forEach((id) => {
      for (const row of patterns.get(id) ?? []) {
        const used =
          row.note !== UGE_NO_NOTE && row.instrument !== 0
            ? byType([0, 0, 1, 2][track], row.instrument - 1)
            : undefined;
        if (used?.subpattern) subpatterns.add(used.subpattern);
      }
    }),
  );
  const romBytes =
    compiled.size * UGE_PATTERN_BYTES +
    subpatterns.size * UGE_SUBPATTERN_BYTES +
    types.length * UGE_INSTRUMENT_BYTES +
    4 * length * 2 +
    UGE_FIXED_BYTES;
  return {
    title: name,
    ticksPerRow,
    patterns: patternCount,
    orderLength: length,
    compiledPatterns: compiled.size,
    romBytes,
  };
}
export function songTooLarge(details) {
  return `compiles to ${details.romBytes} bytes (${details.compiledPatterns} distinct patterns); a song plays from one 16 KiB ROM bank (${MAX_BANK_BYTES} bytes). Repeat sections in the order instead of writing new ones.`;
}
function inspectMod(bytes) {
  if (bytes.length < 1084) throw new Error("the file ends before its pattern table.");
  const signature = bytes.subarray(1080, 1084).toString("latin1");
  if (!["M.K.", "M!K!", "4CHN", "FLT4"].includes(signature))
    throw new Error("GB Studio converts four-channel ProTracker modules only (M.K.).");
  const songLength = bytes[950];
  if (songLength < 1 || songLength > 128) throw new Error("the song length is outside 1–128.");
  const patterns = Math.max(...bytes.subarray(952, 1080)) + 1;
  if (bytes.length < 1084 + patterns * 1024) throw new Error("the file ends inside its patterns.");
  return {
    title: bytes.subarray(0, 20).toString("latin1").replace(/\0.*$/s, "").trim(),
    patterns,
    orderLength: songLength,
  };
}
// GB Studio's compileWav (wavefile 11): it decodes PCM of 8 to 53 bits or 32- and 64-bit float with any number of
// channels, resamples a rate outside 8000-8192 Hz to 8000 Hz, mixes to mono and packs whole blocks of 32 samples,
// 18 bytes each, then a 2-byte end marker.
function inspectWav(bytes) {
  if (bytes.length < 12 || bytes.toString("latin1", 0, 4) !== "RIFF" || bytes.toString("latin1", 8, 12) !== "WAVE")
    throw new Error("it has no RIFF WAVE header.");
  let format;
  let dataBytes;
  for (let offset = 12; offset + 8 <= bytes.length;) {
    const id = bytes.toString("latin1", offset, offset + 4),
      size = bytes.readUInt32LE(offset + 4);
    if (id === "fmt " && size >= 16 && offset + 24 <= bytes.length) {
      format = {
        code: bytes.readUInt16LE(offset + 8),
        channels: bytes.readUInt16LE(offset + 10),
        sampleRate: bytes.readUInt32LE(offset + 12),
        bits: bytes.readUInt16LE(offset + 22),
      };
    } else if (id === "data") {
      dataBytes = Math.min(size, bytes.length - offset - 8);
    }
    offset += 8 + size + (size % 2);
  }
  if (!format || dataBytes === undefined) throw new Error("it needs a fmt and a data chunk.");
  const { code, channels, sampleRate, bits } = format;
  if (!(code === 1 && bits >= 8 && bits <= 53) && !(code === 3 && (bits === 32 || bits === 64))) {
    throw new Error(
      `GB Studio reads PCM of 8 bits or more, or 32- or 64-bit float; this is format ${code} with ${bits} bits.`,
    );
  }
  if (channels < 1 || (channels * bits) / 8 > 65535 || sampleRate < 1)
    throw new Error("its channel count or sample rate is out of range.");
  const frames = Math.floor(Math.floor((dataBytes * 8) / (((bits - 1) | 7) + 1)) / channels);
  const rate = sampleRate >= 8_000 && sampleRate <= 8192 ? sampleRate : 8_000;
  const samples = rate === sampleRate ? frames : Math.trunc(frames * ((rate - sampleRate) / sampleRate + 1));
  const blocks = Math.floor(samples / 32);
  if (blocks === 0)
    throw new Error(
      `it holds ${samples} samples at ${rate} Hz; GB Studio plays whole blocks of 32, so it would play nothing.`,
    );
  const romBytes = blocks * 18 + 2;
  const seconds = samples / rate;
  if (romBytes > MAX_BANK_BYTES) {
    throw new Error(
      `it lasts ${seconds.toFixed(2)} s; a sound plays from one 16 KiB ROM bank, about ${(((MAX_BANK_BYTES / 18) * 32) / 8_000).toFixed(1)} s at most.`,
    );
  }
  return { seconds: Math.round(seconds * 100) / 100, sampleRate, channels, bits, romBytes };
}
// Where GB Studio's compileVGM keeps a Game Boy register write: [group, slot] by its address.
function vgmRegisterSlot(address) {
  if (address >= 16 && address < 22) return [0, address - 16];
  if (address >= 22 && address < 32) return [1, address - 21];
  if (address >= 32 && address < 36) return [3, address - 31];
  if (address >= 36 && address < 39) return [4, address - 36];
  if (address >= 48 && address < 64) return [5, address - 48];
  return undefined;
}
// The bytes compileVGM writes for one wait: a count byte, the NR50/NR51 writes, the wave table, and each channel's
// writes when the row triggers it (NRx4).
function vgmRowBytes(row) {
  const has = (group, slot) => row.get(group)?.has(slot) === true;
  let bytes = 1;
  const master = [0, 1].filter((slot) => has(4, slot)).length;
  if (master > 0) bytes += 1 + master;
  if (row.has(5)) bytes += 17;
  for (const group of [0, 1, 2, 3]) {
    if (has(group, 4)) bytes += 1 + [0, 1, 2, 3, 4].filter((slot) => has(group, slot)).length;
  }
  return bytes;
}
function inspectVgm(bytes, compressed) {
  let data = bytes;
  if (compressed) {
    try {
      data = gunzipSync(bytes, { maxOutputLength: MAX_AUDIO_BYTES });
    } catch {
      throw new Error("the .vgz file does not unpack.");
    }
  }
  if (data.length < 132 || data.toString("latin1", 0, 4) !== "Vgm ") throw new Error("it has no Vgm header.");
  const version = data.readUInt32LE(8);
  if (version < 353) throw new Error(`VGM ${version.toString(16)} predates Game Boy support (1.61).`);
  if (data.readUInt32LE(128) === 0) throw new Error("it holds no Game Boy (DMG) sound data.");
  let offset = 52 + data.readUInt32LE(52);
  if (data.readUInt32LE(52) === 0 || offset >= data.length) throw new Error("its data offset lies outside the file.");
  let romBytes = 0;
  let row = new Map();
  for (;;) {
    const command = data[offset++];
    if (command === undefined || command === 0) throw new Error("its commands stop without the end marker (0x66).");
    if (command === 102) {
      romBytes += 2;
      break;
    }
    if (command === 179) {
      if (offset + 2 > data.length) throw new Error("a register write is cut off.");
      const slot = vgmRegisterSlot(data[offset] + 16);
      if (!slot)
        throw new Error(
          `it writes register 0x${(data[offset] + 65296).toString(16)}, which is not a Game Boy sound register.`,
        );
      offset += 2;
      row.set(slot[0], (row.get(slot[0]) ?? new Set()).add(slot[1]));
    } else if (command === 97 || command === 98 || (command >= 112 && command <= 127)) {
      offset += command === 97 ? 2 : 0;
      romBytes += vgmRowBytes(row);
      row = new Map();
    } else {
      throw new Error(
        `it uses command 0x${command.toString(16)}; GB Studio converts Game Boy register writes, waits and the end marker only.`,
      );
    }
  }
  if (romBytes > MAX_BANK_BYTES)
    throw new Error(
      `it compiles to ${romBytes} bytes; a sound plays from one 16 KiB ROM bank (${MAX_BANK_BYTES} bytes).`,
    );
  return { version: `${(version >> 8).toString(16)}.${(version & 255).toString(16).padStart(2, "0")}`, romBytes };
}
export function inspectAudio(type, extension, bytes) {
  try {
    switch (type) {
      case "uge": {
        const details = inspectUge(bytes);
        if (details.romBytes > MAX_BANK_BYTES) throw new Error(`it ${songTooLarge(details)}`);
        return details;
      }
      case "mod":
        return inspectMod(bytes);
      case "wav":
        return inspectWav(bytes);
      default:
        return inspectVgm(bytes, extension === ".vgz");
    }
  } catch (error) {
    if (error instanceof GameStudioProjectError) throw error;
    audioFormatError(type, error instanceof Error ? error.message : String(error));
  }
}
export const MAX_AUDIO_BYTES = 4 * 1024 * 1024;
export const MAX_BANK_BYTES = 16384;
export function audioFormatError(type, message) {
  assetError("INVALID_AUDIO", `Not a usable ${type} file: ${message}`);
}
