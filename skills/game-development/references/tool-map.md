# Tool map

Each page has one card per tool: what it does, where it fits, its refusals and an example. A tool's inputs are in
its schema (`tool_describe`).
Open a page when you reach the step that needs it.

| Job | Tools | Page |
| --- | --- | --- |
| Pick, start or read the game | `chromatic_session_status`, `chromatic_project_discover`, `chromatic_project_select`, `chromatic_project_create`, `chromatic_project_create_blank`, `chromatic_project_inspect`, `chromatic_project_inventory`, `chromatic_project_refresh`, `chromatic_world_dependencies` | [games and projects](tools/project.md) |
| Scenes, actors, triggers | `chromatic_scene_inspect`, `chromatic_scene_create`, `chromatic_scene_update`, `chromatic_scene_apply`, `chromatic_scene_delete`, `chromatic_actor_inspect`, `chromatic_actor_create`, `chromatic_actor_update`, `chromatic_actor_delete`, `chromatic_trigger_inspect`, `chromatic_trigger_create`, `chromatic_trigger_update`, `chromatic_trigger_delete` | [scenes, actors and triggers](tools/scenes.md) |
| Events, scripts, dialogue | `chromatic_event_describe`, `chromatic_script_inspect`, `chromatic_script_edit`, `chromatic_script_transition`, `chromatic_dialogue_update`, `chromatic_dialogue_analyze`, `chromatic_dialogue_preview` | [scripts, events and dialogue](tools/scripts.md) |
| Variables, settings, movement numbers | `chromatic_variable_inspect`, `chromatic_variable_set`, `chromatic_variable_delete`, `chromatic_settings_update`, `chromatic_engine_field_inspect`, `chromatic_engine_field_update` | [variables, settings and engine fields](tools/variables-and-settings.md) |
| Walls and tile-built rooms | `chromatic_collision_inspect`, `chromatic_collision_edit`, `chromatic_tilemap_atlas_create`, `chromatic_tilemap_create`, `chromatic_tilemap_inspect`, `chromatic_tilemap_edit`, `chromatic_tilemap_compile` | [collision and tilemaps](tools/collision-and-tilemaps.md) |
| PNG and import | `chromatic_graphics_analyze`, `chromatic_asset_import`, `chromatic_graphics_preview_scene` | [PNG and import](tools/art.md) |
| Reduction and C | `chromatic_graphics_reduce`, `chromatic_graphics_to_c` | [reduction and C](tools/conversion.md) |
| Asset metadata | `chromatic_asset_inspect`, `chromatic_asset_update`, `chromatic_asset_delete` | [asset metadata](tools/assets.md) |
| Sprites | `chromatic_sprite_inspect`, `chromatic_sprite_edit`, `chromatic_sprite_preview`, `chromatic_sprite_contact_sheet` | [sprites](tools/sprites.md) |
| Palettes | `chromatic_palette_inspect`, `chromatic_palette_create`, `chromatic_palette_update`, `chromatic_palette_assign`, `chromatic_palette_paint`, `chromatic_graphics_analyze_scene` | [palettes](tools/palettes.md) |
| Music and sound | `chromatic_music_compose` (audio files are imported as art is, and checked in the emulator) | [music and sound](tools/sound.md) |
| Build | `chromatic_rom_build`, `chromatic_rom_inspect`, `chromatic_web_build`, `chromatic_web_preview`, `chromatic_web_preview_close` | [building and the browser preview](tools/build.md) |
| Play and look | `chromatic_emulator_run`, `chromatic_emulator_step`, `chromatic_emulator_observe`, `chromatic_emulator_debug`, `chromatic_emulator_inspect`, `chromatic_emulator_audio`, `chromatic_emulator_status`, `chromatic_emulator_close` | [the emulator](tools/emulator.md) |
| Record, replay, test | `chromatic_emulator_recording`, `chromatic_emulator_checkpoint`, `chromatic_emulator_replay`, `chromatic_playtest`, `chromatic_emulator_review`, `chromatic_emulator_clip` | [recordings and playtests](tools/recordings.md) |
| Hand the game over | `chromatic_game_info`, `chromatic_present_game`, `chromatic_build_report` | [the game card and handing over](tools/handing-over.md) |
| Plan with the user | `chromatic_plan_ask`, `chromatic_plan_review`, `chromatic_plan_progress` (a Plan first game's planning session) | [the game card and handing over](tools/handing-over.md) |
| Export locally or publish to GitHub | `chromatic_game_publish` (only through the skill hermretro:hermretro-game-uploading) | [the game card and handing over](tools/handing-over.md) |
| Toolchain | `chromatic_toolchain_doctor`, `chromatic_toolchain_prepare` | [the toolchain](tools/toolchain.md) |
| The physical Chromatic | `chromatic_studio_device_cli`, `chromatic_device`, `chromatic_setup`, `chromatic_device_capture`, `chromatic_play`, `chromatic_flash` | [the physical Chromatic](tools/hardware.md) |
