import json
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import host as hermes_host
from backend.history import rpcs as history_rpcs
from backend.history import snapshots
from tests.support import isolated_home, make_c_game, make_library_game, make_project, registered_hook


class CGameSnapshots(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.base = Path(self.tmp.name).resolve()
        self.root = make_c_game(self.base)
        self.store = self.base / "snapshots"

    def files_of(self, identifier):
        return sorted(snapshots.walk(self.store / "g" / identifier / "files", stored=True))

    def test_a_snapshot_keeps_the_sources_and_not_the_rom_or_its_symbols(self):
        (self.root / "assets").mkdir()
        (self.root / "assets" / "tiles.bin").write_bytes(b"\0\1")
        snapshots.take(self.store, "g", self.root, "build", now_ms=1000)
        self.assertEqual(self.files_of("1000"), ["assets/tiles.bin", "gbdk.json", "src/main.c"])

    def test_a_restore_puts_the_sources_back_and_removes_files_added_since(self):
        snapshots.take(self.store, "g", self.root, "build", now_ms=1000)
        (self.root / "src" / "main.c").write_text("broken(\n")
        (self.root / "src" / "extra.c").write_text("int extra;\n")
        (self.root / "gbdk.json").write_text("{}")
        answer = snapshots.restore(self.store, "g", self.root, "1000", now_ms=2000)
        self.assertEqual((answer["changed"], answer["removed"]), (2, 1))
        self.assertEqual((self.root / "src" / "main.c").read_text(), "void main(void) {}\n")
        self.assertEqual(json.loads((self.root / "gbdk.json").read_text())["name"], "Dot Run")
        self.assertFalse((self.root / "src" / "extra.c").exists())
        self.assertTrue((self.root / "build" / "game.gbc.debug" / "game.noi").is_file())

    def test_a_c_game_inside_either_kind_of_game_is_never_kept_or_restored(self):
        for game, parent in (("c", self.root), ("gbstudio", make_project(self.base, "Pond", web=False, built=False))):
            inner = make_c_game(parent, "Inner", built=False)
            snapshots.take(self.store, game, parent, "build", now_ms=1000)
            kept = snapshots.walk(self.store / game / "1000" / "files", stored=True)
            self.assertFalse([name for name in kept if name.startswith("inner/")])
            (inner / "src" / "main.c").write_text("changed")
            (inner / "src" / "new.c").write_text("new")
            snapshots.restore(self.store, game, parent, "1000", now_ms=2000)
            self.assertEqual((inner / "src" / "main.c").read_text(), "changed")
            self.assertTrue((inner / "src" / "new.c").is_file())

    def test_a_folder_that_became_a_c_game_since_the_snapshot_is_left_alone(self):
        later = self.root / "later"
        later.mkdir()
        (later / "notes.txt").write_text("old")
        snapshots.take(self.store, "g", self.root, "build", now_ms=1000)
        (later / "GBDK.json").write_text("{}")
        (later / "notes.txt").write_text("new")
        snapshots.restore(self.store, "g", self.root, "1000", now_ms=2000)
        self.assertEqual((later / "notes.txt").read_text(), "new")
        self.assertTrue((later / "GBDK.json").is_file())


class CGameBuildHook(unittest.TestCase):
    def setUp(self):
        isolated = isolated_home(self)
        connect = mock.patch.object(hermes_host, "try_connect", lambda _dir: (None, None))
        connect.start()
        self.addCleanup(connect.stop)
        self.game, self.root = make_library_game(isolated, "Dot Run", c=True)

    def builds(self):
        return history_rpcs.rpc_builds(None)({"game": self.game})["builds"]

    def hook(self, structured, **kwargs):
        result = json.dumps({"result": "Build complete.", "structuredContent": {"success": True, **structured}})
        registered_hook("post_tool_call")(
            tool_name="chromatic_rom_build", args={}, result=result, status="ok", **kwargs
        )

    def test_a_c_build_is_snapshotted_from_its_rom_path(self):
        rom = str(self.root / "build" / "game.gbc")
        self.hook({"builder": "gbdk", "outputPath": rom, "rom": rom, "logPath": str(self.root / "build" / "x.log")})
        (build,) = self.builds()
        self.assertEqual(build["reason"], "build")

    def test_a_c_build_is_snapshotted_from_the_chats_project(self):
        with mock.patch.object(hermes_host, "_chat_project", lambda *_ids: str(self.root)):
            self.hook({"builder": "gbdk"}, conversation_id="c1", session_id="s1")
        self.assertEqual(len(self.builds()), 1)
        answer = history_rpcs.rpc_build_restore(None)
        (self.root / "src" / "main.c").write_text("changed")
        restored = answer({"game": self.game, "id": self.builds()[0]["id"]})
        self.assertTrue(restored["ok"], restored)
        self.assertEqual((self.root / "src" / "main.c").read_text(), "void main(void) {}\n")


if __name__ == "__main__":
    unittest.main()
