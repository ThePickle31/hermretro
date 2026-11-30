"""The broker pairs a build's ROM with the game's sources as they were before it started, and with nothing when a
file changed while it ran (backend/library/pipeline.py holds present and report to that record).

Run alone: python -m unittest tests.backend.broker.test_build_sources
"""

import os
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.broker.broker import Lane  # noqa: E402 - the repository root goes on sys.path first
from backend.library import DIRECT_PLAYER_RECEIPT, games  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.broker.bare import EngineStub, bare_broker  # noqa: E402 - the repository root goes on sys.path first
from tests.support import direct_receipt, isolated_home, make_project  # noqa: E402 - the repository root goes on sys.path first

PROFILE = "/profiles/studio"


class Builder(EngineStub):
    """A worker whose build writes the game's ROM and, with ``save``, a source file while it compiles."""

    pid, ready_seconds = 0, 0.0

    def __init__(self, root, save=None, attest=False):
        super().__init__(root)
        self.save = save
        self.attest = attest

    def call_tool(self, tool, arguments, timeout=None):
        if tool != "rom_build":
            return super().call_tool(tool, arguments, timeout)
        self.calls.append((tool, arguments))
        if self.save:
            self.save()
        rom = Path(self.root, "build", "game.gbc")
        rom.write_bytes(b"\2" * 512)
        content = {"success": True, "projectRoot": str(self.root), "outputPath": str(rom)}
        result = {"content": [], "structuredContent": {**content, "rom": {"sha256": games.file_sha256(rom)}}}
        if self.attest:
            result["_meta"] = {DIRECT_PLAYER_RECEIPT: direct_receipt(self.root), "other": True}
        return result

    def alive(self):
        return True


class BuildSources(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base.resolve()  # macOS: /var is a link to /private/var
        self.registry = games.Registry(self.base / "lib")
        self.root = make_project(self.base, "Bolt")
        self.game = self.registry.upsert(str(self.root))["id"]
        self.registry.bind(self.game, "chat", PROFILE)
        self.broker = bare_broker(games=self.registry, tools={"rom_build"}, read_only=frozenset(), hardware_lock=None)
        self.broker.owner_of = lambda request: (PROFILE, request["conversation"])

    def build(self, save=None, *, attest=False, live=False):
        lane = Lane((PROFILE, "chat"))
        lane.selected_root = os.path.realpath(self.root)
        lane.selected_project_path = str(games.project_file(self.root))
        lane.engine = Builder(self.root, save, attest)
        lane.observer = self.broker.record_game
        self.broker.lanes[lane.owner] = lane
        self.broker.writer_leases[lane.selected_root] = lane.owner
        self.engine = lane.engine
        self.answer = self.broker.call(
            {
                "conversation": "chat",
                "tool": "rom_build",
                "arguments": {},
                "policy": {"live_player": live},
            }
        )
        return self.registry.get(self.game)["lastBuild"]

    def test_the_rom_is_paired_with_the_sources_it_was_built_from(self):
        before = games.source_digest(self.root)
        last = self.build()
        self.assertEqual(last["sources"], before)
        self.assertEqual(last["sha256"], games.file_sha256(self.root / "build" / "game.gbc"))

    def test_a_save_while_it_compiles_leaves_the_rom_paired_with_nothing(self):
        scene = self.root / "project" / "scene.gbsres"
        last = self.build(save=lambda: scene.write_text('{"saved": "mid-build"}'))
        self.assertTrue(last["ok"])
        self.assertNotIn("sources", last)

    def test_live_player_uses_only_a_receipt_from_the_current_build(self):
        last = self.build(attest=True, live=True)
        self.assertEqual(last["directPlayer"]["romSha256"], last["sha256"])
        self.assertEqual(self.answer["player"], {"ready": True, "mode": "direct"})
        self.assertEqual(self.answer["result"]["_meta"], {"other": True})
        self.assertNotIn("web_preview", [tool for tool, _ in self.engine.calls])

    def test_disabled_live_player_does_not_record_or_refresh_a_direct_build(self):
        last = self.build(attest=True)
        self.assertNotIn("directPlayer", last)
        self.assertNotIn("player", self.answer)
        self.assertNotIn("web_preview", [tool for tool, _ in self.engine.calls])

    def test_a_source_change_during_the_build_keeps_the_web_fallback(self):
        scene = self.root / "project" / "scene.gbsres"
        last = self.build(save=lambda: scene.write_text('{"saved": "mid-build"}'), attest=True, live=True)
        self.assertNotIn("directPlayer", last)
        self.assertIn("web_preview", [tool for tool, _ in self.engine.calls])


if __name__ == "__main__":
    unittest.main()
