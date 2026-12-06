# Scenes, actors and triggers

These tools read, create, change and delete a game's scenes and the actors and triggers in them, one at a time or as
one batch. Every writing tool here keeps resource IDs, symbols and unrelated scripts, and is refused from a
delegated subagent (`LEASE_REQUIRED`), from a conversation that is not this game's own (`GAME_CHAT_ONLY`) and while
another conversation is editing or building the project (`PROJECT_WRITER_BUSY`: wait for it to finish).

## `chromatic_scene_inspect`

Reads a scene with up to 25 of its actors and 25 triggers, without their scripts by default. Returns two
revisions: `revision` (the whole project) and `sceneRevision` (this scene's own resource).

- **Inputs:** `sceneId` (required). `includeScripts: true` to include scripts; `maxActors`, `maxTriggers`,
  `maxEvents` to raise the limits. Check `truncated` for anything left out.
- **Use it:** before editing a scene. Pass `revision` to `chromatic_scene_apply` or `chromatic_scene_delete`, and
  `sceneRevision` to `chromatic_trigger_create`. For one script, use `chromatic_script_inspect` instead of
  `includeScripts`.
- **Refusals:** `SCENE_NOT_FOUND`: find the scene's ID with `chromatic_project_inventory`.
- **Example:** `chromatic_scene_inspect {"sceneId": "<scene id>"}`
- **More:** [project authoring](../project-authoring.md#semantic-tool-calls).

## `chromatic_scene_create`

Creates one scene and returns its ID.

- **Inputs:** `name` (required). `type`: a scene type such as `TOPDOWN`, `PLATFORM`, `ADVENTURE`, `SHMUP`,
  `POINTNCLICK` or `LOGO` (default: the project's default scene type). `width` and `height` in tiles (default 20 by
  18, one screen). `backgroundId`: an imported background. `x` and `y` are only the scene's place on the editor's
  canvas, not gameplay.
- **Use it:** after importing its background with `chromatic_asset_import`; then add actors, triggers, collisions
  and scripts with the returned ID.
- **Refusals:** `INVALID_EVENT`: a script given in `properties` holds an event GB Studio cannot compile; the message
  names the fix.
- **Example:** `chromatic_scene_create {"name": "East Meadow", "type": "TOPDOWN", "width": 20, "height": 18, "backgroundId": "<background id>"}`
- **More:** [platformer](../platformer.md), [top-down](../top-down.md), [shoot-'em-up](../shoot-em-up.md), [scene-mode starting points](../project-authoring.md#scene-mode-starting-points).

## `chromatic_scene_update`

Changes an existing scene's name, type, size, background or other editable properties, keeping everything else.

- **Inputs:** `sceneId` (required) and only the fields to change. `properties` for other editable scene fields.
- **Use it:** after `chromatic_scene_inspect`. To change several things in the scene at once, use a `scene.update`
  operation in `chromatic_scene_apply`.
- **Refusals:** `BACKGROUND_NOT_FOUND`: `backgroundId` is not an imported background. `INVALID_INPUT`: among
  others, resizing a scene that already has a collision grid is refused.
- **Example:** `chromatic_scene_update {"sceneId": "<scene id>", "backgroundId": "<new background id>"}`
- **More:** [resource tools](../resource-tools.md).

## `chromatic_scene_apply`

Applies 1 to 100 ordered edits to one scene in one call: `actor.create`, `actor.update`, `actor.delete`,
`trigger.create`, `trigger.update`, `trigger.delete`, `event.edit` (a script edit), `scene.transition`,
`scene.update`, `collision.edit`, `variable.upsert` and `variable.delete`. Later operations can use resources made
earlier in the batch.

- **Inputs:** `sceneId` (required). `operations`: the list, each with its `type` and the same fields as the
  matching single tool; or, for a long batch, `operationsPath`: a JSON file in the game's `scratch/` folder
  (`scratch/ops.json`, at most 1 MiB). `expectedRevision`: `revision` from `chromatic_scene_inspect`. `dryRun:
  true` checks the batch and writes nothing.
- **Use it:** for related edits that belong together (a door: its trigger, the transition and the collision).
  Dry-run first, then apply with the file unchanged. `changedPaths` lists the files that changed. Rollback after a
  failure is best effort, not atomic across files (`transactionGuarantee`).
- **Refusals:** `STALE_PROJECT_REVISION`: the project changed since your inspect; inspect again and rebuild the
  batch. `RESOURCE_IN_USE`: a deleted resource is still referenced; see `chromatic_world_dependencies`.
  `INVALID_EVENT`: an event in the batch cannot compile; the message names the fix. `OPERATIONS_FILE`: the file is
  missing, too large, not JSON, outside the project or the Hermes scratch folder, or given with `operations`.
  `TRANSACTION_RECOVERY_CONFLICT`: an outside change blocked a rollback; reread the affected resources before
  anything else. Nothing is applied when the batch is refused before writing.
- **Example:** `chromatic_scene_apply {"sceneId": "<scene id>", "expectedRevision": "<revision>", "dryRun": true, "operations": [{"type": "actor.create", "name": "Butterfly", "x": 6, "y": 4, "spriteSheetId": "<sprite id>"}, {"type": "collision.edit", "edits": [{"shape": "rectangle", "x": 0, "y": 0, "width": 20, "height": 1, "value": 15}]}]}`
- **More:** [batched scene edits](../resource-tools.md#batched-scene-edits), [event cookbook](../event-cookbook.md).

## `chromatic_scene_delete`

Deletes a scene that nothing refers to, with its actors and triggers.

- **Inputs:** `sceneId` (required); `expectedRevision`: `revision` from `chromatic_scene_inspect`; `dryRun: true` to
  preview.
- **Use it:** after checking `chromatic_world_dependencies` for the scene (incoming), and a
  `chromatic_project_refresh {"mode": "strong"}` if files may have changed outside the tools.
- **Refusals:** `RESOURCE_IN_USE`: the scene is the start scene, or something still refers to it (the message names
  a few); change the start scene or the references first. `STALE_PROJECT_REVISION`: inspect again.
- **Example:** `chromatic_scene_delete {"sceneId": "<scene id>", "expectedRevision": "<revision>", "dryRun": true}`

## `chromatic_actor_inspect`

Reads one actor, with its scripts, and its resource `revision`.

- **Inputs:** `sceneId` and `actorId` (required).
- **Use it:** before `chromatic_actor_update` or `chromatic_actor_delete`, to pass `revision` as their
  `expectedRevision`. For one of its scripts with the revision a script edit needs, use `chromatic_script_inspect`.
- **Refusals:** `ACTOR_NOT_FOUND`, `SCENE_NOT_FOUND`: find the IDs with `chromatic_project_inventory`.
- **Example:** `chromatic_actor_inspect {"sceneId": "<scene id>", "actorId": "<actor id>"}`

## `chromatic_actor_create`

Creates an actor in a scene, optionally with a sprite, a facing direction, a tile position and dialogue (an
`EVENT_TEXT` in its interact script). Returns the actor's ID.

- **Inputs:** `sceneId` and `name` (required). `x`, `y`: gameplay tiles inside the scene. `spriteSheetId`: an
  imported sprite. `direction`: `up`, `down`, `left` or `right`. `dialogue`, with `validation: "reject"` to refuse
  text that does not fit, or `wrap: "word"` and `paginate: true` to fit it. `properties` for other actor fields
  (scripts such as `startScript` or `updateScript`); the engine gives every event its own ID.
- **Use it:** after the scene and the sprite exist. Then script it with `chromatic_script_edit`.
- **Refusals:** `SPRITE_NOT_FOUND`: import the sprite first. `ACTOR_OUT_OF_BOUNDS`: the position is outside the
  scene. `ACTOR_PALETTE_UNSUPPORTED`: GB Studio ignores an actor `paletteId`; the sprite's tile palettes choose its
  colours. `INVALID_PROPERTY`: `properties` sets a field the engine owns (`id`, `symbol`). `INVALID_EVENT`: a script
  event cannot compile. `DIALOGUE_OVERFLOW`: with `validation: "reject"`, the text does not fit; nothing was
  created.
- **Example:** `chromatic_actor_create {"sceneId": "<scene id>", "name": "Old Tortoise", "x": 8, "y": 7, "direction": "down", "spriteSheetId": "<sprite id>", "dialogue": "Slow and steady, little cat."}`
- **More:** [project authoring](../project-authoring.md#semantic-tool-calls), [GB Studio behaviours](../gb-studio-behaviours.md).

## `chromatic_actor_update`

Changes one actor's name, position, sprite, direction or other editable fields, keeping its ID, symbol and
unrelated scripts. Renaming may give it a new symbol.

- **Inputs:** `sceneId` and `actorId` (required), then only the fields to change. `expectedRevision`: `revision`
  from `chromatic_actor_inspect`.
- **Use it:** after `chromatic_actor_inspect`. To change one event in its script, use `chromatic_script_edit`.
- **Refusals:** `REVISION_MISMATCH`: the actor changed since your inspect; inspect again. `ACTOR_NOT_FOUND`,
  `SPRITE_NOT_FOUND`, `ACTOR_OUT_OF_BOUNDS`, `ACTOR_PALETTE_UNSUPPORTED`, `INVALID_PROPERTY`: as for
  `chromatic_actor_create`.
- **Example:** `chromatic_actor_update {"sceneId": "<scene id>", "actorId": "<actor id>", "x": 9, "y": 7, "expectedRevision": "<revision>"}`

## `chromatic_actor_delete`

Deletes one actor that nothing refers to.

- **Inputs:** `sceneId` and `actorId` (required); `expectedRevision` from `chromatic_actor_inspect`.
- **Use it:** after checking `chromatic_world_dependencies {"node": {"type": "actor", "id": "<actor id>"}, "direction": "incoming"}`.
- **Refusals:** `RESOURCE_REFERENCED`: a script still refers to the actor, or the references could not all be
  checked; remove the references first. `REVISION_MISMATCH`: inspect again.
- **Example:** `chromatic_actor_delete {"sceneId": "<scene id>", "actorId": "<actor id>", "expectedRevision": "<revision>"}`

## `chromatic_trigger_inspect`

Reads one trigger, its bounds and scripts, and its resource `revision`.

- **Inputs:** `sceneId` and `triggerId` (required).
- **Use it:** before `chromatic_trigger_update` or `chromatic_trigger_delete`, to pass `revision` as their
  `expectedRevision`.
- **Refusals:** `TRIGGER_NOT_FOUND`, `SCENE_NOT_FOUND`: find the IDs with `chromatic_project_inventory`.
- **Example:** `chromatic_trigger_inspect {"sceneId": "<scene id>", "triggerId": "<trigger id>"}`

## `chromatic_trigger_create`

Creates a rectangular trigger in a scene and returns its ID. Its script runs when the player enters it.

- **Inputs:** `sceneId`, `name`, `x` and `y` (required, in tiles). `width`, `height` (default 1 by 1).
  `expectedRevision`: `sceneRevision` from `chromatic_scene_inspect`, not the project `revision`.
- **Use it:** for doors, exits and areas that start a script. Then give it a script: `chromatic_script_transition`
  for a scene switch, `chromatic_script_edit` for other events.
- **Refusals:** `TRIGGER_OUT_OF_BOUNDS`: the rectangle reaches outside the scene. `REVISION_MISMATCH`: the scene
  changed; inspect it again. `INVALID_EVENT`: a script given in `properties` cannot compile.
- **Example:** `chromatic_trigger_create {"sceneId": "<scene id>", "name": "East Gate", "x": 19, "y": 8, "width": 1, "height": 2, "expectedRevision": "<sceneRevision>"}`
- **More:** [scene switch](../event-cookbook.md#scene-switch).

## `chromatic_trigger_update`

Changes one trigger's name, position, size or other editable fields, keeping its ID and scripts.

- **Inputs:** `sceneId` and `triggerId` (required), then only the fields to change. `expectedRevision`: `revision`
  from `chromatic_trigger_inspect`.
- **Use it:** after `chromatic_trigger_inspect`. Its script is changed with `chromatic_script_edit`.
- **Refusals:** `REVISION_MISMATCH`: inspect again. `TRIGGER_OUT_OF_BOUNDS`, `TRIGGER_NOT_FOUND`.
- **Example:** `chromatic_trigger_update {"sceneId": "<scene id>", "triggerId": "<trigger id>", "y": 7, "height": 3, "expectedRevision": "<revision>"}`

## `chromatic_trigger_delete`

Deletes one trigger that nothing refers to.

- **Inputs:** `sceneId` and `triggerId` (required); `expectedRevision` from `chromatic_trigger_inspect`.
- **Use it:** after checking `chromatic_world_dependencies` for the trigger (incoming).
- **Refusals:** `RESOURCE_REFERENCED`: something still refers to it, or the references could not all be checked.
  `REVISION_MISMATCH`: inspect again.
- **Example:** `chromatic_trigger_delete {"sceneId": "<scene id>", "triggerId": "<trigger id>", "expectedRevision": "<revision>"}`
