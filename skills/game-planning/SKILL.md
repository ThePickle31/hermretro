---
name: game-planning
description: "Use when planning a new GB game. Write brief and tests."
version: 0.3.1
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, planning, game-design]
    related_skills: [hermretro:game-development, hermretro:pixel-art, hermretro:rom-debugging]
---

# Plan a Chromatic game before building it

Each tool's card (what it does, the inputs that matter, its refusals and an example) is in the
[game-development skill](../game-development/SKILL.md#the-tools-by-job); this skill covers the brief and the test plan.

Use for Plan first or when the user asks to plan a change to an existing game.
The output is a small set of versioned planning documents inside the project,
approved by the user, that the build and test work follows.

## Rules

- **Plans never replace the game's sources.** A C game's `src/` and
  `gbdk.json`, or a GB Studio game's `.gbsproj` / `.gbsres` project, stay the
  source of truth for the game. Planning documents describe intent and
  acceptance; they are not game data.
- **The plan says what the game is made in.** C, unless the user asks for GB
  Studio, by name or for a project they can edit in the GB Studio editor. When
  their words name GB Studio without asking for it, plan it in C and say so.
- **Approve before building.** Do not write the game's source, art, scenes or
  scripts for the plan until the user has approved the brief. Record the approval
  (who, when, brief revision) in the brief.
- **Write scope changes down.** Any change to scope, controls, core loop, or an
  acceptance check is written into `DECISIONS.md` and the brief's revision is
  bumped; build work follows it only after the user approves. A change made
  while building (a feature cut or added, other controls, another win
  condition, fewer rooms) is a scope change too: write its entry, status
  proposed, before the build report, and name it in the report's notes. The
  brief and the game card (`chromatic_game_info`) describe the game as it
  ships, never as first planned: after a rebuild moves a hazard or changes a
  speed, a count or a level's length, correct the brief's rows and numbers
  before the build report. The session length the brief promises is checked
  against the finish run's time in the game (`tally.finishRunSeconds` in
  `chromatic_build_report`'s answer): where the game is shorter, lengthen
  the game or propose the shorter length as a scope change, and send the
  report again with both numbers in its notes.
- **Never redefine a failing check to make it pass.** If a check in
  `TEST-PLAN.md` fails, keep the original wording and the failing evidence.
  Fix the game, or propose a written, approved scope change that supersedes the
  check (and keep the old one marked superseded, not edited away).
- **The first build is the whole brief.** Its in-scope list is what the first
  build delivers, complete and playable, so keep it to what the user asked for
  and fits a Game Boy game. Ideas beyond it go in the backlog.
- **Finishable is the bar.** A game is finishable when one run from power-on
  reaches the ending on the exact ROM the user gets, with no checkpoint
  restores, save-state loads, memory writes or debug shortcuts. Every test plan
  has this check with the ID F1, as in the template (the build report ties F1 to
  the run's recording); a route pieced together from checkpoints does not pass
  it, and a build whose ROM changed (another SHA-256) needs it played again.
- **Label assumptions.** Hardware budgets in the brief are assumptions until
  graphics analysis, a real build and emulator runs confirm them. Hardware
  qualification needs a human observing the flashed cartridge.

## Workflow

1. **Settle what is open.** A Plan first game started on the Build page is
   planned in a [planning session](#planning-session): it asks the user what
   the idea leaves open, gets the brief approved before any project exists,
   and then follows steps 2 to 6. For any other plan (a change to an existing
   game, a run nobody will answer), read the request, ask in the chat only
   what it leaves open and decide the rest yourself.
2. **Find the project folder.** Planning docs live in the game's project folder
   under `docs/game/`. If the project does not exist yet, create it first in
   the kind the brief names: in C with `chromatic_project_create`, template
   `c` (load `hermretro:c-game-development`), or in GB Studio as
   `hermretro:game-development` says; without `destinationPath`,
   `chromatic_project_create` puts it in the Studio's games folder; in a
   planning session, only once the user has approved the brief. A
   Hermes conversation stays bound to one project root, so plan in the same
   chat you will build in. These files are outside `project/` and `assets/`,
   so writing them does not change the engine's project revision.
3. **Write the documents** from the [templates](#templates), filling what you
   know and marking unknowns as open questions:
   - `docs/game/GAME-BRIEF.md`: what it is made in, concept and its 1 to 3 categories (whether the
     user named them, which an approval of your suggestion is not), controls, core loop, world/rooms,
     characters, art direction and palette intent, audio intent, scope and
     explicit out-of-scope, hardware budget assumptions, milestones, approval.
   - `docs/game/BACKLOG.md`: small ordered items, each linked to brief sections
     and test IDs; first-build items first.
   - `docs/game/TEST-PLAN.md`: observable acceptance checks in
     Given/When/Then form with the evidence each needs. Example: "Given 2 of 3
     seeds collected, when the player walks into the gate, then the locked
     dialogue appears and the gate stays closed." Name the evidence kind:
     static analysis, PyBoy frames, browser (user-observed), live stream, or
     physical cartridge (human-observed). For each check that is played,
     write under the plan's Routes how play reaches its Given state: no tool
     sets a variable for you. When a state means leaving pickups behind (a
     gate reached with too few), place some of them off the main path, or
     order the checks so the state comes up on the way. A pickup is taken by
     touching any part of its collision box: one counts as skippable only
     when a move the player has (a jump over it, another lane) clears that
     box. Write the Routes before the levels are laid
     out, and lay the levels out so each route exists.
   - `docs/game/DECISIONS.md`: dated, numbered entries for decisions and scope
     changes, with status (proposed / approved / superseded).

   Before review (in a planning session, as soon as the documents are
   written), go through the [solvability checklist](#solvability-checklist)
   for every room and every placed hazard, and write what it finds into the
   brief's Solvability table and the test plan.
4. **Review with the user.** Summarize the brief in a few lines, list open
   questions, and ask for approval. Do not write source, art, scenes or
   scripts, or build, on silence: until approval the project holds only its starter and
   these documents. In a planning session the user approved the brief on its
   card before the project existed: record that approval in the brief and go
   on to the next stage.
5. **Hand off.** Once approved, load the skill for the game's kind
   (`hermretro:c-game-development`, or `hermretro:game-development` for a GB
   Studio game) and build every
   in-scope item in one go: a build along the way is a checkpoint, not a
   hand-off. Run `TEST-PLAN.md` checks with `hermretro:rom-debugging` and
   record results against the exact ROM SHA-256; bind the checks each
   recording passed to it in one call (`chromatic_playtest` with action `bind`) and run
   `chromatic_playtest {}` after every rebuild to replay them all; use `hermretro:pixel-art` for
   art and palettes. Present the game only when all of it is in: presenting and
   reporting wait until the bound checks and F1 pass on the latest build.
6. **Report against the plan.** Every `chromatic_build_report` for a game with
   a test plan gives each open check its result on that build's ROM (`checks`; a
   bound check's result is held to the last `chromatic_playtest` run on it),
   a `difficulty` statement from your own finishable run and, when F1 is
   `passed` or `failed`, that run's recording as `finishRun`
   ([what the report checks](../rom-debugging/SKILL.md#finishable)). A check you
   did not play on this ROM is `not run`, even if it passed on an earlier build,
   and the card lists it as untested. Update the plan's Status column and
   Results log in the same turn. When there is no finishable run on this ROM,
   the report says what is true:
   - **The ending was unreachable** (a bug, a hazard with no way through): F1
     is `failed`, and `difficulty` says where the run stopped and why.
   - **The run was skipped** on this build: F1 is `not run`, and `difficulty`
     says so and names the last ROM finished in one run, if any.
   - **The design has no ending** (a toy, a sandbox, an endless game): while
     planning, write F1 as one run from power-on through every room and
     mechanic with no dead end; `difficulty` says how a run goes and where a
     player fails or gets stuck.

## Planning session

A game started with Plan first on the Build page is planned with the user in
a session the page draws: your questions, a plan panel, then seven review
stages, one card each, that only the user approves. Your context says each
turn where the session is. Three tools drive it, from the main conversation
only ([their cards](../game-development/references/tools/handing-over.md)).

**Ask what is open.**

1. Read the idea and work out what it already settles. Never ask about that.
2. Ask only what is still open, with `chromatic_plan_ask`: one to five
   questions a call, the most important first, each a single open sentence
   about this game. The page shows them one at a time with a box the user
   types into, so give no choices and no examples that read as options. End
   your turn: every answer comes back in one message.
3. Ask again about what the answers open up. Stop when nothing that matters
   is open, or when the user says to decide: then decide the rest yourself.
4. Send `plan` with each `chromatic_plan_ask` and `chromatic_plan_review`
   call, so the plan panel fills in: the whole plan so far, replacing the
   last one, as lines `{section, text, by}` under Concept, Play, World, Art
   and sound, Left out. `by` is `user` for what they said, `agent` for what
   you decided and `open` for what is still undecided.

**Show the brief.** Call `chromatic_plan_review` with stage `brief` and end
your turn. No project exists yet, and project creation refuses until the
user approves the brief. Once they do, create the project and write
`GAME-BRIEF.md` (with the approval), `BACKLOG.md` and `TEST-PLAN.md` as in
steps 2 and 3.

**Then one stage per review**, in this order. Do the stage's work, call
`chromatic_plan_review` with the stage and what the table lists, and end
your turn with no build report.

| Stage | What you make | What the call passes |
|---|---|---|
| `brief` | The brief, from the idea and the answers | `brief`: `title`, `madeIn` (`C`, or `GB Studio` when the user asked for it; the brief's first line), `summary` (what will be built, 2-3 sentences), `plays` (how the game plays, a line each), `controls` (each `{action, button}`, the button one of D-pad, Up, Down, Left, Right, A, B, Start, Select; the page adds the keyboard keys), `details` (each `{name, text}`: every level, how it is won, what is left out) |
| `style` | One real screen of the game, built and captured from the running game in three styles (a palette and tile treatment each) | `options`: the captures |
| `art` | The real player, enemies, objects and tiles in the approved style: in a C game PNG files under `assets/sprites/` and `assets/backgrounds/` made into C with `chromatic_graphics_to_c`, in a GB Studio game imported with `chromatic_asset_import` | Nothing: the page lists the project's assets, and the user can leave a note on any of them |
| `title` | The title screen built three ways with the approved art, each captured from the running game | `options`: the captures |
| `cover` | Three covers: 160x144 opaque PNG files of 3 to 32 colours, unlike the title screen | `options`: the covers. Set the approved one with `chromatic_game_info` |
| `level` | The first level, complete: final art, controls, hazards, its way out. Build it, play it yourself and show it with `chromatic_present_game` (`unfinished`: "the first level's review") | `tuning`: the numbers that set its feel (speed, clock, counts), each `{name, value}` |
| `levels` | A layout of every other level: in a C game captured from the running game or drawn from its map as a PNG, in a GB Studio game rendered with `chromatic_graphics_preview_scene` | `options`: one picture per level; an empty list when the game has one level |

Each option is `{name, note, image}`: `note` one line on what sets it apart,
`image` a PNG of up to 512 KB that is a file in the project or the frame file
a tool result's `images` listed (a leading `MEDIA:` is accepted).

- **Picking and approving.** For `style`, `title` and `cover` the user picks
  one option and approves it; the other stages they approve as shown. The
  approval arrives as their message, "Approved: style (Dusk).", naming the
  stage and the option picked. Carry on with what they picked. "Skip the rest" approves every remaining stage at
  once: build the game without further reviews.
- **A message without an approval withdraws the review.** Make what it asks
  and show the stage again, even when it only asked a question. A note left on assets in the `art` stage arrives as such a
  message, naming the assets.
- **While the user has not answered**, your questions or a shown stage, the
  tools that change the game refuse (the file tools too), and the build report refuses until every
  stage is approved. Never work around a refusal with another tool or by
  writing project files yourself.

Write each approval into the brief (stage, date, brief revision) and each
change the user asked for into `DECISIONS.md`. The approved style is the
brief's art direction; the approved first level's tuning is the tuning every
other level uses.

After the last stage, list what is left to build with
`chromatic_plan_progress` (each task `done`, `now` or `next`), call it again
as each task is done, build the rest in one go and deliver it as in the
Workflow's last two steps.

## Solvability checklist

Check each item on paper while planning, then on the built ROM:

- **Every goal is reachable.** Each required item, switch and exit can be
  reached from the start; a gate never needs more items than the game holds.
- **A counted gate has a row of its own.** It says how a player who arrives
  with too few gets the rest (a way back to them, or a restart that puts them
  back), so no count can lock the game for good, and how a test arrives with
  too few without dying on the way. Never change the count to suit a test.
- **One row per placed hazard.** The Solvability table has a row for each
  hazard and gate where it is placed (scene and cell), not one per kind: three
  sparks are three rows. Hazards close together are checked together: the
  space between them must hold the player, with a way out on the far side.
  After every hazard the player jumps, there is a clear spot to land on,
  and a jump lands somewhere in a range, not on one cell: for each jumped
  hazard write the take-off cell, the nearest cell a jump that clears the
  hazard can come down on (A let go early shortens a jump) and the farthest
  one the run-up there allows, and keep the next hazard out of every cell
  between them. Two hazards too close for that are placed to be cleared by
  one jump. Write the same range for every jump the route makes, not only
  those over a hazard: a hop onto or over a crate and a jump off a block's
  top land somewhere too.
- **Hazard lanes leave a way through.** For each moving hazard, write its lane
  (cells it covers), its period and the player's time to cross the lane at
  their move speed. The safe window must be longer than the crossing, with
  margin for a human; a required item inside a lane needs a window to reach
  it and to leave. An exit is never inside a lane: the lane ends at least two
  tiles short of the exit's trigger, since a hit at the exit can be ended by
  the exit's own scene switch.
- **Jumps fit the player's jump.** In a platformer, check every gap, ledge
  and hazard the player must jump against the jump's height and length.
  GB Studio's defaults (a held jump rises 66 px and carries about 80 px at
  walking speed) are in the game-development skill's
  [platformer scenes](../game-development/references/platformer.md); if the
  project changes the jump's engine fields, measure it once on a build and
  write the numbers in the brief. A C game's jump is the C written for it:
  measure it once on a build too. Leave a human margin: a required jump
  should not need the longest jump at full speed. A landing higher than the
  take-off shortens the jump, since the player lands on it on the way down: a
  ledge near the top of the jump is reached only from close in. A landing
  lower than the take-off lengthens it: mark where a jump and a walk off each
  platform come down, and keep hazards out of that spot. Judge a jump by the
  run-up the level gives it: full walking speed takes about 4 tiles, and a
  held jump from a standstill carries about 46 px, not 80.
- **Respawn is safe.** Start and respawn points sit outside every lane and
  hazard, and a respawn mid-move lands on a whole cell. The first hazard
  after a start or respawn point leaves the run-up its jump needs.
- **No dead ends.** No item is used up where another goal still needs it, no
  door locks behind the player without a way back, and a timer is longer than
  the shortest route with room to spare.
- **Failure returns to a winnable state.** Losing restores the counts, items and
  positions the run needs to continue or restart.
- **The tuning is written down.** Speeds, timings and counts that set the
  difficulty are in the brief, and the build report's difficulty says how they
  played.

## Hardware budget pointers

Write budgets as assumptions with a source. Useful references:
[hardware and imports](../pixel-art/references/hardware-and-imports.md)
(palettes, sprites, tiles), [cartridge and hardware limits](../rom-debugging/references/hardware-and-cartridge.md),
and the [operating contract](../game-development/references/operating-contract.md) for the kinds of
evidence each tool establishes. Do not copy a presumed cartridge capacity or
mapper from a brand name; leave unknowns unknown.

## Templates

Copy and fill these; keep their revision and status fields.

- [GAME-BRIEF.md](templates/GAME-BRIEF.md)
- [BACKLOG.md](templates/BACKLOG.md)
- [TEST-PLAN.md](templates/TEST-PLAN.md)
- [DECISIONS.md](templates/DECISIONS.md)

Open them with
`skill_view("hermretro:game-planning", file_path="templates/<file>")`.

Next: load the skill for the game's kind (`hermretro:c-game-development`, or
`hermretro:game-development` for a GB Studio game) to build the approved first
build.
