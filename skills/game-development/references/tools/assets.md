# Inspect, update or delete registered assets

## `chromatic_asset_inspect`

Reads one native background, sprite, song or sound with its sidecar metadata (and format details for audio).

- **Use it:** to get an asset's ID after an import, to check an import whose outcome is unclear, and before
  `chromatic_asset_update` or `chromatic_asset_delete`.
- **Refusals:** `ASSET_NOT_FOUND`: no asset has that ID or path. `ASSET_NOT_REGISTERED`: the file has no sidecar;
  register it with `chromatic_asset_import`.
- **Example:** `chromatic_asset_inspect {"assetPath": "assets/sprites/cat.png"}`

## `chromatic_asset_update`

Changes a background's or sprite's sidecar (`name`, a background's `autoColor`), or gives a replacement background
the palette assignments of an existing one. The PNG is never changed.

- **Use it:** `copyTileColorsFrom` right after importing redrawn art of the same size at a new path, before setting
  it on the scene (`chromatic_asset_import` with `replace: true` keeps the assignments without it). It takes the ID
  of the background to copy from and the project revision, and cannot be combined with `name` or `autoColor`.
  `autoColor` is for backgrounds only; turning it off checks the PNG uses only the four manual shades.
- **Refusals:** `TILE_COLORS_ALREADY_SET`: the target already has palette assignments; the copy only fills empty
  ones. `INVALID_TILE_COLOR_GRID`: the two backgrounds differ in size. `UNSUPPORTED_ASSET_KIND`: songs and sounds
  have no updatable sidecar. `STALE_PROJECT_REVISION`: read the revision again.
- **Example:** `chromatic_asset_update {"assetPath": "assets/backgrounds/town-v2.png", "copyTileColorsFrom": "<town background id>", "expectedRevision": "<project revision>", "dryRun": true}`

## `chromatic_asset_delete`

Deletes one background or sprite PNG and its sidecar when nothing uses it.

- **Use it:** after `chromatic_world_dependencies` shows no scene, actor or player setting uses it, and after moving
  those that did to another asset.
- **Refusals:** `ASSET_IN_USE`: a scene, actor or player setting still names it, or the project's dependency coverage
  is incomplete. `UNSUPPORTED_ASSET_KIND`: songs and sounds are not deleted with this tool.
- **Example:** `chromatic_asset_delete {"assetId": "<background id>"}`
