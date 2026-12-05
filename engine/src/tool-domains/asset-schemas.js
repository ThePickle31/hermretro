// The inputs of the asset tools: images, sprites and audio imported, inspected, updated and deleted, and music
// composed.
import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
import { DUTY_INSTRUMENTS, WAVE_INSTRUMENTS } from "../assets/music-compose.js";
import { BUNDLED_TRACKS } from "../assets/audio.js";
import { boundedName, boundedPath, colorCorrectionOption, identifier, revision } from "./schemas.js";
const spritePreviewColors = {
  paletteId: identifier
    .optional()
    .describe("Draw the frame in this palette's sprite colors (entries 0, 1 and 3) instead of the source shades."),
  colorCorrection: colorCorrectionOption.optional(),
};
const newAssetId = z
  .guid()
  .describe("A UUID for the new asset. Leave it out: one is made from its path, and it stays the same.");
const replaceArt = z
  .boolean()
  .describe(
    "Overwrite the background or sprite PNG already at assetPath with the same-size PNG at sourcePath, keeping its ID and record, so its scenes and actors keep using it. Leave name and sprite out. A sprite's redraw stays inside the tiles its frames already use.",
  );
const backgroundImportOptions = z.object({ autoColor: z.boolean().optional() }).strict();
const simpleSpriteImport = z
  .object({
    profile: z.enum([
      "static",
      "static16x16",
      "directional",
      "directional48x16",
      "directional_animated",
      "directional_animated96x16",
      "metasprite",
      "template",
    ]),
    templateAssetId: identifier.optional(),
    paletteIndex: z
      .number()
      .int()
      .min(0)
      .max(7)
      .optional()
      .describe("Scene sprite palette slot (0-7) every tile uses in color mode; defaults to 0."),
    frameWidth: z.number().int().min(8).max(128).optional().describe("metasprite only: frame width, a multiple of 8."),
    frameHeight: z
      .number()
      .int()
      .min(16)
      .max(128)
      .optional()
      .describe("metasprite only: frame height, a multiple of 16; the PNG is one row of frames this tall."),
    sceneType: utf16Max(z.string().trim().min(1), 64)
      .optional()
      .describe(
        "Scene type the sprite is for, e.g. TOPDOWN or PLATFORM; defaults to the project's default scene type. TOPDOWN on a 16 px top-down grid gives the 16-pixel profiles a 16x16 collision box.",
      ),
  })
  .strict();
const assetLookup = {
  assetId: identifier.optional(),
  assetPath: boundedPath.optional(),
};
const spriteLookup = {
  ...assetLookup,
  spriteId: identifier.optional(),
  includeFrames: z.boolean().optional(),
};
const songRows = utf16Max(z.string(), 8_000).describe(
  "Rows separated by spaces: a note in scientific pitch (C4, F#3, Bb5), . to rest, - to hold; :N makes a row last N rows (C4:4).",
);
const songPulseInstrument = z.enum(Object.keys(DUTY_INSTRUMENTS));
const songWaveInstrument = z.enum(Object.keys(WAVE_INSTRUMENTS));
const songPulseChannel = z
  .union([songRows, z.object({ notes: songRows, instrument: songPulseInstrument.optional() }).strict()])
  .describe("A pulse channel's rows, C2–B7, or {notes, instrument} with lead, soft, pluck, square or thin.");
const songWaveChannel = z
  .union([songRows, z.object({ notes: songRows, instrument: songWaveInstrument.optional() }).strict()])
  .describe("The wave channel's rows, C1–B6, or {notes, instrument} with bass, mellow, saw or hollow.");
export const assetSchemas = {
  assetImport: z
    .object({
      assetPath: boundedPath
        .optional()
        .describe(
          "Destination: a PNG under assets/backgrounds or assets/sprites, a .uge or .mod under assets/music, or a .wav, .vgm or .vgz under assets/sounds. Required with kind unless assets is given.",
        ),
      kind: z.enum(["background", "sprite", "music", "sound"]).optional(),
      sourcePath: boundedPath.optional(),
      name: boundedName.optional(),
      id: newAssetId.optional(),
      replace: replaceArt.optional(),
      background: backgroundImportOptions.optional(),
      sprite: z
        .discriminatedUnion("profile", [
          simpleSpriteImport,
          z
            .object({
              profile: z.literal("native_metadata"),
              metadataPath: boundedPath,
              sourceSha256: z.string().regex(/^[a-f0-9]{64}$/i),
              metadataSha256: z.string().regex(/^[a-f0-9]{64}$/i),
            })
            .strict(),
        ])
        .optional(),
      assets: z
        .array(
          z
            .object({
              assetPath: boundedPath,
              kind: z.enum(["background", "sprite", "music", "sound"]),
              sourcePath: boundedPath.optional(),
              name: boundedName.optional(),
              id: newAssetId.optional(),
              replace: replaceArt.optional(),
              background: backgroundImportOptions.optional(),
              sprite: simpleSpriteImport.optional(),
            })
            .strict(),
        )
        .min(1)
        .max(32)
        .optional()
        .describe(
          "Import several assets in one call instead of the single-asset fields; all are checked before any is written. native_metadata is not allowed here.",
        ),
      expectedRevision: revision.optional().describe("Required whole-project revision for native_metadata only."),
      dryRun: z
        .boolean()
        .optional()
        .describe("Validate the complete native_metadata import without publishing; defaults false."),
      detail: z
        .enum(["compact", "full"])
        .optional()
        .describe(
          "compact (default) returns each asset's id, paths and analysis; full adds a native_metadata import's ID map and pattern accounting.",
        ),
      // A plain object: importAsset enforces the cross-field requirements before preparing any writes.
    })
    .strict(),
  assetInspect: z.object(assetLookup).strict(),
  musicCompose: z
    .object({
      assetPath: boundedPath
        .optional()
        .describe("Destination .uge under assets/music. Defaults to assets/music/<bundled>.uge for a bundled track."),
      name: boundedName.optional(),
      id: newAssetId.optional(),
      bundled: z
        .enum(BUNDLED_TRACKS)
        .optional()
        .describe(
          "Write a bundled original track instead of sections: bright-start (bouncy title), meadow-walk (easy overworld), cave-echo (slow minor dungeon), victory-lap (fanfare).",
        ),
      ticksPerRow: z
        .number()
        .int()
        .min(2)
        .max(20)
        .optional()
        .describe(
          "Frames (1/60 s) each row lasts; with 4 rows to a beat 6 is 150 BPM, 7 about 128 (default), 8 about 112, 10 about 90.",
        ),
      instruments: z
        .object({
          pulse1: songPulseInstrument.optional(),
          pulse2: songPulseInstrument.optional(),
          wave: songWaveInstrument.optional(),
        })
        .strict()
        .optional()
        .describe(
          "The song's instrument per channel (default pulse1 lead, pulse2 soft, wave bass); a section's channel can override it.",
        ),
      sections: z
        .array(
          z
            .object({
              name: utf16Max(z.string().trim().min(1), 32),
              pulse1: songPulseChannel.optional(),
              pulse2: songPulseChannel.optional(),
              wave: songWaveChannel.optional(),
              noise: songRows
                .optional()
                .describe("Drums: kick, snare, hat, . (rest) and - (hold), each with an optional :N."),
            })
            .strict(),
        )
        .min(1)
        .max(16)
        .optional()
        .describe("Named passages. A channel left out is silent; a shorter channel holds to the section's longest."),
      order: z
        .array(utf16Max(z.string().trim().min(1), 32))
        .min(1)
        .max(64)
        .optional()
        .describe(
          "Section names in playing order, repeats allowed; defaults to each section once. The song loops back to the start.",
        ),
      overwrite: z
        .boolean()
        .optional()
        .describe("Replace the song already at assetPath, keeping its ID and every event that plays it."),
    })
    .strict(),
  assetUpdate: z
    .object({
      ...assetLookup,
      name: boundedName.optional(),
      autoColor: z.boolean().optional(),
      copyTileColorsFrom: identifier.optional(),
      expectedRevision: revision.optional(),
      dryRun: z.boolean().optional(),
    })
    .strict(),
  assetDelete: z.object(assetLookup).strict(),
  spriteInspect: z.object(spriteLookup).strict(),
  spriteUpdate: z
    .object({
      ...spriteLookup,
      name: boundedName.optional(),
      animSpeed: z.number().int().min(0).max(255).optional(),
      boundsX: z.number().int().min(-128).max(127).optional(),
      boundsY: z.number().int().min(-128).max(127).optional(),
      boundsWidth: z.number().int().min(1).max(255).optional(),
      boundsHeight: z.number().int().min(1).max(255).optional(),
      stateIndex: z
        .number()
        .int()
        .min(0)
        .max(31)
        .optional()
        .describe("Existing state to update when setting flipLeft or animationType; defaults to 0."),
      flipLeft: z.boolean().optional(),
      animationType: z.enum(["fixed", "multi", "multi_movement"]).optional(),
    })
    .strict(),
  spritePreview: z
    .object({
      ...spriteLookup,
      stateIndex: z.number().int().min(0).max(31).optional(),
      animationIndex: z.number().int().min(0).max(7).optional(),
      frameIndex: z.number().int().min(0).max(31).optional(),
      outputPath: boundedPath.optional(),
      scale: z
        .number()
        .int()
        .min(1)
        .max(8)
        .optional()
        .describe("Integer enlargement; defaults to the largest that keeps the frame within 128 pixels."),
      ...spritePreviewColors,
    })
    .strict(),
  spriteContactSheet: z
    .object({
      ...spriteLookup,
      outputPath: boundedPath,
      columns: z.number().int().min(1).max(8).optional(),
      scale: z
        .number()
        .int()
        .min(1)
        .max(8)
        .optional()
        .describe("Integer enlargement; defaults to the largest that keeps each frame within 64 pixels."),
      stateIndex: z.number().int().min(0).max(31).optional(),
      ...spritePreviewColors,
    })
    .strict(),
};
