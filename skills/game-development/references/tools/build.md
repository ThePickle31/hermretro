# Building and the browser preview

These tools compile the selected project into a cartridge, read a cartridge's header, and make the official browser
export when needed. Building and exporting change the project's `build/` folder, so they run
only in the main conversation of this chat's own game (`LEASE_REQUIRED` from a delegated subagent, `GAME_CHAT_ONLY`
for another game).

## `chromatic_rom_build`

Compiles the selected project with the official GB Studio CLI, validates the cartridge header and captures the debug
artifacts that source debugging needs. Builds open nothing for the user.

- **Inputs:** none for a project build: every build writes the game's one ROM, `build/game.gbc` (`build/game.gb` for
  a monochrome project); leave `outputPath` and `projectPath` out. `sourcePath` instead compiles a standalone C file
  with GBDK (it does not show that the project compiles). `detail:"full"` adds the debug artifacts' files and hashes.
- **Use it:** after each meaningful edit. Then `chromatic_emulator_run` on the returned `outputPath`; when its
  `testPlan` names `staleResults` or `notRun`, `chromatic_playtest {}` next; when it names `unbound` checks, play
  recorded and bind the checks it passed in one call. Follow its `nextStep`. With "Keep the playable copy current" on, a
  successful project build also prepares the Desktop player. `player.ready` says
  whether it did. `player.mode: "direct"` means Desktop plays the verified cartridge at `outputPath`. Otherwise it
  uses the official web export. A `sourcePath` build refreshes nothing. An installed game plays its built ROM.
- **Refusals:** a failed build is a result with `success:false`, not a refusal: read its `diagnostics` (each with a
  `code` such as `SCRIPT_EVENT_COMPILE_FAILED`, `MISSING_AUTHORED_RESOURCE`, `GRAPHICS_BUDGET_EXCEEDED`,
  `ROM_CAPACITY_EXCEEDED`, `COMPILER_ERROR`, `BUILD_FAILED`, and a `suggestedAction`) and the kept `logPath`.
  `DEPRECATED_EVENT` is a warning: the ROM is fine. `DUPLICATE_SYMBOL`: two resources share a symbol; rename one.
  `ROM_PATH`: you passed another `outputPath` or project file; call again without it. `PROJECT_WRITER_BUSY`:
  another conversation is editing or building this game; wait. `BUILD_NOT_ALLOWED`: an installed game whose user has
  not allowed building it; tell the user, do not build.
- **Example:** `chromatic_rom_build {}`
- **More:** [building](../building.md), [extensions and builds](../extensions-and-build.md),
  [build and choose the right evidence](../../../rom-debugging/SKILL.md#build-and-choose-the-right-evidence).

## `chromatic_rom_inspect`

Reads a `.gb` or `.gbc` file without running it: its size, SHA-256, header title, colour support, mapper, ROM and RAM
sizes, logo and checksums, and whether the header is valid. Read-only, so a delegated subagent may call it.

- **Inputs:** `romPath`: the ROM to read, usually the `outputPath` `chromatic_rom_build` returned.
- **Use it:** after a build when the header, colour mode or size matters, and to bind a later play or flash to these
  exact bytes (its `path`, `sizeBytes` and `sha256`).
- **Refusals:** `PROJECT_SELECTION_REQUIRED`: create or select the project first. "Path escapes the project root":
  the ROM must be inside the project.
- **Example:** `chromatic_rom_inspect {"romPath": "build/game.gbc"}`
- **More:** [building](../building.md).

## `chromatic_web_build`

Runs the official `make:web` export of the selected project (its Binjgb/WebAssembly player and the cartridge) without
starting a server. An unchanged project reuses its verified export.

- **Inputs:** `outputPath`: the export folder inside the project's `build/` (default `build/web`, the one the
  Desktop uses as its fallback). `cacheOnly:true`: use only an unchanged verified export and refuse instead of compiling.
  `force:true`: rebuild even when nothing changed (only when a whole-project rebuild is really needed).
- **Use it:** rarely: it makes files only. The playable copy that `chromatic_present_game` checks is recorded by
  `chromatic_rom_build` (with the setting on) or `chromatic_web_preview`.
- **Refusals:** `INSTALLED_PLAYS_ROM`: an installed game never gets a browser copy; it plays its ROM.
  `PROJECT_WRITER_BUSY`: another conversation is building this game; wait.
- **Example:** `chromatic_web_build {}`
- **More:** [browser preview: reuse and rebuild](../browser-preview.md#reuse-and-rebuild).

## `chromatic_web_preview`

Opens or refreshes the official browser player of the selected project (the engine's own preview) and controls an
already-open player: saved states, button input and timed recordings. In hermretro the user sees the game through
`chromatic_present_game`, not through this tool's URL: never open its `url` (or a screenshot's Open link) yourself.

- **Inputs:** `action` (default `open`): `open` builds or reuses the export and returns its private `url`;
  `recover` reopens a verified export after a URL expired, without rebuilding; `status` lists the connected views;
  `capture_state`, `list_states` and `restore_state` (with `stateId`) save and reopen moments; `input` holds `buttons`
  for `durationMs` (copy `binding` from `status`); `start_recording` (with `recordingBinding`), `recording_status`,
  `stop_recording` and `read_capture` (with `recordingId`) record a fixed span of browser play. `viewId`: which view,
  when `status` lists several.
- **Use it:** when `chromatic_present_game`'s `nextStep` asks for the playable copy (`open` makes it from the current
  build); for saved states or a recording of the user's browser play. For gameplay checks use
  `chromatic_emulator_run` instead: no browser is needed. Keep the player open until a recording is saved.
- **Refusals:** `INSTALLED_PLAYS_ROM`: an installed game has no browser copy. `NO_VIEW`: no browser view is connected
  for a state action. `AMBIGUOUS_VIEW`: several are; pass a `viewId` from `status`. `STALE_VIEW`: that view retired or
  is paused; read `status` again. `INPUT_BUSY`, `INPUT_NOT_READY`: an input is still running or its binding changed;
  read `status` and copy the new `binding`. Never retry an uncertain start: read its status.
- **Example:** `chromatic_web_preview {"action": "list_states"}`
- **More:** [browser preview](../browser-preview.md), [preview states and recording](../preview-states-and-recording.md),
  [preview evidence and annotation](../preview-evidence-and-annotation.md),
  [a preview URL refuses the connection](../browser-preview.md#a-preview-url-refuses-the-connection).

## `chromatic_web_preview_close`

Stops this chat's browser-preview server and invalidates its URL, keeping the cached export.

- **Use it:** when a temporary preview you opened is finished, or when a build's `nextStep` says the preview still
  belongs to an older build (close, then `chromatic_web_preview`). Preserve the user's play, paused games, recordings
  and unsaved states: read `chromatic_web_preview {"action": "status"}` first. A reopened preview gets a new URL.
- **Refusals:** `PARENT_ONLY`: only the main conversation closes the preview.
- **Example:** `chromatic_web_preview_close {}`
- **More:** [browser preview](../browser-preview.md).
