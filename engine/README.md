# hermretro's engine

The local MCP server behind hermretro's game tools. It edits GB Studio projects, builds ROMs with GB Studio's CLI and
GBDK, runs them in PyBoy for stepped playtesting and recordings, serves the browser preview, and reaches a ModRetro
Chromatic through ModRetro's Chromatic CLI.

It started from ModRetro's Chromatic plugin for Codex, release 1.0.34 (MIT, see [License](#license)). hermretro
maintains it as `hermretro-engine`: [`CHANGES.md`](CHANGES.md) says how to read every change since 1.0.34, and the
tag `engine-upstream-1.0.34` holds that release as published.

## How hermretro runs it

- **The launcher.** hermretro's broker starts one engine per conversation with `scripts/start-mcp.mjs`, which checks
  the platform `package.json` names and starts `dist/server.js`. It runs from this folder in the plugin, or, once
  the Chromatic CLI is installed for hardware (`chromatic_studio_device_cli`), from a prepared copy under
  `~/.hermes/hermretro/.cache/engine-<digest>/` (by default) that also holds the CLI build for the computer.
- **Setup.** The hermretro page installs the toolchain through the engine's `toolchain_prepare` tool, with the `build`
  and `emulator` components: the pinned GB Studio CLI and GBDK, and an isolated Python with PyBoy, under hermretro's
  own folder. The Chromatic CLI is a separate install, for hardware only.
- **The manifest.** The plugin starts only an engine whose files match `contract/manifest.json`. The record
  (`contract/` and `CHANGES.md`) is not part of it.
- **Tool names.** The guides use the engine's own tool names; hermretro's agent calls each one `chromatic_<name>`.

## Layout

| Path | What it is |
|---|---|
| `src/` | The server's source: one module per file, `entry.js` the server's own, and the player's browser files (`web-annotations/`, `device-capture/`) |
| `dist/server.js` | The bundle, generated from `src/` by `tools/engine/bundle.mjs`; never edited by hand |
| `contract/` | hermretro's record of the engine: its tool contracts and file manifest |
| `CHANGES.md` | Also part of the record: where the engine came from and how to read hermretro's changes to it |
| `scripts/` | The launcher, setup and doctor, the emulator worker and the Chromatic CLI runtime, used as they are (the bundle imports some of them) |
| `skills/` | ModRetro's original agent skills, archived as published: they describe ModRetro's plugin, including parts this engine no longer has (Wrecklight, `native_graphics_update`). The ones hermretro gives its agent are adapted from them, in the repository's `skills/` |
| `examples/` | The templates new games are made from (`starter`, GB Studio; `c`, a game written in C) and the `hello-color` demo ROM |
| `assets/music/` | The bundled music tracks |
| `native/capture/` | The macOS and Linux helpers that capture a Chromatic's video |
| `third-party/chromatic-cli/` | The provenance, SBOM and notice of ModRetro's Chromatic CLI, which setup downloads |
| `licenses/`, `LICENSE`, `THIRD_PARTY_NOTICES.md` | The licence and the notices of everything the engine includes |

## Modules

`src/` by area: what each part of the engine is, and the folder its code is in. The server's own modules and `platform.js`
stay at the top.

| Area | Modules |
|---|---|
| The server | `entry.js` (the server: its services, and the context its tools share), `tool-domains/` (the tools, a module per domain — `session.js`, `editing.js`, `graphics.js`, `web.js`, `build.js`, `emulator.js`, `emulator-smoke.js`, `playtest.js`, `tilemap.js`, `world.js`, `assets.js`, `palettes-scenes.js`, `scripts.js`, `chromatic.js` — registered in the order `entry.js`'s `TOOL_DOMAINS` lists them, which is `tools/list`'s and `contract/tools.json` pins; and what they share: `annotations.js`, `domain-helpers.js`, `results.js`, `schemas.js`; input schemas by area in `world-schemas.js`, `asset-schemas.js`, `graphics-schemas.js`, `script-schemas.js` and `emulator-schemas.js`; the tilemap tools' in `tilemaps/tilemap-schema.js`; a tool without arguments takes `emptyInput` from `schemas.js`; the rest beside their definitions), `engine-root.js` (paths to the engine's own files) |
| The project | `project/`: `project.js` (with `project-io.js` and `project-assets.js`), `inventory.js` (the inventory both its builders make, the project's and the world index's), `project-files.js` (with `project-locks.js`, the write locks), `project-access.js`, `project-snapshot.js` (with `project-inventory-pages.js`), `project-session.js` (with `project-creation.js`), `project-descriptor.js` (which file is a folder's project file), `project-revision.js`, `project-error.js`, `project-tree-watcher.js`, `native-import-files.js`, `resource-codec.js`, `legacy-project-assets.js` |
| The world index and queries | `world/`: `project-world-index.js` (with `project-file-census.js`, the files it holds as they change, `indexed-inventory.js`, what it makes of them, and `world-reference-maps.js`), `world-queries.js`, `world-script-graph.js` (what each script reads, writes, calls and shows; with `script-graph.js`, its state while built, `script-graph-events.js`, the event walk, `script-graph-structural.js`, the structural scan, and `native-event-commands.js`), `custom-event-dependencies.js` |
| Editing a game | `authoring/`: `scene-edits.js`, `dialogue-edits.js` (the first editing tools; `createActor` is in `actors.js`), `scene-batch.js` (with `scene-batch-operations.js`, `scene-batch-staging.js` and `scene-batch-common.js`), `resource-rules.js` (what every resource written must keep), `actors.js`, `triggers.js`, `collisions.js`, `dialogue.js` (with `dialogue-font.js`), `dialogue-preview.js`, `game-scripts.js`, `game-variables.js`, `engine-fields.js` |
| Events | `events/`: `event-definitions.js` (GB Studio's catalog, `gb-studio-events.json`, and whether it can build a command), `event-catalog.js` (the event tools), `native-script-events.js` |
| Building | `build/`: `build.js` (with `build-command.js`, `build-directories.js`, `build-diagnostics.js`, `build-debug-artifacts.js`, `build-paths.js`), `rom-header.js`, `web-build.js` (with `web-build-paths.js`, `web-build-signing.js`, `web-build-artifacts.js`, `web-build-output.js`), `build-provenance.js`, `compiler-selection.js`, `reviewed-compiler.js`, `toolchain-prepare.js`; a game written in C: `c-build.js` (with `c-sources.js`, its staged sources and their digest, `c-game-settings.js`, its `gbdk.json` and the flags it gives, `c-commands.js`, its compiles and link within one time limit and one output budget, `c-dependencies.js`, what each compile read, `c-memory.js`, what the linker's map shows each bank and work RAM holding, `c-diagnostics.js`, what the compiler and linker printed, and `c-cartridge.js`, the ROM's cartridge check) |
| Debugging a build | `debug/`: `debug-symbols.js`, `source-debug.js` (with `source-debug-queries.js`, `source-debug-artifacts.js` and `source-debug-error.js`), `live-state.js` (a running game's memory) |
| The emulator | `emulator/`: `emulator.js` (it drives `scripts/emulator_worker.py` — thin launcher for `scripts/emulator_worker/` (`protocol.py`, `recording.py`, `watch.py`, `inspect_hw.py`, `media.py`, `worker.py`) — through `emulator-worker.js`, one worker process and the line protocol spoken with it, `emulator-protocol.js`, the methods that protocol has, `emulator-paths.js`, the paths it takes, each kept inside the project, `emulator-runtime.js`, its project, worker, Python and timeout, and `emulator-recording-access.js`, the recording access lease its workers run under; with `emulator-limits.js`, `emulator-errors.js` and `emulator-validation.js`, what it checks before it asks the worker (a step's inputs, an inspection's bounds, a recording review's options, a clip's frames among them), and `emulator-answers.js`, what it checks of the worker's answers), `emulator-session.js` (the server's one session: its operation queue, cancellation and what builds left for it), `playtest-errors.js` |
| Recordings | `recording/`: `recording-common.js`, `recording-archive.js`, `recording-location.js`, `recording-maintenance.js` |
| The browser preview | `preview/`: `web-preview.js` (the service, with `web-preview-router.js`, `web-preview-routes.js`, `web-preview-annotations.js` and `web-preview-common.js`), the other `web-preview-*.js`, `browser-files.js` (the browser's files as the process read them), `loopback-listener.js` |
| Graphics | `graphics/`: `graphics.js`, `scene-graphics.js` (with `sprite-analysis.js` and `scene-render.js`), `sprites.js` (with `sprite-preview.js`), `palettes.js` (with `background-palettes.js`), `graphics-palette-packing.js`, `contact-sheet.js`, `native-sprite-metadata.js`; a game written in C: `c-picture.js` (`graphics_to_c`, with `c-picture-output.js`, where its C goes and how it is put there, and `c-limits.js`) |
| Assets and music | `assets/`: `assets.js` (with `png.js`, `asset-imports.js` and `asset-replace.js`), `audio.js` (with `audio-inspect.js` and `music-compose.js`), `asset-common.js` (what both share) |
| Tilemaps | `tilemaps/`: `tilemaps.js` (with `tilemap-files.js` and `tilemap-compile.js`), `tilemap-compose.js`, `tilemap-schema.js` |
| The Chromatic | `device/`: `chromatic.js` (the device tool's service; with `chromatic-errors.js`, its errors and how to recover from each, `chromatic-vendor.js`, the vendor tool's answers and what a run came to, `chromatic-operations.js`, what an operation reports of itself and what a flash or play must be given, `chromatic-host.js`, the host it is used from, `chromatic-saves.js`, where a live session's battery saves are kept for its ROM, `chromatic-devices.js`, the devices listed, and `chromatic-values.js`), `chromatic-journal.js`, `chromatic-failure-diagnostics.js`, `native-device-capture.js` (the device capture service: its session, controls and permissions; with `native-capture-view.js`, the session's loopback view, `native-capture-http.js`, what that view reads and answers, `native-capture-frames.js`, how a frame reaches its waiters, `native-capture-status.js`, what a session reports, `native-capture-launch.js`, the helper it runs, `native-capture-events.js`, what it does with the helper's events, `native-capture-poll.js`, one poll's status read and frame, `native-capture-control.js`, connecting and starting a recording, `native-capture-recording.js`, a recording's receipt published, `native-capture-shutdown.js`, a session released, and `native-capture-trace.js`, its diagnostic trace) and the server's side of `device-capture/` (its capture helpers, protocol and schemas: the Linux helper `linux-helper.js`, with `linux-ffmpeg.js`, the FFmpeg command lines it runs, and `linux-recording.js`, a recording's file and what it reports) |
| Shared | `platform.js` (paths and the environment on each system), `shared/` (the helpers many modules use: plain values, files, bytes; it imports only Node's own, and no module declares a copy of one or writes out one of its constants, `tests/engine/shared.test.mjs`) |
| The browser's files | `web-annotations/` (the player page's scripts, served flat by name: among them `view.js`, the player's view, with `view-elements.js`, how it makes its elements, `view-colors.js`, the device's colors, `view-history.js`, the saved-states menu, and `view-styles.js`; `flash.js`, the Install on Chromatic control, with `flash-dialog.js`, its elements, `flash-panel.js`, the panel drawn from its state, `flash-request.js`, its requests to the device route, `flash-report.js`, the error report it copies, and `flash-styles.js`; `recording.js`, the screenshot and recording controls, with `canvas-recording.js`, the recorder of the game's canvas and audio, and `recording-elements.js`, the controls' elements; `player.js`, the player's controls, with `player-keys.js`, the game's buttons and keys, `player-toolbar-pointer.js`, a toolbar press while annotating, `player-remote-input.js`, the input the preview holds, and `preview-game.js`, the game checked against its preview and a capture saved to it; `control-tooltips.js`, the controls' tooltips, which the capture page shares with `dialog-styles.js` and `icons.js`); in `device-capture/`, the capture page's scripts (`native-client.js`, the page's client: its controls, its status and its requests; with `native-client-view.js`, where its controls go and how they are drawn, `native-client-feed.js`, the live view's frames, `native-client-frame.js`, what a frame's answer says, `native-client-metrics.js`, a connection's frame measurement, `native-client-stage-trace.js`, its stage trace, `native-client-notices.js`, `native-client-settings.js` and `native-client-colors.js`; `native-entry.js`, `device-picker.js`, `native-timing-diagnostics.js`), served with the helpers they import. `page.js` and `native-page.js` are both: the server imports them and serves them to the page, which imports them too. Each process reads both pages' scripts once, as it starts (`preview/browser-files.js`), and serves them as it read them, so once that read has completed a tree updated under a running worker no longer reaches its pages. A process still serves what its tree held as it started: scripts that already differ from its bundle (a script edited before the bundle is rebuilt), or a tree updated between Node loading `dist/server.js` and the last script read, can give it mixed scripts. An edit to one reaches a page only in a worker started after it (after `python tools/engine/manifest.py write`, without which a new broker refuses the tree); reopening a preview, or reloading its page, keeps the scripts it has |

Four rules keep it that way, each checked:

- **Paths from `engine-root.js`.** A module that runs in Node takes a path to the engine's own files from
  `engine-root.js` (`enginePath`, `engineUrl`, `ENGINE_ROOT`), never from its own location: in the tests a module runs
  from `src/`, in production from `dist/server.js` (`tests/engine/engine-root.test.mjs`).
- **No import cycles**: modules that need the same code import it from a module that imports none of them
  (`tests/engine/imports.test.mjs`).
- **One format**, Prettier's (`tools/engine/prettier.json`), so a diff shows only real changes: `python tools/check.py
  fix` applies it (`tools/engine/lint.mjs`, which `python tools/check.py lint` runs).
- **600 lines at most** per module; the files over it when the rule came in, and those formatting took over it, are
  listed in `tools/layout.toml` until the reorganization splits them (`tests/repo/test_layout.py`).

## Changing it

The commands run from the hermretro repository root.

1. Change the module in `src/` (or a file in `scripts/`, `skills/` or `docs/` in place).
2. Run `python tools/check.py finish`: it applies the automatic fixes and formats across the checkout, rebuilds
   the bundle and writes a fresh manifest
   (`node tools/engine/bundle.mjs` and `python tools/engine/manifest.py write`, each also run alone).
3. Run `python tools/check.py full`, which includes the real-engine acceptance run.

## Names kept

The engine is hermretro's, but some names from ModRetro's plugin for Codex stay, because games, setup folders or
browsers already hold them: renaming one would break what was made before.

| Name | What holds it | What renaming it would break |
|---|---|---|
| `.codex-rom-build.json`, `.codex-web-build.json` | A game's receipt for its ROM (`build/`) and its web export's record | Every game's ROM and export would be distrusted and built again |
| `.codex-live-demo.json` | The marker of a live-demo save folder | Live-demo saves made before would no longer be found |
| `.codex-setup-*`, `.codex-web-cache/` and the owner `codex-gb-studio-setup` | The setup root's receipts and its marker `.gb-studio-setup.json`, which names that owner (`scripts/setup.*`, `scripts/dependency-doctor.mjs`), and the toolchain's key for signing web exports (on Windows under `%LOCALAPPDATA%\Codex\GBStudio\WebPreview\`) | Setup would no longer recognise its own toolchain, and no export signed before would verify |
| `codex-gb-studio` and the `codex-gb-studio-*` owners and formats | The labels in the engine's stored digests and signatures, its save-state format, and the owners of its journals, locks and saves | No stored revision, receipt, signature or save state would match again |
| `~/.codex-gb-studio/chromatic/` | The device operations journal's default folder (`src/device/chromatic-journal.js`) | An unfinished device operation would be forgotten |
| `modretro-preview-capture`, `modretro-physical-capture` | The format named in each capture's record, from the preview or a Chromatic (`src/preview/web-preview-captures.js`) | Captures saved before would be refused |
| `codex-captures/` | The preview's URL for recordings, kept in each recording's record; hermretro's player serves the same | Saved recordings would link to nothing |
| `codex-gb-studio:device-color:v1`, `codex-preview-fresh:…`, `codex-preview-flash:…` | The browser's storage | The chosen finish and the preview's state would reset |
| `codex` | The DevDay Edition finish (`player/skins/codex/`), kept as the chosen finish | The finish a player picked would be lost |
| `modretro-chromatic` | The engine's own default setup folder when hermretro does not set one (`scripts/setup.*`, `scripts/start-mcp.mjs`, `scripts/dependency-doctor.mjs`), and the owner in the Chromatic CLI's verified cache marker | A setup made there would no longer be found, and the cache would be refused |
| `~/.modretro-chromatic-runtime/` | The Chromatic CLI's verified cache (`scripts/chromatic-runtime.mjs`) | The CLI would be unpacked and verified again |
| `plugins/modretro-chromatic/` and `EVENT_CODEX_HARDWARE_PROFILE` | The optional GB Studio plugin's folder, copied into a game (`native-game-plugin/`), and its event's id, which a game's scripts name | A game that has it would hold a second copy, and its scripts would name an event that no longer exists |

Names nothing stores or shows stay too: the preview's other URL paths (`codex-states/` and the rest) and its
`X-Codex-*` headers, page element names such as `codex-game-view`, and `codex-chromatic-uac` in the Windows elevation
helper. hermretro's player and page share several of them.

## Checking setup

In hermretro, the agent's `chromatic_toolchain_doctor` reports the toolchain without changing anything, and the page or
`chromatic_toolchain_prepare` repairs it. `skills/setup/references/setup.md` explains the components, their pins,
readiness and recovery.

## Developer Mode activation

Use the official [ModRetro Updater](https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx)
for Developer Mode activation. The engine does not collect activation codes or manage activation. After completing
the updater workflow, return for fresh device selection and the normal flash confirmation. An earlier failed or
uncertain write is not retried automatically.

## License

The engine is available under the [MIT license](LICENSE). Included examples and cartridge-runtime components retain
their [third-party notices](THIRD_PARTY_NOTICES.md). GB Studio, GBDK, and the separately installed PyBoy emulator
retain their respective licenses; PyBoy is LGPL-3.0-only. Do not redistribute commercial game ROMs or proprietary boot
ROMs.
