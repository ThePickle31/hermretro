---
name: game-planning
description: "Plan games, review stages and define acceptance tests."
version: 0.3.1
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, planning, game-design]
    related_skills: [hermretro:game-development, hermretro:c-game-development, hermretro:pixel-art, hermretro:rom-debugging]
---

# Plan a game

Follow the mode and stage in chat context. Stay in this chat, with one project and its selected engine.
Use `skill_view` for the named skill, adding `file_path="references/review.md"` for a specific page.
Never create a project just to answer a question.

## Choose the next step

- **Build it**. Propose a short list covering the idea, controls, loop, locations, characters, win and loss,
  art, colours and exclusions. Decide open details and end the turn. Revise as requested. Only after approval,
  create one project, save the list to `docs/game/FIRST-BUILD.md` and deliver every item. For an interrupted
  first build, recover the approved list or ask if it is missing. Skip the staged reviews and full plan.
- **Plan first**. Follow the [planning session](#planning-session). Only the user approves stages.
- **Existing game**. Make the requested edit without restarting planning. Keep any test plan current. When
  asked to plan a change, record it as proposed and wait for approval before building it.
- **Explicitly unattended run**. Only when instructed that nobody will answer and there is no interactive
  review, decide the design, create the project and mark the brief approved by you. Use the full workflow.
  Never treat silence as approval or use unattended mode to authorize hardware or publishing.

## Planning session

Open [review details](references/review.md) for the current card's fields. Ask only unresolved questions with
`chromatic_plan_ask` and end the turn. Once settled, send the brief with `chromatic_plan_review` and stop.
Create nothing until the user approves the brief on the Build page. Then create the project, write the
documents below and work only on the active stage.

Proceed through **brief → style → art → title → cover → level → levels**. Follow the stage's engine-specific
instructions. Use `hermretro:pixel-art` for art. At `level` alone, show the tested first level with
`chromatic_present_game` and `unfinished` for review. Each review ends with `chromatic_plan_review` and
**no build report**. A reply without approval means revise and resubmit that stage. After all approvals
or the user's Skip the rest, maintain `chromatic_plan_progress` and finish the whole brief.

## Workflow

Keep all plans in `<projectRoot>/docs/game/`. Give `write_file` and `patch` absolute paths using the returned
root. Load templates individually, e.g.
`skill_view("hermretro:game-planning", file_path="templates/TEST-PLAN.md")`.

1. In the [brief](templates/GAME-BRIEF.md) record scope, exclusions, controls, loop, world, art, sound,
   tuning, assumptions and approval (who, date, revision). Record one to three categories and whether the
   user named them. Approval of your suggestion does not count as naming it.
2. Link ordered [backlog](templates/BACKLOG.md) items to the brief and [test plan](templates/TEST-PLAN.md).
   Give each check an ID, Given/When/Then, evidence and a playable route. For example, approach a three-seed
   gate with two seeds, verify it stays locked, then reach the third and return. Design routes before layouts.
   Use [level design](references/game-design.md) when shaping a challenge.
   Check [solvability](references/solvability.md) for every gate, hazard, landing and restart.
3. Keep failing checks and evidence. Log proposed changes in [decisions](templates/DECISIONS.md), including
   scope cuts, controls and changed checks. Get approval before acting, increment the brief revision and mark
   replaced checks superseded. Keep shipped values and the game card accurate.
4. Build every approved item in the selected engine. Use `hermretro:rom-debugging` to bind and replay checks
   on the current ROM. F1 requires one recorded run from power-on to the ending without restores or shortcuts.
   For an endless design define a full traversal of all rooms and mechanics without a dead end.
5. Update Status and Results with the ROM hash, evidence and actual difficulty. Failed attempts stay failed.
   A failed F1 needs its stopped recording as `finishRun`. A skipped run is `not run` with no recording. Compare recorded frames divided by 59.73 with the promised duration **before**
   reporting. Explain a shortfall and any proposed scope change in the notes. Follow the
   [delivery order](../game-development/references/tools/handing-over.md) and submit one accepted report.
