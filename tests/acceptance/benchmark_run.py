"""A benchmark run's game written in C, on the real engine and with no model: the run's chat makes its game from the C
template in the run's folder, its broker selects that game for the chat and builds it, a new broker selects it again,
and the run's result names the game, its ROM and its kind, so the page offers it, plays it and keeps it as a C game.
In a home of its own, with a broker of its own: the suite's broker reads the user's hermretro home."""

import hashlib
import os
from pathlib import Path
from unittest import mock

from backend.benchmark import batches, driver, results
from backend.broker.client import ensure_broker
from backend.library import game_card
from backend.system import paths
from tests.acceptance.fixture import structured
from tests.support import home_isolation

CHAT = "bench-c-chat"
OWNER = {"profile": "s01-profile", "conversation_id": CHAT}
MODEL = {"provider": "acceptance", "model": "no-model"}
RECEIPT = {"status": "terminal", "outcome": "completed", "result": {"completed": True}}


def check(suite):
    with home_isolation() as isolated, mock.patch.dict(os.environ, {"HERMRETRO_DEPS_ROOT": str(paths.DEPS_ROOT)}):
        made = batches.create("b" * 16, {"name": None, "text": "Make a game."}, [MODEL], "high", 300)
        batch, folder = made["id"], made["runs"][0]["folder"]
        batches.write_run(batch, folder, batches.RUN, {"version": 1, "session": CHAT, "started": 0.0})
        batches.set_active(batch, CHAT, folder)
        game = batches.game_path(batch, folder)
        made_and_built(suite, isolated.runtime, game)
        selected_again(suite, isolated.runtime, game)
        batches.write_run(batch, folder, batches.RESULT, driver.result_of(batch, folder, 0.0, "finished", RECEIPT))
        batches.clear_active()
        kept_as_c(suite, batch, folder, game)


def shut_down(suite, client) -> None:
    client.request({"op": "shutdown", "force": True})
    client.close()
    suite.launches[-1].wait(30)


def made_and_built(suite, runtime: Path, game: Path) -> None:
    client = ensure_broker(runtime)
    suite.brokers.add(client.hello["pid"])
    created = client.call(OWNER, "project_create", {"name": "Bench Dot", "template": "c", "destinationPath": str(game)})
    built = structured(client.call(OWNER, "rom_build"))
    status = structured(client.call(OWNER, "session_status"))
    shut_down(suite, client)
    suite.check(
        "BK1",
        "A benchmark run's chat makes its game from the C template in the run's folder, and the broker selects that "
        "game for the chat by its gbdk.json and builds its one ROM",
        not (created.get("result") or {}).get("isError")
        and (game / "gbdk.json").is_file()
        and status.get("projectPath") == str(game / "gbdk.json")
        and built.get("success") is True
        and built.get("outputPath") == str(game / "build" / "game.gbc"),
        created=structured(created).get("error") or created.get("denied"),
        selected=status.get("projectPath"),
        built=built.get("error") or built.get("diagnostics"),
    )


def selected_again(suite, runtime: Path, game: Path) -> None:
    first = (game / "build" / "game.gbc").stat().st_mtime_ns
    client = ensure_broker(runtime)
    suite.brokers.add(client.hello["pid"])
    status = structured(client.call(OWNER, "session_status"))
    built = structured(client.call(OWNER, "rom_build"))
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
        "The run's result names its C game, its ROM and its kind; the page offers and plays it, and keeps it as a C "
        "game (kind gbdk, format 2)",
        result["kind"] == "gbdk"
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
