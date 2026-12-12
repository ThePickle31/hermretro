"""The broker takes a game written in C: its gbdk.json is its project file for selection, restore, the writer lease
and the forced ROM path; its build asks for no browser copy, and the digest it reports reaches the build record."""

import json
import os
import unittest
from pathlib import Path
from unittest import mock

from backend.broker.broker import Denied, Lane, game_rom_arguments
from backend.broker.lane import canonical_descriptor, canonical_hash
from backend.hermes import host
from backend.catalog import BUILD_SOURCES, file_sha256, freshness, release
from backend.catalog.install import install_build
from backend.system import paths
from tests.backend.broker.bare import EngineStub, bare_broker
from tests.support import isolated_home, make_c_game, make_library_game, make_rom

PINNED = json.loads(paths.PINNED_TOOLS.read_text())["tools"]
READ_ONLY = frozenset(t["name"] for t in PINNED if t.get("annotations", {}).get("readOnlyHint"))
CHAT = "c-chat"


class CEngine(EngineStub):
    """A worker whose ``rom_build`` of a C game writes its ROM and reports the digest of what it compiled."""

    pid, ready_seconds = 0, 0.0

    def __init__(self, root):
        super().__init__(root)
        self.reported = None

    def call_tool(self, tool, arguments, timeout=None):
        if tool == "project_select":
            self.root = Path(arguments["projectPath"]).parent
        if tool != "rom_build":
            return super().call_tool(tool, arguments, timeout)
        self.calls.append((tool, arguments))
        rom = self.root / "build" / "game.gbc"
        rom.write_bytes(make_rom(fill=len(self.calls)))
        self.reported = freshness.source_digest(self.root)
        structured = {"success": True, "builder": "gbdk", "outputPath": str(rom), "rom": {"sha256": file_sha256(rom)}}
        return {"content": [], "structuredContent": structured, "_meta": {BUILD_SOURCES: self.reported, "other": 1}}

    def list_tools(self):
        return [], []

    def alive(self):
        return not self.closed


class CGameBroker(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.engines = []
        self.broker = bare_broker(
            games=host.registry(),
            tools={t["name"] for t in PINNED},
            read_only=READ_ONLY,
            pinned_hash=canonical_hash([]),
            writer_handoff_idle=60.0,
        )
        self.broker.owner_of = lambda request: (host.profile_identity(), request["conversation"])
        self.broker.lanes.new_engine = self.new_engine
        self.id, self.root = make_library_game(self.home, "Dot Run", c=True, chat=CHAT)
        self.real = os.path.realpath(self.root)
        self.descriptor = str(Path(self.real) / "gbdk.json")

    def new_engine(self, _name, workspace=None):
        self.engines.append(CEngine(self.home.base))
        return self.engines[-1]

    def call(self, tool, arguments=None, conversation=CHAT, **policy):
        request = {"conversation": conversation, "tool": tool, "arguments": arguments or {}, "policy": policy}
        return self.broker.call(request)

    def lane(self, conversation=CHAT) -> Lane:
        return self.broker.lanes.by_owner[(host.profile_identity(), conversation)]

    def test_a_c_game_is_selected_for_its_chat_and_built_to_its_rom(self):
        answer = self.call("rom_build")
        self.assertTrue(answer["ok"], answer)
        engine = self.engines[-1]
        self.assertEqual(
            engine.calls,
            [("project_select", {"projectPath": self.descriptor}), ("rom_build", {"outputPath": "build/game.gbc"})],
        )
        lane = self.lane()
        self.assertEqual((lane.selected_root, lane.selected_project_path), (self.real, self.descriptor))
        self.assertIn("Dot Run", answer["notice"])
        self.assertEqual(self.broker.lanes.writer_leases[self.real], lane.owner, "the writer lease is the chat's")

    def test_the_writer_lease_keeps_another_chat_out_while_it_writes(self):
        self.call("rom_build")
        other = Lane((host.profile_identity(), "other-chat"))
        other.selected_root = self.real
        self.lane().inflight_writes = 1
        with self.assertRaises(Denied) as refused:
            self.broker.lanes.acquire_writer(other)
        self.assertEqual(refused.exception.code, "PROJECT_WRITER_BUSY")

    def test_the_digest_it_reported_reaches_the_build_record_and_leaves_the_result(self):
        answer = self.call("rom_build", live_player=True)
        engine = self.engines[-1]
        self.assertEqual(answer["result"]["_meta"], {"other": 1})
        last = host.registry().get(self.id)["lastBuild"]
        self.assertEqual(last["sources"], engine.reported)
        self.assertEqual(last["sha256"], file_sha256(self.root / "build" / "game.gbc"))
        self.assertNotIn("directPlayer", last)
        self.assertNotIn("player", answer, "a C game gets no browser copy")
        self.assertNotIn("web_preview", [tool for tool, _ in engine.calls])

    def test_a_result_that_only_carries_the_digest_loses_its_meta(self):
        engine_call = CEngine.call_tool

        def only_digest(engine, tool, arguments, timeout=None):
            result = engine_call(engine, tool, arguments, timeout)
            if tool == "rom_build":
                del result["_meta"]["other"]
            return result

        self.enterContext(mock.patch.object(CEngine, "call_tool", only_digest))
        self.assertNotIn("_meta", self.call("rom_build")["result"])

    def test_a_c_game_is_selected_again_after_its_worker_restarts(self):
        self.call("rom_build")
        self.engines[-1].closed = True
        answer = self.call("rom_build")
        self.assertEqual(len(self.engines), 2)
        self.assertEqual(self.engines[-1].calls[0], ("project_select", {"projectPath": self.descriptor}))
        self.assertIn("project selection was restored", answer["notice"])
        self.assertEqual(self.lane().selected_project_path, self.descriptor)

    def test_its_gbdk_json_beside_a_gbsproj_is_not_restored(self):
        self.call("rom_build")
        (self.root / "dot-run.gbsproj").write_text("{}")
        self.engines[-1].closed = True
        with self.assertRaises(Denied) as refused:
            self.call("rom_build")
        self.assertEqual(refused.exception.code, "PROJECT_RESELECT_REQUIRED")
        self.assertIsNone(canonical_descriptor(self.real, self.descriptor))
        self.assertEqual(
            canonical_descriptor(self.real, str(self.root / "dot-run.gbsproj")),
            str(Path(self.real) / "dot-run.gbsproj"),
        )

    def test_naming_gbdk_json_beside_a_gbsproj_is_refused(self):
        lane = Lane((host.profile_identity(), "plain"))
        loose = make_c_game(self.home.base / "loose")
        lane.selected_root = None
        self.assertEqual(
            self.broker.selection.resolve_explicit_descriptor(lane, {"projectPath": str(loose)}),
            str(loose / "gbdk.json"),
        )
        self.assertEqual(
            self.broker.selection.resolve_explicit_descriptor(lane, {"projectPath": str(loose / "gbdk.json")}),
            str(loose / "gbdk.json"),
        )
        (loose / "dot-run.gbsproj").write_text("{}")
        with self.assertRaises(Denied) as refused:
            self.broker.selection.resolve_explicit_descriptor(lane, {"projectPath": str(loose / "gbdk.json")})
        self.assertEqual(refused.exception.code, "PROJECT_RESELECT_REQUIRED")
        self.assertIn("gbdk.json", str(refused.exception))
        self.assertEqual(
            self.broker.selection.resolve_explicit_descriptor(lane, {"projectPath": str(loose)}),
            str(loose / "dot-run.gbsproj"),
        )

    def test_a_new_project_is_kept_out_of_a_c_games_folder(self):
        loose = make_c_game(self.home.base / "loose")  # one another chat is making: not in the library yet
        for target in (loose / "inner", self.root / "inner"):
            with self.subTest(target=target):
                lane = Lane((host.profile_identity(), "plain"))
                with self.assertRaises(Denied) as refused:
                    self.broker.selection.guard_selection(
                        lane.owner, lane, "project_create", {"name": "X", "destinationPath": str(target)}
                    )
                self.assertEqual(refused.exception.code, "INSIDE_ANOTHER_GAME")

    def test_a_c_games_test_build_needs_an_install_with_its_source(self):
        with self.assertRaises(Denied) as refused:
            self.broker.installed.test_build({"root": self.real})
        self.assertEqual(refused.exception.code, "NOT_INSTALLED_WITH_SOURCE")

    def test_a_test_build_of_a_c_game_records_the_digest_it_reported(self):
        rom = {"path": "build/game.gbc", "sha256": file_sha256(self.root / "build" / "game.gbc")}
        release.record_install(self.root, source={"canonical": "x"}, commit="c" * 40, mode="game+source", rom=rom)
        install_build.allow(self.root)
        built = self.broker.installed.test_build({"root": self.real})
        self.assertTrue(built["ok"], built)
        last = host.registry().get(self.id)["lastBuild"]
        self.assertEqual(last["sources"], self.engines[-1].reported)
        self.assertEqual(self.engines[-1].calls[0], ("project_select", {"projectPath": self.descriptor}))


class CGameRomPath(unittest.TestCase):
    def setUp(self):
        self.root = make_c_game(isolated_home(self).base)

    def test_a_c_game_builds_only_its_rom_from_its_gbdk_json(self):
        self.assertEqual(game_rom_arguments(str(self.root), {}), {"outputPath": "build/game.gbc"})
        for asked in ("gbdk.json", str(self.root / "gbdk.json")):
            self.assertEqual(game_rom_arguments(str(self.root), {"projectPath": asked})["projectPath"], asked)
        for key, asked in (
            ("outputPath", "build/other.gbc"),
            ("outputPath", "build/game.gb"),
            ("projectPath", "src/main.c"),
            ("projectPath", "other/gbdk.json"),
        ):
            with self.subTest(asked=asked), self.assertRaises(Denied) as refused:
                game_rom_arguments(str(self.root), {key: asked})
            self.assertEqual(refused.exception.code, "ROM_PATH")

    def test_gbdk_json_beside_a_gbsproj_is_not_the_games_project_file(self):
        (self.root / "dot-run.gbsproj").write_text("{}")
        with self.assertRaises(Denied):
            game_rom_arguments(str(self.root), {"projectPath": "gbdk.json"})

    def test_a_source_path_experiment_is_never_the_games_rom(self):
        probe = {"sourcePath": "scratch/probe.c"}
        self.assertEqual(game_rom_arguments(str(self.root), probe), probe)
        with self.assertRaises(Denied) as refused:
            game_rom_arguments(str(self.root), {**probe, "outputPath": "build/game.gbc"})
        self.assertIn("another outputPath", str(refused.exception))


if __name__ == "__main__":
    unittest.main()
