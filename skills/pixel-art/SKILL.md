---
name: pixel-art
description: "Create sprites, backgrounds, animations and covers."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, pixel-art, palettes]
    related_skills: [hermretro:game-development, hermretro:c-game-development, hermretro:rom-debugging]
---

# Make art for the selected game

Check the game's kind, dimensions, palette and current stage. Keep approved art and source files.
Use `skill_view("hermretro:pixel-art", file_path="references/native-pixel-tools.md")` for a specific page.
For another skill, use its own name and relative path.

## Choose a workflow

- **Exact pixels, gameplay rooms, repeatable tiles or manual art**. Use [native tools](references/native-pixel-tools.md).
  Use [tilemaps](../game-development/references/tilemaps.md) for GB Studio rooms.
- **New static sprite**. Match the project size and style. For an unconstrained design start at 32 × 32.
  Use the [recoverable grid](references/prompting-recoverable-grids.md) only after the capability check below.
- **Animation**. Keep the approved still. Author frames natively with [animation guidance](references/prompting-grid-animation.md).
- **Colour title, ending, still or cover**. Use [paint and reduce](references/painted-art.md) if generation is
  available, otherwise native pixels. Use a separate original composition for the cover.
- **Existing file**. Preserve layers and exact pixels where required. See [interchange](references/authoring-and-interchange.md).

## Check for image generation

Look for `image_generate` in the available tools or via `tool_search`. Read the actual input schema **before
spending on a grid design**. The second call must edit the blank chart as image one and accept a separate
design as image two in the same call. A style reference alone cannot do that. If either input is unsupported,
the capability is unclear, generation is off or the tool refuses, draw natively. Never pay for a capability
probe. Explain the fallback once if the user requested generation.

## In hermretro

Mirror asset paths under `art/` for sources and scripts. Keep covers in `art/cover/`. Use lowercase dashed
filenames. Give file and image inspection tools absolute paths from `projectRoot`.
Check [hardware limits](references/hardware-and-imports.md) with
[`chromatic_graphics_analyze`](../game-development/references/tools/art.md). Fix colour and tile violations
before importing. Specify `kind:"sprite"` for sprites and `kind:"background"` for backgrounds in both engines.
Use the tool's tile count, which accounts for flips and hardware colour conversion.

- **GB Studio**. Pass the actual `colorMode`. Import a checked PNG with `chromatic_asset_import` using
  project-relative `sourcePath` and `assetPath`. A rejected analysis can still leave a written asset.
  Use `replace:true` only for a compatible same-size redraw. Check sprite palette entries 0, 1 and 3,
  metadata and existing frame tiles. Use `chromatic_sprite_preview` or `chromatic_graphics_preview_scene` before building.
- **C**. Put runtime PNGs under `assets/sprites/` or `assets/backgrounds/`. Omit `colorMode` in analysis.
  Use [`chromatic_graphics_to_c`](../game-development/references/tools/conversion.md) and its returned drawing instructions. See [C art](../c-game-development/references/art.md).
  Reconvert after edits and check the running ROM.
- **Cover**. Make an opaque, non-interlaced 160×144 PNG, 3–32 colours, at most 512 KiB. Keep the character
  and title readable. Never reuse an unchanged asset or title screen. Pass the approved file as `cover`
  to `chromatic_game_info`. Cover files have no gameplay tile budget.

## Review

Read the sprite as a silhouette on both the busiest and quietest backgrounds. Distinguish hazards from
collectibles by shape even in monochrome. Check every facing for consistent feet, outlines and proportions.
Step one animation cycle and watch it at speed. Look for foot sliding, flashing edges, uneven holds,
lost contrast and a visible loop seam. See [art direction](references/genre-art-direction.md) when choosing a style.

Use `colorCorrection:"chromatic"` where supported. For existing art show the actual file on its own line
as `MEDIA:<absolute path>`. The Build page animates GB Studio sprites with frame metadata. Check C motion in the running game. During a staged review use the requested
assets or captures with `chromatic_plan_review` and stop. For final delivery verify the running game in
the emulator and follow `hermretro:rom-debugging`.
