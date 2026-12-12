---
name: game-development
description: "Build and edit GB Studio games. Find HermRetro tools."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gb-studio, authoring]
    related_skills: [hermretro:game-planning, hermretro:c-game-development, hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment, hermretro:setup]
---

# Build a GB Studio game

Use this route for `.gbsproj` games. For `gbdk.json` use [C development](../c-game-development/SKILL.md).
Follow the current mode and approval stage in chat context. Use `hermretro:game-planning` for a new game's
scope, reviews and test plan. A game's Build chat selects it for you. Never open another game as an example.

## The tools, by job

Use the [tool map](references/tool-map.md) only to find an unfamiliar tool. Jump directly to the relevant
cards with `skill_view("hermretro:game-development", file_path="references/tools/scenes.md")`.

- [Project](references/tools/project.md), [scenes and actors](references/tools/scenes.md),
  [events and dialogue](references/tools/scripts.md), [settings and variables](references/tools/variables-and-settings.md)
- [Collision and tilemaps](references/tools/collision-and-tilemaps.md), [sound and music](references/tools/sound.md),
  [build](references/tools/build.md)
- [Check PNGs, import and preview scenes](references/tools/art.md), [reduce and convert to C](references/tools/conversion.md),
  [asset metadata](references/tools/assets.md), [sprites](references/tools/sprites.md), [palettes](references/tools/palettes.md)
- [Emulator](references/tools/emulator.md), [recordings and tests](references/tools/recordings.md),
  [planning, delivery and publishing](references/tools/handing-over.md),
  [dependencies](references/tools/toolchain.md), [device](references/tools/hardware.md)

For deferred tools, pass up to ten names to `tool_describe` and use one `tool_call` per tool. Parallelize
independent reads. Wait for revisions and emulator results before dependent calls. After compaction,
check `hermretroContext` for the project, build, frame and recording. Reload only the rules, pages and
schemas needed next. For sibling references use their skill name and a path inside that skill.

## Select and edit

1. Check `chromatic_session_status {}` if uncertain. For an approved new game,
   `chromatic_project_create {"name":"Lantern","template":"starter","select":true}` starts from the starter.
   Use `chromatic_project_create_blank` for an empty project with chosen game type and colour mode.
   Omit `destinationPath` unless the user named a new folder. For `write_file` and `patch` build absolute
   paths from the returned `projectRoot`. Keep references inside files relative.
   See [selection](references/project-selection.md) for existing projects.
2. Start with `chromatic_project_inspect {}`, then narrow the inventory. Read and write `.gbsres` and
   `.gbsproj` only through the tools. For `chromatic_scene_apply` use the project revision, for script edits
   the target's `chromatic_script_inspect` revision, for trigger creation the scene's `sceneRevision`.
   Reinspect stale reads. Before a destructive decision that depends on all references, do a
   [strong refresh](references/revisions.md).
3. For a door, check both scene IDs and the landing collision, use `chromatic_script_transition`, then
   test both directions. Start from the [event cookbook](references/event-cookbook.md) or
   `chromatic_event_describe`. See [behaviour traps](references/gb-studio-behaviours.md) when a build
   succeeds but play differs. Choose a [scene type](references/scene-types.md) or jump to
   [platformer](references/platformer.md), [top-down](references/top-down.md),
   [scrolling shooter](references/shoot-em-up.md) or [projectiles](references/shooting.md) as needed.
   The [authoring index](references/authoring-index.md) covers other resources.
4. Keep sources in `art/` mirroring `assets/`. Analyze before `chromatic_asset_import`.
   Keep helpers in `scratch/`.
   Follow [studio conventions](references/studio.md) for starter cleanup, files and previews.
   Never edit `build/`. If a tool cannot express a change, explain the gap.

## Refusals any writing tool can give

- `GAME_CHAT_ONLY`, `ONE_GAME_PER_CONVERSATION`: another game; tell the user to open it on the hermretro Build page.
- `LEASE_REQUIRED`, `PARENT_ONLY`: called from a delegated subagent, which can only inspect a project; select,
  create, edit, build and play in the main conversation.
- `PROJECT_WRITER_BUSY`: another conversation is editing or building this project; wait for it to finish.
- `IDENTITY_REQUIRED`: called from inside `execute_code`; call the tool directly.
- A stale revision (`STALE_PROJECT_REVISION`, `STALE_RESOURCE`, `REVISION_MISMATCH`): inspect again and retry with
  the new revision.

## Browser previews

Use the emulator tools for your checks. Present at a safe point, preserving the user's play, saves and
recordings. Use the [actual player URL](references/studio.md#browser-previews) only when the player is missing.
A preview cannot prove a ROM works. Open a screenshot the user sent to inspect what they saw.

## In hermretro

Build with `chromatic_rom_build {}` after meaningful changes. During staged review do only the current
stage and end without a build report. For delivery, check the full agreed scope on the latest ROM with
`hermretro:rom-debugging`. Replay bound checks after rebuilding. Verify every control.

Complete `chromatic_game_info` with title, tagline, description, cover, controls and one to three genres.
Set `genresFromUser` only for categories the user named. Replace the starter README with how to play.
Use `chromatic_present_game` then one `chromatic_build_report`. If replay cannot judge a check and the report
must verify evidence or an unbound F1, report first and present that same ROM once accepted.
Use `hermretro:hermretro-game-uploading` only for an export or publication request.
