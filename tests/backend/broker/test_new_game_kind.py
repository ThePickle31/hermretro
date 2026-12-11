"""A New Game conversation makes the kind of game its pending record names, through the broker: the build RPC's start
records ``gbdk`` while Custom games is on and ``gbstudio`` while it is off, a creator of the other kind is refused before
any worker starts, and the right one makes a game of that kind. Any other studio chat makes the kind its first turn
kept, in the same way. A game's own conversation selects, builds and edits its game of either kind whatever the switch
says."""

import json
import os
import threading
import unittest
from pathlib import Path
from unittest import mock

from backend import library
from backend.broker.broker import Denied
from backend.broker.lane import canonical_hash
from backend.hermes import host
from backend.library import rpcs as library_rpcs
from backend.library.project import game_kind
from backend.system import paths
from tests.backend.broker.bare import EngineStub, bare_broker
from tests.support import isolated_home, make_c_game, make_library_game, make_project, registered_hook

PINNED = json.loads(paths.PINNED_TOOLS.read_text())["tools"]
READ_ONLY = frozenset(t["name"] for t in PINNED if t.get("annotations", {}).get("readOnlyHint"))
CREATORS = {
    "gbdk": (("project_create", {"name": "Lily", "template": "c"}),),
    "gbstudio": (
        ("project_create", {"name": "Lily", "template": "starter"}),
        ("project_create_blank", {"name": "Lily"}),
    ),
}
OTHER = {"gbdk": "gbstudio", "gbstudio": "gbdk"}
SWITCH = {"gbdk": True, "gbstudio": False}
REFUSAL = {
    "gbdk": ("MADE_IN_C", "fix the C rather than start a GB Studio project"),
    "gbstudio": ("CUSTOM_GAMES_OFF", "Custom games is off for this game, so it is made in GB Studio"),
}
EDITS = {"gbdk": ("graphics_to_c", {"sourcePath": "assets/title.png"}), "gbstudio": ("settings_update", {})}


class Maker(EngineStub):
    """A worker whose creators make the project they were asked for, of the kind its template is."""

    pid, ready_seconds = 0, 0.0

    def call_tool(self, tool, arguments, timeout=None):
        if tool == "project_select":
            self.root = Path(arguments["projectPath"]).parent
        if tool not in ("project_create", "project_create_blank"):
            return super().call_tool(tool, arguments, timeout)
        self.calls.append((tool, arguments))
        where = Path(arguments["destinationPath"])
        self.root = (make_c_game if arguments.get("template") == "c" else make_project)(where.parent, where.name)
        return {"content": [], "structuredContent": {"success": True, "projectRoot": str(self.root)}}

    def list_tools(self):
        return [], []

    def alive(self):
        return not self.closed


class BrokerCase(unittest.TestCase):
    """A broker whose workers make the project a creator asks for, with Custom games off in the environment."""

    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": ""}))
        self.broker = bare_broker(
            games=host._registry(),
            tools={t["name"] for t in PINNED},
            read_only=READ_ONLY,
            hardware_lock=threading.Lock(),
            prepare_lock=threading.Lock(),
            pinned_hash=canonical_hash([]),
            writer_handoff_idle=60.0,
        )
        self.broker.owner_of = lambda request: (host._profile_identity(), request["conversation"])
        self.engines = []
        self.broker.new_engine = self.new_engine
        self.settings = {}
        self.ctx = mock.Mock(get_config=lambda key, default=None: self.settings.get(key, default))
        self.chats = 0

    def new_engine(self, _name, workspace=None):
        self.engines.append(Maker(self.home.base))
        return self.engines[-1]

    def call(self, chat, tool, arguments=None):
        return self.broker.call({"conversation": chat, "tool": tool, "arguments": arguments or {}})

    def worker_calls(self) -> int:
        return sum(len(engine.calls) for engine in self.engines)


class NewGameKind(BrokerCase):
    def start(self, on: bool) -> str:
        self.chats += 1
        chat = f"new-game-{self.chats}"
        self.settings["flag_custom_games"] = on
        self.assertTrue(library_rpcs.rpc_build(self.ctx)({"action": "start", "stored": chat})["ok"])
        return chat

    def binding(self, chat):
        return host._registry().binding_for(host._profile_identity(), [chat])

    def create(self, chat, creator):
        tool, arguments = creator
        folder = paths.games_dir(create=True) / f"{chat}-{tool}-{arguments.get('template', 'blank')}"
        return self.call(chat, tool, {**arguments, "destinationPath": str(folder), "select": True})

    def plain(self, on: bool) -> str:
        """A studio chat that did not start from New Game, after its first turn with Custom games ``on`` or off."""
        self.chats += 1
        chat = f"plain-{self.chats}"
        self.settings["flag_custom_games"] = on
        registered_hook("pre_llm_call", self.ctx)(session_id=chat, is_first_turn=True)
        return chat

    def refused(self, chat, creator, made_in, bound="pending"):
        calls = self.worker_calls()
        with self.assertRaises(Denied) as denied:
            self.create(chat, creator)
        code, words = REFUSAL[made_in]
        self.assertEqual(denied.exception.code, code)
        self.assertIn(words, str(denied.exception))
        self.assertIn("Nothing was changed.", str(denied.exception))
        self.assertEqual(self.worker_calls(), calls, "no worker ran it")
        self.assertEqual(self.binding(chat)[0], bound)

    def made(self, chat, creator, made_in):
        self.assertTrue(self.create(chat, creator)["ok"])
        kind, entry = self.binding(chat)
        self.assertEqual(kind, "game")
        self.assertEqual(game_kind(Path(entry["projectRoot"])), made_in)
        self.assertTrue(self.call(chat, "rom_build")["ok"], "and builds it")

    def test_the_start_records_the_kind_the_switch_says(self):
        for made_in, on in SWITCH.items():
            kind, record = self.binding(self.start(on))
            self.assertEqual((kind, record["kind"]), ("pending", made_in))
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "custom_games"}))
        self.assertEqual(self.binding(self.start(False))[1]["kind"], "gbdk", "the environment turns it on too")

    def test_a_creator_of_the_other_kind_is_refused_before_any_worker(self):
        for made_in, on in SWITCH.items():
            for creator in CREATORS[OTHER[made_in]]:
                with self.subTest(made_in=made_in, creator=creator):
                    self.refused(self.start(on), creator, made_in)

    def test_a_creator_of_its_kind_makes_a_game_of_that_kind(self):
        for made_in, on in SWITCH.items():
            for creator in CREATORS[made_in]:
                with self.subTest(made_in=made_in, creator=creator):
                    self.made(self.start(on), creator, made_in)

    def test_the_switch_flipped_after_the_start_changes_nothing_for_that_conversation(self):
        for made_in, on in SWITCH.items():
            with self.subTest(made_in=made_in):
                chat = self.start(on)
                self.settings["flag_custom_games"] = not on
                with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "" if on else "custom_games"}):
                    self.assertEqual(self.binding(chat)[1]["kind"], made_in)
                    self.refused(chat, CREATORS[OTHER[made_in]][0], made_in)
                    self.made(chat, CREATORS[made_in][0], made_in)

    def test_a_pending_record_from_before_kinds_makes_a_gb_studio_game(self):
        registry = host._registry()
        registry.build_start("older", host._profile_identity())
        with registry._locked():
            data = registry.load()
            del data["pending"]["older"]["kind"]
            registry._save(data)
        self.assertNotIn("kind", self.binding("older")[1])
        self.refused("older", CREATORS["gbdk"][0], "gbstudio")
        self.made("older", CREATORS["gbstudio"][1], "gbstudio")

    def test_a_plain_chat_is_refused_a_creator_of_the_other_kind_than_its_first_turn_kept(self):
        for made_in, on in SWITCH.items():
            for creator in CREATORS[OTHER[made_in]]:
                with self.subTest(made_in=made_in, creator=creator):
                    self.refused(self.plain(on), creator, made_in, bound=None)

    def test_a_plain_chat_makes_a_game_of_the_kind_its_first_turn_kept(self):
        for made_in, on in SWITCH.items():
            for creator in CREATORS[made_in]:
                with self.subTest(made_in=made_in, creator=creator):
                    self.made(self.plain(on), creator, made_in)

    def test_the_switch_flipped_after_a_plain_chats_first_turn_changes_nothing_for_it(self):
        for made_in, on in SWITCH.items():
            with self.subTest(made_in=made_in):
                chat = self.plain(on)
                self.settings["flag_custom_games"] = not on
                with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "" if on else "custom_games"}):
                    registered_hook("pre_llm_call", self.ctx)(session_id=chat)
                    self.refused(chat, CREATORS[OTHER[made_in]][0], made_in, bound=None)
                    self.made(chat, CREATORS[made_in][0], made_in)

    def test_a_chat_no_turn_kept_a_kind_for_creates_either_kind(self):
        for flags in ("", "custom_games"):
            with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": flags}):
                for made_in, creators in CREATORS.items():
                    for creator in creators:
                        with self.subTest(flags=flags, creator=creator):
                            self.chats += 1
                            self.made(f"plain-{self.chats}", creator, made_in)

    def test_opening_a_project_is_refused_with_its_own_kinds_creator(self):
        loose = make_project(self.home.base / "elsewhere", "Loose")
        for made_in, on in SWITCH.items():
            with self.assertRaises(Denied) as denied:
                self.call(self.start(on), "project_select", {"projectPath": str(loose)})
            self.assertEqual(denied.exception.code, "NEW_GAME_ONLY")
            self.assertIn(f"project with {library.NEW_PROJECT[made_in]}.", str(denied.exception))

    def test_a_games_own_conversation_selects_builds_and_edits_it_whatever_the_switch(self):
        games = {
            "gbdk": make_library_game(self.home, "Dot Run", c=True, chat="c-chat"),
            "gbstudio": make_library_game(self.home, "Bee Run", chat="gbs-chat"),
        }
        chats = {"gbdk": "c-chat", "gbstudio": "gbs-chat"}
        for flags in ("", "custom_games"):
            with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": flags}):
                for kind, (_id, root) in games.items():
                    with self.subTest(flags=flags, kind=kind):
                        project = library.game_project_file(root)
                        self.assertTrue(self.call(chats[kind], "project_select", {"projectPath": str(project)})["ok"])
                        self.assertTrue(self.call(chats[kind], "rom_build")["ok"])
                        self.assertTrue(self.call(chats[kind], *EDITS[kind])["ok"])


if __name__ == "__main__":
    unittest.main()
