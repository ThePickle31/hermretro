# GB Studio references

## Author native resources

- Start with `chromatic_project_inspect {}` and narrow `chromatic_project_inventory` or focused scene/script reads to the part being changed. `chromatic_scene_apply` uses the project `revision`; script edits use the exact target's `chromatic_script_inspect.revision`, and `chromatic_trigger_create` uses `chromatic_scene_inspect.sceneRevision`. Restart after `STALE_CURSOR`. A destructive decision that depends on every reference in the project needs `chromatic_project_refresh {"mode":"strong"}` first ([revisions and the world index](revisions.md)).
- Prefer semantic tools such as `chromatic_scene_apply`, `chromatic_script_edit`, `chromatic_script_transition`, and `chromatic_collision_edit`: they preserve unknown fields, resource and event IDs, script branches, collision bytes, plugins and format versions. Never write `.gbsres` or `.gbsproj` files yourself: if no tool can express the change, tell the user what is missing. A distributed `chromatic_scene_apply` has best-effort rollback, not cross-file atomicity.
- Use the project's actual `mono`, `mixed`, or `color` mode. Actor coordinates are normally gameplay tiles; scene `x`/`y` are editor-canvas positions. Keep assets inside the selected project, preserve authored PNGs/sidecars and the reserved UI palette, and keep generated outputs separate from authored resources and existing tracked cartridges.
- Preserve native `EVENT_TEXT` wording and page boundaries by default; wrap or paginate only when the user wants a rewrite. Guard `chromatic_dialogue_update` with the same owner's `chromatic_script_inspect.revision`, and use `validation:"reject"` when overflow must block the write ([dialogue](project-authoring.md#dialogue-representation)).

For example, to make a door go to another room: find both scene IDs, inspect the trigger and destination collision, insert a typed `chromatic_script_transition` using a valid landing tile, then build and directly check that entering and leaving the door works if gameplay verification is in scope.

## Topics

What the tool cards link to, for the detail a step needs.

- [Native resource layout and tool examples](project-authoring.md): scenes, actors, events, variables, collision, palettes, settings, and focused edits.
- Find authoring tools in the [tool map](tool-map.md). See [resource tools](resource-tools.md) for relationship queries, `chromatic_scene_apply` batches and operations files.
- [Event cookbook](event-cookbook.md): working event JSON for a HUD, pickups, hazards, patrolling enemies, gated exits, menus, threads, held buttons, sound effects and scene switches. `chromatic_event_describe` gives any other event's args; never read GB Studio's source for them.
- [GB Studio behaviours](gb-studio-behaviours.md): what builds but misbehaves in play (sprite palettes, text in `LOGO` scenes and text tokens, start scripts, sounds before the fade-in, sprites over menus, respawns, collision boxes, projectiles, actors off screen, button presses).
- Scene types, open the game's own: [platformer](platformer.md) (GB Studio's default jump in numbers), [top-down](top-down.md) (how the grid lines up and blocks), [shoot-'em-up](shoot-em-up.md) (how it scrolls, stops and moves the player); [shooting](shooting.md) for a shoot-'em-up's player shots and enemies that fire back. A scene none of them can run gets its own type in C: [custom scene types](custom-scene-types.md).
- [Native tilemaps](tilemaps.md): when a grid game should use recipe tilemaps or a drawn PNG with collision, and rooms built from named 8 × 8 tiles.
- [Building](building.md), [emulator playtesting](emulator-playtesting.md), [browser preview](browser-preview.md) with its [states and recording](preview-states-and-recording.md) and [evidence and annotation](preview-evidence-and-annotation.md).
- [Operating contract](operating-contract.md) (what each kind of evidence proves), [recovering a failed step](recovery.md), [platform and setup boundaries](platform-and-setup.md).
- [Music and sound](music-and-sound.md): write songs from note lists or a bundled track (`chromatic_music_compose`), import `.uge`, `.mod`, `.wav` and `.vgm` files with `chromatic_asset_import`, play them from events, and check the sound hardware with `chromatic_emulator_audio`.
- [Extensions and builds](extensions-and-build.md): custom events, scene modes, project-local plugins, official CLI and GBDK. Engine ejection needs authorization.
- [Packaged setup](../../setup/references/setup.md): dependency details.
- [Pixel art](../../pixel-art/SKILL.md) for image/palette work; [ROM debugging](../../rom-debugging/SKILL.md) and [stepped playtesting](../../rom-debugging/references/stepped-playtesting.md) for compilation, input-driven bugs, and real framebuffer evidence.

Verify the change at the level the request needs: reread the native resources, build the actual project when compilation matters, and inspect genuine emulator frames when behavior matters. A static preview or compiler probe does not show that the game was built or played; state any missing evidence.
