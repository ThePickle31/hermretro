"""A new game from the New Game page to a game of its kind, on the real engine through the broker and with no model:
the New Game conversation as the page starts it, the context its first turn hears, and the calls that context names,
made by this script. An idea in plain words is created from the C template, built and presented; an idea that asks
for GB Studio is created with GB Studio's creator and becomes a GB Studio game."""

import importlib
import re
from pathlib import Path

from backend import library
from backend.hermes import host
from backend.library.project import game_kind
from backend.system import paths
from tests.acceptance.studio import Stopped, step, studio_chat
from tests.support import encode_png

C_CHAT = {"conversation_id": "new-c-game", "session_id": "new-c-game", "task_id": "new-c-task"}
GB_STUDIO_CHAT = {"conversation_id": "new-gbs-game", "session_id": "new-gbs-game", "task_id": "new-gbs-task"}
C_IDEA = "A frog who hops between lily pads to catch flies before sunset."
GB_STUDIO_IDEA = "Make it in GB Studio: a bee who visits every flower in a garden."
STARTS = re.compile(r"[Mm]ake it in (C|GB Studio): (chromatic_project_create\w*)(?: with template \"(\w+)\")?")
SKILL = re.compile(r"then (hermretro:[\w-]+)")
CARD = {
    "title": "Lily Run",
    "tagline": "Hop the pads before the sun goes down.",
    "description": "A frog hops between lily pads to catch flies, made to carry a new game from its idea to the player.",
    "genres": ["Arcade"],
}


def check(suite):
    in_chat(suite, C_CHAT, lambda studio: build_and_present(suite, studio, make_in_c(suite, studio, C_IDEA)))
    in_chat(suite, GB_STUDIO_CHAT, lambda studio: make_in_gb_studio(suite, studio, GB_STUDIO_IDEA))


def in_chat(suite, chat: dict, script) -> None:
    with studio_chat(suite, chat) as studio:
        try:
            script(studio)
        except Stopped:
            pass
        finally:
            studio.call("chromatic_emulator_close")


def first_turn(studio, idea: str, name: str) -> str:
    """The New Game conversation as the page starts it (the ``build`` RPC's ``start``), and the context of the turn
    that carries the user's idea."""
    own = importlib.import_module(f"{studio.plugin.__name__}.backend.hermes.host")
    own._registry().build_start(studio.chat["session_id"], own._profile_identity(), name, False)
    return turn(studio, idea, first=True)


def turn(studio, message: str, first: bool = False) -> str:
    hook = studio.ctx.hooks["pre_llm_call"]
    answer = hook(session_id=studio.chat["session_id"], is_first_turn=first, user_message=message) or {}
    return answer.get("context", "")


def named(context: str, kind: str) -> tuple[str | None, str | None, str | None]:
    """The creator, its template and the skill the context names for ``kind`` (C or GB Studio)."""
    for found in STARTS.finditer(context):
        if found.group(1) == kind:
            skill = SKILL.search(context, found.end())
            return found.group(2), found.group(3), skill.group(1) if skill else None
    return None, None, None


def skill_exists(skill: str | None) -> bool:
    return bool(skill) and (paths.PLUGIN_ROOT / "skills" / skill.split(":", 1)[1] / "SKILL.md").is_file()


@step(
    "NK1",
    "New game in C: a plain idea's first turn names chromatic_project_create with template c and the C skill; those "
    "calls make a game written in C, bound to the conversation, whose next turn hears the rules for C",
)
def make_in_c(check, studio, idea):
    context = first_turn(studio, idea, "Lily Run")
    creator, template, skill = named(context, "C")
    made = studio.engine(creator or "chromatic_project_create", {"name": "Lily Run", "template": template or "?"})
    root = made.get("projectRoot")
    entry = host._registry().get(library.game_id(root)) if root else None
    later = turn(studio, "Approved, build it.")
    check(
        (creator, template) == ("chromatic_project_create", "c")
        and skill == "hermretro:c-game-development"
        and skill_exists(skill)
        and "chromatic_project_create_blank" not in context
        and not made.get("isError")
        and bool(root)
        and game_kind(Path(root)) == "gbdk"
        and (entry or {}).get("chat", {}).get("conversationId") == C_CHAT["conversation_id"]
        and "In a game written in C, write its source under src/ yourself" in later
        and "chromatic_rom_build" in later,
        creator=creator,
        template=template,
        skill=skill,
        made=made.get("error") or root,
    )
    if not root:
        raise Stopped("NK1")
    return root


@step(
    "NK2",
    "New game in C: built with chromatic_rom_build, its card filled in and shown with chromatic_present_game",
)
def build_and_present(check, studio, root):
    built = studio.engine("chromatic_rom_build")
    (Path(root) / "art").mkdir(exist_ok=True)
    (Path(root) / "art" / "cover.png").write_bytes(encode_png(160, 144, cover))
    card = studio.call("chromatic_game_info", {**CARD, "cover": "art/cover.png"})
    shown = studio.call("chromatic_present_game", {"note": "Hop with A."})
    entry = host._registry().get(library.game_id(root)) or {}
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
    "New game in GB Studio: an idea that asks for GB Studio hears GB Studio's creator and skill; that call makes a GB "
    "Studio game, whose next turn hears the rules for GB Studio",
)
def make_in_gb_studio(check, studio, idea):
    context = first_turn(studio, idea, "Bee Garden")
    creator, template, skill = named(context, "GB Studio")
    made = studio.engine(creator or "chromatic_project_create_blank", {"name": "Bee Garden", "select": True})
    root = made.get("projectRoot")
    later = turn(studio, "Approved, build it.")
    check(
        creator == "chromatic_project_create_blank"
        and template is None
        and skill == "hermretro:game-development"
        and skill_exists(skill)
        and "If the user asks for GB Studio" in context
        and not made.get("isError")
        and bool(root)
        and game_kind(Path(root)) == "gbstudio"
        and "In a GB Studio game, read and change its .gbsres and .gbsproj files" in later
        and "gbdk.json" not in later,
        creator=creator,
        template=template,
        skill=skill,
        made=made.get("error") or root,
    )


def cover(x, y):
    return [(30, 70, 40, 255), (240, 200, 80, 255), (90, 160, 220, 255)][(x // 16 + y // 16) % 3]
