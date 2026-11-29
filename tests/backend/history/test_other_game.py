"""A game's build history is its own: another game that takes its folder later (after a Delete that stopped before
its records) never lists or restores it, and a game without its source restores nothing.

Run alone: python -m unittest tests.backend.history.test_other_game
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.history import rpcs, snapshots  # noqa: E402 - the repository root goes on sys.path first
from backend.history.rpcs import _snapshots_dir  # noqa: E402
from backend.library import layout  # noqa: E402
from tests.support import isolated_home, make_installed_game, make_library_game  # noqa: E402


class OtherGame(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.game, self.root = make_library_game(self.home)
        layout.ensure(self.root)
        self.first = layout.game_identity(self.root)
        snapshots.take(_snapshots_dir(), self.game, self.root, identity=self.first, now_ms=1000)

    def test_a_snapshot_names_its_game(self):
        [listed] = snapshots.list_snapshots(_snapshots_dir(), self.game, identity=self.first)
        meta = snapshots._read_meta(snapshots.game_dir(_snapshots_dir(), self.game) / listed["id"])
        self.assertEqual(meta["identity"], self.first)
        self.assertEqual(len(rpcs.rpc_builds(None)({"game": self.game})["builds"]), 1)

    def test_another_game_in_the_folder_gets_none_of_it(self):
        layout.write_state(self.root, layout.IDENTITY_FILE, {"id": "cd" * 16})
        self.assertEqual(rpcs.rpc_builds(None)({"game": self.game})["builds"], [])
        answer = rpcs.rpc_build_restore(None)({"game": self.game, "id": "1000"})
        self.assertEqual((answer["ok"], answer["code"]), (False, "MISSING"))

    def test_an_older_snapshot_without_a_name_is_still_the_games(self):
        snapshots.take(_snapshots_dir(), self.game, self.root, now_ms=2000)  # as hermretro took them before
        (self.root / "project" / "new.gbsres").write_text("{}")
        snapshots.take(_snapshots_dir(), self.game, self.root, now_ms=3000)
        listed = snapshots.list_snapshots(_snapshots_dir(), self.game, identity="cd" * 16)
        self.assertEqual([item["id"] for item in listed], ["3000"])

    def test_a_game_without_its_source_restores_nothing(self):
        game, _root = make_installed_game(self.home, identifier="11" * 16, title="Alone")
        answer = rpcs.rpc_build_restore(None)({"game": game, "id": "1000"})
        self.assertEqual((answer["ok"], answer["code"]), (False, "NO_SOURCE"))


if __name__ == "__main__":
    unittest.main()
