# Files, previews and delivery

- Read game data through the inspect tools, never with `cat`, `grep` or a script over `.gbsres` or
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

If the tools cannot start or a dependency is missing, use the [setup skill](../../setup/SKILL.md) first. Building or iterating a playable game needs `build`; reading or editing source without building needs nothing; add `emulator` for local stepped play. Carry authorized setup through to callable tools, then return to the requested game: do not stop at a doctor report or ask the user to install Node/npm.
## Browser previews

Show the game to the user in the **hermretro emulator** beside the chat: once everything agreed with the user is in it and you have tested it, call `chromatic_present_game`, optionally with a short `note` on what to try, at a safe point: do not interrupt human play, saves or recordings, and resolve unknown outcomes first. Do not open `chromatic_web_preview` URLs, including screenshot Open links, yourself, and do not reload the player with `drive_preview` or autoplay it. Only if the user says they cannot see the emulator, open `studio.playerUrl` from that result with `desktop_preview` (`action: "open"`); without desktop tools, give the user that URL. Give `chromatic_device_capture` URLs to the user without claiming they opened (not yet verified inside Hermes). Never launch an external browser yourself.

A missing, locked or unreachable browser does not block gameplay checks: keep its state and continue with `chromatic_emulator_run`, `chromatic_emulator_step` and `chromatic_emulator_observe` on the exact ROM ([headless fallback](../../rom-debugging/references/stepped-playtesting.md#when-browser-play-is-unavailable)).

Reuse the active preview URL or emulator/capture session for the same task. When temporary testing is complete, close only the session this task owns with `chromatic_web_preview_close`, `chromatic_emulator_close`, or `chromatic_device_capture {"action":"close"}`. Preserve user play (including paused games), ongoing recordings, and unresolved saves or commands; inspect status and retain recovery evidence before closing. Never scan processes, kill by name, claim an unfamiliar port, or clean up another task's session. An unknown action is not safe to replay.


## Delivery

- Each game is worked on only in its own conversation: writing another game's files is refused like opening it
  (`GAME_CHAT_ONLY`). Created, selected and built projects appear on the Studio's Games page.
- With the plugin setting "Keep the playable copy current" on (the default), each successful
  `chromatic_rom_build` of the project also prepares the Desktop player; its result's `player` and
  `nextStep` say so. A game installed from a link has no web copy (its player plays its `build/game.gb[c]`), and a `sourcePath` build
  refreshes nothing. C and installed games play the cartridge directly.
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
