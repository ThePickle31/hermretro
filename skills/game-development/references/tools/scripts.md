# Scripts, events and dialogue

These tools look up GB Studio's events, read and edit the event scripts of scenes, actors and triggers, write scene
switches and fit dialogue to the text box. The writing tools are refused from a delegated subagent
(`LEASE_REQUIRED`), from a conversation that is not this game's own (`GAME_CHAT_ONLY`) and while another
conversation is editing or building the project (`PROJECT_WRITER_BUSY`: wait for it to finish).

A script slot an owner lacks (`SCRIPT_NOT_FOUND`) is added by setting it to `[]` in the owner's `properties`
(`chromatic_scene_update`, `chromatic_actor_update`, `chromatic_trigger_update`); then inspect it and edit it. Actors
and scenes created with the tools already have every slot.

A script is named by its owner: `sceneId`, plus `actorId` or `triggerId` for an actor's or trigger's script.
`scriptKey` picks which script (`script`, the default: an actor's interaction, a trigger's enter; the others
GB Studio compiles are under "Script keys" in [GB Studio behaviours](../gb-studio-behaviours.md#movement-and-collisions)),
and `branchPath` a branch inside it (`[{"eventId": "<EVENT_IF id>", "branch": "true"}]`). Script edits are guarded by the owner's revision from
`chromatic_script_inspect`, not the project revision.

## `chromatic_event_describe`

Looks up GB Studio's events from its own event definitions: categories, searches, and full descriptions with every
arg, its type, default and allowed values, child branches, what the event needs first, deprecation and an example
event to adapt. Needs no project.

- **Use it:** before writing an event that the event cookbook does not show; adapt its example in
  `chromatic_script_edit`. Never read GB Studio's source or another game's files for an event's args.
- **Refusals:** `EVENT_NOT_FOUND`: GB Studio has no such event; the message lists similar ones. `INVALID_INPUT`:
  `events` given together with a listing filter, or an unknown category.
- **Example:** `chromatic_event_describe {"events": ["EVENT_IF", "EVENT_SET_VALUE"]}`
- **More:** [event cookbook](../event-cookbook.md), [GB Studio behaviours](../gb-studio-behaviours.md).

## `chromatic_script_inspect`

Reads one script or one branch of it: its events with their IDs, and the owner's resource `revision`.

- **Use it:** before every `chromatic_script_edit`, `chromatic_script_transition` and `chromatic_dialogue_update`,
  for the event IDs and the `revision` they take as `expectedRevision`; and after an insert, to read back the IDs
  the engine gave the new events.
- **Refusals:** `SCRIPT_NOT_FOUND`: the owner has no script under that `scriptKey`. `SCRIPT_BRANCH_NOT_FOUND`,
  `EVENT_NOT_FOUND`: the `branchPath` or `eventId` does not match; read the script without it first.
  `ACTOR_NOT_FOUND`, `TRIGGER_NOT_FOUND`, `SCENE_NOT_FOUND`.
- **Example:** `chromatic_script_inspect {"sceneId": "<scene id>", "actorId": "<actor id>"}`
- **More:** [project authoring](../project-authoring.md#semantic-tool-calls).

## `chromatic_script_edit`

Inserts, updates, deletes or moves one event in a script, keeping every other event, branch and unknown argument.
Every new event without an `id`, nested ones included, gets a stable one.

- **Use it:** for any script change except a scene switch (`chromatic_script_transition`) or rewording text
  (`chromatic_dialogue_update`). For several edits in one scene at once, use `event.edit` operations in
  `chromatic_scene_apply`. `insert` places `event` (with its `children` branches) by `index`, `beforeEventId` or
  `afterEventId` (default: the end); `update` merges `patch` into the `eventId` event; `delete` takes `eventId`;
  `move` takes `eventId` and the new place.
- **Refusals:** `INVALID_EVENT`: a command that is not a GB Studio event, an event it can no longer compile, or a
  plain value where a typed one is needed (a direction is `{"type": "direction", "value": "up"}`, a position
  `{"type": "number", "value": 3}`); the message names the fix. `STALE_RESOURCE`: the owner changed; inspect again.
  `EVENT_NOT_FOUND`: the `eventId` or placement event is not in that branch. `DUPLICATE_EVENT_ID`: an `id` you gave
  is already in the script; leave `id` out.
- **Example:** `chromatic_script_edit {"action": "insert", "target": {"sceneId": "<scene id>", "actorId": "<actor id>"}, "event": {"command": "EVENT_SET_VALUE", "args": {"variable": "0", "value": {"type": "number", "value": 1}}}, "expectedRevision": "<revision>"}`
- **More:** [event cookbook](../event-cookbook.md), [GB Studio behaviours](../gb-studio-behaviours.md#scripts).

## `chromatic_script_transition`

Inserts a typed `EVENT_SWITCH_SCENE` after checking that the destination scene exists and the landing tile is inside
it. It does not check that the landing tile is walkable.

- **Use it:** for every door and exit, instead of writing the event by hand. Read the destination's collisions
  (`chromatic_collision_inspect`) to pick a free landing tile (`x`, `y`). `direction`, the player's facing on
  arrival, defaults to `down`; `fadeSpeed` to 2.
- **Refusals:** `SCENE_NOT_FOUND`: no destination scene with that ID. `INVALID_INPUT`: the landing tile is outside
  the destination. `STALE_RESOURCE`: the source changed; inspect it again.
- **Example:** `chromatic_script_transition {"target": {"sceneId": "<scene id>", "triggerId": "<trigger id>"}, "destinationSceneId": "<destination id>", "x": 1, "y": 8, "direction": "right", "expectedRevision": "<revision>"}`
- **More:** [scene switch](../event-cookbook.md#scene-switch).

## `chromatic_dialogue_update`

Replaces the text of a scene's, actor's or trigger's dialogue: the event named by `eventId`, or else the first
`EVENT_TEXT` in the script (one is created if there is none). Keeps the event's other args and the script around it.

- **Use it:** to reword dialogue. `text` as a list of strings gives one text box page each; `wrap: "word"` and
  `paginate: true` rewrap it, only when asked. With a selected font, the result's `dialogueFit` and up to eight
  `fitWarnings` say whether it fits; its `revision` guards the next update.
- **Refusals:** `DIALOGUE_OVERFLOW`: with `validation: "reject"`, the text does not fit; nothing was written.
  `STALE_RESOURCE`: the owner changed; inspect again. `EVENT_NOT_FOUND`, `ACTOR_NOT_FOUND`, `TRIGGER_NOT_FOUND`.
- **Example:** `chromatic_dialogue_update {"sceneId": "<scene id>", "actorId": "<actor id>", "text": ["The gate opens", "at sunrise."], "validation": "reject", "expectedRevision": "<revision>"}`
- **More:** [dialogue representation](../project-authoring.md#dialogue-representation),
  [GB Studio behaviours](../gb-studio-behaviours.md#dialogue).

## `chromatic_dialogue_analyze`

Measures dialogue against the selected font's real glyph widths and each event's own text box, as GB Studio draws
it from the event's `textX`, `textY`, `textHeight`, `maxHeight` and frame (144 pixels and five lines at the event's
defaults, 16 pixels less with an avatar): pages, lines, overflow, and optionally a wrapped suggestion. Changes
nothing.

- **Use it:** before or after writing dialogue, to find text that overflows; apply a suggestion with
  `chromatic_dialogue_update`. With no owner and no `text` it measures every `EVENT_TEXT` in the project;
  `includeSuggestion` works only when one dialogue event is measured.
- **Refusals:** `FONT_NOT_FOUND`: the project has no selected font (or the `fontId` does not exist); set
  `defaultFontId` with `chromatic_settings_update`.
- **Example:** `chromatic_dialogue_analyze {"sceneId": "<scene id>", "actorId": "<actor id>", "includeSuggestion": true}`
- **More:** [dialogue representation](../project-authoring.md#dialogue-representation).

## `chromatic_dialogue_preview`

Writes a 160 x 144 PNG of a dialogue page, or a sheet of several, drawn with the project's font and frame. It is a
static projection labelled as such (`genuineEmulatorFrame: false`), not a picture of the running game.

- **Use it:** to look at a text box's layout before building, written to a new `.png` under `scratch/`: an existing
  file at `outputPath` is replaced. `pageIndex` for one page or `pageIndices` for a sheet, not both. Check the real
  text in the emulator after a build.
- **Refusals:** `INVALID_PREVIEW_PATH`: not a `.png`, outside the project, or over something that is not a plain
  file. `DIALOGUE_NOT_FOUND`: no dialogue matches. `DIALOGUE_PAGE_NOT_FOUND`: a page index past the last page.
- **Example:** `chromatic_dialogue_preview {"sceneId": "<scene id>", "actorId": "<actor id>", "outputPath": "scratch/tortoise-text.png"}`
- **More:** [dialogue representation](../project-authoring.md#dialogue-representation).
