"""Build instructions shared by the studio prompt, per-game context and tool results."""

CHECKPOINT = (
    "A build is a checkpoint, not a hand-off: keep authoring until everything agreed for this build is in the game; "
    "only then "
)
PRESENT = "show it with chromatic_present_game in the hermretro emulator"
DELIVER = (
    "playtest it yourself using chromatic_emulator_run and chromatic_emulator_step; fill in its game card with chromatic_game_info; "
    + PRESENT
    + "; end the turn with chromatic_build_report."
)

AUTHOR_AND_DELIVER = (
    "author everything agreed, building with chromatic_rom_build as you go "
    "(a build is a checkpoint, not a hand-off); once all of it is in, " + DELIVER
)
GAME_STEPS = (
    "For a new game, use the chosen mode. Build it: propose your own plan from the user's idea and create the "
    "project once they approve it. Plan first: use hermretro:game-planning to question the user and show the "
    "brief, and create the project once they approve it on the Build page. For either mode, " + AUTHOR_AND_DELIVER
)
EDIT_GAME = (
    "For a game brought in for editing or already presented, make the requested changes, build and playtest them, "
    "update the game card as needed, then " + PRESENT + " and call chromatic_build_report."
)

ASKED_FOR_GB_STUDIO = "asks for GB Studio, by name or for a project they can edit in the GB Studio editor"
NEW_GAME_KIND = (
    "Write a new game in C (chromatic_project_create, template c; hermretro:c-game-development) unless the user "
    + ASKED_FOR_GB_STUDIO
    + " (chromatic_project_create_blank; hermretro:game-development); your plan says which."
)
C_MAKE = 'chromatic_project_create with template "c", then hermretro:c-game-development'
GB_STUDIO_MAKE = (
    'chromatic_project_create_blank or chromatic_project_create with template "starter", then '
    "hermretro:game-development"
)
C_START = "Make it in C: " + C_MAKE + "."
GB_STUDIO_START = "Make it in GB Studio: " + GB_STUDIO_MAKE + "."
KIND_STARTS = {"gbdk": C_START, "gbstudio": GB_STUDIO_START}
NEW_IN_C = C_START + " Your plan says it is made in C."
NAMED_GB_STUDIO = (
    f"Their message names GB Studio. If the user {ASKED_FOR_GB_STUDIO}, make it in GB Studio: {GB_STUDIO_MAKE}. "
    f"Otherwise, and when in doubt, make it in C: {C_MAKE}. Your plan says which, and why when they named GB Studio."
)
PLANNED_KIND = (
    f"Make it in what your plan says: in C, with {C_MAKE}, unless the user {ASKED_FOR_GB_STUDIO}; then in GB "
    f"Studio, with {GB_STUDIO_MAKE}."
)


C_FILES = (
    "In a game written in C, write its source under src/ yourself (any data a source includes under assets/), keep "
    "its settings in gbdk.json and build it with chromatic_rom_build; make art as PNG files and make them into C "
    "with chromatic_graphics_to_c (chromatic_graphics_reduce first for a painting); play build/game.gbc in the "
    "emulator and read its variables by name with chromatic_emulator_inspect (symbol). hermretro:c-game-development "
    "says how, with pieces of C that build and play."
)
GB_STUDIO_FILES = (
    "In a GB Studio game, read and change its .gbsres and .gbsproj files only through the chromatic_* tools, never "
    "yourself; make art as PNG files and bring it and audio in with chromatic_asset_import."
)
GAME_RULES_END = (
    "Never open another game's project, never write under build/, and never build, export or playtest the game "
    "with other programs. A game keeps its kind: when it hits a wall, fix it in its own kind, never by starting a "
    "game of the other kind; if that would suit it better, tell the user and let them decide. Run helper code from "
    "a script file, not python -c or a heredoc. When no tool can do what the game needs, tell the user what is "
    "missing. hermretro owns LICENSE, .hermretro/ and game.json's id, gameVersion and rom. Do not create or change "
    "skills unless the user asks."
)
GAME_RULES = GB_STUDIO_FILES + " " + GAME_RULES_END
C_GAME_RULES = C_FILES + " " + GAME_RULES_END
KIND_RULES = {"gbdk": C_GAME_RULES, "gbstudio": GAME_RULES}
EITHER_RULES = C_FILES + " " + GB_STUDIO_FILES + " " + GAME_RULES_END


def new_game(planned: str | None, named_gb_studio: bool, first: bool) -> str:
    """How a new game is started and the rules it is made by: when the user's message names GB Studio, by whether
    they asked for it; else by the kind the brief they saw names; else in C on the first turn, and by what the plan
    says on a later one."""
    if named_gb_studio:
        return NAMED_GB_STUDIO + " " + EITHER_RULES
    if planned in KIND_STARTS:
        return KIND_STARTS[planned] + " " + KIND_RULES[planned]
    return NEW_IN_C + " " + C_GAME_RULES if first else PLANNED_KIND + " " + EITHER_RULES


BUILD_REPORT_GUIDANCE = (
    "At the end of a turn that changed or built the game (after building, your own playtest and presenting), "
    "call chromatic_build_report once (title, summary, changes with asset paths, tested/untested, notes, up to 4 "
    "suggestions; for a game with docs/game/TEST-PLAN.md also every open check's result on this ROM, as "
    "chromatic_playtest last replayed the checks you bound to recordings after the rebuild, and the difficulty "
    "from your own run; finishRun names the recording of your one run from power-on), then keep the "
    "written reply to one or two short sentences."
)

SHOW_ART_CONTEXT = (
    "To show the user a game's art (a sprite, background or cover), put the real file on its own line as "
    "MEDIA:<absolute path>, e.g. its assets/sprites/<name>.png: the Build page draws it in the game's colours, "
    "animates a sprite and opens it in its viewer (frames, palette, scenes, versions) on a click. Do not draw a "
    "preview or contact sheet to show existing art; make one only when the user asks for a picture that "
    "does not exist yet."
)

AGREE_A_LIST = (
    "Reply with your own plan for the game, made from the user's idea: a short list of what you will make (what it "
    "is made in, concept, controls, core loop, rooms or levels, characters, how to win and lose, art and colours, "
    "what is left out), deciding yourself whatever the idea leaves open and keeping any question for the discussion "
    "that follows, and end your turn. Discuss it with the user and change the list whenever they ask, and create "
    "nothing until they approve it."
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
    "chromatic_plan_review (stage brief) and end your turn. Create no project until they approve the brief on the "
    "Build page: project creation refuses before that."
)
PLAN_BOUND = (
    "Before authoring or building, check docs/game/GAME-BRIEF.md. If the brief is missing or still awaiting "
    "approval, use hermretro:game-planning to finish or revise it and wait for the user's explicit approval. "
    "Record that approval in the brief before starting the build. " + BUILD_THE_BRIEF + " Then " + DELIVER
)
STAGE_WORK = {
    "brief": "ask what is still open with chromatic_plan_ask, or show the brief",
    "style": "build one real screen of the game, capture it from the running game in three styles (a palette and "
    "tile treatment each) and pass the captures as options",
    "title": "build the title screen three ways with the approved art, capture each from the running game "
    "and pass the captures as options",
    "cover": "make three covers (160x144 PNG files, unlike the title screen) and pass them as options; set "
    "the one they approve with chromatic_game_info",
    "level": "build the first level with its final art and controls, playtest it, show it with "
    "chromatic_present_game (unfinished: the first level's review) and pass its tuning",
}
KIND_STAGE_WORK = {
    "gbstudio": {
        **STAGE_WORK,
        "art": "draw and import the real player, enemies, objects and tiles in the approved style; the page lists them",
        "levels": "render a layout of every other level with chromatic_graphics_preview_scene and pass them as "
        "options (none when the game has one level)",
    },
    "gbdk": {
        **STAGE_WORK,
        "art": "draw the real player, enemies, objects and tiles in the approved style as PNG files under "
        "assets/sprites/ and assets/backgrounds/, where the page lists them, and make them into C with "
        "chromatic_graphics_to_c",
        "levels": "capture every other level from the running game, or draw its map as a PNG, and pass them as "
        "options (none when the game has one level)",
    },
}


PLAN_PROJECT = "Create the project and write the approved brief, backlog and test plan into it first. "
PLAN_BUILD = (
    "The user has approved every review stage of this game. List what is left to build with "
    "chromatic_plan_progress and keep it current as you work. "
    + BUILD_THE_BRIEF.replace("Once the user approves the brief, build", "Build")
    + " Then "
    + DELIVER
)


def stage_guidance(approved: list[str], stage: str, kind: str) -> str:
    return (
        f"The user reviews this game in stages and has approved {', '.join(approved) or 'none'} "
        f"(hermretro:game-planning, Planning session). Now the {stage} review: {KIND_STAGE_WORK[kind][stage]}. "
        "Then call chromatic_plan_review and end your turn, with no build report. Only the user approves a stage, on the "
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
    "to the ending, fix anything broken, fill in the game card, present the game and end with the build report. "
    "Do not use hardware tools."
)

SYSTEM_PROMPT_SECTION = (
    "hermretro's chromatic_* tools make Game Boy Color games for the ModRetro Chromatic. "
    # Hermes lists the plugin's skills itself; after a compaction the summary no longer holds what they said.
    "Load the task's hermretro skill with skill_view, and again after a context compaction. "
    "Use one project per chat. "
    + NEW_GAME_KIND
    + " "
    + GAME_STEPS
    + " For an existing game, make the requested changes, then build, playtest, present and report. "
    "Nothing opens for the user after a build. After chromatic_build_report, reply in one or two short sentences. "
    + GAME_RULES_END
    + " Hardware tools stay off until the user enables them in Settings > Plugins > hermretro."
)
