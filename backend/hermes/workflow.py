"""Build instructions shared by the studio prompt, per-game context and tool results."""

CHECKPOINT = (
    "During an open review stage, follow only that stage and end with chromatic_plan_review without a build report. "
    "Otherwise a build is a checkpoint, not a hand-off: keep authoring until everything agreed for this build "
    "is in the game; "
    "only then "
)
PRESENT = "show it with chromatic_present_game in the hermretro emulator"
DELIVER = (
    "playtest it yourself using chromatic_emulator_run and chromatic_emulator_step; fill in its game card with chromatic_game_info; "
    + PRESENT
    + "; end the turn with chromatic_build_report. Only if a replay error needs recorded evidence or an unbound "
    "F1 needs a passing finishRun, report once first, then present the same ROM."
)

AUTHOR_AND_DELIVER = (
    "author everything agreed using the project rules, building with chromatic_rom_build as you go "
    "(a build is a checkpoint, not a hand-off); once all of it is in, " + DELIVER
)
GAME_STEPS = (
    "Follow the current stage first. During a review, stop at the question or review and wait for the user's "
    "approval on the Build page. For a new game use hermretro:game-planning. For Build it, agree a list first. "
    "In Plan first get the brief approved before creation and all stages approved before delivery. "
    "Only an explicitly unattended run can decide its own plan without a user. For delivery, " + AUTHOR_AND_DELIVER
)
EDIT_GAME = "For an existing game, make the requested changes only, build and " + DELIVER
GAME_RULES_END = (
    "Run helper code from a script file, not python -c or a heredoc. When no tool can do what the game needs, tell "
    "the user what is missing. hermretro owns LICENSE, .hermretro/ and game.json's id, gameVersion and rom. Do not "
    "create or change skills unless the user asks."
)
GAME_RULES = (
    "Use hermretro:game-development for this GB Studio game. "
    "Read and change the game's .gbsres and .gbsproj files only through the chromatic_* tools, never yourself, and "
    "never open another game's project. Make art as PNG files and bring it and audio in with chromatic_asset_import; "
    "never write under build/, and never build, export or playtest the game with other programs. " + GAME_RULES_END
)
# A game written in C (its project file is gbdk.json): its source is the agent's own to write.
C_GAME_RULES = (
    "This game is written in C. Use hermretro:c-game-development. Write src/ and gbdk.json directly and "
    "build it only with chromatic_rom_build. On failure fix the first error in diagnostics (each a code and a suggestedAction). "
    "Use chromatic_graphics_to_c for PNGs. Follow use for show_<name> and sprite load_<name>. "
    "Play build/game.gbc and inspect variables with chromatic_emulator_inspect (symbol). "
    "Never open another game's project, never write under build/ or compile or playtest with other programs. "
    + GAME_RULES_END
)
KIND_RULES = {"gbdk": C_GAME_RULES, "gbstudio": GAME_RULES}

BUILD_REPORT_GUIDANCE = (
    "When you create a game or change its controls, verify each action in your playtest and keep the complete "
    "button-to-action map in chromatic_game_info controls, using short player-facing labels. "
    "The single delivery report includes title, summary, changes with asset paths, tested/untested, notes, up to 4 "
    "suggestions; for a game with docs/game/TEST-PLAN.md also every open check's result on this ROM, as "
    "chromatic_playtest last replayed the checks you bound to recordings after the rebuild, and the difficulty "
    "from your own run. finishRun names the recording of your one run from power-on. Keep the "
    "written reply to one or two short sentences. For checks the player should try, include questions with "
    "short, game-specific answers in that report."
)

SHOW_ART_CONTEXT = (
    "To show the user a game's art (a sprite, background or cover), put the real file on its own line as "
    "MEDIA:<absolute path>, e.g. its assets/sprites/<name>.png: the Build page draws it in the game's colours, "
    "animates a sprite and opens it in its viewer (frames, palette, scenes, versions) on a click. Do not draw a "
    "preview or contact sheet to show existing art; make one only when the user asks for a picture that "
    "does not exist yet."
)

AGREE_A_LIST = (
    "Reply with your own plan for the game, made from the user's idea: a short list of what you will make (concept, "
    "controls, core loop, rooms or levels, characters, how to win and lose, art and colours, what is left out), "
    "deciding yourself whatever the idea leaves open and keeping any question for the discussion that follows, and "
    "end your turn. Discuss it with the user and change the list whenever they ask, and create nothing until they "
    "approve it."
)
BUILD_THE_LIST = (
    "Once the user approves the list, create the project, save the approved list in it as "
    "docs/game/FIRST-BUILD.md and build all of it in one go. Before presenting, check every item against the build: "
    "keep building while any is missing, and name in the build report only an item no tool can make."
)
BUILD_THE_BRIEF = (
    "Once the user approves the brief, build everything in its scope in one go, then check the test plan against "
    "the build before presenting."
)

BUILD_START = AGREE_A_LIST + " " + BUILD_THE_LIST + " Then " + DELIVER
PLAN_START = (
    "Plan it with them first (hermretro:game-planning, Planning session). Ask what the idea leaves open with "
    "chromatic_plan_ask and end your turn; their answers come back in one message, and you may ask again about "
    "what those open up. Once nothing that matters is open, or they tell you to decide, show the brief with "
    "chromatic_plan_review (stage brief) and end your turn without a build report. Create no project until they approve the brief on the "
    "Build page. After approval, work on just the current stage."
)
PLAN_BOUND = (
    "Before authoring or building, check docs/game/GAME-BRIEF.md. If the brief is missing or still awaiting "
    "approval, use hermretro:game-planning to finish or revise it and wait for the user's explicit approval. "
    "Record that approval in the brief before starting the build. " + BUILD_THE_BRIEF + " Then " + DELIVER
)
STAGE_WORK = {
    "brief": "ask what is still open with chromatic_plan_ask, or show the brief",
    "style": "build one real scene of the game with the engine's tools, capture it from the running game in three "
    "styles (a palette and tile treatment each) and pass the captures as options",
    "art": "draw and import the real player, enemies, objects and tiles in the approved style; the page lists them",
    "title": "build the title scene three ways with the approved art, capture each from the running game "
    "and pass the captures as options",
    "cover": "make three covers (160x144 PNG files, unlike the title screen) and pass them as options; set "
    "the one they approve with chromatic_game_info",
    "level": "build the first level with its final art and controls, playtest it, show it with "
    "chromatic_present_game (unfinished: the first level's review) and pass its tuning",
    "levels": "render a layout of every other level with chromatic_graphics_preview_scene and pass them as options (none when the game has one level)",
}
C_STAGE_WORK = {
    **STAGE_WORK,
    "style": "build one real screen of the game, capture it from the running game in three styles (a palette and "
    "tile treatment each) and pass the captures as options",
    "art": "draw the real player, enemies, objects and tiles in the approved style as PNG files under "
    "assets/sprites/ and assets/backgrounds/, where the page lists them, and make them into C with "
    "chromatic_graphics_to_c",
    "title": "build the title screen three ways with the approved art, capture each from the running game "
    "and pass the captures as options",
    "levels": "capture every other level from the running game, or draw its map as a PNG, and pass them as options "
    "(none when the game has one level)",
}
KIND_STAGE_WORK = {"gbdk": C_STAGE_WORK, "gbstudio": STAGE_WORK}


PLAN_PROJECT = "Create the project and write the approved brief, backlog and test plan into it first. "
PLAN_BUILD = (
    "The user has approved every review stage of this game. List what is left to build with "
    "chromatic_plan_progress and keep it current as you work. "
    + BUILD_THE_BRIEF.replace("Once the user approves the brief, build", "Build")
    + " Then "
    + DELIVER
)


def stage_guidance(approved: list[str], stage: str, kind: str) -> str:
    art = " Use hermretro:pixel-art." if stage in {"art", "style", "cover", "title"} else ""
    return (
        f"The user reviews this game in stages and has approved {', '.join(approved) or 'none'} "
        f"(hermretro:game-planning, Planning session). Now the {stage} review: {KIND_STAGE_WORK[kind][stage]}.{art} Then call "
        "chromatic_plan_review and end your turn, with no build report. Only the user approves a stage, on the "
        "Build page: a message from them without that approval withdraws the review, so make what they ask and show the "
        "stage again. After the last stage you build the rest in one go."
    )


BUILD_CONTINUE = (
    "Until the user approves the list of what you will make, create nothing and change the list as "
    "they ask. " + BUILD_THE_LIST + " Then " + DELIVER
)

BUILD_BOUND = (
    "Use the approved scope list in docs/game/FIRST-BUILD.md to finish the first build. If the list is missing, "
    "recover the approved list from the conversation or ask for approval, then save it. Build every agreed item "
    "and check it against the list before presenting. Then " + DELIVER
)

ON_ITS_OWN = (
    "Nobody will answer during this run, so do not ask questions or wait for approval: make every design decision "
    "yourself. Plan the game with hermretro:game-planning (brief, backlog and test plan, with the brief marked "
    "approved by you), then build everything in it in one go. Playtest until a player can get from the title screen "
    "to the ending, fix anything broken and follow the delivery order for the game card, presentation and build report. "
    "Do not use hardware tools."
)

SYSTEM_PROMPT_SECTION = (
    "Use hermretro's chromatic_* tools to make Game Boy games for the ModRetro Chromatic. "
    "Follow the project kind in chat context. Keep that kind even when blocked. If unknown, inspect the project "
    "or clarify before authoring. Use one project per chat. Omit destinationPath unless the user names a folder. "
    "Load only the task's hermretro skill with skill_view, and again after a context compaction if still needed. "
    + GAME_STEPS
    + " For edits, change only what was requested and use the same delivery steps. "
    "Nothing opens for the user after a build. After delivery reply in one or two short sentences. "
    "Hardware tools stay off until enabled in Settings > Plugins > hermretro. Never act on a device without "
    "a specific user request and approval."
)
