"""What the Benchmark page reads of a batch (backend/benchmark/results.py): each run from one read of its result,
a game offered only once its run is settled, and files reached through no link."""

import base64
import hashlib
import os
import shutil
import struct
import sys
import unittest
import urllib.request
import zlib
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend import player  # noqa: E402 - the repository root goes on sys.path first
from backend.benchmark import batches, deletions, results, store  # noqa: E402 - as above
from tests.support import isolated_home  # noqa: E402 - as above

OPUS = {"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}
SOL = {"provider": "openai-codex", "model": "gpt-6.1-sol"}
ROM = b"\x01" * results.MIN_ROM_BYTES


def cover_png() -> bytes:
    """A 160x144 opaque PNG in four colours: a cover the shelf shows."""

    def chunk(kind: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))

    row = b"\x00" + b"".join(bytes(((x // 40) * 60, 80, 120)) for x in range(160))
    header = struct.pack(">IIBBBBB", 160, 144, 8, 2, 0, 0, 0)
    return (
        b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(row * 144)) + chunk(b"IEND", b"")
    )


class Results(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).home
        self.batch = batches.create("a" * 16, {"name": None, "text": "Make a game."}, [OPUS, SOL], "high", 300)
        self.id = self.batch["id"]
        self.first, self.second = (run["folder"] for run in self.batch["runs"])

    def game(self, folder) -> Path:
        return self.home / "benchmark" / "batch" / self.id / folder / "game"

    def end(self, folder, *, rom="game.gbc", state="finished", **more):
        game = self.game(folder)
        (game / "build").mkdir(parents=True, exist_ok=True)
        if rom:
            (game / "build" / rom).write_bytes(ROM)
        batches.write_run(
            self.id,
            folder,
            batches.RESULT,
            {
                "version": 1,
                "state": state,
                "seconds": 61.5,
                "tools": {"chromatic_rom_build": 2, "terminal": 5},
                "tool_errors": 1,
                "game": {"folder": str(game), "title": "Bolt", "rom": str(game / "build" / rom) if rom else None},
                **more,
            },
        )

    def run_of(self, folder) -> dict:
        return next(run for run in results.view(self.id)["runs"] if run["folder"] == folder)

    def test_a_run_is_shown_from_its_result_with_its_builds_and_tool_calls_counted(self):
        batches.write_run(self.id, self.first, batches.RUN, {"version": 1, "session": "s1", "started": 12.5})
        self.end(self.first)
        run = self.run_of(self.first)
        self.assertEqual(
            (run["state"], run["started"], run["game"]),
            ("finished", 12.5, {"title": "Bolt", "made": True, "playable": True}),
        )
        self.assertEqual((run["result"]["builds"], run["result"]["tool_calls"], run["result"]["seconds"]), (2, 7, 61.5))
        self.assertNotIn("game", run["result"])
        self.assertNotIn("run", run)
        waiting = self.run_of(self.second)
        self.assertEqual((waiting["state"], waiting["result"], waiting["game"]["playable"]), ("waiting", None, False))

    def running(self, folder):
        """The run as the driver has it while its chat works: its session recorded, its state ``running``."""
        batches.write_run(self.id, folder, batches.RUN, {"version": 1, "session": "s1", "started": 12.5})

        def change(body):
            body["runs"][0]["state"] = "running"

        batches.update(self.id, change)

    def test_a_running_run_has_its_numbers_so_far_and_its_chat_to_read(self):
        self.running(self.first)
        for tool, status in (("chromatic_rom_build", "error"), ("chromatic_rom_build", "ok"), ("terminal", "ok")):
            batches.append_event(self.id, self.first, {"at": 1.0, "id": "c", "tool": tool, "status": status})
        spent = {"tokens": {"input": 10, "output": 20}, "calls": 3, "cost": {"usd": 0.5, "status": "estimated"}}
        asked = []
        run = next(
            run
            for run in results.view(self.id, usage=lambda session: asked.append(session) or spent)["runs"]
            if run["folder"] == self.first
        )
        self.assertEqual(asked, ["s1"])
        self.assertEqual((run["watch"], run["chat"], run["result"]), ("s1", None, None))
        self.assertEqual(
            run["live"],
            {
                **spent,
                "tools": {"chromatic_rom_build": 2, "terminal": 1},
                "tool_errors": 1,
                "builds": 2,
                "tool_calls": 3,
            },
        )

    def test_numbers_hermes_cannot_give_are_not_known_and_the_tool_calls_still_count(self):
        self.running(self.first)
        batches.append_event(self.id, self.first, {"at": 1.0, "id": "c", "tool": "terminal", "status": "ok"})
        live = self.run_of_with(self.first, usage=lambda _session: None)["live"]
        self.assertEqual((live["tokens"], live["calls"], live["cost"], live["tool_calls"]), (None, None, None, 1))

    def test_only_a_running_run_is_asked_for_its_numbers(self):
        batches.write_run(self.id, self.first, batches.RUN, {"version": 1, "session": "s1", "started": 12.5})
        self.end(self.first)
        asked = []
        run = self.run_of_with(self.first, usage=lambda session: asked.append(session))
        self.assertEqual((asked, run["live"], run["watch"], run["chat"]), ([], None, "s1", "s1"))
        self.assertEqual((self.run_of(self.second)["live"], self.run_of(self.second)["watch"]), (None, None))

    def run_of_with(self, folder, usage) -> dict:
        return next(run for run in results.view(self.id, usage=usage)["runs"] if run["folder"] == folder)

    def test_each_result_is_read_once(self):
        self.end(self.first)
        self.end(self.second)
        with mock.patch.object(store, "read_json", wraps=store.read_json) as read:
            results.view(self.id)
        self.assertEqual([call.args[1] for call in read.call_args_list].count(batches.RESULT), 2)

    def test_the_history_reads_no_run_file(self):
        self.end(self.first)
        with mock.patch.object(store, "read_json", wraps=store.read_json) as read:
            listed = batches.listing()
        # The store's record of deleted batches, then each batch's own record.
        self.assertEqual([call.args[1] for call in read.call_args_list], [deletions.RECORD, batches.BATCH])
        self.assertEqual(listed[0]["id"], self.id)

    def test_a_game_is_not_offered_while_its_chat_runs_or_is_held(self):
        self.end(self.first)
        batches.set_active(self.id, "s1", self.first)
        self.assertFalse(self.run_of(self.first)["game"]["playable"])
        self.assertIsNone(results.rom(self.id, self.first, batches.read_run(self.id, self.first, batches.RESULT)))
        batches.clear_active()
        self.assertTrue(self.run_of(self.first)["game"]["playable"])
        batches.hold_session(self.id, "s1", self.first)
        self.assertFalse(self.run_of(self.first)["game"]["playable"])

    def test_only_the_recorded_rom_of_a_cartridges_size_is_a_game(self):
        self.end(self.first, rom=None)
        self.assertFalse(self.run_of(self.first)["game"]["playable"])
        self.end(self.first)
        result = batches.read_run(self.id, self.first, batches.RESULT)
        self.assertEqual(results.rom(self.id, self.first, result), ROM)
        (self.game(self.first) / "build" / "game.gbc").write_bytes(b"")
        self.assertEqual(
            (self.run_of(self.first)["game"]["playable"], results.rom(self.id, self.first, result)), (False, None)
        )
        elsewhere = {**result, "game": {**result["game"], "rom": "/etc/passwd"}}
        self.assertIsNone(results.rom_name(elsewhere))

    def test_a_settled_runs_game_plays_from_memory_under_a_url_of_its_own(self):
        self.end(self.first, rom="game.gb")
        played = results.play(self.id, self.first)
        self.assertEqual((played["romSha256"], played["title"]), (hashlib.sha256(ROM).hexdigest(), "Bolt"))
        base = played["url"].removesuffix("index.html")
        # Nothing of the batch is read again: the game plays on after its folder is gone.
        shutil.rmtree(self.game(self.first))
        with urllib.request.urlopen(base + "rom/game.gb", timeout=10) as answer:
            self.assertEqual(answer.read(), ROM)
        with self.assertRaises(store.StoreError) as refused:
            results.play(self.id, self.first)
        self.assertEqual(refused.exception.code, "NO_GAME")

    def test_a_run_that_is_not_settled_or_not_the_batchs_does_not_play(self):
        self.end(self.first)
        batches.hold_session(self.id, "s1", self.first)
        with mock.patch.object(player, "guest_url") as guest:
            for folder, code in ((self.first, "NO_GAME"), (self.second, "NO_GAME"), ("09-other", "BATCH_UNKNOWN")):
                with self.assertRaises(store.StoreError) as refused:
                    results.play(self.id, folder)
                self.assertEqual(refused.exception.code, code)
            guest.assert_not_called()

    def test_a_link_in_the_game_is_never_followed(self):
        outside = self.home / "outside"
        (outside / "build").mkdir(parents=True)
        (outside / "build" / "game.gbc").write_bytes(ROM)
        (outside / "cover.png").write_bytes(cover_png())
        self.end(self.first)
        result = batches.read_run(self.id, self.first, batches.RESULT)
        rom = self.game(self.first) / "build" / "game.gbc"
        rom.unlink()
        rom.symlink_to(outside / "build" / "game.gbc")
        (self.game(self.first) / "cover.png").symlink_to(outside / "cover.png")
        self.assertEqual(
            (
                results.rom(self.id, self.first, result),
                self.run_of(self.first)["game"]["playable"],
                results.cover(self.id, self.first),
            ),
            (None, False, None),
        )
        self.end(self.second)
        game = self.game(self.second)
        os.rename(game, game.with_name("moved"))
        game.symlink_to(outside)
        result = batches.read_run(self.id, self.second, batches.RESULT)
        self.assertEqual((results.rom(self.id, self.second, result), results.cover(self.id, self.second)), (None, None))

    def test_a_file_that_has_another_name_elsewhere_is_not_the_runs(self):
        outside = self.home / "outside"
        outside.mkdir()
        (outside / "rom").write_bytes(ROM)
        (outside / "cover").write_bytes(cover_png())
        self.end(self.first)
        result = batches.read_run(self.id, self.first, batches.RESULT)
        rom = self.game(self.first) / "build" / "game.gbc"
        rom.unlink()
        os.link(outside / "rom", rom)
        os.link(outside / "cover", self.game(self.first) / "cover.png")
        self.assertEqual(
            (
                results.rom(self.id, self.first, result),
                self.run_of(self.first)["game"]["playable"],
                results.cover(self.id, self.first),
            ),
            (None, False, None),
        )

    def test_a_cover_is_answered_only_when_the_shelf_would_show_it(self):
        self.end(self.first)
        self.assertIsNone(results.cover(self.id, self.first))
        cover = self.game(self.first) / "cover.png"
        cover.write_bytes(b"not a picture")
        self.assertIsNone(results.cover(self.id, self.first))
        cover.write_bytes(cover_png())
        self.assertEqual(
            results.cover(self.id, self.first), "data:image/png;base64," + base64.b64encode(cover_png()).decode()
        )


if __name__ == "__main__":
    unittest.main()
