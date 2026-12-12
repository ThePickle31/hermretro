---
name: game-development
description: "Every hermretro tool and how to use it: create or edit Game Boy or Game Boy Color games, their scenes, events, art, sound, builds and playtests."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gb-studio, authoring]
    related_skills: [hermretro:game-planning, hermretro:c-game-development, hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment, hermretro:setup]
---

# Game development tools

Every hermretro tool, what it is for and how to use it. You decide what the game is and how it plays; this guide
says which tool does each job, the order calls go in, and what a refusal means. Work in the creator's genuine
`.gbsproj` / `.gbsres` project so the result stays editable in the game editor and builds to a real cartridge.

Keep one GB Studio project per game folder. Keep its `.gbsproj` at the root, resources in `project/`
(or older scenes inside the project file), assets in `assets/`, plugins in `plugins/` and art sources in
`art/`. Share checks this layout before packaging. Use the project's own paths and keep local work in `scratch/`.

A game written in C (its project file is `gbdk.json`) is made with [its own skill](../c-game-development/SKILL.md),
which says which of these tools work on it.

## The tools, by job

Each page has one card per tool: what it does, where it fits, its refusals and an example. A tool's inputs are in
its schema (`tool_describe`).
Open a page when you reach the step that needs it.

| Job | Tools | Page |
| --- | --- | --- |
| Pick, start or read the game | `chromatic_session_status`, `chromatic_project_discover`, `chromatic_project_select`, `chromatic_project_create`, `chromatic_project_create_blank`, `chromatic_project_inspect`, `chromatic_project_inventory`, `chromatic_project_refresh`, `chromatic_world_dependencies` | [games and projects](references/tools/project.md) |
| Scenes, actors, triggers | `chromatic_scene_inspect`, `chromatic_scene_create`, `chromatic_scene_update`, `chromatic_scene_apply`, `chromatic_scene_delete`, `chromatic_actor_inspect`, `chromatic_actor_create`, `chromatic_actor_update`, `chromatic_actor_delete`, `chromatic_trigger_inspect`, `chromatic_trigger_create`, `chromatic_trigger_update`, `chromatic_trigger_delete` | [scenes, actors and triggers](references/tools/scenes.md) |
| Events, scripts, dialogue | `chromatic_event_describe`, `chromatic_script_inspect`, `chromatic_script_edit`, `chromatic_script_transition`, `chromatic_dialogue_update`, `chromatic_dialogue_analyze`, `chromatic_dialogue_preview` | [scripts, events and dialogue](references/tools/scripts.md) |
| Variables, settings, movement numbers | `chromatic_variable_inspect`, `chromatic_variable_set`, `chromatic_variable_delete`, `chromatic_settings_update`, `chromatic_engine_field_inspect`, `chromatic_engine_field_update` | [variables, settings and engine fields](references/tools/variables-and-settings.md) |
| Walls and tile-built rooms | `chromatic_collision_inspect`, `chromatic_collision_edit`, `chromatic_tilemap_atlas_create`, `chromatic_tilemap_create`, `chromatic_tilemap_inspect`, `chromatic_tilemap_edit`, `chromatic_tilemap_compile` | [collision and tilemaps](references/tools/collision-and-tilemaps.md) |
| Art | `chromatic_graphics_analyze`, `chromatic_graphics_reduce`, `chromatic_graphics_to_c`, `chromatic_asset_import`, `chromatic_asset_inspect`, `chromatic_asset_update`, `chromatic_asset_delete`, `chromatic_sprite_inspect`, `chromatic_sprite_edit`, `chromatic_sprite_preview`, `chromatic_sprite_contact_sheet`, `chromatic_palette_inspect`, `chromatic_palette_create`, `chromatic_palette_update`, `chromatic_palette_assign`, `chromatic_palette_paint`, `chromatic_graphics_analyze_scene`, `chromatic_graphics_preview_scene` | [art](references/tools/art.md) |
| Music and sound | `chromatic_music_compose` (audio files are imported as art is, and checked in the emulator) | [music and sound](references/tools/sound.md) |
| Build | `chromatic_rom_build`, `chromatic_rom_inspect`, `chromatic_web_build`, `chromatic_web_preview`, `chromatic_web_preview_close` | [building and the browser preview](references/tools/build.md) |
| Play and look | `chromatic_emulator_run`, `chromatic_emulator_step`, `chromatic_emulator_observe`, `chromatic_emulator_debug`, `chromatic_emulator_inspect`, `chromatic_emulator_audio`, `chromatic_emulator_status`, `chromatic_emulator_close` | [the emulator](references/tools/emulator.md) |
| Record, replay, test | `chromatic_emulator_recording`, `chromatic_emulator_checkpoint`, `chromatic_emulator_replay`, `chromatic_playtest`, `chromatic_emulator_review`, `chromatic_emulator_clip` | [recordings and playtests](references/tools/recordings.md) |
| Hand the game over | `chromatic_game_info`, `chromatic_present_game`, `chromatic_build_report` | [the game card and handing over](references/tools/handing-over.md) |
| Plan with the user | `chromatic_plan_ask`, `chromatic_plan_review`, `chromatic_plan_progress` (a Plan first game's planning session) | [the game card and handing over](references/tools/handing-over.md) |
| Export locally or publish to GitHub | `chromatic_game_publish` (only through the skill hermretro:hermretro-game-uploading) | [the game card and handing over](references/tools/handing-over.md) |
| Toolchain | `chromatic_toolchain_doctor`, `chromatic_toolchain_prepare` | [the toolchain](references/tools/toolchain.md) |
| The physical Chromatic | `chromatic_studio_device_cli`, `chromatic_device`, `chromatic_setup`, `chromatic_device_capture`, `chromatic_play`, `chromatic_flash` | [the physical Chromatic](references/tools/hardware.md) |

## The order calls go in

1. Select or create the game (it is selected for you in a game's own conversation).
2. Read what you are about to change with the inspect tools; writes are guarded by the revision those reads return.
3. Change it with the semantic tools.
4. Build with `chromatic_rom_build`, early and after each meaningful change, and follow its `nextStep`.
5. Play the exact ROM in the emulator and check what changed; with a test plan, `chromatic_playtest` after every
   rebuild.
6. Fill in the game card (`chromatic_game_info`), then `chromatic_present_game`.
7. End every turn that changed or built the game with one `chromatic_build_report`.

## Refusals any writing tool can give

- `GAME_CHAT_ONLY`, `ONE_GAME_PER_CONVERSATION`: another game; tell the user to open it on the hermretro Build page.
- `LEASE_REQUIRED`, `PARENT_ONLY`: called from a delegated subagent, which can only inspect a project; select,
  create, edit, build and play in the main conversation.
- `PROJECT_WRITER_BUSY`: another conversation is editing or building this project; wait for it to finish.
- `IDENTITY_REQUIRED`: called from inside `execute_code`; call the tool directly.
- A stale revision (`STALE_PROJECT_REVISION`, `STALE_RESOURCE`, `REVISION_MISMATCH`): inspect again and retry with
  the new revision.

## Working in the studio

- Hermes may load the `chromatic_*` tools on demand. When they are not in your tool list, pass the names you are
  about to use (from the table above) to `tool_describe`, at most 10 per call, and run each with its own
  `tool_call`: one `chromatic_*` call per `tool_call`. No `tool_search` is needed for a name you know. Independent
  `tool_call`s can go in one turn; one that needs another's result (a revision, the emulator's state) waits for the
  next turn.
- Read the table above, then open a page only when you reach the step that needs it, not every page up
  front: whatever you load fills the context until a compaction drops it.
- After a context compaction, your next `chromatic_*` result carries `hermretroContext`: the project, the last
  build, the emulator's ROM and frame, the recording (its path, session and branch) and the skill pages you had
  loaded. Load this skill again and, of those pages, only the ones your next step needs: the summary keeps what you
  did, not how the tools work.
- Read game data through the inspect tools above, never with `cat`, `grep` or a script over `.gbsres` or
  `.gbsproj` files, and never open another game's project as an example: the event cookbook and
  `chromatic_event_describe` have working events. The game's other files (`docs/game/`, your PNGs, captures) are
  yours to open.
- Art you draw is the game's source: the script that draws a PNG, and the PNG, go in the game's `art/` folder, which
  mirrors `assets/` (`art/sprites/hero.py` draws `art/sprites/hero.png`, the source of `assets/sprites/hero.png`, with its metadata beside it; a
  cover's source in `art/cover/`, files the whole game shares directly in `art/`). `art/` is published with the
  source. Name new files in lowercase with dashes; write scripts and notes as UTF-8 with LF line endings and a final
  newline, and JSON indented by 2 spaces with a final newline. `chromatic_present_game`'s `organization` lists what is out of place: fix
  it as you go, moving the file and every path that names it.
- Before the final build, remove the starter's backgrounds and sprites the game no longer uses with
  `chromatic_asset_delete`: a file removed after the build makes that build stale. The starter's sprite is also
  every `defaultPlayerSprites` entry, so `ASSET_IN_USE` holds it until `chromatic_settings_update` names the
  game's own sprite there.
- Any other helper code (computing collision rectangles, writing a `chromatic_scene_apply` operations file) is a
  script file in the game's own `scratch/` folder, made after the project and named for its job
  (`scratch/door-collision.py`): another conversation of the same game uses the same folder. `scratch/` stays on
  this machine and out of builds, publishes and build history.
- The terminal refuses `python -c`, a heredoc into an interpreter and `rm -r`: write a script file and run it, and
  delete files one by one. To learn whether a module such as Pillow is there, run a script file that imports it.
- Pass absolute paths to `write_file` and `patch`; inside a file kept in the game, refer to the game's other files
  by paths relative to it.

If the tools cannot start or a dependency is missing, use the [setup skill](../setup/SKILL.md) first. Building or iterating a playable game needs `build`; reading or editing source without building needs nothing; add `emulator` for local stepped play. Carry authorized setup through to callable tools, then return to the requested game: do not stop at a doctor report or ask the user to install Node/npm.

## Browser previews

Show the game to the user in the **hermretro emulator** beside the chat: once everything agreed with the user is in it and you have tested it, call `chromatic_present_game`, optionally with a short `note` on what to try, at a safe point: do not interrupt human play, saves or recordings, and resolve unknown outcomes first. Do not open `chromatic_web_preview` URLs, including screenshot Open links, yourself, and do not reload the player with `drive_preview` or autoplay it. Only if the user says they cannot see the emulator, open `studio.playerUrl` from that result with `desktop_preview` (`action: "open"`); without desktop tools, give the user that URL. Give `chromatic_device_capture` URLs to the user without claiming they opened (not yet verified inside Hermes). Never launch an external browser yourself.

A missing, locked or unreachable browser does not block gameplay checks: keep its state and continue with `chromatic_emulator_run`, `chromatic_emulator_step` and `chromatic_emulator_observe` on the exact ROM ([headless fallback](../rom-debugging/references/stepped-playtesting.md#when-browser-play-is-unavailable)).

Reuse the active preview URL or emulator/capture session for the same task. When temporary testing is complete, close only the session this task owns with `chromatic_web_preview_close`, `chromatic_emulator_close`, or `chromatic_device_capture {"action":"close"}`. Preserve user play (including paused games), ongoing recordings, and unresolved saves or commands; inspect status and retain recovery evidence before closing. Never scan processes, kill by name, claim an unfamiliar port, or clean up another task's session. An unknown action is not safe to replay.

## Select the intended project

A game's own conversation has its game selected for it. To start a game, use `chromatic_project_create` (the starter, the only template) or `chromatic_project_create_blank` (empty, with the `gameType` and `colorMode` you choose), with `select:true` when continuing in it and without `destinationPath`: it goes in the Studio's games folder, and the result's `projectRoot` is its root. Pass an absolute unused destination under an existing canonical parent only for a folder the user names. Never edit the source template. `chromatic_session_status {}` reports the selection; neither it nor discovery grants access. See [project selection](references/project-selection.md) for the authorization rules.

## Author native resources

- Start with `chromatic_project_inspect {}` and narrow `chromatic_project_inventory` or focused scene/script reads to the part being changed. `chromatic_scene_apply` uses the project `revision`; script edits use the exact target's `chromatic_script_inspect.revision`, and `chromatic_trigger_create` uses `chromatic_scene_inspect.sceneRevision`. Restart after `STALE_CURSOR`. A destructive decision that depends on every reference in the project needs `chromatic_project_refresh {"mode":"strong"}` first ([revisions and the world index](references/revisions.md)).
- Prefer semantic tools such as `chromatic_scene_apply`, `chromatic_script_edit`, `chromatic_script_transition`, and `chromatic_collision_edit`: they preserve unknown fields, resource and event IDs, script branches, collision bytes, plugins and format versions. Never write `.gbsres` or `.gbsproj` files yourself: if no tool can express the change, tell the user what is missing. A distributed `chromatic_scene_apply` has best-effort rollback, not cross-file atomicity.
- Use the project's actual `mono`, `mixed`, or `color` mode. Actor coordinates are normally gameplay tiles; scene `x`/`y` are editor-canvas positions. Keep assets inside the selected project, preserve authored PNGs/sidecars and the reserved UI palette, and keep generated outputs separate from authored resources and existing tracked cartridges.
- Preserve native `EVENT_TEXT` wording and page boundaries by default; wrap or paginate only when the user wants a rewrite. Guard `chromatic_dialogue_update` with the same owner's `chromatic_script_inspect.revision`, and use `validation:"reject"` when overflow must block the write ([dialogue](references/project-authoring.md#dialogue-representation)).

For example, to make a door go to another room: find both scene IDs, inspect the trigger and destination collision, insert a typed `chromatic_script_transition` using a valid landing tile, then build and directly check that entering and leaving the door works if gameplay verification is in scope.

## Topic pages

What the tool cards link to, for the detail a step needs.

- [Native resource layout and tool examples](references/project-authoring.md): scenes, actors, events, variables, collision, palettes, settings, and focused edits.
- [Resource tools](references/resource-tools.md): the authoring tools by resource, relationship queries, `chromatic_scene_apply` batches and operations files.
- [Event cookbook](references/event-cookbook.md): working event JSON for a HUD, pickups, hazards, patrolling enemies, gated exits, menus, threads, held buttons, sound effects and scene switches. `chromatic_event_describe` gives any other event's args; never read GB Studio's source for them.
- [GB Studio behaviours](references/gb-studio-behaviours.md): what builds but misbehaves in play (sprite palettes, text in `LOGO` scenes and text tokens, start scripts, sounds before the fade-in, sprites over menus, respawns, collision boxes, projectiles, actors off screen, button presses).
- Scene types, open the game's own: [platformer](references/platformer.md) (GB Studio's default jump in numbers), [top-down](references/top-down.md) (how the grid lines up and blocks), [shoot-'em-up](references/shoot-em-up.md) (how it scrolls, stops and moves the player); [shooting](references/shooting.md) for a shoot-'em-up's player shots and enemies that fire back. A scene none of them can run gets its own type in C: [custom scene types](references/custom-scene-types.md).
- [Native tilemaps](references/tilemaps.md): when a grid game should use recipe tilemaps or a drawn PNG with collision, and rooms built from named 8 × 8 tiles.
- [Building](references/building.md), [emulator playtesting](references/emulator-playtesting.md), [browser preview](references/browser-preview.md) with its [states and recording](references/preview-states-and-recording.md) and [evidence and annotation](references/preview-evidence-and-annotation.md).
- [Operating contract](references/operating-contract.md) (what each kind of evidence proves), [recovering a failed step](references/recovery.md), [platform and setup boundaries](references/platform-and-setup.md).
- [Music and sound](references/music-and-sound.md): write songs from note lists or a bundled track (`chromatic_music_compose`), import `.uge`, `.mod`, `.wav` and `.vgm` files with `chromatic_asset_import`, play them from events, and check the sound hardware with `chromatic_emulator_audio`.
- [Extensions and builds](references/extensions-and-build.md): custom events, scene modes, project-local plugins, official CLI and GBDK. Engine ejection needs authorization.
- [Packaged setup](../setup/references/setup.md): dependency details.
- [Pixel art](../pixel-art/SKILL.md) for image/palette work; [ROM debugging](../rom-debugging/SKILL.md) and [stepped playtesting](../rom-debugging/references/stepped-playtesting.md) for compilation, input-driven bugs, and real framebuffer evidence.

Verify the change at the level the request needs: reread the native resources, build the actual project when compilation matters, and inspect genuine emulator frames when behavior matters. A static preview or compiler probe does not show that the game was built or played; state any missing evidence.

## In hermretro

- Each game is worked on only in its own conversation: writing another game's files is refused like opening it
  (`GAME_CHAT_ONLY`). Created, selected and built projects appear on the Studio's Games page.
- With the plugin setting "Keep the playable copy current" on (the default), each successful
  `chromatic_rom_build` of the project also prepares the Desktop player; its result's `player` and
  `nextStep` say so. A game installed from a link has no web copy (its player plays its `build/game.gb[c]`), and a `sourcePath` build
  refreshes nothing.
  If `player.ready` is false, say the playable copy could not be updated and why. `chromatic_present_game`
  returns `BUILD_FIRST` until the current build can be presented. Desktop uses the verified cartridge when
  `player.mode: "direct"`, the official web export for other authored builds, or the ROM for an installed game.
  Follow the result's `nextStep`. An emulator the user already has
  open offers a newer build with a banner. You never see that player: do not claim what it shows.
- In the player the user can mark part of the screen or press **Ask Hermes**: the frame is saved under
  `<project>/captures/` and a message with `Screenshot: <path>` is put into this game's chat. Open that file.
- For a new game, the approved list (`docs/game/FIRST-BUILD.md`) or, with `hermretro:game-planning`,
  the brief and `docs/game/TEST-PLAN.md` say what the first build holds; check every item against the
  exact ROM before presenting, and name anything missing in the build report.
- Before presenting, fill in the game card with `chromatic_game_info` (cover art, title, tagline,
  description, genres); `chromatic_present_game` refuses with `GAME_INFO_INCOMPLETE` until it is complete.
  Pick 1 to 3 genres, the game's categories, best fit first, and change them when the game becomes a different
  kind of game (a puzzle game that gains combat), not for small changes; when the user names them, pass
  `genresFromUser: true`, and then leave them alone unless the user asks. A game made here starts with the MIT
  licence; set another only when the user asks. Write the game's `README.md` yourself, in your own words: what the
  game is, how to play it, its controls; hermretro never writes it, and publishing needs one. While the README is still
  the starter's own text, read it, then replace it whole. Link from it only
  to files that are published with the game, never to `docs/` or `scratch/`, which stay on this machine.
  End every turn that changed or built the game with one `chromatic_build_report` (the Build page's card).
- For a game with `docs/game/TEST-PLAN.md`, bind the checks each recording passed (one call) and run
  `chromatic_playtest {}` after every rebuild ([the test plan, replayed](../rom-debugging/references/recorded-playtesting.md#the-test-plan-replayed)).
  `chromatic_present_game` and the report are refused (`PLAYTEST_FIRST`) until the bound checks and F1 pass on
  the latest build; `unfinished` overrides it only when the user asked for the game as it is, or for a report
  that ends the turn with a failure you could not fix or a turn that built nothing. What the report then needs
  (`checks`, `difficulty`, `finishRun`), and what to report when there was no run to the ending, is under
  [finishable](../rom-debugging/SKILL.md#finishable).
- When nobody will answer (the user asked you to work on your own, or you have no `clarify` tool), decide
  with sensible defaults, record the choice in `docs/game/DECISIONS.md` and end with what you did, never a question.
- The references say MCP for the engine behind the `chromatic_*` tools.
- Links into `../<skill>/` are sibling hermretro skills: open them with
  `skill_view("hermretro:<skill>", file_path="references/<file>")`. A tool page is
  `skill_view("hermretro:game-development", file_path="references/tools/<page>.md")`; its links climb from
  `references/tools/`, so `../../../<skill>/` there is the same sibling skill.
