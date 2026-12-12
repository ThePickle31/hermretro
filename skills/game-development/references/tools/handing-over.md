# The game card and handing the game over

These tools hand a built, tested game to the user: the game card the Games page shows, the hermretro emulator
beside the chat, the build card that ends the turn on the Build page, and publishing it to GitHub. They are
hermretro's own tools: they read the game's files and the library, never call the engine and never touch a device
(publishing also reaches GitHub). The three `chromatic_plan_*` tools plan a Plan first game with the user and
work before its project exists. Each runs only in the main conversation (`PARENT_ONLY` from a delegated subagent)
and only on this chat's own game (`GAME_CHAT_ONLY`, `ONE_GAME_PER_CONVERSATION` for another one).

## `chromatic_game_info`

Reads or fills in the game card: `game.json` (title, tagline, description and the optional fields) and `cover.png`
at the project root. `chromatic_present_game` needs it complete.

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

- **Use it:** once everything agreed with the user is built and tested, the game card is complete and, for a game
  with `docs/game/TEST-PLAN.md`, its bound checks and F1 passed on this build (`chromatic_playtest {}` after every
  rebuild); again after later changes the user should test.
  Present at a safe point: never during the user's play, saves or recordings. Normally report once afterwards.
  For a replay error requiring evidence or an unbound F1 requiring a passing `finishRun`, report first,
  then present the same ROM. Never report during an open planning review. You never see that player: do not claim what it shows.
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
it took on their own evidence and its `finishRun`, whose recording is kept.

- **Use it:** skip open review stages. Phrase `suggestions` as the user's own request. When the report has checks, its `tally` lists them by
  result: claim no more than it counts. With a finish run that reached the ending it also gives `finishRunSeconds`:
  where the brief promised a longer game than that, say so.
- **Refusals:** `INVALID_REPORT`: `problems` lists every bad or missing field (a missing check, a result that
  disagrees with the playtest, a `finishRun` not of this ROM); fix them all and send the whole report again.
  `BUILD_FIRST`, `PLAYTEST_FIRST`: as for `chromatic_present_game`; follow `nextStep`, or pass `unfinished` when one
  of its cases applies.
- **Example:** `chromatic_build_report {"title": "Gate and seeds", "summary": "The meadow gate now opens once all three seeds are found.", "changes": [{"kind": "added", "text": "Locked gate in the east meadow"}], "checks": [{"id": "T3", "text": "Locked gate with 2 of 3 seeds", "result": "passed"}, {"id": "F1", "text": "Power-on to the ending", "result": "passed"}], "difficulty": "Finished in one run from power-on with no restores; the hose screen is the hardest part.", "finishRun": "<the run's recordingPath>", "suggestions": ["Add a second level"]}`
- **More:** [report against the plan](../../../game-planning/SKILL.md#workflow) (step 5),
  [finishable](../../../rom-debugging/SKILL.md#finishable),
  [the test plan, replayed](../../../rom-debugging/references/recorded-playtesting.md#the-test-plan-replayed).

## `chromatic_plan_ask`

Asks the user the questions their idea leaves open, in a Plan first game's planning session: the Build page shows
them one at a time, each with a box to type into, and sends every answer back in one message.

- **Use it:** from the main conversation, while a stage is still to approve, as the last call of the turn. One to
  five questions (up to 300 characters each), open ones: no list of choices. `plan` is the whole plan so far for the
  page's plan panel, replacing the last one sent: up to 30 lines `{section, text, by}`, `by` one of `user`, `agent`,
  `open`. The tools that change the game refuse until the user answers.
- **Refusals:** `NO_PLAN`: this conversation has no planning session; carry on without it. `NO_STAGE`: every stage
  is approved, so nothing is left to ask about. `INVALID`: send the call again as its schema describes.
  `PARENT_ONLY`: only the main conversation plans with the user.
- **Example:** `chromatic_plan_ask {"questions": ["What does the player do most of the time?", "How does a run end?"], "plan": [{"section": "Concept", "text": "A fox delivers mail across a snowy town", "by": "user"}, {"section": "Play", "text": "How a run ends", "by": "open"}]}`
- **More:** [planning session](../../../game-planning/SKILL.md#planning-session).

## `chromatic_plan_review`

Hands the current stage of a Plan first game's planning session to the user: the Build page draws it as a card from
this call's arguments and asks them to approve it.

- **Use it:** from the main conversation, once the current stage's work is done, as the last call of the turn.
  `stage` is the one your context names. `brief` takes `brief` (`title`, `summary`, `plays`, `controls`, and optionally
  `details`); `style`, `title` and `cover` take `options` (exactly three for the user to pick from); `levels`
  takes `options` (one per other level, an empty list when the game has one level); `level` takes `tuning`; `art`
  takes nothing. An option is
  `{name, note?, image}`, the image a PNG of up to 512 KB in the project or the frame file a tool result's `images`
  listed. `plan` as for `chromatic_plan_ask`. The tools that change the game refuse until the user answers.
- **Refusals:** `WRONG_STAGE`: the error names the stage to show now. `NO_STAGE`: every stage is approved; carry
  on. `NO_PLAN`: this conversation has no planning session; carry on without it. `INVALID`: the message says which
  argument (a missing brief field, the wrong number of options, an image that is not a PNG in the project or one a
  tool saved, or too large, or a cover that is not a 160x144 opaque PNG of 3 to 32 colours).
  `PARENT_ONLY`.
- **Example:** `chromatic_plan_review {"stage": "style", "options": [{"name": "Dusk", "note": "Purple sky, flat tiles", "image": "docs/game/style/dusk.png"}, {"name": "Noon", "note": "Bright, dithered ground", "image": "docs/game/style/noon.png"}, {"name": "Night", "note": "Deep blues, lit windows", "image": "docs/game/style/night.png"}]}`
- **More:** [planning session](../../../game-planning/SKILL.md#planning-session).

## `chromatic_plan_progress`

Lists what is left to build in a Plan first game once every stage is approved; the Build page shows the list while
you work.

- **Use it:** when the build starts, and again as each task is done, with the whole list each time: up to 12 tasks
  `{name, state}`, `state` one of `done`, `now`, `next`.
- **Refusals:** `NOT_BUILDING`: a stage is still to approve; show it with `chromatic_plan_review` first. `NO_PLAN`,
  `INVALID`, `PARENT_ONLY`: as for `chromatic_plan_ask`.
- **Example:** `chromatic_plan_progress {"tasks": [{"name": "Level 2", "state": "done"}, {"name": "Level 3", "state": "now"}, {"name": "Ending", "state": "next"}]}`
- **More:** [planning session](../../../game-planning/SKILL.md#planning-session).

## `chromatic_game_publish`

Use the [sharing steps](../../../hermretro-game-uploading/SKILL.md#steps) for the game's own conversation.
Preview an offline folder or ZIP with `{"action":"preview"}`, or check a public GitHub release with
`{"action":"check","changes":"First release."}`. Source includes the current ROM when available.
Game only requires a verified ROM. Show the review before asking for confirmation. The corresponding
`export` or `push` takes just the returned review key and asks for approval. A missing repository is created
only by the confirmed push. Setup and sign-in are available in Share → GitHub.

- **Example:** `chromatic_game_publish {"action": "preview", "format": "zip", "mode": "source"}`
