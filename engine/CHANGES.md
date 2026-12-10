# hermretro's changes to the engine

`engine/` is hermretro's engine. It started from ModRetro's Chromatic engine 1.0.34 (MIT: its
licence and notices stay) and is changed only by hermretro: a fix ModRetro makes in a later release is read in their
release and made again here by hand, as any other change. The tag `engine-upstream-1.0.34` holds that release as it
was published, without the files left out (`THIRD_PARTY_NOTICES.md`):
`git diff -M engine-upstream-1.0.34 HEAD -- engine` shows every change (the release is at `engine/modretro-chromatic/` in
the tag). One line per change: the
files, what changed and why.

The changes are made in the engine's `src/` modules (the server's own is `src/entry.js`), and
`node tools/engine/bundle.mjs` builds `dist/server.js` from them; lines from before the move to `src/` name them
under `dist/`. The entries before "the bundle is built from its modules" below were made in the bundle itself; where
one names `dist/server.js` and a module, the change is now in that module.

Every change to the engine raises its version, `version` in `package.json` (2.0.0, then 2.0.1, 2.0.2 and so on;
`tools/engine/version.py` fails a change that does not), and its line goes under that version's heading, newest
version first. A note in this file is not a change to the engine. 2.0.0, the first version named `hermretro-engine`,
holds every change since ModRetro's 1.0.34.

## 2.0.82

- scripts/emulator_worker.py: the input-source parameter, whose only other value was "clock", and the "clock" failure
  method removed: nothing sends them. Recordings are written as before, and a stored "clock" action still reads.
  scripts/setup-compiler.mjs: gbStudioSetupPlan drops its macOS and Linux defaults, which only the removed shell
  installers reached, and setupWindowsGbStudio's dry run refuses a system other than Windows, as the dispatcher
  does. docs/setup.md: the Node sentence names what prepares Node now.

## 2.0.81

- src/, scripts/: comments that restated the code or told its history are removed; no code changed

## 2.0.80

- scripts/setup.sh, scripts/setup-compiler.sh, scripts/setup-emulator.sh: removed, the standalone installers for Linux
  and macOS, which the plugin never starts (it runs setup.mjs with its own Node); setup-compiler.mjs and
  setup-emulator.mjs lose the Unix halves that only spawned them and refuse macOS and Linux, dry run included,
  pointing at setup.mjs plan; the advice in setup.mjs, setup.ps1, dependency-doctor.mjs and docs/ names setup.mjs with
  Node 22 or newer instead (a CLI the old checkout installer built is also told to bind GB_STUDIO_TOOLCHAIN_ROOT), and
  src/emulator/emulator-runtime.js points a missing PyBoy at toolchain_prepare; the Windows installers stay

## 2.0.79

- scripts/emulator_worker.py, src/emulator/, src/recording/, src/tool-domains/emulator.js, src/world/, src/device/,
  src/build/, src/project/, src/authoring/game-scripts.js, src/graphics/contact-sheet.js,
  src/preview/web-preview-captures.js, docs/recorded-playtesting.md: code no tool reaches is removed: the step, input,
  screenshot, timeline, capture-timeline and recent-frames worker methods and their service halves, the worker's pause
  clock (it never ran) and recent-frames buffer, readRecording's review options, the web build's runtime overrides,
  and unused names and parameters. recentFrameCount is ignored: emulator_run and emulator_replay still accept it, and
  a recording that kept it still reads and replays

## 2.0.78

- scripts/setup-runtime.mjs, scripts/setup.mjs, scripts/start-mcp.mjs, scripts/dependency-doctor.mjs,
  scripts/chromatic-runtime.mjs, scripts/setup-compiler.mjs: removed the runtime component's preparation, which the
  bundled engine never runs (setup leaves runtime out), the non-bundled branches only it served, and names nothing
  calls (validateZipEntries, preflightWindowsGbStudio and the Chromatic checks only it used); the launcher's and the
  doctor's advice for a rejected runtime, and docs/setup.md, no longer point at preparing one

## 2.0.77

- scripts/emulator_worker.py, src/debug/, src/emulator/, src/tool-domains/: emulator_reach, the goal-check search and
  the soak are removed; playtesting goes back to stepping by hand and binding recordings. The engine-only
  emulator_smoke stays only to answer that goal checks were removed, so a gateway from before the update keeps its
  replay results until Hermes restarts

## 2.0.76

- src/device/native-device-capture.js, native-capture-launch.js: Linux capture is reported as supported only when this
  architecture's FFmpeg helper is in the build, not its manifest alone (#397)

## 2.0.75

- events/text-overflow.js, events/event-catalog.js, graphics/player-bounds.js, tool-domains/build.js: rom_build warns
  about TEXT_OVERFLOW (a plain line whose last glyph lies past its box's frame or the screen's edge) and
  PLAYER_WRAPS_AT_EDGE (a one-screen shooter player whose box starts right of its position wraps past x 0)

## 2.0.74

- scripts/emulator_worker.py, src/debug/live-state.js, src/debug/smoke-plan.js, src/debug/source-debug.js,
  src/debug/step-watch.js, src/emulator/emulator-smoke.js, src/emulator/emulator-limits.js,
  src/tool-domains/emulator-smoke.js: emulator_smoke soaks power-on and each scene its routes reach with random moves,
  checking the frozen, locked, out-of-map and bad-scene invariants, so a stuck game is found without a test plan

## 2.0.73

- scripts/emulator_worker.py, src/emulator/emulator-smoke.js, src/debug/smoke-plan.js,
  src/tool-domains/emulator-smoke.js: the engine-only emulator_smoke searches each goal check's reach steps from a
  120-frame boot in a worker of its own, counted in emulated frames, and returns margins, tight routes and one contact
  sheet of the routes; the top-down and adventure move sets tap Start; live state reads _fade_running

## 2.0.72

- src/events/script-timing-warnings.js, event-catalog.js, event-definitions.js, native-script-events.js,
  src/graphics/player-bounds.js, sprite-analysis.js, src/debug/live-state.js, src/tool-domains/build.js: rom_build
  warns about a loop that never waits (LOOP_WITHOUT_WAIT), an endless loop while the start script holds its lock
  (ENDLESS_LOOP_IN_START_SCRIPT), a waiting sound before the automatic fade-in (SOUND_BEFORE_FADE_IN), a scene with
  autoFadeSpeed null that never fades in (NO_FADE_IN) and a top-down player sprite whose 16 × 8 box covers only its
  feet on a 16 px grid (PLAYER_HALF_HEIGHT_COLLISION), traps that build but freeze or misbehave in play; the checks
  follow the actors, triggers and branches GB Studio compiles and stay quiet on what they cannot read, and a warning
  never stops the build

## 2.0.71

- src/debug/reach-goal.js, src/emulator/emulator-reach.js, src/tool-domains/emulator-reach.js,
  scripts/emulator_worker.py: emulator_reach searches a copy of the running game for inputs that reach a goal
  (reach_plan) and plays the route as watched steps; the step watch gains level stops, an actor touch term and
  keepStopFrame (the stop frame's changes kept past the event cap)

## 2.0.70

- src/tool-domains/emulator-schemas.js: emulator_step's until and watch are one flat object each, checked in the
  engine, so the tool's schema shrinks from about 10,000 characters to about 7,800 with the same conditions accepted
  and refused

## 2.0.69

- scripts/emulator_worker.py, src/debug/step-watch.js, src/tool-domains/emulator.js, emulator-schemas.js,
  src/emulator/emulator.js, emulator-answers.js: emulator_step takes until, which stops the step on the frame a scene,
  text box, variable or player position condition becomes true, and watch, which reports scene and variable changes
  with their frames, read from WRAM after every frame, so play no longer needs a step every few frames; a step that
  can stop plays the recording frames that fit, and a player condition skips the frames a scene loads on

## 2.0.68

- src/tool-domains/emulator.js, emulator-schemas.js: a compact step or observe result drops each sample's hash, the
  recording's path, the span's frames and a contact sheet's layout, all still in detail:'full', since a benchmark step
  result was mostly these

## 2.0.67

- assets/asset-replace.js, assets/asset-imports.js, tool-domains/asset-schemas.js: asset_import takes replace:true to
  put a same-size PNG over an imported background or sprite and keep its record and ID, so scenes and actors need no
  repointing; a tilemap room's background is refused

## 2.0.66

- src/events/event-catalog.js, src/authoring/game-scripts.js: an unknown event's similar list is ranked (the events
  sharing the most whole words with the name asked for, then those holding one of its other words, as MOVE in MOVEMENT
  and WAIT in AWAIT) where it was the first twelve in the catalog's order holding any of its words, which left
  EVENT_ACTOR_SET_MOVEMENT_SPEED out for EVENT_ACTOR_SET_MOVE_SPEED; and EVENT_NOT_FOUND for an event that is
  elsewhere in the script names the branchPath that reaches it (or says to leave branchPath out for a top-level one),
  where a nested event edited without branchPath was only reported missing from the selected branch

## 2.0.65

- src/tool-domains/emulator.js, src/tool-domains/emulator-schemas.js, src/tool-domains/playtest.js,
  docs/recorded-playtesting.md: a successful compact
  step result's recordingSpan leaves out prefixPin (detail:'full' keeps it): no benchmark chat passed it on, and it was 220
  characters of every recorded step

## 2.0.64

- src/tool-domains/world-schemas.js, src/tool-domains/emulator.js, src/assets/asset-imports.js, src/assets/png.js: a
  scene batch's scene update takes backgroundId as the single tool does; a recording's maxWallTimeMs is described as
  emulator execution time; the refusals to overwrite an imported asset and of a colour outside the manual shades say
  what to do instead
- src/assets/asset-imports.js, src/assets/png.js: only the import's refusal of a colour outside the manual shades
  names autoColor (the tilemap and palette-copy readers need manual colours), and the replace-art hint says what the
  palette copy needs
- src/assets/asset-imports.js: the replace-art hint sends a tilemap room's background to tilemap_edit, since pointing
  its scene elsewhere leaves the recipe stale
- src/assets/asset-imports.js: the replace-art hint goes by the scene's own tilemap binding and names no edit a shared
  or superseded room background refuses

## 2.0.63

- src/device/native-device-capture.js, src/device/native-capture-launch.js: a capture session's status on a platform
  with no capture backend (Windows) no longer says `backend: "native-macos"`, `permissionRequired: true` and
  `audioSupported: true`; it leaves the three out, and the refusal there names macOS and Linux, not macOS alone
  (#368). src/recording/recording-archive.js: recording maintenance on a folder with a `recording.json` and no
  `events.jsonl` answers that the event log is missing, not a raw `ENOENT`

## 2.0.62

- src/recording/recording-archive.js: reading a folder with no recording.json says the directory has no valid
  recording.json, where recording maintenance (archive) answered the raw ENOENT with the file's full path (#369)

## 2.0.61

- src/device-capture/native-client-stage-trace.js: the capture page's stage trace counts coverage across a second
  whose boundary rounds into the second before it, instead of recording a false `unsafe-index` clock anomaly and
  dropping the rest of the interval (it also made the client's stage-trace test fail at random)

## 2.0.60

- src, docs: restore UTF-16 input limits while keeping 2.0.58-authored tilemaps and indexed native sprites usable

## 2.0.59

- scripts/setup.mjs, src/build/toolchain-prepare.js: check the session toolchain binding before setup claims its root
  and show the specific preflight refusal in chat

## 2.0.58

- package.json, scripts/runtime-package*.json, licenses/bundled-javascript.txt, src/ (zod schemas),
  contract/tools.json: the MCP SDK 1.32.2 and zod 4.6.7, with hono, @hono/node-server, fast-uri, ip-address,
  proxy-addr, qs, cross-spawn and body-parser raised past their open advisories; UUID fields use z.guid(), which
  accepts the same IDs zod 3's uuid() did, and the pinned contract takes zod 4's equivalent JSON Schema output

## 2.0.57

- device-capture/native-client-colors.js: a color that fails to load says so in the Live view only while it is the one
  picked last, not after a pick since has loaded or while one is loading; the next pick clears it

## 2.0.56

- device-capture/linux-helper.js: a Close as a recording reaches its deadline waits for the preview it reopens, so the
  devices are reported released only once that preview's device is; a release it could not confirm fails the Close,
  and a reopen the Close cut short is not reported as a failure, and the Close stops a reopened preview without waiting for its first frame

## 2.0.55

- src/web-annotations/view-colors.js, device-capture/native-client-colors.js: the device color remembered is the one
  clicked last, in the emulator or the live view, of those that loaded: each click is numbered
  (`hermretro:device-color-clicks:v1`, and the remembered pick's in `hermretro:device-color-pick:v1`), a pick is
  remembered once loaded unless a later click's is, and a view shown again shows the remembered color without writing
  it, keeping its own pick still loading when that was clicked later; no view puts back an older color

## 2.0.54

- src/device-capture/linux-helper.js: a disconnect that arrives as a recording reaches its deadline waits for the
  preview that recording reopens, then closes it, where before the preview kept running or the helper failed

## 2.0.53

- src/shared/values.js, tool-domains/emulator.js: emulator_replay's finishRecording cuts its reason to the bound with
  utf16Prefix, never through a character, as the worker cuts its own

## 2.0.52

- src/tool-domains/playtest.js: emulator_clip's description says the per-cut timing and gaps come back for montages;
  one interval returns its source frame range, source and encoded frame counts, duration and digest

## 2.0.51

- src/preview/browser-files.js (new), preview/web-preview.js, preview/web-preview-annotations.js,
  device/native-device-capture.js, entry.js, tool-domains/web.js: each engine process reads the player page's and the
  capture page's scripts once, as it starts, and serves them as read, so once that read has completed an engine tree
  updated in place under a running worker (a development checkout, an installation without a prepared copy) can no
  longer give its pages scripts its own list does not name; the capture page's scripts gain the preview's
  canonical-file checks

## 2.0.50

- build: attest stock GB Studio ROMs and their playable settings for direct Desktop playback

## 2.0.49

- src/tool-domains/playtest.js: emulator_clip's description says what holds for each kind of clip: both are held to
  maxFrames; one interval, from the end of the recorded boot by default, is downsampled evenly to it when it has more
  frames, and only montage cuts need exact endpoints, are never downsampled and are held to the 60 seconds of game
  time (it said every clip needed exact endpoints and was held to 60 seconds)

## 2.0.48

- session and preview: protect live emulator, capture and browser activity when a broker evicts idle workers
- preview: require authorized browser activity and settle idle recording views before eviction
- preview: retire stale managed recording views after their matching terminal journal receipt

## 2.0.47

- device-capture/linux-helper.js: stop_recording stops only a recording; a stop that arrives after the recording ended
  (its deadline, or an earlier stop) leaves the restarted preview running instead of disconnecting it

## 2.0.46

- web-annotations/view-colors.js: a device color that finishes loading while the live view is shown no longer paints
  the page in the emulator's colors under the live device; they come back when the emulator is shown again

## 2.0.45

- scripts/emulator_worker.py: the worker measures checkpoint labels and outcome reasons in UTF-16 code units, as the
  service does (it counted code points, so a character past U+FFFF counted once there and twice in the service), and
  cuts a failure's reason to that length without splitting a character

## 2.0.44

- web-annotations/player.js: the player's controls split by concern (player-keys.js, the game's buttons and keys;
  player-toolbar-pointer.js, a toolbar press while annotating; player-remote-input.js, the input the preview holds;
  preview-game.js, the game checked against its preview and a capture saved to it), its build check made once
  (verifiedBuild); behaviour unchanged

## 2.0.43

- web-annotations/recording.js: the screenshot and recording controls split by concern (canvas-recording.js, the
  recorder of the game's canvas and audio; recording-elements.js, the controls' elements); behaviour unchanged

## 2.0.42

- src/graphics/scene-render.js, src/graphics/graphics.js: graphics_preview_scene draws a background with automatic
  colors in its own colors as the hardware holds them (RGB555), with confidence automatic-color-projection, when its
  tiles fit four colors and eight palettes, and says which limit it breaks otherwise; it counted every pixel of such a
  background as unsupported

## 2.0.41

- src/authoring/dialogue.js, src/authoring/dialogue-preview.js, src/tool-domains/script-schemas.js: dialogue_analyze
  and dialogue_preview measure each EVENT_TEXT's own box as GB Studio lays it out (144 pixels and five lines at the
  event's defaults, its textX, textY, textHeight, maxHeight and frame when it sets them), not a 128-pixel, three-line
  box that flagged text the game shows whole; profile conservative keeps that box. src/tool-domains/asset-schemas.js:
  the id of music_compose and asset_import is a UUID in the schema, said to be left out, as the tools already required

## 2.0.40

- web-annotations/flash.js: the Install on Chromatic control split by concern (flash-dialog.js, its elements;
  flash-panel.js, the panel drawn from its state; flash-request.js, its requests to the device route; flash-report.js,
  the error report it copies; flash-styles.js); behaviour unchanged

## 2.0.39

- web-annotations/view.js: the player's view split by concern (view-elements.js, view-colors.js, view-history.js,
  view-styles.js), with the controls' tooltips, the dialogs' styles and the icons the capture page shares in
  control-tooltips.js, dialog-styles.js and icons.js; behaviour unchanged

## 2.0.38

- docs/chromatic-device-testing.md: the Studio's Install on Chromatic is the user's own page button with hermretro's
  own confirm dialog and no chat (it no longer puts a flash prompt in the game's chat)

## 2.0.37

- device-capture/native-client.js: the capture page's client split by concern (its view and controls, the live view's
  frames, what a frame's answer says, the frame measurement, the stage trace, notices, settings and colors), tests
  first, behaviour unchanged

## 2.0.36

- device-capture/linux-helper.js: its FFmpeg command lines in linux-ffmpeg.js and a recording's file, writer and
  reports in linux-recording.js (behaviour unchanged, pinned by tests/engine/linux-helper.test.mjs); linux-helper.js
  under 600 lines

## 2.0.35

- emulator/emulator-limits.js, scripts/emulator_worker.py: the montage duration cap and the branch ID, checkpoint
  label and outcome reason lengths each named once on both sides and held equal by the protocol test (values
  unchanged); the checkpoint label and recording outcome checks move to emulator-validation.js

## 2.0.34

- world/project-world-index.js, world/world-reference-maps.js: a warm world index rebuilds its reference maps whenever
  its graph was rebuilt whole, so an actor or trigger added after it read the project is in its scene's dependencies,
  and references to it from unchanged scripts resolve (world_dependencies left them out until a full refresh); a
  graph that replaced only the changed owners' parts says so, and the graph and the maps share one rule for which
  references those owners replace

## 2.0.33

- src/device/native-device-capture.js: the device capture service split by concern, each piece moved as it was with
  only its references to the service changed: its loopback view (native-capture-view.js), a session's status, the
  helper it launches, the helper's events, one poll, connecting and starting a recording, a recording's receipt, a
  session's release and its diagnostic trace, each in a module of its own; the service is 581 lines and off the size
  exceptions; tests/engine/native-capture-session and -routes pin its sessions and views with a stand-in helper

## 2.0.32

- src/emulator/emulator-protocol.js: one definition of the worker protocol's methods: each method the service sends,
  named once and sent by that name, those that open a worker and those that read a recording without a session, read by
  the service's request in place of its inline lists; tests/repo/test_emulator_protocol.py holds the worker's dispatch
  and its limits to it

## 2.0.31

- src/device/native-device-capture.js: its loopback routes' helpers (a bounded body, a single header, the control and
  previous-frame shapes, HttpError) moved to native-capture-http.js as they are, and five methods that use no instance
  state (afterIdentity, frameHeaders, wakeFrameWaiters, readImage, waitFrameChange) are functions there and in
  native-capture-frames.js, each its method's syntax tree

## 2.0.30

- src/device/chromatic.js: a vendor run's result read into its answer or error (readVendorResult, in
  chromatic-vendor.js), an operation's snapshot and a flash's or play's ROM and play checks (chromatic-operations.js)
  and the host's support (chromatic-host.js) moved out of ChromaticService; chromatic.js is under 600 lines. The same
  behaviour, by tests/engine/chromatic-service.test.mjs with a stand-in vendor tool: device listings over
  representative vendor outcomes, the status and the input refusals (a play's JSONL stream and a Windows elevated run
  are not reached there)

## 2.0.29

- src/device/chromatic.js: its errors and recovery messages (chromatic-errors.js), the vendor tool's envelope and
  lifecycle (chromatic-vendor.js), a live session's save isolation (chromatic-saves.js), the device rows
  (chromatic-devices.js) and its value helpers (chromatic-values.js) moved to modules of their own, their declarations
  as they are (compare_bundles.mjs --unordered: the same statements)

## 2.0.28

- src/emulator/emulator.js: the recording access (the lease a worker's start takes, the transports it waits for, the
  diagnostic, maintenance and the worker journal) moved into RecordingAccess in emulator-recording-access.js, the
  runtime availability check into emulator-runtime.js, the timeline checkpoints' checks into emulator-validation.js
  and a clip's destination into EmulatorPaths; emulator.js is under 600 lines. The same behaviour, by
  tests/engine/emulator-access.test.mjs

## 2.0.27

- src/emulator/emulator.js: the service's runtime (its project, worker, Python and timeout) moved into
  emulator-runtime.js, the replay and input checks and a failed step's description into functions, and the checks of
  the worker's answers out of emulator-validation.js into emulator-answers.js; the same behaviour, by
  tests/engine/emulator-play.test.mjs

## 2.0.26

- src/emulator/emulator.js: the paths it takes (a ROM, a screenshot's or a recording's output, a recording folder, the
  artifacts folder, where a new recording may go, the recording options) moved into EmulatorPaths in
  emulator-paths.js, and the observation check into emulator-validation.js; the same refusals and requests, by
  tests/engine/emulator-paths.test.mjs; a successful observation by the real-engine tests/acceptance/tool_friction.py,
  and its early refusal by tests/engine/emulator-checks.test.mjs

## 2.0.25

- src/emulator/emulator.js: the inspection, recording review and clip tools' input checks moved into
  emulator-validation.js (checkInspection, checkReviewOptions, checkClipFrames); the same refusals and requests, by
  tests/engine/emulator-checks.test.mjs

## 2.0.24

- src/emulator/emulator.js: the worker process and its line protocol (the spawn, requests matched to answers by id, a
  worker's error read into the error the tools report, its stderr diagnostics, termination) moved into EmulatorWorker
  in emulator-worker.js; the service keeps which worker is current, closing and the recording lease. Pinned first by
  tests/engine/emulator-worker.test.mjs with a stand-in worker

## 2.0.23

- src/emulator/emulator.js: its limits (emulator-limits.js) and errors (emulator-errors.js) moved to modules of their
  own, and the ten private methods that use no session state (the frame, integer, button, step, timeline, replay and
  observation-execution checks, the sampled frames, the ROM digest and a recording package's protection) are module
  functions in emulator-validation.js, each its method's syntax tree

## 2.0.22

- src/world/project-world-index.js: ProjectWorldIndex split into its files (ProjectFileCensus in
  project-file-census.js: the reads, walks, dirty paths and revision tree), what it makes of them
  (indexed-inventory.js: the inventory, lookups, scene selection, detached snapshot and changed owners put in place)
  and its reference maps (world-reference-maps.js); the same answers, by
  tests/engine/project-world-index-views.test.mjs

## 2.0.21

- src/world/world-script-graph.js: the graph builder's closure split into ScriptGraph (script-graph.js, its state
  while built), the event walk (script-graph-events.js, with the reviewed and native events each a function of its
  own), the structural scan (script-graph-structural.js) and native-event-commands.js; the same graph, by
  tests/engine/world-script-graph.test.mjs

## 2.0.20

- src/tool-domains/schemas.js: domainSchemas split into one object per area (world-schemas.js, asset-schemas.js,
  graphics-schemas.js, script-schemas.js, emulator-schemas.js), each with the fields only it uses; register.js and
  emulator.js read their area's object; every schema's JSON Schema the same

## 2.0.19

- src/authoring/, src/debug/: dialogue.js and source-debug.js split along their seams into modules under 600 lines
  (dialogue-font.js; live-state.js, source-debug-queries.js, source-debug-artifacts.js, source-debug-error.js), their
  declarations moved as they are (compare_bundles.mjs --unordered: the same statements)

## 2.0.18

- src/assets/, src/graphics/, src/tilemaps/: assets.js, audio.js, scene-graphics.js, sprites.js, palettes.js and
  tilemaps.js split along their seams into modules under 600 lines, their declarations moved as they are
  (compare_bundles.mjs --unordered: the same statements)

## 2.0.17

- src/project/, src/authoring/scene-edits.js, dialogue-edits.js, actors.js: project.js, project-snapshot.js,
  project-files.js and project-session.js split along their seams into modules under 600 lines, their declarations
  moved as they are (compare_bundles.mjs --unordered: the same statements); the backend's writer lock loads
  project-locks.js

## 2.0.16

- src/build/web-build*.js, src/preview/web-preview*.js: web-build.js, web-preview.js and web-preview-captures.js split
  along their seams into modules under 600 lines, their declarations moved as they are (compare_bundles.mjs
  --unordered: the same statements)

## 2.0.15

- src/authoring/scene-batch*.js, src/build/build*.js, rom-header.js: scene-batch.js and build.js split along their
  seams into modules under 600 lines, their declarations moved as they are (compare_bundles.mjs --unordered: the same
  statements)

## 2.0.14

- src/project/inventory.js: the inventory's checks and shape, and a legacy descriptor's resources, are one function
  each that both builders call (project.js's inventoryProject and the world index's), which each kept a copy of;
  tests/engine/inventory.test.mjs holds the two builders to the same inventory

## 2.0.13

- docs/agent-guide.md, docs/setup.md: link to and name hermretro's game-development skill, renamed from authoring

## 2.0.12

- src/preview/, src/graphics/, src/assets/, src/tilemaps/, src/device/: the preview, graphics, asset, tilemap and
  Chromatic modules move into a folder by area, the last of the folders: src/ keeps only the server (entry.js,
  engine-root.js, mcp-path-privacy.js), platform.js and the folders (compare_moves.mjs: moves only)

## 2.0.11

- src/build/, src/debug/, src/emulator/, src/recording/: the build, debugging, emulator and recording modules move
  into a folder by area, as the README's map groups them (compare_moves.mjs: moves only)

## 2.0.10

- src/project/, src/world/, src/events/, src/authoring/: the project, world index, event and editing modules (and the
  event catalog) move into a folder by area, as the README's map groups them; tools/engine/compare_moves.mjs shows a
  reorganisation only moved code

## 2.0.9

- src/tool-domains/: the tools entry.js registered itself are one module per domain (session, editing, web, build,
  emulator), each a register function taking the server and one context; entry.js keeps the server and lists the
  domains in tools/list's order; playtest.js and chromatic.js take the same context

## 2.0.8

- src/emulator-session.js: the server's emulator state and operations (its queue, cancellation, closing, source debug
  contexts and build symbols) are one EmulatorSession class, out of entry.js's closure; tool-domains/results.js and
  annotations.js: one home each for tool results and annotations; entry.js takes schemas.js's identical schemas

## 2.0.7

- src/: no import cycles: the event catalog's loader and messages to event-definitions.js, the resource rules (and
  resolveNativeAssetIdentity) to resource-rules.js, inspectProject into project-snapshot.js, validColors into
  palettes.js, the asset helpers to asset-common.js, the error class from project-error.js everywhere;
  tests/engine/imports.test.mjs allows none

## 2.0.6

- src/shared/: one home for the helpers 42 modules kept copies of, under their names or others (isObject, asString,
  asNumber, deepFreeze, FrozenMap, isSystemError, sameFile, PNG_SIGNATURE, sha256Hex); tests/engine/shared.test.mjs
  keeps any copy from coming back

## 2.0.5

- Every module in `src/` and every `scripts/*.mjs`: in Prettier's format (`tools/engine/prettier.json`, its defaults
  at 120 columns), the one layout for everyone, so a diff shows only real changes. Layout only:
  `tools/engine/compare_bundles.mjs` finds the same program in each of the 110 modules, the 12 scripts and the bundle,
  before and after. `scripts/setup-io.mjs`: its allowed `throw` in a `finally` keeps its reason on the line above it,
  where the split statement left it.

## 2.0.4

- `src/engine-root.js` (new), `src/entry.js`, `src/audio.js`, `src/event-catalog.js`, `src/compiler-selection.js`,
  `src/web-build.js`, `src/project-session.js`, `src/emulator.js`: every path to the engine's own files is worked out
  in `engine-root.js` at the top of `src/`, so a module can move into a folder and its paths still resolve, from
  `src/` in the tests and from `dist/server.js` in production; each resolves to exactly the path it did.
  `src/contact-sheet.js`, `src/recording-common.js`, `src/recording-archive.js`, `src/debug-symbols.js`,
  `src/legacy-project-assets.js`, `src/project-access.js`, `src/device-capture/page.js`: 23 exports nothing used, and
  the code only they used, go.

## 2.0.3

- `src/build.js`, `src/entry.js`, `src/emulator.js`, `src/project-files.js`, `src/project-world-index.js`,
  `src/tilemaps.js`, `src/web-build.js`, `src/web-preview.js`, `src/device-capture/linux-helper.js`,
  `scripts/chromatic-runtime.mjs`, `scripts/setup-io.mjs`, `scripts/setup-runtime.mjs`, `scripts/emulator_worker.py`:
  what the engine's new lint (`tools/engine/lint.mjs`, and ruff) found, fixed with behaviour unchanged. An unused
  import, name and private field go; a catch that only rethrew goes; the two empty catches say why nothing is done; a
  pattern's run of spaces is written `{7}` and two needless escapes go; three `zip()` calls say they stop at the
  shorter list (`strict=False`); `datetime.UTC` replaces `timezone.utc`. Each deliberate throw in a `finally` block (a
  cleanup the engine cannot confirm) is marked with its reason.

## 2.0.2

- `scripts/start-mcp.mjs`: the launcher gives the server it starts hermretro's lease on the prepared engine copy, the
  descriptor named by `HERMRETRO_COPY_LEASE_FD`, as the server's descriptor 3 (`mcpServerStdio`). hermretro removes or
  replaces no copy a worker holds the lease of, and with this the server holds it too, even once its launcher has gone.

## 2.0.1

- `docs/stepped-playtesting.md`, `docs/architecture.md`: the emulator list gains the missing `emulator_audio` and
  `emulator_replay` and drops its hard-coded count, and the naming rule names the only bare tool names
  (`device`, `setup`, `flash`, `play`).

## 2.0.0

- `dist/server.js`, `dist/device-capture/linux-helper.js`: the path ffmpeg reads the Chromatic's video from during
  Linux hardware capture is `/dev/fd/6` instead of the equivalent per-process path under the proc filesystem (two
  places in each file). On Linux `/dev/fd` links to that same directory, so ffmpeg opens the same file; the
  original path made Hermes's install-time scanner ask for confirmation on every install.
- `assets/devices/images.br` (removed), `dist/server.js`: the device finishes' pictures live in the plugin's
  `player/skins/<id>/skin.webp|png`, not in the engine. The engine reads them from the folder in
  `CHROMATIC_DEVICE_SKINS` (the broker sets it, for the prepared copy outside the plugin), else the plugin's own
  `player/skins/` beside the bundled engine, loose rather than packed, for its web preview and the hardware
  live-feed window (`deviceArtworkFile` maps `chromatic-<id>.<ext>` to `<id>/skin.<ext>`), so each picture exists once.
- `dist/server.js` (`dist/web-build.js` module, `rom_build`): the browser export plays the ROM `rom_build` made. A
  successful build of the selected project writes `build/.codex-rom-build.json`, a receipt of its ROM (path and
  SHA-256) and the export's source fingerprint (taken before and after the build), signed with the key that
  attests web exports. A web build of the same sources writes that ROM's bytes over the one `make:web` compiled and
  does not reuse a cached export holding another; a project with batteryless saves on keeps `make:web`'s ROM, which
  GB Studio compiles without them on purpose. GB Studio puts a per-compile save signature in every ROM, so the two
  compiles always differed: the game played, flashed and shared is now one file with one hash.
- `dist/server.js` (`dist/emulator.js`, `dist/tool-domains/schemas.js`, `dist/contact-sheet.js` and the
  `emulator_step`/`emulator_observe`/`emulator_checkpoint` tools), `scripts/emulator_worker.py` (`play_step`):
  `emulator_step` also takes an ordered `inputs` list of `{buttons, frames, sample?}` run in one call (at most 64
  inputs, 3,600 frames and 8 samples; the last input is always sampled), and the worker runs every step as such a
  list. Step and observe results are compact by default (frame, buttons, sample hashes and one `recordingSpan`
  without `fromPrefixPin`; `detail:"full"` keeps the whole result), a single held set samples only its last frame
  unless `sampleCount` asks for more, and `scale` (1–4) enlarges the returned images. The checkpoint description
  names what a save needs (an active recording, a sampled neutral frame). Hermes drops a tool call identical to
  an earlier one in the same turn, so press-wait-press sequences sent as separate steps lost presses, and the
  full result of every step (about 4 KB, with up to four images) filled the agent's context.
- `dist/server.js` (`dist/project-session.js` module): a new starter or blank project's author is the `author`
  argument, else empty, never the template's ("Codex"); a Wrecklight remix keeps its source's author as before.
  `examples/starter/project/engine_field_values.gbsres`: coyote time (`FEAT_PLATFORM_COYOTE_TIME`) and drop-through
  (`FEAT_PLATFORM_DROP_THROUGH`) are on, GB Studio's own defaults, so a new platformer plays like one made in GB
  Studio.
- `dist/server.js` (`settings_update`): takes the player's `startMoveSpeed` (pixels per frame, within the one byte
  GB Studio compiles it to; top-down, shooter and point-and-click scenes use it); before, agents could not change the
  player's speed.
- `dist/server.js` (the server instructions, `web_preview`, `device_capture`): the text names Hermes, the hermretro
  emulator (`chromatic_present_game`, with its `studio.playerUrl` as the fallback) and Hermes Desktop's preview
  instead of "Codex's built-in browser", so hermretro no longer rewrites the descriptions it registers.
- `dist/server.js` (`dist/build.js` module, `rom_build`): a successful build returns the last 20 lines of compiler
  stdout (`stdoutOmittedLines` counts the rest) instead of 12–20 KB of it; every build writes its whole output to
  `logPath` (`build/logs/<ROM file name>.log` in the project, its folder checked when the log is written), and a build
  whose log cannot be written returns all of its output with `logError`. Error diagnostics come before warnings, so
  notices cannot crowd a compiler error out of the 16 kept. Node's `DEP0190` notice from GB Studio's CLI is left out
  of stderr and no longer counts as a warning (the `warnings` field is gone: it held only that notice), and GB
  Studio's deprecation notices (for example `EVENT_IF_VALUE` compiled with `ifVariableValue`) are
  `DEPRECATED_EVENT` diagnostics, once each, instead of lines only in stderr.
- `dist/server.js` (`dist/emulator.js` and the new `emulator_replay` tool), `scripts/emulator_worker.py` (`replay`,
  `open` split into `session_plan`, `load` and `boot`, per-frame hashes): `emulator_replay` boots a ROM, usually a
  rebuild, the way a recorded attempt booted (its boot frames and hardware mode) and plays the attempt's normalized
  inputs again in one call, comparing every frame with the attempt's. Recordings now keep a 16-hex-digit hash of
  each frame they play (in each step's `action` event and in `boot_complete`, copied into checkpoint branches);
  an older recording is compared at its retained images only, and the report says which (`coverage`). The replay
  stops at the first frame that differs and returns the recorded and replayed images (`onDivergence:"continue"`
  plays on and reports the first difference); `toActionIndex` replays part of the attempt. A cartridge with a
  real-time clock is reported as best effort (`deterministic:false`). The session stays open where the replay
  ended, recorded as a new attempt with the source's limits unless `recording:false`, with a `replay` event naming
  the source recording, branch, ROM and replayed action boundary; until a replay plays its source's whole route,
  that source stays the default of the next one. A replay needs no open session (it starts the worker and takes
  the recording lease, given back when it is refused), and a replay refused before it starts (a wrong branch or
  `toActionIndex`, a `maxFrames` shorter than the route, the recording quota) leaves the current session running.
  A new recording's `outputPath` may no longer lie inside another recording, the recording archives or an archive
  reference, whose bytes are inventoried. Checkpoints bind to the exact ROM, so every fix used to mean playing the
  whole route again by hand (several full playthroughs per game in the five-game audit).
- `dist/server.js` (`dist/assets.js`, `dist/sprites.js`, `dist/palettes.js`, `dist/scene-graphics.js`,
  `dist/tool-domains/` modules): art import and previews. `asset_import` imports up to 32 assets in one call
  (`assets`, all checked before any is written; a failure while writing removes every file the call created),
  takes `sprite.paletteIndex` (the sprite palette slot every tile uses), adds a `metasprite` profile (one row of
  frames up to 128 × 128 built from 8 × 16 tiles, blank tiles left out, a whole-frame collision box), gives the
  16-pixel profiles a 16 × 16 box for TOPDOWN sprites (`sprite.sceneType`, default the project's default scene
  type) when the top-down grid is 16 px, counts `numTiles` as GB Studio's compiler does (distinct 8 × 16 tiles
  after flip deduplication) and refuses a sprite larger than a scene can load, refuses generated profiles in a
  project whose sprite mode is 8 × 8, and returns each asset's graphics analysis (native_metadata too), whose
  sprite tile budget counts the same way. `palette_create`/`palette_update` take three colors for a sprite
  palette (entries 0, 1 and 3; GB Studio never draws entry 2 on sprites; an update keeps the existing entry 2)
  and `palette_assign` to a sprite slot returns the colors sprites show and warns about a distinct entry 2.
  `sprite_preview`, `sprite_contact_sheet` and `graphics_preview_scene` enlarge by default (a scene sheet only
  when the enlarged sheet fits the renderer), the sprite previews take a `paletteId`, and all three take
  `colorCorrection: "chromatic"`, the hermretro player's color correction (the Gambatte curve), as an
  approximation of the Chromatic's screen. Agents hand-wrote native metadata and hashes for palettes and large
  sprites, wrote zoom scripts, and skipped the analysis.
- `dist/server.js` (`dist/build.js`, `dist/source-debug.js`, the `emulator_debug` and `emulator_inspect` tools),
  `scripts/emulator_worker.py`: `emulator_debug` reports live state: the player and the actors asked for (by name, ID
  or symbol, or `"all"`) with tile and pixel position, direction, moving and move speed (a platformer player: its
  platform state and velocities), withheld while a scene change is still loading; the overlay, a `dialogue` state
  (none, drawing, waiting, menu or unknown) and the buttons the script that owns input accepts next, taking the
  running menu or text box, the VM lock and presses already read but not yet handled into account; how many scripts
  run and whether the VM is locked. A debug build reads live state only when the engine files it decodes are GB
  Studio 4.3.0-e1's own, byte for byte (`liveStateLayout`), and maps a scene's actors to their runtime slots in GB
  Studio's order (`_index`, then natural file order) only when the ROM's actor table matches their start tile,
  direction and sprite; prefab actors and indistinguishable ties are refused. A query asking for actors without
  live state still answers the scene and variables, with a limitation. Source reads on Game Boy Color take WRAM
  addresses from 0xD000 in bank 1. Variable selectors match an exact name or symbol, then the full name or symbol
  in any case, then the symbol without `var_`; an unknown name or ID lists the authored variables.
  `emulator_inspect` reads up to 2,048 bytes instead of 256. Agents decoded `_actors` from raw WRAM by hand, hit the
  256-byte limit, and guessed variable names that the tool only rejected.
- `dist/server.js` (`actors.js`, `triggers.js`, `project.js`, `scene-batch.js`, `native-script-events.js`,
  `game-scripts.js`, the project inventories and `rom_build`): actor and trigger symbols are unique across the whole
  project, as GB Studio's `ensureSymbolsUnique` keeps them (they were `actor_<name>` per scene folder, so two scenes'
  same-named actors compiled as one script), including the script names they compile to (`actor_door_interact`) and
  custom script symbols, and a rename gives a new one when the slug changes or the symbol is shared; the inventories
  report a shared scene, actor or trigger symbol or compiled name as a `DUPLICATE_SYMBOL` error naming each owner's
  id, which `project_inspect` and `project_inventory`'s diagnostic listing list and `rom_build` (after its path
  containment check) refuses to build past, each after a strong refresh, so a file edited outside the engine is
  checked before the file watcher reports it (macOS reports it late).
  Setting `symbol` (or another reserved key) in `scene_apply` or `actor_create` is an error instead of being dropped
  or taken, a `scene_apply` `id` that differs from its `actorId`/`triggerId` is an error, and `changedPaths` lists
  only files whose bytes change. Deleting and recreating one id in a `scene_apply` replaces the resource. Every
  script-writing path, `dialogue_update` included, gives each event without an id, nested ones included, a stable
  unique one (inserting the same event twice no longer collides). Actor direction and position arguments that GB
  Studio compiles as script values must be typed ScriptValues on write, like the scene-switch coordinates already
  were; an active actor direction event needs a `direction` that is a variable, an expression or up/down/left/right,
  commented-out events are not checked, and an unchanged older id-less event stays accepted once it gets an id.
- `dist/server.js` (`dist/contact-sheet.js`, `dist/emulator.js`, the `script_inspect`, `emulator_step`,
  `emulator_observe`, `emulator_replay` and `emulator_recording` tools): `script_inspect` takes `sceneId` with
  optional `actorId`, `triggerId`, `scriptKey` and `branchPath` like its neighbours, or the same fields as `target`,
  and refuses both or neither before it selects a project. `emulator_step` accepts `frames:0` and `sampleCount:0`,
  and an `inputs` list that is empty or holds only 0-frame inputs, in its schema and refuses them, and a call with no
  input, with an error that names `emulator_observe` (to look without advancing) and `includeImages:false` (to
  advance without images). `emulator_step`, `emulator_observe` and `emulator_replay` take
  `colorCorrection: "chromatic"`, the hermretro player's color correction that the art previews take, for frames
  from color hardware (`imageDelivery.colorCorrection` says what was applied); it is applied to the decoded pixels
  before enlargement and, in a contact sheet, after the native PNG's SHA-256 is verified, so sample and tile hashes
  stay those of the native frames. The step and recording descriptions, and the worker's refusal after a recording
  is finalized (stopped, or failed at a recording limit), say that it ends the session's play and how to go on:
  `emulator_run` again, or `emulator_replay` with the `recordingPath` and `branchId` the recording returned. Hermes
  rejected the agents' `sampleCount:0` and flat `sceneId` against the schema before the engine saw them, the
  emulator frames showed uncorrected colors, and agents stopped recordings without knowing play ended with them.
- `dist/server.js` (`dist/assets.js`, the new `dist/audio.js`, `dist/tool-domains/` modules, `dist/emulator.js`),
  `scripts/emulator_worker.py` (`audio`, the sound registers emulated), `assets/music/` (new): music and sound.
  `asset_import` takes `music` (a `.uge` up to version 6 or a four-channel `.mod`, under `assets/music`) and `sound`
  (a `.wav` GB Studio's decoder reads, or a Game Boy `.vgm`/`.vgz`, under `assets/sounds`): it checks the file as GB
  Studio loads and compiles it (UGE notes, instruments and effects that reach the exporter, the version 5 repeated
  pattern IDs the loader repairs; WAV bit depth and samples after resampling and mixing; the VGM command stream and
  end marker; every song and sound within its one 16 KiB bank), accepts only paths GB Studio's globs find and type
  correctly, uses the disk's spelling, writes the sidecar with the path under the asset folder, an ID made from its
  path and a `song_`/`sound_` symbol unique among every compiled asset (`.sav` effects and files without a sidecar
  included), and returns a `playEvent`; `asset_inspect` reads songs and sounds. The new `music_compose` writes a
  hUGETracker version 6 `.uge` from note lists (sections of rows in scientific pitch on pulse1, pulse2 and wave,
  drums on noise, an order, preset instruments, `ticksPerRow`), or one of four bundled original tracks
  (`assets/music/*.json`, under hermretro's MIT license); it refuses a song over its bank, keeps every last-row cut
  (the loop break moves to the row after), writes the song and sidecar together and rolls the song back if the
  sidecar fails; `overwrite` replaces a song and keeps its ID. The new `emulator_audio` reports which sound channels
  the game drives on the current frame (NR50–NR52, each channel's envelope start or wave output level; a faded
  envelope leaves its channel active): PyBoy now emulates the sound registers (`sound_emulated`, ticked without
  sampling), recorded as `soundEmulated` in the runtime identity; a replay boots as its attempt ran, so an attempt
  recorded before it replays without them. Without a sidecar GB Studio gives a song a new random ID on every load,
  so no event could name it; agents had no way to import audio and four of the five audit games had beeps only (one
  played its song through a raw GBVM line).
- `dist/gb-studio-events.json` (new), `dist/server.js` (`event-catalog.js` module, `rom_build`, the tool domains):
  a catalog of GB Studio's script events, written by `tools/engine/event_catalog.py` from the event definitions of
  the GB Studio the toolchain compiles with and the hand-written `tools/engine/event_guidance.mjs`: each event's args
  (type, default, allowed values, whether it takes a list, the conditions under which it is used, `__disableElse`
  where the compiler reads it), child branches with their conditions, warnings, deprecation with its replacement and
  how to convert the args, events the compiler can no longer build (`EVENT_WEAPON_ATTACK`), what an event needs first,
  and an example that works (the editor's, or a hand-written one where that loops forever or needs another event). A
  new tool `event_describe` lists the categories, lists events by query, category or `includeDeprecated` 40 at a
  time with a cursor, and describes up to five, in full or compact. `rom_build` adds warnings for scripts that build
  but misbehave, in scenes, actors, triggers, the prefabs they inherit and the custom scripts they call (each in the
  calling scene): text in a LOGO scene (`TEXT_IN_LOGO_SCENE`), a `$0$` token in printed text (GB Studio prints the
  script's default variable; `TEXT_VARIABLE_TOKEN`), a right-hand menu opening over actors or the player's start or
  landing tile in a Game Boy Color scene no larger than the screen, unless every path to it hides the sprites
  (`ACTORS_OVER_MENU`), and each deprecated event, counted by where it is written, in place of GB Studio's own notice
  for it (`DEPRECATED_EVENT`); disabled else branches and commented-out events are skipped, at most three of each
  warning are listed, and the compiler's own diagnostics come first. Agents read GB Studio's source about 160 times in
  the five-game audit to find event args, and met each of these only when playing the game.
- `examples/starter/project/engine_field_values.gbsres`, `docs/native-sprite-import.md`, `dist/server.js` (`rom_build`,
  `emulator_run`, `emulator_replay`, `emulator_debug`, `asset_import`): a new starter or blank project's shoot-'em-up
  movement is GB Studio's default (`SHOOTER_MOVEMENT_TYPE` `MOVEMENT_TYPE_FREE`, was
  `MOVEMENT_TYPE_LOCK_PERPENDICULAR`; the starter is top-down and never used it). A project build captures debug
  artifacts unless `captureDebugArtifacts` is false (no measurable build time, about 32 KB in `build/<rom>.debug`), and
  its result names only their folder and `sourceDebug.available` (`detail:"full"` keeps the files, hashes and
  identity); when that default capture fails the build still succeeds and `sourceDebug` says why (an explicit
  `captureDebugArtifacts:true` still fails it). `emulator_run` and `emulator_replay` without `debugMode` start a ROM in
  source mode when a build in this session captured artifacts for it (found by the emulator's own path check, so a path
  through a symbolic link such as macOS's `/tmp` works), else in ROM mode, with `sourceDebug` saying why when that
  build's artifacts no longer apply or the ROM changed as it opened. A debug read leaves out the build identity, the
  standing limitations and references unless `detail:"full"` or `referenceLimit` asks (about 6 KB to 0.7 KB a call),
  and a `native_metadata` import leaves out its ID map and pattern notes unless `detail:"full"` (about 6 KB to 1.5 KB).
  In the benchmark rerun four of five games spent a second build only to turn source debugging on, a blank shoot-'em-up
  could not move its player up, and imports and debug reads repeated kilobytes on every call.
- `dist/server.js` (`actors.js`, `native-script-events.js` and every script writer, `project.js`, `event-catalog.js`,
  `build.js`, `scene-graphics.js`, `rom_build`): writes that GB Studio would silently ignore are refused, and builds
  that drop part of a game fail and keep the last good ROM. An actor `paletteId` (GB Studio never reads it: a sprite
  tile's `paletteIndex` picks the scene's sprite palette slot) is refused when a request gives or changes one,
  including actors given in a scene update's properties (`ACTOR_PALETTE_UNSUPPORTED`, naming `asset_import`
  `sprite.paletteIndex` and `palette_assign`); one already stored is kept through unrelated edits. The scene analysis
  no longer counts it as a used slot, and it and `rom_build` warn when a color scene assigns sprite palette slots 0-6
  that none of the sprite tiles it can draw use (`UNUSED_SPRITE_PALETTE_SLOTS`; slot 7 also colours emotes): its
  actors' sprites, a prefab's for an actor made from one, and the sprite fields of the events its scripts and called
  custom scripts run, commented-out events skipped; no warning when one cannot be known (a plugin event, a missing
  prefab or custom script, no player sprite set). A script event the request writes (new, changed, or named by the
  edit) whose command is neither in the event catalog nor one the compiler handles itself is refused with
  `INVALID_EVENT` and the three nearest current events, in a scene's own scripts and in the actors and triggers a
  scene update gives; a project with any `plugins/*/**/events/event*.js` keeps every command, since GB Studio
  registers the id the plugin's code returns. A GB Studio build whose output has GB Studio's `No compiler for command
  "…". Are you missing a plugin?` line (it leaves the event out and still writes the ROM) fails with
  `UNKNOWN_EVENT_COMMAND`. Every build now compiles into a `.rom-build-*` folder beside the ROM and replaces the ROM
  only when it succeeds; a failed build returns `rom: null`. In the benchmark rerun an actor `paletteId` drew every
  sprite in one palette, found only while making the cover, and an invented `EVENT_INPUT_AWAIT` built with
  `success: true`.
- `scripts/emulator_worker.py` (`unstamped_rom_digest`, `load`, `checkpoint_save`, `checkpoint_restore`), `dist/server.js`
  (the `emulator_checkpoint` description): a checkpoint restores onto a rebuild of the unchanged project. GB Studio's
  4-byte `save_signature` hashes the loaded project, whose resources carry their load time (`_v: Date.now()`), so two
  builds of an unchanged project differ there and in the header's global checksum (`0x14E-0x14F`) and nowhere else.
  A session also hashes its ROM with those bytes zeroed, the signature found from the build's linker symbols
  (`_save_signature`, bank 0) and its place part of the hash, and checkpoints and recordings keep that hash beside the
  exact one; a restore takes either. The symbols count only as `rom_build` captured them with that ROM in this session:
  the server passes the ROM and `symbols.noi` SHA-256s its build recorded together (`buildSymbols`, `withBuildSymbols`,
  the `symbols` option of `run` and `replay`) and the worker checks both before using them (`build_symbols`), so a
  GBDK or no-debug build beside an earlier build's symbols matches only its own bytes. A branch restored from another
  build's checkpoint records that restore (`crossBuildRestore`) and a clean-boot replay past it is refused, since its
  battery RAM held the other build's signature. Without verified symbols, or with any other byte different, the
  restore is refused as before; the game's own battery save still refuses the other build's signature. A checkpoint
  saved before a no-change rebuild was refused, so the agent replayed the route by hand.
- `dist/server.js` (`event-catalog.js`, `native-script-events.js`, `game-scripts.js`, `actors.js`, `triggers.js`,
  `project.js`, `scene-batch.js`, `build.js`): an event GB Studio lists but cannot compile (the catalog's
  `unavailable`, set from source when its compile takes a helper GB Studio no longer passes; in 4.3.2 only
  `EVENT_WEAPON_ATTACK`, whose `weaponAttack` is gone) is refused by every script-writing tool the same way as an
  unknown command (new, changed, moved, or held by a patch's branches), with `INVALID_EVENT` naming its replacement
  and how to convert. A project with plugin events keeps it (a plugin may register it again), and so does a
  single-file project from before 2.0.0 r14, which GB Studio's legacy migration converts on load. A failed GB Studio
  build whose last failure record is `Compiling "…" failed with error "…"` reports one `SCRIPT_EVENT_COMPILE_FAILED`
  for the innermost event (GB Studio wraps the error again at every enclosing event), with the replacement for a
  deprecated one in place of its deprecation warning, instead of generic `COMPILER_ERROR`s. Before,
  `EVENT_WEAPON_ATTACK` was written without complaint and the build failed with GB Studio's raw `weaponAttack is not
  a function`.
- `dist/server.js` (new `dist/project-tree-watcher.js` module, `dist/project-world-index.js`): on Linux the project
  index watches the project with one watch per folder of its own (`ProjectTreeWatcher`) instead of Node's recursive
  `fs.watch`. Node 24.22, 26.9 and newer on Linux (also Node's main branch; 22, 25 and earlier 24 and 26 do not) throw
  from the recursive watch's own event handlers, outside any `error` event, when a watched folder becomes a file
  (`ENOTDIR`) or a new folder cannot be watched (`EACCES`, `ENOSPC`), which ended the engine and every chat's tools
  with it; the engine runs on Hermes's Node, 26.12 today. Every failure of a watch is now an `error` event that closes
  it; a folder is watched only when it is the same folder (not a link) before the watch and after its listing, and an
  event about a folder itself, or from one no longer at its path, watches that path again. macOS and Windows keep
  Node's native recursive watch. After a watch `error` the index closes the watcher, reads the project in full on each
  call, and starts a watch again at a full read, waiting from 1 s, doubling to 1 min, after each failure (it went back
  to ready with the dead watcher and missed later edits, and a watch that could not start was never tried again). A
  changed path that is now gone, a file or another folder drops what the index held at and below it (a folder moved
  away and replaced kept its files in the inventory), and the index reads the project again when the project folder
  itself was moved or replaced (on macOS the watch names that event by the folder's own name, which the index
  ignored). Replacing a build's debug folder with a file stopped the engine.
- `scripts/emulator_worker.py` (`replay`), `dist/server.js` (`emulator_replay`, `EmulatorService.replay`,
  `replayVerdict`, `replayExpectSchema`): a replay takes the attempt's `sessionId` and is refused, leaving the current
  session running, when its folder now holds another attempt; it names the session it ended (`replay.endedSession`,
  with that session's recording and whether it was still recording); `expect` (`frames`, `scene`, `variables`) gives a
  `verdict` (passed, failed, or needs-review when the scene or variables could not be read) read where the replay
  ended; and `finishRecording` stops the replay's recording with that verdict as its outcome. The verdict and the stop
  run in the replay's own queued emulator operation, so no step, restart or other replay comes between. hermretro's
  `chromatic_playtest` made the replay, the state read and the stop three calls, so another call could come between
  them, a reused folder replayed another attempt, and a live attempt was ended without saying so.
- `dist/server.js` (`tool-domains/schemas.js`, `tool-domains/playtest.js`, `server.js`): `emulator_step`, in
  both forms, takes an optional `debug` with `emulator_debug`'s selectors (`actors`, `variableNames`, `variableIds`,
  `includeScene`, shared as `liveStateSelectors`) and returns, read on the last frame in the same emulator operation,
  `debug`: `live`, the scene's id, name and type, and only the named variables as `{id, name, value}`. A read that
  cannot be made (ROM-only session, an unknown actor) is `debug: {error, code}` in a successful step, since the
  inputs already ran; its text is cut to 2,000 characters. The read's worker requests (`status`, `inspect` with
  `keepSession`) fail alone on a timeout instead of ending the session, and when the worker stopped during the read
  the step's result says so (`session: {status: "lost", recording}`). In the benchmark about 300 of Bolt Bounce's 345 calls alternated `emulator_step` and
  `emulator_debug` to see the state after each step.
- `dist/server.js` (`script_edit`, `script_inspect` and `scene_apply`'s `script.edit` operations, `operationFields`,
  `emulator_debug`'s `#liveActorSelection`, `emulator_review`): a script target takes the event as `target.eventId`,
  the same as `eventId` beside it (two different ones are refused), in all three tools; `script_transition`'s target
  names no event. A `scene_apply` operation that names its scene, actor, trigger, script, event or branch path in
  more than one place (beside `input`, in it, or in either `target`) must name the same one, or the batch is refused
  with nothing applied; the two targets are merged key by key, where `input.target` used to replace the outer one.
  An `emulator_debug` actor is found in the whole authored project (an exact name, ID or symbol in any scene first,
  then a name in any case) before the current scene's live slots: one in another scene comes back as data, with its
  names, `sceneId` and `unavailable: "not in the current scene (it is in <scene>)"`, several as `matches` with their
  IDs and scenes, also when the current scene's actors cannot be mapped (prefabs); a current-scene actor without a
  live slot is data too; a name no scene has is still refused. `emulator_review` states its 1–8 `maxImages` in the
  field and the tool description. In the benchmark `scene_apply` refused `target.eventId`, a debug read of a later
  level's actor failed twice, and a review asked for 9 images.
- `scripts/setup-compiler.mjs` (`CLI_SAVE_SIGNATURE_PATCH`, `patchedSaveSignatureSource`, `patchSaveSignature`,
  `cliWorkerCurrent`, the Windows `ensureOfficialCli`, `resolveInstallPrerequisites`, `--use-existing` and
  `verifyPinnedWorktree`), `scripts/setup-compiler.sh` (`cli_worker_current`), `scripts/setup-components.mjs` (`cli`,
  `replaceSource`, `saveSignaturePatch`), `scripts/setup.mjs` (`applySetup`), `scripts/dependency-doctor.mjs`
  (`detectCli`), `dist/server.js` (`compilerBoundKey`, `rememberNativeRom`, `buildWeb`, the reviewed compiler profile,
  now `…-native13-v3`), `dist/wrecklight/profiles/base.js`, `docs/wrecklight-remix.md`, `docs/agent-guide.md`: setup
  compiles GB Studio with one more checked source patch, so the same project builds to the same ROM bytes wherever it is
  (a copy in another folder, a game installed from its repository on another machine), web copy included, and its
  battery saves keep loading after a rebuild. GB Studio's `save_signature` hashed `JSON.stringify(projectData)`, which
  holds its asset loaders' `_v` (the load time) and `inode`, and a new random UUID for an asset without a .gbsres;
  `src/lib/compiler/compileData.ts` now hashes the project without those two loader fields of asset records (an event
  arg named `_v` still counts), its UUIDs numbered by first appearance, and the content of the code the project brings
  (every file in `assets/engine` and `plugins`: engine code, plugin event scripts and their `plugin.json`), which can
  change what a save holds. An edit to the project's data, engine code or plugins changes the signature; an art-only
  edit can keep it (a background's pixels). The patch applies only to the exact pinned source, in its own line endings,
  replacing the file at once, and is recorded in the CLI's setup receipt. A CLI compiled before it is reported
  `incompatible` by the doctor (with the recovery step for its kind of install) and compiled again by every installer;
  `--use-existing` reports it and changes nothing. Setup now prepares and verifies a replacement component in staging
  before it moves the previous one aside (only the emulator, prepared in place, is moved first), so an upgrade that
  fails offline leaves the old compiler working, and a receipt left by an unfinished install never lets another detected
  copy count as reused. A cached web export and the native ROM receipt are signed for the compiler that made them (the
  CLI and its build worker, by content), so after the compiler changes neither is reused. Every rebuild changed the ROM
  and invalidated the game's saves, and a copy built from the same source could never match its author's ROM.
- `dist/server.js` (`dist/build.js` module, `rom_build`): a game's GB Studio builds reuse one compiler folder,
  `gbs_<6 hex digits of the user and the .gbsproj>` in the trusted temporary folder, instead of a fresh `gbs-XXXXXX`
  each time, so GB Studio's object cache (`_gbscache`, keyed by content and by the folder's path) lasts between
  builds: a rebuild compiles only what changed (about 0.4 s instead of 6.5 s for the starter), with the same ROM.
  - The folder is the user's own (mode 700, checked); everything but the cache is removed before and after each build.
  - A build holds it through `.claim-<pid>-<uuid>` files, one for the engine and one for the compiler's process
    group, which can outlive the engine: the compiler starts through `/bin/sh` and waits on its standard input until
    its claim is written. A claim is alive while its process or group is. Another build meanwhile gets a fresh
    folder.
  - GB Studio's keys follow only `include "..."` lines, so a game that brings compiler input of its own (its own
    engine code in `assets/engine`, or any plugin folder in `plugins`: an engine overlay, or an event that writes a
    header an engine file reads) builds in a fresh folder, and the cache is dropped when the compiler changes (the CLI, its build
    worker, GB Studio's engine and GBDK, by content; a link among them means a fresh folder).
  - Those keys are enough for GB Studio's engine files (their other includes are GBDK's) but not for the game's
    generated ones (they take only the values of `data/game_globals.i`, not the names, and a raw `.include` is not
    followed): after each build only the cached objects of files GB Studio ships in `appData/engine/gbvm/src`
    (outside `src/data`) are kept, so the game's own compile on every build. `COLOR`, `SGB`, `BATTERYLESS` and
    `DEBUG`, which GB Studio sets only for a setting that asks for them, are left out of the compiler's environment
    so an inherited one cannot make two settings share a key.
  - What a stopped or failed compiler changed in the cache is removed, and the whole cache after a build whose
    engine or compiler stopped before it finished. Windows keeps a fresh folder per build.
- `dist/entry.js` (new), `dist/server.js` and every module our changes touched: the bundle is built from its
  modules. Each change made in the bundle so far is now in its module, written as the module's source
  (`dist/entry.js` is the server's own module, rebuilt from the bundle, as ModRetro's release ships none); the new
  `dist/audio.js`, `dist/event-catalog.js` and `dist/project-tree-watcher.js` are modules of their own; a helper one
  module's change used from another is exported and imported; `GameStudioProjectError` moves from `dist/project.js`
  (which re-exports it) to the new `dist/project-error.js`, so `dist/project-files.js`, which the backend's writer
  lock loads directly, loads without the project model behind it. `dist/server.js` is what `node tools/engine/bundle.mjs`
  builds from them (`python tools/check.py engine` checks it), holding the same modules as before.
- `tools/engine/update.py` and `tools/engine/report.py` (removed): the engine is no longer updated by merging a
  ModRetro release into it. A fix from a later release is ported by hand, like any change.
- `dist/**/*.js.map` (removed, with each module's `sourceMappingURL` line), `scripts/*.d.mts` (removed, and from
  `package.json`'s `files`), `docs/release-1.0.*.md` (removed, and the README's links to them). The server bundle is
  byte for byte the same; the one difference is in opt-in diagnostics: with `node --enable-source-maps`, a stack
  trace through a module loaded directly names `dist/<module>.js` instead of a `src/*.ts` file the release never
  shipped (and which no longer matched the modules we changed). The type declarations are for a compiler nobody
  runs, and ModRetro's release notes stay readable in the tag `engine-upstream-1.0.34`.
- `.codex-plugin/`, `.mcp.json`, `scripts/prepare.mjs`, `scripts/prepare-plugin-payload.mjs`, `scripts/bundle-mcp.mjs`,
  `scripts/register-personal-plugin.py`, `scripts/setup-windows.mjs`, `scripts/setup-windows.ps1`,
  `scripts/device-mcp.mjs` and `scripts/device-client-deps.mjs` (removed): ModRetro's Codex packaging, which hermretro
  never used: its plugin manifest and MCP config, the build and packing of a Codex plugin payload, its registration in
  Codex, the Windows installer that ran those, and a developer client that read `.mcp.json`, with the module only it
  loaded. The code that read them goes too: the launcher's check of
  a Codex payload receipt (`scripts/start-mcp.mjs`), setup's preparation of a payload and `prepared-mcp.json`
  (`scripts/setup.mjs`), the runtime copy's receipt branch and its requirement for the two files
  (`scripts/setup-runtime.mjs`), the doctor's reading of the receipt (`scripts/dependency-doctor.mjs`), and the
  refusal to write into a Codex payload (`scripts/setup-compiler.mjs`/`.sh`, `scripts/setup-emulator.mjs`/`.sh`).
  None of it ran for hermretro's bundled engine, which never has such a receipt or a `+codex.payload.` version.
  The doctor's check that `scripts/device-client-deps.mjs` is present goes with that module.
  `package.json` keeps the npm scripts whose files exist and drops its build-only devDependencies; the docs and
  hermretro's setup and deployment skills no longer describe the removed files. Windows code paths and
  `scripts/setup.ps1` stay.
- `dist/web-annotations/error-dialog.js`, `dist/web-annotations/flash.js`, `dist/device-capture/native-client.js`,
  `dist/native-device-capture.js`, `dist/chromatic.js`, `scripts/setup.mjs` (and comments in
  `dist/web-annotations/recording.js` and `native.js`): the player's messages say "ask Hermes" instead of "ask
  Codex", and errors to the agent no longer tell it to ask Codex. The capture-gate message changes in both places
  that use it (`error-dialog.js` matches it exactly to choose its guidance). The docs, the README, the hardware-profile
  extension's display name and author, the Linux capture notes and `package.json`'s description and links describe
  hermretro's engine instead of ModRetro's Codex plugin; setup's examples use `build` instead of `runtime`, which the
  bundled engine has no use for. `docs/store-launcher.md` and `docs/chromatic-preview-install-testing.md` (removed)
  described ModRetro's store ZIP and its own test fixtures, which hermretro does not ship. Names stored in games, setup
  folders or the browser, and the extension's event id, stay as they are.
- `dist/wrecklight/` (33 review profiles), `dist/wrecklight-dependencies.js`, `dist/bundled-template.js` and
  `dist/native-title-atlas.js` (removed), with `dist/project-session.js`, `dist/entry.js`, `dist/tilemaps.js`,
  `dist/custom-event-dependencies.js`, `dist/tool-domains/register.js` and `schemas.js`, and `scripts/setup-runtime.mjs`:
  the engine's support for ModRetro's Wrecklight sample goes. Its source was never shipped and is only in ModRetro's
  private repository, so no remix of it could start. `project_create` keeps `template`, with `starter` as its only
  value, and loses `templateSourcePath`. The `native_graphics_update` tool, which edited Wrecklight's title screen only,
  is removed (84 tools; the pin and `plugin.yaml` follow). The reviewed custom-event registry keeps its machinery and
  is now empty, and the tilemap ownership check loses its Wrecklight-only exception. Neither matched any other game.
  The read-only guard on the bundled sample now guards the bundled `examples/` folder: for every shipped path it
  answers as before (a root enclosing the examples falls back to the selected project, or is refused), and its
  refusal no longer names the removed template. `examples/wrecklight`, which the engine never shipped, is no longer a
  reserved name for a local project. Wrecklight's contracts also put a game's plugins, engine assets, settings,
  variables and engine fields (by type and at their standard paths), its `project.gbsproj` and its
  `assets/ui/cursor.png` and `frame.png` into the custom-event fingerprint of every game with a plugin event. That
  set is now the registry's own (`isEventInput`), and the semantic generation advances on a fingerprint change with
  or without contracts, so it counts exactly as before, including an edit that is later undone. Only files at
  Wrecklight's own asset and actor paths (its `wrecklight_*` sprites and sounds, its backgrounds and two actors) no
  longer count, and a handler at one of Wrecklight's own plugin paths no longer forces a full dependency refresh or a
  compiler observation.
  The runtime copy loses its Wrecklight source pins. The Wrecklight guides, `docs/native-title-atlas.md`, the
  sample's notice and hermretro's remix reference go too. ModRetro's original skills in `skills/` are kept as
  published, so their Wrecklight mentions and links now point at what this engine no longer has. Remixing a game in
  hermretro's library (editing its copy, or keeping both on an update) is unchanged.
- The layout (moved, nothing else changed): `engine/modretro-chromatic/` is now `engine/` itself; the server's
  modules, `entry.js`, the player's browser files (`web-annotations/`, `device-capture/`) and the event catalog moved
  from `dist/` to `src/`, so `dist/` holds only the generated `server.js`; and `engine/pins/1.0.34/` is now
  `engine/contract/`, with no version folder. `contract/` and this changelog are hermretro's record of the engine, so
  the manifest and the prepared copy leave them out (`is_engine_record` in `backend/system/paths.py`), and a note here
  changes the engine's identity no more than it did outside the engine folder. Three module paths that the bundle
  resolves beside itself now name `../src/` (the web annotations, the capture assets and `event-catalog.js`'s
  catalog), which reaches the same file from `src/` and from `dist/server.js`, and the device-art fallback is
  `../../player/skins/`. The bundle's code is otherwise the same: only its module comments read `// src/...`. Earlier
  lines in this file name the old paths. `git diff -M engine-upstream-1.0.34 HEAD -- engine` still compares with
  ModRetro's release.
- `src/web-annotations/device-colors.js` (new, from `src/web-annotations/view.js`), `src/web-preview.js`: the player's
  finishes (`DEVICE_COLORS`) and the rail places that put the Supply Co. and DevDay editions first
  (`DEVICE_RAIL_ORDER`, before two CSS rules in `view.js`, now set on the swatch) are their own module, which
  `view.js` imports (it re-exports `DEVICE_COLORS` for the capture page) and the engine's preview and capture page
  serve (`ANNOTATION_FILES`, `ASSETS`). hermretro's player serves its skins as that module, instead of editing
  `view.js`'s text at a fixed anchor (`backend/player/frame.py`). The rail looks the same in both players.
- The name and the version: the package is `hermretro-engine` (it was `modretro-chromatic`) at 2.0.0, and the server
  names itself `hermretro-engine`, titled "hermretro engine" (`serverInfo`, and before its messages on standard
  error), as do the launcher's and setup's messages (`scripts/start-mcp.mjs`, `scripts/setup.*`,
  `scripts/setup-compiler.*`) and the device guide (`docs/chromatic-device-testing.md`). The version has one home, `package.json`: the server reads it there (`src/entry.js`), as hermretro's
  backend does, and `contract/tools.json` pins the server's name and title but not its version. The runtime manifest
  and lock (`scripts/runtime-package.json`, `scripts/runtime-package-lock.json`) carry no version (setup writes the
  package's into the runtime it installs, as before). Setup's runtime checks (`scripts/setup-runtime.mjs`,
  `scripts/dependency-doctor.mjs`) and the flash report's `source` (`src/web-annotations/flash.js`) name the new
  package. Names stored in games, setup folders or the browser stay as they were: the README lists them ("Names
  kept").
