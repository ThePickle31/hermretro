import { deleteAsset, importAsset, inspectAsset, updateAsset } from "../assets/assets.js";
import { composeMusic } from "../assets/music-compose.js";
import { previewSprite, spriteContactSheet } from "../graphics/sprite-preview.js";
import { inspectSprite, updateSprite } from "../graphics/sprites.js";
import { readOnly, updateExisting } from "./annotations.js";
import { assetSchemas } from "./asset-schemas.js";
import { makeDomainHelpers } from "./domain-helpers.js";

export function registerAssetTools(server, context) {
  const { inspect, mutate, transact, authoredOutput } = makeDomainHelpers(context);
  server.registerTool(
    "asset_import",
    {
      title: "Import an image or audio asset",
      description:
        "Register project-local PNGs, music and sound effects as native assets: one with assetPath and kind, or up to 32 in assets (all or none). Music is a hUGETracker .uge or a four-channel .mod; a sound is a .wav (up to about 3.6 s) or a Game Boy .vgm/.vgz. The tool checks an audio file, writes its sidecar with an ID that stays the same, and returns a playEvent (EVENT_MUSIC_PLAY or EVENT_SOUND_PLAY_EFFECT) to add to a script; to write music from notes, use music_compose. Sprite profiles: static 16x16, directional 48x16, directional_animated 96x16, metasprite (a row of frameWidth x frameHeight frames, e.g. 32x32, built from 8x16 tiles), template. sprite.paletteIndex picks the scene sprite palette slot (0-7) for every tile. Generated profiles need the project's 8x16 sprite mode. A metasprite's collision box covers its whole frame; TOPDOWN sprites (sprite.sceneType, default the project's default scene type) on a 16 px top-down grid get a 16x16 box from the 16-pixel profiles. Each result includes the graphics analysis (status, tile budget as GB Studio compiles it, violations). replace:true with sourcePath overwrites an imported background or sprite PNG with one of the same size and keeps its ID and record, so nothing is repointed; art of another size goes to a new assetPath. native_metadata imports a complete sprite PNG/JSON pair: requires sourcePath, sprite.metadataPath, sourceSha256, metadataSha256 and a fresh whole-project expectedRevision. It creates only new outputs, supports dryRun, and returns the complete deterministic ID map with detail:'full'. Source paths stay inside the selected project. Actor rebinding is a separate guarded operation; do not replay an uncertain import.",
      inputSchema: assetSchemas.assetImport,
      annotations: updateExisting,
    },
    async (input) =>
      input.sprite?.profile === "native_metadata"
        ? transact((project, access) => importAsset(project.projectRoot, input, access))
        : mutate(
            (project, access) => importAsset(project.projectRoot, input, access),
            (result) => (result.imported ?? [result]).flatMap((asset) => [asset.assetPath, asset.metadataPath]),
          ),
  );
  server.registerTool(
    "asset_inspect",
    {
      title: "Inspect an asset",
      description:
        "Read a native background, sprite, song or sound and its sidecar metadata. Provide assetId or assetPath; if both are supplied, they must identify the same asset.",
      inputSchema: assetSchemas.assetInspect,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => inspectAsset(project.projectRoot, input, access)),
  );
  server.registerTool(
    "music_compose",
    {
      title: "Write a song",
      description:
        "Write an original song from note lists as a hUGETracker .uge under assets/music and register it with an ID that stays the same; returns the ID, the loop length and a playEvent (EVENT_MUSIC_PLAY) to add to a script. Give sections and an order, or bundled for a ready track. Channels: pulse1 (melody), pulse2 (harmony), wave (bass) and noise (drums). Each channel is a list of rows; a note rings until the next note or rest. Example section: {name:'A', pulse1:'C5:2 E5:2 G5:4 . -:3', wave:'C3:4 G2:4', noise:'kick:2 hat:2 snare:2 hat:2'}. Songs loop.",
      inputSchema: assetSchemas.musicCompose,
      annotations: updateExisting,
    },
    async (input) =>
      mutate(
        (project, access) => composeMusic(project.projectRoot, input, access),
        (result) => [result.assetPath, result.metadataPath],
      ),
  );
  server.registerTool(
    "asset_update",
    {
      title: "Update image asset",
      description:
        "Update native sidecar properties, or initialize replacement background palette assignments with copyTileColorsFrom and expectedRevision. Palette transfer preserves existing UI cells, requires equal dimensions, and supports dryRun.",
      inputSchema: assetSchemas.assetUpdate,
      annotations: updateExisting,
    },
    async (input) =>
      input.copyTileColorsFrom !== undefined
        ? transact((project, access) => updateAsset(project.projectPath, input, access))
        : mutate(
            (project, access) => updateAsset(project.projectRoot, input, access),
            (result) => [result.metadataPath],
          ),
  );
  server.registerTool(
    "asset_delete",
    {
      title: "Delete image asset",
      description:
        "Delete one unreferenced native image and its sidecar. Provide assetId or assetPath; if both are supplied, they must identify the same asset.",
      inputSchema: assetSchemas.assetDelete,
      annotations: updateExisting,
    },
    async (input) =>
      mutate(
        (project, access) => deleteAsset(project.projectRoot, input, access),
        (result) => [result.assetPath, result.metadataPath],
      ),
  );
  server.registerTool(
    "sprite_inspect",
    {
      title: "Inspect sprite animation",
      description:
        "Inspect genuine sprite states, animation slots, frame counts, object bounds, and optional bounded frame metadata.",
      inputSchema: assetSchemas.spriteInspect,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => inspectSprite(project.projectRoot, input, access)),
  );
  server.registerTool(
    "sprite_edit",
    {
      title: "Update sprite metadata",
      description: "Update native sprite animation speed, collision bounds, state settings, or displayed name.",
      inputSchema: assetSchemas.spriteUpdate,
      annotations: updateExisting,
    },
    async (input) =>
      mutate(
        (project, access) => updateSprite(project.projectRoot, input, access),
        (result) => [result.metadataPath],
      ),
  );
  server.registerTool(
    "sprite_preview",
    {
      title: "Preview authored sprite",
      description:
        "Write one labeled authored sprite frame, enlarged by default and optionally in a palette's sprite colors; this is not an emulator framebuffer. Omit outputPath for a unique capture, or supply a new PNG path.",
      inputSchema: assetSchemas.spritePreview,
      annotations: updateExisting,
    },
    async (input) => mutate((project, access) => previewSprite(project.projectRoot, input, access), authoredOutput),
  );
  server.registerTool(
    "sprite_contact_sheet",
    {
      title: "Preview sprite animation frames",
      description:
        "Write a labeled bounded sprite-source animation sheet, enlarged by default and optionally in a palette's sprite colors, without claiming genuine gameplay-frame provenance.",
      inputSchema: assetSchemas.spriteContactSheet,
      annotations: updateExisting,
    },
    async (input) =>
      mutate((project, access) => spriteContactSheet(project.projectRoot, input, access), authoredOutput),
  );
}
