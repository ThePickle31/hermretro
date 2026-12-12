# Planning, build reports and the pipeline gate

[Shared contract and reference index](contract.md)

## Planning session (`chromatic_plan_ask`, `chromatic_plan_review`, `chromatic_plan_progress`)

A game started with Plan first (`build` `start` with `plan: true`) is planned with its user in a session
(`backend/catalog/plan_stages.py`): the agent's questions, then seven review stages in order, `brief`, `style`,
`art`, `title`, `cover`, `level` (the first level, playable) and `levels` (the other levels' layouts). Every Plan
first game has all seven; Build it has none. The session is `stages = {profile, approved, shown, review, held, closed, finishedAt,
questions, sheet, cards, picked, tasks}` in `games.json`: on the pending record (`pending[stored].stages`) until
the conversation creates its project, then on the game (`games[id].stages`, `plan_stages.carry`).

- The Build conversation's context names the current stage and its work each turn (`workflow.PLAN_START`,
  `workflow.stage_guidance`); once every stage is approved, `workflow.PLAN_BUILD`.
- The three tools run in the main conversation only (`PARENT_ONLY`), on the session this conversation is bound to
  (`NO_PLAN` when it has none or it has closed), and are not steps in the Build page's step list. Ask and review
  take an optional `plan`, the plan panel's lines `[{ section, text, by: "user" | "agent" | "open" }]` (up to 30),
  which replaces `sheet`. A malformed argument is `INVALID`. Each call records the conversation's live session id
  (`note_alias`), so the user's next turn finds the session after a compaction.
  - `chromatic_plan_ask { questions, plan? }` (one to five questions of up to 300 characters) →
    `{ ok, asked, nextStep }`, with `questions` set, `shown` cleared and `held` true. `NO_STAGE` when every stage
    is approved.
  - `chromatic_plan_review { stage, brief? | options? | tuning?, plan? }` hands the current stage to the user:
    `{ ok, stage, nextStep }`, with the stage's card stored in `cards`, `shown` set, `review` raised by one,
    `questions` cleared and `held` true. `WRONG_STAGE` (not the current one), `NO_STAGE` (none left). The card (`plan_cards.card`): `brief` is
    `brief { title, summary, plays[], controls[{ action, button }], details[{ name, text }] }` (`button` one of
    `plan_stages.BUTTONS`; at least one control); `style`, `title` and `cover` are `options` (exactly three
    `{ name, note?, image }`), `levels` none to twelve; `level` is `tuning [{ name, value }]` (up to eight); `art`
    has none. An option's `image` is a PNG of up to 512 KB inside the project or the frames folder the tools save
    to (`<data dir>/frames`), with or without a leading `MEDIA:`; a `cover` option also passes the game card's
    cover check (`check_cover`) and is no unchanged copy of a game image (`copied_asset`), and the three of a
    picked stage are three different pictures (compared as pixels at the screen's size, so a rescaled or
    re-encoded copy is the same picture). Nothing is saved for a call that is refused. The card keeps a copy of each picture in the project's
    `.hermretro/plan/`, named by its SHA-256, so a review shows what it showed when it was handed over.
  - `chromatic_plan_progress { tasks: [{ name, state: "done" | "now" | "next" }] }` (one to twelve) →
    `{ ok, tasks }` (their count), replacing `tasks`. `NOT_BUILDING` until every stage is approved.
- The user's next message clears `held`, `questions` and `shown` (`pre_llm_call`, `plan_stages.answered`): a
  message without an approval withdraws the review, and the agent shows the stage again. Only the page approves:
  `build` `{action: "approve", game | stored, stage, review, pick?, rest?}` → `{ok, stages}` (the game object's
  `stages`). `STALE` unless `stage` is both shown and current and `review` is the shown review's number; `NO_PICK`
  when `style`, `title` or `cover` gets no `pick` that is the index of an option (kept in `picked`); `NO_PLAN`,
  also from a profile other than the one that started the session (`stages.profile`, kept through Stop editing
  and a new conversation). `rest` approves every remaining stage too.
- The page reads the session with `build` `{action: "plan", game | stored}` → `{ok, plan}`: `plan_cards.detail`,
  the game object's `stages` plus `sheet`, `cards` (each option's `image` as a PNG data URL, or null when the file
  cannot be read), `picked` (`{stage: index}`) and `tasks`; null without an open session, and in a profile other than
  the session's own (the `games` RPC gives such a game no `stages` either).
- `pre_tool_call` blocks the tools in `plan_stages.WAITS_FOR` in the bound conversation while a stage is left to
  approve: all of them while `held` (the authoring tools, `chromatic_game_info`, and Hermes's `write_file` and
  `patch`); `chromatic_project_create` and `chromatic_project_create_blank` until `brief`
  is approved; `chromatic_build_report` until every stage is. The order of the later stages is the agent's
  guidance, not a refusal (a build changes no source, so it is never held: a refused build would read as a failed
  one on the Build page).
- Once the last stage is approved (`finishedAt`), the conversation is guided to build the rest
  (`workflow.PLAN_BUILD`) until the game is presented as finished (`plan_stages.delivered`: a presentation after
  `finishedAt` with no `unfinished`). The user's first message after that presentation closes the session
  (`closed`): `stages` is null from then on. A pending Plan first conversation from before sessions (`plan` with
  no `stages`) keeps the Build it guidance.

## The build card (`chromatic_build_report`)

An open review stage ends without a build report. For delivery the agent builds and playtests, then calls
`chromatic_present_game` and one `chromatic_build_report`. When a replay error or unbound F1 needs evidence
accepted first, it reports once before presenting the same ROM. Subagents cannot submit reports
(`PARENT_ONLY`). The Build page draws the call as the turn's build card, so the written reply after it stays
one or two sentences. The page reads the tool call and its result; the report stores, in one write, its `finishRun` and
only the checks it took on their own evidence (`playtest.report`, below, "The pipeline gate").

Each optional question names one distinct untested line or plan check ID. The page uses the positive
answer and one or two problem descriptions as replies. Other and Skip are reserved for the page.
The game card's `controls` map supplies the actions for the PC controls beside the game.

```
args   { title (1–48), summary (1–280), changes?: [{ kind: added|changed|removed, text (1–100), asset? }] (≤8),
         tested?: [1–80] (≤6), untested?: [1–80] (≤6),
         questions?: [{ check (1–80), question (1–140), works (1–32), issues: [1–32] (1–2) }] (≤6),
         checks?: [{ id (1–9), text (1–80), result: passed|failed|not run|blocked|needs review,
                     evidence? (1–4096) }] (≤100),
         difficulty? (1–200), finishRun? (1–4096), unfinished? (1–160), notes?: [1–160] (≤3),
         suggestions?: [1–40] (≤4), project? }
result { ok: true, report: { title, summary, changes[], tested[], untested[], questions?[], checks[], difficulty /* or null */,
                             finishRun: { recordingPath, sessionId, status, frames, outcome? } /* or null */,
                             unfinished?, notVerified?: [] /* when the gate held */, notes[], suggestions[] },
         reportedAt /* Unix time in ms, after image capture */, project /* root or null */, message, warnings?,
         tally?: { passed?: [], failed?: [], "not run"?: [], blocked?: [], "needs review"?: [] /* check IDs */,
                   finishRunSeconds? /* a finish run that passed: its frames at the Game Boy's 59.73 a
                                        second, to the nearest second */ } /* absent when it would be empty */ }
     | { ok: false, code: "INVALID_REPORT", problems[], error }
     | GATE /* the pipeline gate's refusal, when it is the only problem */
```

All or nothing: any invalid field (unknown keys included) refuses the whole report. Strings are trimmed and
their whitespace collapsed. `asset` (absolute, or relative to the project) becomes an absolute path inside
the project; one outside it or missing is left out of that change and listed in `warnings`. Without a
resolvable project the report is still accepted (`project: null`) and no asset is kept (it could be another game's). Each
kept asset's current version is saved like a delivered image, so the card keeps showing it after a rewrite, and after its file is gone (a frame of a recording the prune removed: the `asset` RPC answers with the version kept at the report's time).

A game with a test plan (`docs/game/TEST-PLAN.md`, `backend/catalog/plan_checks.py`) holds every report to it:
`difficulty` is required, and `checks` names each open check exactly once and nothing else. A check is a row of a
table whose first header cell is `ID`, superseded when its `Status` (or `Result`) cell says so, or a line `T1: ...`
outside the sections whose heading names results, superseded when it starts with or gives `Status: superseded`.
IDs are 1–4 letters, an optional hyphen, 1–3 digits and an optional letter (backticks and bold around them are
ignored) and compare without case, in the plan and in the report. A check-table row with any other ID adds a
warning naming it; a plan with no checks asks only for `difficulty` and adds a warning; one with more than 100 open
checks refuses every report with a problem asking to combine related checks through an approved decision. Without
a plan both are optional. The page keeps `checks` as `{ id, text, result }`: the card lists a passed check as
play-tested, a failed one as failed and any other as not tested (`page/pages/build/chat/report.js`), and the
play-test checklist keys a check by its ID without case, so its result on a later build replaces it.

`finishRun` names the recording of the one run from power-on to the ending (`backend/catalog/finish_run.py`): a
recording folder's path (absolute or relative to the project; the folder or its `recording.json`) or its 32-hex
session id, looked up in the project's `artifacts/playtests/`. It is refused unless it is a recording inside the
project (`recording.json` of kind `gb-studio-playtest`, written by the engine's emulator worker), of the game's ROM
as it is now (its `rom.sha256` against `build/game.gbc` or `build/game.gb`), already ended (not `status:
"recording"`, since the engine writes branches only when an attempt ends) and with no branch restored from a
checkpoint. In a game with a test plan, a report giving `F1` (`plan_checks.FINISH_CHECK`, the template's finishable
check) `passed` or `failed` needs `finishRun`, and a `passed` one needs a recording that ended `stopped` (not
`failed` or `cancelled`); a report without `finishRun` otherwise adds a warning saying it shows no recorded run.

`chromatic_build_report` also holds `checks` to `chromatic_playtest`'s last run on the game's ROM as it is now ([playtesting](playtesting.md), `report_plan.playtest_problems`): a check that run gave `failed` or `error` cannot be reported `passed`, and one it
gave `passed` or `failed` cannot be reported `not run`; each reported check it ran gains `playtest: { result, ranAt }`
in the answer's `report.checks` (the page keeps only `{ id, text, result }`). A bound check reported `passed` with no
run on this ROM adds a warning.

## The pipeline gate

`chromatic_present_game` and `chromatic_build_report` wait until the game's ROM is the last build of its sources as
they stand and its test plan's bound checks and F1 passed on that ROM (`backend/catalog/pipeline.py`). It reads the
library's `lastBuild` and the game's playtest state. Only digests pass a ROM, never file times: no `lastBuild`, a
failed one, another ROM than its `sha256`, one without `sha256` or `sources`, or sources whose
`freshness.source_digest` is no longer its `sources` hold it. The broker takes `sources` before the build starts and
the library keeps it only when the digest is the same when it ends (a file saved while it compiled leaves none); for a
game written in C it keeps the digest the engine reports of the files it compiled (`_meta["hermretro/build-sources"]`,
which the broker takes off the result) instead.
`freshness.source_files` defines the sources, bounded at 20000 files while listing: a GB Studio project's `.gbsproj`
and every file under `project/`, `assets/` and `plugins/`; a game written in C exactly what its build reads, as the
engine stages it (`c_sources.py`): its project file under the name it has on disk and every file under `src/` and
`assets/` (hidden files and folders, `__pycache__`, `*.bak` and `*.new` aside), each seen with `lstat` and read through
no link, so the two digests agree; where the engine refuses to build (a link or a special file anywhere it reads,
more than 5000 files, a file over 20 MiB, over 50 MiB in all, checked before any file is read) it has no digest, and
its ROM is held as `pipeline.UNBUILDABLE`; any other folder every file but the
`project.NOT_SOURCE` folders (in any spelling on a volume that ignores case, `backend/system/host.py`
`ignores_case`), the game files at the top and `*.md` notes; hidden files never count. A game without a test plan
needs only the current ROM; the report holds a library game with no ROM too (a turn that built nothing gives
`unfinished`), and nothing for a folder the library does not know with no ROM.

```
GATE { ok: false, code: "BUILD_FIRST" | "PLAYTEST_FIRST", error, reasons[] /* what is not verified */, nextStep,
       pipeline: { rom: { path, sha256, problem /* or null */ },
                   checks: { passed[], sampled[], verified[], failed[], error[], notRun[], unbound[], stale[],
                             finish /* F1's id or null */, finishUnbound } /* or null without a plan */,
                   ready } }
```

`BUILD_FIRST` comes first, while the ROM is not current (results on it would be of another game). `PLAYTEST_FIRST`
holds while a bound check has no result on this ROM (`notRun`), `failed` or `error`, or F1 is open but not bound for
its words (`finishUnbound`); `sampled` counts as passed, and an unbound check other than F1 holds nothing. A report's
own evidence of this ROM counts as `verified`: an `error` check with `evidence` (its `playtest.verifiedBy`), and F1
reported `passed` with a `finishRun` that ended `passed`. An accepted report keeps them (`playtest.report`: the game's
`.hermretro/playtest.json` `verified`, by check, with the ROM's hash and the check's words), and the gate counts them
for both tools while the ROM and the words stay (`playtest.verified`), so a check no replay can judge is shown by a
report and then presented. `nextStep` names what to do (no `chromatic_playtest` step for a game without a plan) and
ends with the override. `unfinished` (1–160 characters) passes the gate when the user asked for the game as it is.
Presentation alone also allows it for the first-level review. A report also allows it for a failure the turn could
not fix or a turn that built nothing. The game is shown with
`unfinished` (above), the report with `report.unfinished`, `report.notVerified` (the gate's `reasons`) and a warning,
and the Build card shows both. In a report with other problems the gate's error and next step are one more problem
(`INVALID_REPORT`).

After a successful `chromatic_rom_build`, its result carries
`testPlan: { staleResults[], notRun[], unbound[], nextStep }` (`catalog.pipeline.after_build`, added by the engine tool handler
after `buildRef`) when bound checks have no result on the new ROM (those whose last result was on an earlier ROM, and
those never replayed) or open checks other than F1 are bound to no recording (`unbound`: its `nextStep` then also says to
play recorded and bind the checks each recording passed in one call). Only a build of the game (`project.game_build`: not a C
`sourcePath` inside a GB Studio project) whose ROM (`rom.sha256`) is the game's ROM now says so. A build that
leaves all three lists empty, or a game without a plan, has none.
