# Edit and preview sprite frames

## `chromatic_sprite_inspect`

Reads a sprite's states, their animations and frame counts, its canvas and collision bounds, and its animation speed.

- **Use it:** before `chromatic_sprite_edit`, and to find the state, animation and frame indices the previews take.
- **Refusals:** `INVALID_SPRITE_RESOURCE`: the asset is not a sprite. `ASSET_NOT_FOUND`.
- **Example:** `chromatic_sprite_inspect {"assetPath": "assets/sprites/cat.png"}`

## `chromatic_sprite_edit`

Changes a sprite's metadata: name, animation speed, collision bounds, and a state's animation type and left flip.
Pixels and frame layouts stay as they are.

- **Use it:** after `chromatic_sprite_inspect`; check with it again, then in the emulator. The `bounds` fields are the
  collision box in pixels.
- **Refusals:** `INVALID_SPRITE_RESOURCE`: the asset is not a sprite, or `stateIndex` names no state.
- **Example:** `chromatic_sprite_edit {"assetPath": "assets/sprites/cat.png", "boundsX": 2, "boundsY": 0, "boundsWidth": 12, "boundsHeight": 8}`

## `chromatic_sprite_preview`

Writes one authored sprite frame as an enlarged, labelled PNG, optionally in a palette's colours. It is the source
art, not an emulator frame.

- **Use it:** after an import or a palette change, to look at the result before building. `stateIndex`,
  `animationIndex` and `frameIndex` default to 0; without `outputPath` it writes under `artifacts/sprite-previews/`.
- **Refusals:** `SPRITE_PREVIEW_OUTPUT_EXISTS`: choose a new `outputPath`. `INVALID_SPRITE_RESOURCE`: not a sprite,
  or an index names no frame. `PALETTE_NOT_FOUND`.
- **Example:** `chromatic_sprite_preview {"assetPath": "assets/sprites/cat.png", "stateIndex": 0, "animationIndex": 1, "frameIndex": 0, "paletteId": "<palette id>", "colorCorrection": "chromatic"}`
- **More:** [display colours](../../../pixel-art/references/hardware-and-imports.md#display-colors-the-chromatic-is-the-reference).

## `chromatic_sprite_contact_sheet`

Writes every frame of one sprite state (up to 32) as a labelled sheet, enlarged, optionally in a palette's colours.

- **Use it:** to review an animation's frames side by side; the emulator shows how it moves. `columns` defaults to 4.
- **Refusals:** `SPRITE_PREVIEW_OUTPUT_EXISTS`: choose a new `outputPath`. `SPRITE_PREVIEW_EMPTY`: the state has no
  visible frames. `SPRITE_PREVIEW_LIMIT`: more than 32 frames.
- **Example:** `chromatic_sprite_contact_sheet {"assetPath": "assets/sprites/cat.png", "outputPath": "artifacts/previews/cat-walk.png", "stateIndex": 0, "paletteId": "<palette id>"}`
