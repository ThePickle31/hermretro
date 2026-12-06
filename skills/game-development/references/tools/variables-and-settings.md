# Variables, settings and engine fields

These tools manage a project's named global variables, its settings (colour mode, start scene and position, player
sprite and speed, font, compiler) and its engine fields (platformer jump, top-down grid and the other movement
numbers). They change the authored project only, never a running emulator; the writing tools are refused from a
delegated subagent (`LEASE_REQUIRED`), from a conversation that is not this game's own (`GAME_CHAT_ONLY`) and while
another conversation is editing or building the project (`PROJECT_WRITER_BUSY`: wait for it to finish).

## `chromatic_variable_inspect`

Reads the project's global variables (ID, name, symbol) and the variables resource's `revision`. It does not read a
running game's values: `chromatic_emulator_debug` does.

- **Inputs:** none, for every variable; `variableId` for one (a decimal string such as `"0"`).
- **Use it:** to find a variable's ID for events (`{"type": "variable", "value": "0"}`), and before
  `chromatic_variable_set` or `chromatic_variable_delete`, to pass `revision` as their `expectedRevision`.
- **Refusals:** `VARIABLE_NOT_FOUND`: no variable has that ID.
- **Example:** `chromatic_variable_inspect {}`
- **More:** [event cookbook](../event-cookbook.md).

## `chromatic_variable_set`

Creates a named global variable or renames an existing one. Returns its ID.

- **Inputs:** `name` (required for a new variable). Leave out `variableId` to take the first free ID in 0 to 511 (the
  range the editor shows), and `symbol` to have one made from the name (`var_<name>`). `expectedRevision`:
  `revision` from `chromatic_variable_inspect` or the previous variable edit.
- **Use it:** before scripts that use the variable, so it has a name in the editor and in `chromatic_emulator_debug`.
  For several variables with other scene edits, use `variable.upsert` operations in `chromatic_scene_apply`.
- **Refusals:** `DUPLICATE_VARIABLE_SYMBOL`: another variable has that symbol; pick another name or symbol.
  `VARIABLE_LIMIT_EXCEEDED`: IDs 0 to 511 are all taken; give an explicit `variableId`. `STALE_RESOURCE`: the
  variables changed; inspect again.
- **Example:** `chromatic_variable_set {"name": "coins"}`
- **More:** [resource tools](../resource-tools.md#the-tools-by-resource).

## `chromatic_variable_delete`

Deletes a global variable that no script uses.

- **Inputs:** `variableId` (required); `expectedRevision` from `chromatic_variable_inspect`.
- **Use it:** after `chromatic_world_dependencies {"node": {"type": "variable", "id": "<id>"}, "direction": "incoming"}`
  shows nothing uses it.
- **Refusals:** `VARIABLE_IN_USE`: a script still uses it, or the references could not all be checked; remove the
  uses first. `VARIABLE_NOT_FOUND`. `STALE_RESOURCE`: inspect again.
- **Example:** `chromatic_variable_delete {"variableId": "5", "expectedRevision": "<revision>"}`

## `chromatic_settings_update`

Patches only the project settings you give, keeping the rest.

- **Inputs:** `settings` (required), with any of: `colorMode` (`mono`, `mixed` or `color`); `startSceneId`,
  `startX`, `startY`, `startDirection` (where the game starts, in tiles); `startMoveSpeed` (the player's speed in
  pixels per frame in `TOPDOWN`, `SHMUP` and `POINTNCLICK` scenes: 0.25, 0.5, 1 (default), 2, 3 or 4);
  `playerSpriteSheetId` or `defaultPlayerSprites` (a sprite per scene type); `defaultFontId`; `compilerPreset`
  (1000, 3000 (default), 50000 or 100000); `cartType`, `musicDriver` and the default palettes.
  `expectedRevision`: the project `revision` from `chromatic_project_inspect`.
- **Use it:** after `chromatic_project_inspect` (`chromatic_project_inventory` with `includeSettings: true` shows
  the current values). Player speed in `PLATFORM` and `ADVENTURE` scenes is an engine field, not
  `startMoveSpeed`.
- **Refusals:** `FONT_NOT_FOUND`: `defaultFontId` is not a font asset; nothing was written. `STALE_PROJECT_REVISION`:
  the project changed since your inspect; inspect again.
- **Example:** `chromatic_settings_update {"settings": {"startSceneId": "<scene id>", "startX": 4, "startY": 9, "startDirection": "right"}}`
- **More:** [project authoring](../project-authoring.md#semantic-tool-calls), [compiler preset](../revisions.md#compiler-preset).

## `chromatic_engine_field_inspect`

Reads the project's engine-field overrides and their resource's `revision`. It lists only the fields the project
overrides; any other field has GB Studio's default.

- **Inputs:** none, for every override; `fieldIds` for some (`["plat_jump_vel", "plat_grav"]`); `limit`.
- **Use it:** before `chromatic_engine_field_update`, for the current values and the `revision`. The defaults and
  units of the platformer, top-down and shoot-'em-up fields are in scene types.
- **Refusals:** `PROJECT_SELECTION_REQUIRED`: create or select the project first. `INVALID_INPUT`: a `fieldIds` entry is
  repeated or blank.
- **Example:** `chromatic_engine_field_inspect {"fieldIds": ["plat_jump_vel", "plat_walk_vel"]}`
- **More:** [platformer](../platformer.md), [top-down](../top-down.md), [shoot-'em-up](../shoot-em-up.md).

## `chromatic_engine_field_update`

Sets engine-field values, changing an existing override or adding one. Checkbox fields (`FEAT_*`) take numeric 0 or
1.

- **Inputs:** `updates` (required): 1 to 100 `{"id", "value"}` pairs, each id once. A value keeps the type the field
  already has (number or string). `expectedRevision`: `revision` from `chromatic_engine_field_inspect`.
- **Use it:** to change jump height, gravity, walking speed, the top-down grid and similar engine numbers. The tool
  does not check that an id is a real GB Studio field: take ids from scene types or from the inspect.
- **Refusals:** `STALE_RESOURCE`: the overrides changed; inspect again. `INVALID_INPUT`: a checkbox given something
  other than 0 or 1, a value of the wrong type, or a non-integer number. `DUPLICATE_ENGINE_FIELD_ID`: an id given
  twice.
- **Example:** `chromatic_engine_field_update {"updates": [{"id": "plat_jump_vel", "value": 20000}], "expectedRevision": "<revision>"}`
- **More:** [platformer](../platformer.md), [top-down](../top-down.md), [shoot-'em-up](../shoot-em-up.md).
