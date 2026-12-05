# The game card and handing the game over

These tools hand a built, tested game to the user: the game card the Games page shows, the hermretro emulator
beside the chat, the build card that ends the turn on the Build page, and publishing it to GitHub. They are
hermretro's own tools: they read the game's files and the library, never call the engine and never touch a device
(publishing also reaches GitHub). Each runs only in the main conversation (`PARENT_ONLY` from a delegated subagent)
and only on this chat's own game (`GAME_CHAT_ONLY`, `ONE_GAME_PER_CONVERSATION` for another one).

## `chromatic_game_info`

Reads or fills in the game card: `game.json` (title, tagline, description and the optional fields) and `cover.png`
at the project root. `chromatic_present_game` needs it complete.

- **Inputs:** none, to see the card and what is `missing`. `title`, `tagline` (8 to 90 characters), `description`
  (40 to 400 characters) and `genres` (1 to 3 categories, from the schema's list, the best fit first) are required to
  present; `genresFromUser: true` beside `genres` when the user named them, which the card keeps as `genresByUser`;
  `cover` is the path
  of the PNG you drew, copied into the project: exactly 160x144, every pixel opaque, 3 to 32 colours, a plain
  8-bit or palette PNG of at most 512 KB, drawn yourself in the game's own palette (never Image Generation, never
  an unchanged copy of an image under `assets/`). `license`: a game made here starts with MIT; set another only when
  the user asks for it.
- **Use it:** once the game holds what was agreed, before `chromatic_present_game`; again when the game changes
  what the card says, its genres too when it becomes a different kind of game. A call with any invalid field changes nothing, so resend every field you meant to set.
- **Refusals:** `INVALID_GAME_INFO`: `problems` lists each bad field (a length, a placeholder word such as TODO or
  coming soon, a cover rule); fix all of them and call again with the whole set. `GENRES_FROM_USER`: the user chose
  the genres (`genresByUser`); leave `genres` out, or pass the ones the user asked for with `genresFromUser: true`. `NO_PROJECT`: create or select the
  game first.
- **Example:** `chromatic_game_info {"title": "Tabby Meadow", "tagline": "Walk a tabby through a sunny meadow.", "description": "Guide a curious cat across four meadow screens, pouncing on butterflies and dodging the garden hose to reach home before dusk.", "genres": ["Adventure"], "controls": {"D-pad": "walk", "A": "pounce"}, "cover": "art/cover/cover.png"}`
- **More:** [cover art](../../../pixel-art/SKILL.md#in-hermretro), [In hermretro](../../SKILL.md#in-hermretro).

## `chromatic_present_game`

Shows the game to the user in the hermretro emulator beside the chat, loading the newest build. Nothing opens for the
user after a build: this is how the game reaches them.

- **Inputs:** `note`: an optional short line shown above the player, such as what to try. `unfinished`: only when the
  user asked to see the game before its checks pass: their request in a few words; the game is shown marked
  unfinished, with what is not verified.
- **Use it:** once everything agreed with the user is built and tested, the game card is complete and, for a game
  with `docs/game/TEST-PLAN.md`, its bound checks and F1 passed on this build (`chromatic_playtest {}` after every
  rebuild); again after later changes the user should test.
  Present at a safe point: never during the user's play, saves or recordings. Then end the turn with
  `chromatic_build_report`. Do not open the game with `desktop_preview` or reload it with `drive_preview`; only if
  the user says they cannot see the emulator, open the returned `studio.playerUrl` with `desktop_preview`
  (`action: "open"`), or give them that URL without desktop tools. You never see that player: do not claim what it
  shows.
- **Refusals:** `BUILD_FIRST`: the playable copy is not the current build (sources changed, the last build failed, or
  the copy was not refreshed); do what its `nextStep` says, usually `chromatic_rom_build`. `PLAYTEST_FIRST`: a bound
  test-plan check or F1 has not passed on this ROM; `reasons` and `nextStep` say which and how. `GAME_INFO_INCOMPLETE`:
  `missing` names the card fields to set with `chromatic_game_info`. `LAYOUT`: the game folder lost its `.gbsproj`,
  `project/` folder or a readable `game.json`; restore it, and never edit the id in `game.json` or anything in
  `.hermretro/`.
- **Example:** `chromatic_present_game {"note": "Try the locked gate with only two seeds."}`
- **More:** [the test plan, replayed](../../../rom-debugging/references/recorded-playtesting.md#the-test-plan-replayed),
  [browser previews](../../SKILL.md#browser-previews).

## `chromatic_build_report`

Reports what this turn did to the game; the Build page draws it as the build card. Stores nothing beyond the checks
it took on their own evidence.

- **Inputs:** `title` and `summary` (required); `changes` (`kind` added, changed or removed, `text`, and an optional
  `asset`: an image in the project the change made or edited), `tested`, `untested`, `notes`, `suggestions` (phrased
  as the user's own request). For a game with a test plan: `checks`, a result for every check not marked superseded
  on this build's ROM (a bound check's must agree with the last `chromatic_playtest` run; one you did not play on
  this ROM is `not run`; one the user must judge is `needs review`; `evidence`, a recording, only for a check the
  replay could not judge), `difficulty` (at most 200 characters) from your own finishable run, and `finishRun`
  (that run's recording) when F1 is `passed` or `failed`. `unfinished`: why this turn ends before the checks pass (the user asked for the game as it
  is, a failure you could not fix, or a turn that built nothing).
- **Use it:** once at the end of every turn that changed or built the game: after `chromatic_rom_build` and your
  playtest, and after `chromatic_present_game` when you present. Afterwards reply in one or two short sentences; do
  not repeat the report. When the report has checks, its `tally` lists them by result: claim no more than it
  counts. With a finish run that reached the ending it also gives `finishRunSeconds`: where the brief promised a
  longer game than that, say so.
- **Refusals:** `INVALID_REPORT`: `problems` lists every bad or missing field (a missing check, a result that
  disagrees with the playtest, a `finishRun` not of this ROM); fix them all and send the whole report again.
  `BUILD_FIRST`, `PLAYTEST_FIRST`: as for `chromatic_present_game`; follow `nextStep`, or pass `unfinished` when one
  of its cases applies.
- **Example:** `chromatic_build_report {"title": "Gate and seeds", "summary": "The meadow gate now opens once all three seeds are found.", "changes": [{"kind": "added", "text": "Locked gate in the east meadow"}], "checks": [{"id": "T3", "text": "Locked gate with 2 of 3 seeds", "result": "passed"}, {"id": "F1", "text": "Power-on to the ending", "result": "passed"}], "difficulty": "Finished in one run from power-on with no restores; the hose screen is the hardest part.", "finishRun": "<the run's recordingPath>", "suggestions": ["Add a second level"]}`
- **More:** [report against the plan](../../../game-planning/SKILL.md#workflow) (step 6),
  [finishable](../../../rom-debugging/SKILL.md#finishable),
  [the test plan, replayed](../../../rom-debugging/references/recorded-playtesting.md#the-test-plan-replayed).

## `chromatic_game_publish`

Publishes the game with its source to a public GitHub repository, through the GitHub CLI (`gh`) the user signed in
with. Use it only by following the skill
[hermretro-game-uploading](../../../hermretro-game-uploading/SKILL.md), step by step: never `git push` by hand.

- **Inputs:** `action` `check` or `push`. `check` changes nothing on GitHub: `github` (installed, signed in, the
  login), `blocking` and `warnings` (each `{code, path, message}`), `files`, `card` with `coverPath`, `version` (the
  first publish keeps the card's, `0.0.1` for a new game; each update raises the last one), `repo` (`name`, the
  recorded one or `<login>/<the title>`; `state` `missing`, `empty`, `occupied` or `unknown`; `available`), `licence`,
  `copyright` and `licenceKept` (the game's own `LICENSE`, such as the one a remix keeps, goes out as it is), and
  `settled` (an earlier push this check settled: `finished` or `dropped`; report it, start no new one). Given
  the options push will get, `check` answers and scans exactly what that push would publish. `push` takes `repo` (`owner/name`, required on a first publish), `changes` (the changelog line,
  required, one line), `bump` (an update's: `patch` by default, `minor`, `major`), and `license` and `copyright` only
  when the user chose them. It asks the user's approval in Hermes's prompt, then answers `{ok, repo, url, branch,
  commit, version, tag, files}`.
- **Use it:** after the user asked to publish, in the skill's order: check, fix what blocks it, check with the
  planned options and show its summary and ask, create a missing repository with `gh repo create <repo> --public`, push, give the link.
- **Refusals:** each names the skill's step in `nextStep`. `GH_MISSING`, `GH_SIGNED_OUT` (the user runs
  `gh auth login`), `GITHUB_UNAVAILABLE` (try again later); `NOT_READY` with `problems` (a build, the card, the README, the scan); `NOT_YOURS` (an installed
  game: remix it first); `NO_CHANGES`; `LICENSE_CONFLICT` (the game's own `LICENSE` states another licence or name:
  ask the user, never delete it); `REPO_MISSING` (create it), `REPO_NOT_EMPTY` (choose another name), `OTHER_ACCOUNT`
  (only a repository of the signed-in account itself), `REPO_PRIVATE`, `REPO_RENAMED`, `NO_ACCESS`, `REPO_UNKNOWN` (GitHub did not
  answer: `status`, `retryAfter`); `REMOTE_MOVED`, `BRANCH_CHANGED`, `TAG_EXISTS`, `OTHER_REPO`, `REPO_GONE`
  (someone else changed the repository: stop and tell the user); `PUBLISH_UNCONFIRMED` (whether GitHub took the push
  is not known: check again before telling the user anything); `PUSH_FAILED` and the other git codes (nothing was
  published; the game is as it was).
- **Example:** `chromatic_game_publish {"action": "push", "repo": "pixel-maker/Space-Game", "changes": "First release: four meteor fields and a space station."}`
- **More:** [the publishing steps](../../../hermretro-game-uploading/SKILL.md#steps).
