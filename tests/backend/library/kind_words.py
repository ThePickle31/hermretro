"""The words that belong to one kind of game only: a hint for a game of the other kind must not hold them."""

GB_STUDIO_ONLY = (
    ".gbsproj",
    ".gbsres",
    "project/",
    "GB Studio",
    "chromatic_project_create_blank",
    'template "starter"',
    "chromatic_asset_import",
    "chromatic_scene_",
    "chromatic_actor_",
    "chromatic_script_",
    "chromatic_graphics_preview_scene",
    "chromatic_web_",
    "chromatic_emulator_debug",
    "hermretro:game-development",
)
C_ONLY = (
    "gbdk.json",
    "src/",
    "written in C",
    'template "c"',
    "chromatic_graphics_to_c",
    "symbol",
    "hermretro:c-game-development",
)
FOREIGN = {"gbdk": GB_STUDIO_ONLY, "gbstudio": C_ONLY}


def foreign(kind: str, text: str) -> list[str]:
    """The words in ``text`` that belong to the other kind than ``kind`` (``gbdk`` or ``gbstudio``)."""
    return [word for word in FOREIGN[kind] if word in text]
