"""A benchmark batch from its start to its run's game, on the real engine and with no model: the batch as the page
starts it (the ``benchmark_run_start`` RPC, with Custom games on or off), driven by the real driver, with a stand-in
for Hermes's gateway that plays the run's chat: it reads the text the driver sent and makes the calls it names through
a broker of its own. With the switch on, GB Studio's creator is refused, the C template makes the game in the run's
folder, the broker selects and builds it, a new broker selects it again, and the run's result names it, its ROM and
its kind, so the page offers it, plays it and keeps it as a C game. With it off the chat hears the GB Studio rules, the C template is refused and GB Studio's creator makes the run's game. In a home of its own: the suite's
broker reads the user's hermretro home."""

import hashlib
import os
import threading
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

from backend.benchmark import results, rpcs
from backend.runs import batches, store
from backend.broker.client import ensure_broker
from backend.hermes.workflow import GAME_RULES, ON_ITS_OWN
from backend.catalog import game_card
from backend.system import paths
from tests.acceptance.fixture import structured, toolchain_home

PROMPT = "Make a game."
MODEL = {"provider": "acceptance", "model": "no-model"}
RECEIPT = {"status": "terminal", "outcome": "completed", "result": {"completed": True}}
C_CHAT, GB_STUDIO_CHAT = "bench-c-chat", "bench-gbs-chat"


class RunChat:
    """Hermes's gateway as the driver asks for it, whose one chat ``plays(text, game)`` before its turn ends."""

    def __init__(self, session: str, plays):
        self.session, self.plays = session, plays
        self.text, self.error = None, None

    def start(self, *, created, text, **_launch):
        created(self.session)
        self.text = text
        active = batches.active()
        try:
            self.plays(text, batches.game_path(active["batch"], active["sessions"][self.session]))
        except Exception as error:  # the driver logs what its thread raises: the stage raises it instead
            self.error = error
        return {"session": self.session, "admission": "admission"}

    def receipt(self, _session, _admission):
        return RECEIPT

    def cancel(self, _session, _admission):
        return RECEIPT

    def fallbacks(self):
        return []

    @staticmethod
    def provider(name):
        return name


def check(suite):
    with toolchain_home() as isolated:
        runtime = isolated.runtime

        def made_in_c(text, game):
            made_and_built(suite, runtime, text, game)
            selected_again(suite, runtime, game)

        batch, folder, _text = started(True, C_CHAT, made_in_c, "c" * 16)
        kept_as_c(suite, batch, folder, batches.game_path(batch, folder))
        seen = {}
        batch, folder, text = started(
            False, GB_STUDIO_CHAT, lambda _text, game: seen.update(made_in_gb_studio(suite, runtime, game)), "d" * 16
        )
        gb_studio_run(suite, batch, folder, text, seen)


def started(custom_games: bool, session: str, plays, request: str) -> tuple[str, str, str]:
    """A batch of one run, started as the page starts it with Custom games ``custom_games``."""
    gateway = RunChat(session, plays)
    ctx = SimpleNamespace(
        get_config=lambda key, default=None: {"flag_custom_games": custom_games}.get(key, default),
        profile_name="hermretro",
    )
    with (
        mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "benchmark"}),
        mock.patch.object(rpcs, "_Gateway", lambda: gateway),
        mock.patch.object(rpcs, "_announce", lambda _event: None),
    ):
        os.environ.pop("HERMRETRO_EVERY_PROFILE", None)
        asked = {"store": store.store_id(), "request": request, "prompt": {"name": None, "text": PROMPT}}
        answer = rpcs.rpc_benchmark_run_start(ctx)({**asked, "models": [MODEL], "effort": "high"})
        if not answer.get("ok"):
            raise RuntimeError(f"the benchmark did not start: {answer}")
        for thread in threading.enumerate():
            if thread.name == "hermretro-benchmark":
                thread.join(300)
    if gateway.error is not None:
        raise gateway.error
    return answer["batch"]["id"], answer["batch"]["runs"][0]["folder"], gateway.text


def shut_down(suite, client) -> None:
    client.request({"op": "shutdown", "force": True})
    client.close()
    suite.launches[-1].wait(30)


def owned(session: str) -> dict:
    return {"profile": "s01-profile", "conversation_id": session}


def refused(client, session: str, tool: str, arguments: dict) -> str | None:
    return (client.call(owned(session), tool, arguments).get("denied") or {}).get("code")


def made_and_built(suite, runtime: Path, text: str, game: Path) -> None:
    client = ensure_broker(runtime)
    suite.brokers.add(client.hello["pid"])
    other = refused(client, C_CHAT, "project_create_blank", {"name": "Bench Dot", "destinationPath": str(game)})
    named = 'chromatic_project_create, template "c"' in text
    template = "c" if named else "?"
    created = client.call(
        owned(C_CHAT), "project_create", {"name": "Bench Dot", "template": template, "destinationPath": str(game)}
    )
    built = structured(client.call(owned(C_CHAT), "rom_build"))
    status = structured(client.call(owned(C_CHAT), "session_status"))
    shut_down(suite, client)
    suite.check(
        "BK1",
        "Custom games on as the batch starts: its run's chat is told to make the game with chromatic_project_create, "
        "template c and the C skill, GB Studio's creator is refused, the C template makes its game in the run's "
        "folder, and the broker selects that game for the chat by its gbdk.json and builds its one ROM",
        named
        and "hermretro:c-game-development" in text
        and "chromatic_project_create_blank" not in text
        and other == "MADE_IN_C"
        and not (created.get("result") or {}).get("isError")
        and (game / "gbdk.json").is_file()
        and status.get("projectPath") == str(game / "gbdk.json")
        and built.get("success") is True
        and built.get("outputPath") == str(game / "build" / "game.gbc"),
        refused=other,
        created=structured(created).get("error") or created.get("denied"),
        selected=status.get("projectPath"),
        built=built.get("error") or built.get("diagnostics"),
    )


def selected_again(suite, runtime: Path, game: Path) -> None:
    first = (game / "build" / "game.gbc").stat().st_mtime_ns
    client = ensure_broker(runtime)
    suite.brokers.add(client.hello["pid"])
    status = structured(client.call(owned(C_CHAT), "session_status"))
    built = structured(client.call(owned(C_CHAT), "rom_build"))
    shut_down(suite, client)
    suite.check(
        "BK2",
        "After a broker restart the new broker selects the run's C game for its chat again and builds it",
        status.get("projectPath") == str(game / "gbdk.json")
        and built.get("success") is True
        and (game / "build" / "game.gbc").stat().st_mtime_ns >= first,
        selected=status.get("projectPath"),
        built=built.get("error") or built.get("diagnostics"),
    )


def kept_as_c(suite, batch: str, folder: str, game: Path) -> None:
    result = batches.read_run(batch, folder, batches.RESULT)
    run = results.view(batch)["runs"][0]
    rom = (game / "build" / "game.gbc").read_bytes()
    played = results.play(batch, folder)
    kept = results.keep(batch, folder)["game"]
    copy = next(root for root in paths.games_dir().iterdir() if not root.name.startswith("."))
    card = game_card.load(copy)
    suite.check(
        "BK3",
        "The batch recorded its kind; the run's result names its C game, its ROM and its kind; the page offers and "
        "plays it, and keeps it as a C game (kind gbdk, format 2)",
        batches.record(batch).get("kind") == "gbdk"
        and result["kind"] == "gbdk"
        and result["game"]["rom"] == str(game / "build" / "game.gbc")
        and run["result"]["kind"] == "gbdk"
        and run["game"]["playable"] is True
        and played["romSha256"] == hashlib.sha256(rom).hexdigest()
        and bool(kept)
        and (card.get("kind"), card.get("format")) == ("gbdk", 2)
        and (copy / "gbdk.json").is_file(),
        result=result.get("game"),
        kind=result.get("kind"),
        card={key: card.get(key) for key in ("kind", "format")},
    )


def made_in_gb_studio(suite, runtime: Path, game: Path) -> dict:
    client = ensure_broker(runtime)
    suite.brokers.add(client.hello["pid"])
    other = refused(
        client, GB_STUDIO_CHAT, "project_create", {"name": "Bench Bee", "template": "c", "destinationPath": str(game)}
    )
    created = client.call(
        owned(GB_STUDIO_CHAT), "project_create_blank", {"name": "Bench Bee", "destinationPath": str(game)}
    )
    status = structured(client.call(owned(GB_STUDIO_CHAT), "session_status"))
    shut_down(suite, client)
    return {"refused": other, "created": created, "selected": status.get("projectPath")}


def gb_studio_run(suite, batch: str, folder: str, text: str, seen: dict) -> None:
    game = batches.game_path(batch, folder)
    projects = sorted(game.glob("*.gbsproj"))
    result = batches.read_run(batch, folder, batches.RESULT)
    suite.check(
        "BK4",
        "Custom games off as the batch starts: its run's chat hears the GB Studio rules and nothing of C, "
        "the C template is refused, and GB Studio's creator makes the run's game, which the result names as GB Studio",
        text
        == PROMPT
        + "\n\n"
        + ON_ITS_OWN
        + " Create its project with chromatic_project_create or chromatic_project_create_blank. "
        + GAME_RULES
        and not any(word in text for word in ("gbdk", 'template "c"', "c-game-development", "graphics_to_c"))
        and seen.get("refused") == "CUSTOM_GAMES_OFF"
        and not (seen.get("created", {}).get("result") or {}).get("isError")
        and len(projects) == 1
        and not (game / "gbdk.json").exists()
        and seen.get("selected") == str(projects[0])
        and batches.record(batch).get("kind") == "gbstudio"
        and result["kind"] == "gbstudio",
        refused=seen.get("refused"),
        created=structured(seen.get("created") or {}).get("error") or (seen.get("created") or {}).get("denied"),
        selected=seen.get("selected"),
        kind=result.get("kind"),
    )
