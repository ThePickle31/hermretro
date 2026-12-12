"""A new game from the New Game page to a game of the kind Custom games gave it, on the real engine through the broker
and with no model: the New Game conversation as the page starts it (the ``build`` RPC's ``start``, with the switch on
or off), the context its first turn hears, and the calls that context names, made by this script. With the switch on
the game is created from the C template, built and presented, and GB Studio's creator is refused; with it off GB
Studio's creator makes a GB Studio game, exactly as before, and the C template is refused."""

import os
import re
from pathlib import Path
from unittest import mock

from backend import catalog
from backend.hermes import host, workflow
from backend.catalog.project import game_kind
from backend.system import paths
from tests.acceptance.studio import Stopped, ToolFailure, step, studio_chat
from tests.support import encode_png

C_CHAT = {"conversation_id": "new-c-game", "session_id": "new-c-game", "task_id": "new-c-task"}
GB_STUDIO_CHAT = {"conversation_id": "new-gbs-game", "session_id": "new-gbs-game", "task_id": "new-gbs-task"}
IDEA = "A frog who hops between lily pads to catch flies before sunset."
CREATORS = re.compile(r"Create exactly one new project \(([^)]*)\)", re.I)
SKILL = re.compile(r"hermretro:[\w-]+")
CARD = {
    "title": "Lily Run",
    "tagline": "Hop the pads before the sun goes down.",
    "description": "A frog hops between lily pads to catch flies, made to carry a new game from its idea to the player.",
    "genres": ["Arcade"],
}


def check(suite):
    in_chat(suite, C_CHAT, lambda studio: build_and_present(suite, studio, make_in_c(suite, studio)))
    in_chat(suite, GB_STUDIO_CHAT, lambda studio: make_in_gb_studio(suite, studio))


def in_chat(suite, chat: dict, script) -> None:
    with studio_chat(suite, chat) as studio:
        try:
            script(studio)
        except Stopped:
            pass
        finally:
            studio.call("chromatic_emulator_close")


def first_turn(studio, name: str, custom_games: bool) -> str:
    """The New Game conversation as the page starts it with Custom games ``custom_games``, and the context of the turn
    that carries the user's idea."""
    studio.ctx.settings["flag_custom_games"] = custom_games
    with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": ""}):
        started = studio.ctx.rpcs["build"]({"action": "start", "stored": studio.chat["session_id"], "name": name})
    if not started.get("ok"):
        raise ToolFailure("build", started.get("code"), started.get("error"))
    return turn(studio, IDEA, first=True)


def turn(studio, message: str, first: bool = False) -> str:
    hook = studio.ctx.hooks["pre_llm_call"]
    answer = hook(session_id=studio.chat["session_id"], is_first_turn=first, user_message=message) or {}
    return answer.get("context", "")


def creators(context: str) -> str:
    found = CREATORS.search(context)
    return found.group(1) if found else ""


def refusal(studio, tool: str, arguments: dict) -> str | None:
    """The code the broker refused a creator with, or None when it ran."""
    try:
        studio.engine(tool, arguments)
    except ToolFailure as failure:
        return failure.detail["code"]
    return None


def skill_exists(skill: str) -> bool:
    return (paths.PLUGIN_ROOT / "skills" / skill.split(":", 1)[1] / "SKILL.md").is_file()


@step(
    "NK1",
    "Custom games on: the first turn names chromatic_project_create with template c and the C skill; GB Studio's "
    "creator is refused, and the C template makes a game written in C, bound to the conversation, whose next turn "
    "hears the rules for C",
)
def make_in_c(check, studio):
    context = first_turn(studio, "Lily Run", True)
    named = creators(context)
    skills = SKILL.findall(workflow.SYSTEM_PROMPT_SECTION + " " + context)
    refused = refusal(studio, "chromatic_project_create_blank", {"name": "Lily Run", "select": True})
    template = "c" if named == 'chromatic_project_create, template "c"' else "?"
    made = studio.engine("chromatic_project_create", {"name": "Lily Run", "template": template})
    root = made.get("projectRoot")
    entry = host.registry().get(catalog.game_id(root)) if root else None
    later = turn(studio, "Approved, build it.")
    check(
        template == "c"
        and skills == ["hermretro:game-planning", "hermretro:c-game-development"]
        and all(skill_exists(skill) for skill in skills)
        and "GB Studio" not in context
        and "chromatic_project_create_blank" not in context
        and refused == "MADE_IN_C"
        and not made.get("isError")
        and bool(root)
        and game_kind(Path(root)) == "gbdk"
        and (entry or {}).get("chat", {}).get("conversationId") == C_CHAT["conversation_id"]
        and "This game is written in C" in later
        and "Write src/ and gbdk.json directly" in later
        and "chromatic_rom_build" in later,
        named=named,
        skills=skills,
        refused=refused,
        made=made.get("error") or root,
    )
    if not root:
        raise Stopped("NK1")
    return root


@step(
    "NK2",
    "Custom games on: the C game is built with chromatic_rom_build, its card filled in and shown with "
    "chromatic_present_game",
)
def build_and_present(check, studio, root):
    built = studio.engine("chromatic_rom_build")
    (Path(root) / "art").mkdir(exist_ok=True)
    (Path(root) / "art" / "cover.png").write_bytes(encode_png(160, 144, cover))
    card = studio.call("chromatic_game_info", {**CARD, "cover": "art/cover.png"})
    shown = studio.call("chromatic_present_game", {"note": "Hop with A."})
    entry = host.registry().get(catalog.game_id(root)) or {}
    check(
        built.get("success") is True
        and built.get("outputPath") == str(Path(root) / "build" / "game.gbc")
        and card.get("ok") is True
        and shown.get("ok") is True
        and (entry.get("presented") or {}).get("note") == "Hop with A.",
        built=built.get("error") or built.get("diagnostics"),
        card=card.get("problems") or card.get("missing") or card.get("error"),
        shown=shown.get("error") or shown.get("nextStep") or shown.get("studio"),
    )


@step(
    "NK3",
    "Custom games off: the first turn names GB Studio's creators as before and nothing of C; the C template is "
    "refused, and chromatic_project_create_blank makes a GB Studio game whose next turn hears the rules for GB Studio",
)
def make_in_gb_studio(check, studio):
    context = first_turn(studio, "Bee Garden", False)
    named = creators(context)
    refused = refusal(studio, "chromatic_project_create", {"name": "Bee Garden", "template": "c"})
    tool = "chromatic_project_create_blank" if "chromatic_project_create_blank" in named else "?"
    made = studio.engine(tool, {"name": "Bee Garden", "select": True})
    root = made.get("projectRoot")
    later = turn(studio, "Approved, build it.")
    check(
        named == "chromatic_project_create or chromatic_project_create_blank"
        and not any(word in context for word in ("gbdk", 'template "c"', "c-game-development", "graphics_to_c"))
        and refused == "CUSTOM_GAMES_OFF"
        and not made.get("isError")
        and bool(root)
        and game_kind(Path(root)) == "gbstudio"
        and "Read and change the game's .gbsres and .gbsproj files only through the chromatic_* tools" in later
        and "gbdk.json" not in later,
        named=named,
        refused=refused,
        made=made.get("error") or root,
    )


def cover(x, y):
    return [(30, 70, 40, 255), (240, 200, 80, 255), (90, 160, 220, 255)][(x // 16 + y // 16) % 3]
