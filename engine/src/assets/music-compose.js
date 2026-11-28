// A song composed from its sections (music_compose): each channel's rows, instruments and drums, written as a UGE file
// GB Studio's tracker plays.
import { assetError, assertDistributedProject, RESOURCE_ID, ensureName } from "./asset-common.js";
import {
  BUNDLED_TRACKS,
  BUNDLED_MUSIC,
  audioDestination,
  onDiskSpelling,
  claimAudio,
  audioMetadata,
  readBoundedAudio,
  audioResult,
  GB_FRAMES_PER_SECOND,
} from "./audio.js";
import { readFile, rm } from "node:fs/promises";
import path from "node:path";
import {
  projectRelativePath,
  resolveProjectPath,
  projectPathExists,
  readProjectJson,
  stableResourceId,
  writeProjectBytesAtomic,
  writeProjectJsonAtomic,
} from "../project/project-files.js";
import { inspectUge, songTooLarge, MAX_BANK_BYTES } from "./audio-inspect.js";
const TRACKER_ROWS = 64;
const NOTE_STEPS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const DUTY_INSTRUMENTS = {
  lead: { dutyCycle: 2, initialVolume: 12, volumeSweepChange: -1 },
  soft: { dutyCycle: 1, initialVolume: 8, volumeSweepChange: -1 },
  pluck: { dutyCycle: 1, initialVolume: 13, volumeSweepChange: -5 },
  square: { dutyCycle: 2, initialVolume: 10, volumeSweepChange: 0 },
  thin: { dutyCycle: 0, initialVolume: 10, volumeSweepChange: -2 },
};
const WAVE_SHAPES = {
  triangle: Array.from({ length: 32 }, (_, index) => (index < 16 ? index : 31 - index)),
  saw: Array.from({ length: 32 }, (_, index) => index >> 1),
  square: Array.from({ length: 32 }, (_, index) => (index < 16 ? 15 : 0)),
};
export const WAVE_INSTRUMENTS = {
  bass: { shape: "triangle", volume: 1 },
  mellow: { shape: "triangle", volume: 2 },
  saw: { shape: "saw", volume: 2 },
  hollow: { shape: "square", volume: 3 },
};
const DRUMS = {
  kick: { note: 12, initialVolume: 15, volumeSweepChange: -6, length: 24 },
  snare: { note: 36, initialVolume: 12, volumeSweepChange: -4, length: 32 },
  hat: { note: 56, initialVolume: 8, volumeSweepChange: -7, length: 8 },
};
const CHANNELS = ["pulse1", "pulse2", "wave", "noise"];
const DEFAULT_INSTRUMENTS = { pulse1: "lead", pulse2: "soft", wave: "bass" };
function composeError(message) {
  assetError("INVALID_SONG", message);
}
function noteIndex(token, channel, where) {
  const match = /^([A-G])(#|b)?([0-9])$/.exec(token);
  if (!match) composeError(`${where}: "${token}" is not a note (C4, F#3, Bb5), a rest (.) or a hold (-).`);
  const pitch = Number(match[3]) * 12 + NOTE_STEPS[match[1]] + (match[2] === "#" ? 1 : match[2] === "b" ? -1 : 0);
  const index = pitch - (channel === "wave" ? 12 : 24);
  if (index < 0 || index > 71) {
    composeError(
      `${where}: ${token} is outside the ${channel === "wave" ? "wave channel's C1–B6" : "pulse channels' C2–B7"} range.`,
    );
  }
  return index;
}
function channelRows(text, channel, instrument, where) {
  const rows = [];
  for (const word of text.split(/\s+/).filter((item) => item && item !== "|")) {
    const [token, count = "1"] = word.split(":");
    const length = Number(count);
    if (!/^[0-9]+$/.test(count) || length < 1 || length > TRACKER_ROWS * 4) {
      composeError(`${where}: "${word}" needs a length of 1–${TRACKER_ROWS * 4} rows after the colon.`);
    }
    let first;
    if (token === "-") first = {};
    else if (token === ".") first = { cut: true };
    else if (channel === "noise") {
      if (!Object.hasOwn(DRUMS, token))
        composeError(`${where}: "${token}" is not a drum (kick, snare, hat), a rest (.) or a hold (-).`);
      first = { note: DRUMS[token].note, instrument: Object.keys(DRUMS).indexOf(token) };
    } else {
      first = { note: noteIndex(token, channel, where), instrument };
    }
    rows.push(first, ...Array.from({ length: length - 1 }, () => ({})));
  }
  return rows;
}
function composeSections(spec) {
  const used = { duty: [], wave: [] };
  const instrumentIndex = (channel, preset) => {
    const kind = channel === "wave" ? "wave" : "duty";
    const table = kind === "wave" ? WAVE_INSTRUMENTS : DUTY_INSTRUMENTS;
    if (!Object.hasOwn(table, preset))
      composeError(`${channel} has no instrument "${preset}" (${Object.keys(table).join(", ")}).`);
    if (!used[kind].includes(preset)) used[kind].push(preset);
    return used[kind].indexOf(preset);
  };
  const sections = new Map();
  for (const section of spec.sections) {
    if (sections.has(section.name)) composeError(`Two sections are named "${section.name}".`);
    const channels = {};
    for (const channel of CHANNELS) {
      const value = section[channel];
      const where = `section "${section.name}" ${channel}`;
      if (value === undefined) {
        channels[channel] = [{ cut: true }];
        continue;
      }
      const notes = typeof value === "string" ? value : value.notes;
      const preset =
        (typeof value === "string" ? undefined : value.instrument) ??
        spec.instruments?.[channel] ??
        DEFAULT_INSTRUMENTS[channel];
      channels[channel] = channelRows(
        notes,
        channel,
        channel === "noise" ? undefined : instrumentIndex(channel, preset),
        where,
      );
    }
    const length = Math.max(...Object.values(channels).map((rows) => rows.length));
    if (length > TRACKER_ROWS * 4)
      composeError(`Section "${section.name}" runs ${length} rows; a section holds at most ${TRACKER_ROWS * 4}.`);
    sections.set(section.name, { length, channels });
  }
  const order = spec.order ?? spec.sections.map((section) => section.name);
  const streams = Object.fromEntries(CHANNELS.map((channel) => [channel, []]));
  for (const name of order) {
    const section = sections.get(name);
    if (!section) composeError(`order names "${name}", which is not a section.`);
    for (const channel of CHANNELS) {
      const rows = section.channels[channel];
      streams[channel].push(...rows, ...Array.from({ length: section.length - rows.length }, () => ({})));
    }
  }
  const rows = streams.pulse1.length;
  if (rows > TRACKER_ROWS * 64)
    composeError(`The song runs ${rows} rows; at most ${TRACKER_ROWS * 64} (64 patterns) fit.`);
  return { streams, rows, used };
}
function emptySubpattern() {
  return Array.from({ length: 64 }, () => ({ note: null, jump: 0, effectCode: 0, effectParam: 0 }));
}
function buildSong(spec) {
  const { streams, rows, used } = composeSections(spec);
  const blocks = Math.ceil(rows / TRACKER_ROWS);
  const cell = (row) =>
    row.cut
      ? { note: null, instrument: null, effectCode: 14, effectParam: 0 }
      : { note: row.note ?? null, instrument: row.instrument ?? null, effectCode: null, effectParam: null };
  const patterns = [];
  for (let block = 0; block < blocks; block++) {
    for (const channel of CHANNELS) {
      const slice = streams[channel].slice(block * TRACKER_ROWS, (block + 1) * TRACKER_ROWS);
      patterns.push([...slice, ...Array.from({ length: TRACKER_ROWS - slice.length }, () => ({}))].map(cell));
    }
  }
  // A song that ends mid-pattern breaks to the next order (D01) on its last row. When every channel cuts there, the
  // break goes on the silent row after it, unless that row ends the pattern anyway.
  let played = rows;
  if (rows % TRACKER_ROWS !== 0) {
    const lastBlock = patterns.slice(-4);
    let last = (rows - 1) % TRACKER_ROWS;
    if (lastBlock.every((pattern) => pattern[last].effectCode !== null)) {
      last += 1;
      played += 1;
    }
    if (last < TRACKER_ROWS - 1) {
      const target = [...lastBlock].reverse().find((pattern) => pattern[last].effectCode === null);
      target[last] = { ...target[last], effectCode: 13, effectParam: 1 };
    }
  }
  const blank = {
    name: "",
    length: null,
    dutyCycle: 0,
    initialVolume: 0,
    volumeSweepChange: 0,
    volume: 0,
    waveIndex: 0,
    bitCount: 15,
    subpatternEnabled: false,
    subpattern: emptySubpattern(),
  };
  const fill = (items) => Array.from({ length: 15 }, (_, index) => ({ ...blank, ...items[index] }));
  const shapes = [...new Set(used.wave.map((preset) => WAVE_INSTRUMENTS[preset].shape))];
  return {
    name: spec.title ?? "",
    ticksPerRow: spec.ticksPerRow ?? 7,
    rows: played,
    duty: fill(used.duty.map((preset) => ({ name: preset, ...DUTY_INSTRUMENTS[preset] }))),
    wave: fill(
      used.wave.map((preset) => ({
        name: preset,
        volume: WAVE_INSTRUMENTS[preset].volume,
        waveIndex: shapes.indexOf(WAVE_INSTRUMENTS[preset].shape),
      })),
    ),
    noise: fill(Object.entries(DRUMS).map(([name, drum]) => ({ name, ...drum }))),
    waves: Array.from({ length: 16 }, (_, index) => WAVE_SHAPES[shapes[index]] ?? Array(32).fill(0)),
    patterns,
    blocks,
  };
}
function encodeUge(song) {
  const chunks = [];
  const u8 = (value) => chunks.push(Buffer.from([value & 255]));
  const u32 = (value) => {
    const bytes = Buffer.alloc(4);
    bytes.writeUInt32LE(value >>> 0);
    chunks.push(bytes);
  };
  const text = (value) => {
    const bytes = Buffer.alloc(256);
    const encoded = Buffer.from(value, "utf8").subarray(0, 255);
    bytes[0] = encoded.length;
    encoded.copy(bytes, 1);
    chunks.push(bytes);
  };
  const envelope = (instrument) => {
    u8(instrument.initialVolume);
    u32(instrument.volumeSweepChange < 0 ? 1 : 0);
    u8(instrument.volumeSweepChange ? 8 - Math.abs(instrument.volumeSweepChange) : 0);
  };
  const instrument = (type, item) => {
    u32(type);
    text(item.name);
    u32(item.length === null ? 0 : (type === 1 ? 256 : 64) - item.length);
    u8(item.length === null ? 0 : 1);
    if (type === 1) {
      u8(0);
      u32(0);
      u8(0);
    } else {
      envelope(item);
    }
    u32(0);
    u32(0);
    u32(0);
    u8(type === 0 ? item.dutyCycle : 0);
    u32(type === 1 ? item.volume : 0);
    u32(type === 1 ? item.waveIndex : 0);
    u32(type === 2 && item.bitCount === 7 ? 1 : 0);
    u8(item.subpatternEnabled ? 1 : 0);
    for (const row of item.subpattern) {
      u32(row.note ?? 90);
      u32(0);
      u32(row.jump);
      u32(row.effectCode);
      u8(row.effectParam);
    }
  };
  u32(6);
  text(song.name);
  text("");
  text("");
  song.duty.forEach((item) => instrument(0, item));
  song.wave.forEach((item) => instrument(1, item));
  song.noise.forEach((item) => instrument(2, item));
  song.waves.forEach((wave) => chunks.push(Buffer.from(wave)));
  u32(song.ticksPerRow);
  u8(0);
  u32(0);
  u32(song.patterns.length);
  song.patterns.forEach((pattern, index) => {
    u32(index);
    for (const row of pattern) {
      u32(row.note ?? 90);
      u32(row.instrument === null ? 0 : row.instrument + 1);
      u32(0);
      u32(row.effectCode ?? 0);
      u8(row.effectParam ?? 0);
    }
  });
  for (let track = 0; track < 4; track++) {
    u32(song.blocks + 1);
    for (let block = 0; block < song.blocks; block++) u32(block * 4 + track);
    u32(0);
  }
  for (let routine = 0; routine < 16; routine++) u32(0);
  return Buffer.concat(chunks);
}
async function bundledTrack(name) {
  if (!BUNDLED_TRACKS.includes(name))
    composeError(`There is no bundled track "${name}" (${BUNDLED_TRACKS.join(", ")}).`);
  return JSON.parse(await readFile(path.join(BUNDLED_MUSIC, `${name}.json`), "utf8"));
}
export async function composeMusic(projectRoot, input, access) {
  const root = await assertDistributedProject(projectRoot, access);
  if (
    input.bundled !== undefined &&
    (input.sections !== undefined ||
      input.order !== undefined ||
      input.instruments !== undefined ||
      input.ticksPerRow !== undefined)
  ) {
    composeError("bundled writes a finished track; leave out sections, order, instruments and ticksPerRow.");
  }
  if (input.bundled === undefined && input.sections === undefined)
    composeError("Give sections (with an optional order), or a bundled track.");
  const spec = input.bundled === undefined ? input : await bundledTrack(input.bundled);
  const assetPath = input.assetPath ?? (input.bundled ? `assets/music/${input.bundled}.uge` : undefined);
  const target = audioDestination(root, assetPath, "music");
  if (target.type !== "uge") assetError("INVALID_ASSET_PATH", "A composed song is written as a .uge file.");
  if (input.id !== undefined && !RESOURCE_ID.test(input.id)) {
    assetError("INVALID_RESOURCE_ID", "A song ID must be a valid UUID.");
  }
  const destination = await onDiskSpelling(root, target.folder, target.destination);
  const relativeDestination = projectRelativePath(root, destination);
  const sidecar = `${destination}.gbsres`;
  await resolveProjectPath(root, sidecar);
  const existing = (await projectPathExists(root, destination)) || (await projectPathExists(root, sidecar));
  if (existing && !input.overwrite) {
    assetError(
      "ASSET_ALREADY_EXISTS",
      `${relativeDestination} already exists; pass overwrite to replace the song and keep its ID.`,
      destination,
    );
  }
  const previous =
    existing && (await projectPathExists(root, sidecar)) ? await readProjectJson(root, sidecar) : undefined;
  if (previous !== undefined && previous._resourceType !== "music") {
    assetError("UNSUPPORTED_ASSET_KIND", `${relativeDestination}.gbsres is not music metadata.`, sidecar);
  }
  if (previous !== undefined && input.id !== undefined && input.id !== previous.id) {
    assetError("INVALID_INPUT", "overwrite keeps the song's ID; leave id out or give the existing one.");
  }
  const song = buildSong({ ...spec, title: input.name ?? spec.title });
  const bytes = encodeUge(song);
  const compiled = inspectUge(bytes);
  if (compiled.romBytes > MAX_BANK_BYTES) composeError(`The song ${songTooLarge(compiled)}`);
  const filename = path.relative(target.folder, destination).split(path.sep).join("/");
  const name = ensureName(input.name ?? previous?.name ?? spec.title ?? path.basename(filename, ".uge"));
  let metadata;
  if (previous !== undefined) {
    metadata = { ...previous, name, filename, type: "uge" };
  } else {
    const id = input.id ?? stableResourceId("asset", "music", relativeDestination);
    const symbol = await claimAudio(
      root,
      access,
      { claimedIds: new Set(), claimedPaths: new Set() },
      { kind: "music", destination, id, name },
    );
    metadata = audioMetadata("music", { id, name, symbol, filename, type: "uge" });
  }
  // The song and its sidecar publish together: a song left without its sidecar would refuse the next attempt.
  const before = (await projectPathExists(root, destination)) ? await readBoundedAudio(root, destination) : undefined;
  await writeProjectBytesAtomic(root, destination, bytes);
  try {
    await writeProjectJsonAtomic(root, sidecar, metadata);
  } catch (error) {
    if (before === undefined) await rm(destination, { force: true });
    else await writeProjectBytesAtomic(root, destination, before);
    throw error;
  }
  return audioResult(metadata, relativeDestination, {
    ...(input.bundled === undefined ? {} : { bundled: input.bundled }),
    ...(previous === undefined ? {} : { replaced: true }),
    ticksPerRow: song.ticksPerRow,
    rows: song.rows,
    patterns: song.blocks * 4,
    romBytes: compiled.romBytes,
    loopSeconds: Math.round(((song.rows * song.ticksPerRow) / GB_FRAMES_PER_SECOND) * 10) / 10,
  });
}
