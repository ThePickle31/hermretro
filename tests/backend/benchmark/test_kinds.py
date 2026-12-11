import hashlib
import json
import os
import threading
import unittest
from pathlib import Path

from backend import library
from backend.benchmark import batches, driver, removal, report, results, store
from backend.library import game_card
from backend.system import paths
from tests.backend.benchmark.driving import DONE, OPUS, SOL
from tests.backend.benchmark.test_removal import Hermes
from tests.backend.benchmark.test_results import cover_png
from tests.support import isolated_home, make_c_game, make_project, make_rom

ROM = make_rom()


def c_game(parent: Path) -> Path:
    return make_c_game(parent, "Game")


def gb_studio_game(parent: Path) -> Path:
    root = make_project(parent, "Game", web=False)
    (root / "build" / "game.gbc").write_bytes(ROM)
    return root


MAKERS = {"gbdk": c_game, "gbstudio": gb_studio_game}


class EitherKind(unittest.TestCase):
    """The batch's first run made a game in C, its second one in GB Studio, each found as the driver finds it."""

    def setUp(self):
        self.home = isolated_home(self).home
        made = batches.create("a" * 16, {"name": "Bolt", "text": "Make a game."}, [OPUS, SOL], "high", 300)
        self.id = made["id"]
        self.folders = dict(zip(MAKERS, (run["folder"] for run in made["runs"]), strict=True))
        for kind, folder in self.folders.items():
            self.end(folder, MAKERS[kind])

    def end(self, folder, maker=None, batch=None):
        batch = batch or self.id
        game = batches.game_path(batch, folder)
        if maker is not None:
            self.assertTrue(os.path.samefile(maker(game.parent), game))
            (game / "cover.png").write_bytes(cover_png())
        batches.write_run(batch, folder, batches.RUN, {"version": 1, "session": f"s-{folder}", "started": 100.0})
        batches.append_event(batch, folder, {"at": 104.0, "tool": "chromatic_rom_build", "status": "ok"})
        batches.write_run(batch, folder, batches.RESULT, driver.result_of(batch, folder, 100.0, "finished", DONE))

    def run_of(self, kind) -> dict:
        return next(run for run in results.view(self.id)["runs"] if run["folder"] == self.folders[kind])

    def test_the_result_names_the_game_by_its_project_file_of_either_kind(self):
        for kind, folder in self.folders.items():
            with self.subTest(kind=kind):
                result = batches.read_run(self.id, folder, batches.RESULT)
                game = batches.game_path(self.id, folder)
                self.assertEqual(
                    (result["kind"], result["game"]),
                    (kind, {"folder": str(game), "title": "Game", "rom": str(game / "build" / "game.gbc")}),
                )
                self.assertEqual(result["cost"], {"usd": 0.42, "status": "estimated"})

    def test_a_run_that_made_no_game_has_no_kind(self):
        other = batches.create("b" * 16, {"name": None, "text": "Make a game."}, [OPUS], "high", 300)
        folder = other["runs"][0]["folder"]
        self.end(folder, batch=other["id"])
        stored = batches.read_run(other["id"], folder, batches.RESULT)
        self.assertEqual((stored["kind"], stored["game"]["folder"], stored["game"]["rom"]), (None, None, None))
        run = results.view(other["id"])["runs"][0]
        self.assertEqual((run["result"]["kind"], run["game"]["made"]), (None, False))

    def test_the_page_reads_plays_and_rates_each_kind_alike(self):
        for kind, folder in self.folders.items():
            with self.subTest(kind=kind):
                run = self.run_of(kind)
                self.assertEqual((run["result"]["kind"], run["result"]["builds"]), (kind, 1))
                self.assertEqual(run["game"], {"title": "Game", "made": True, "playable": True})
                self.assertTrue(results.cover(self.id, folder).startswith("data:image/png;base64,"))
                played = results.play(self.id, folder)
                self.assertEqual((played["romSha256"], played["title"]), (hashlib.sha256(ROM).hexdigest(), "Game"))
                self.assertEqual(results.rate(self.id, folder, 3), {"rating": 3})
                self.assertEqual(self.run_of(kind)["rating"], 3)
                self.assertEqual(
                    report.timeline(self.id, folder)["steps"],
                    [{"at": 4.0, "tool": "chromatic_rom_build", "calls": 1, "errors": 0, "seconds": 0.0}],
                )

    def test_compare_and_export_carry_each_runs_kind(self):
        other = batches.create("b" * 16, {"name": "Bolt", "text": "Make a game."}, [OPUS], "high", 300)
        self.end(other["runs"][0]["folder"], c_game, other["id"])
        compared = report.compare([self.id, other["id"]])["batches"]
        self.assertEqual(
            [[run["result"]["kind"] for run in batch["runs"]] for batch in compared], [["gbdk", "gbstudio"], ["gbdk"]]
        )
        exported = json.loads(Path(report.export(self.id)["path"]).read_text())
        self.assertEqual([run["result"]["kind"] for run in exported["runs"]], ["gbdk", "gbstudio"])

    def test_each_kind_is_kept_as_a_game_of_its_kind(self):
        for kind, folder in self.folders.items():
            with self.subTest(kind=kind):
                kept = results.keep(self.id, folder)["game"]
                root = Path(library.Registry(paths.library_dir()).get(kept)["projectRoot"])
                card = game_card.load(root)
                self.assertEqual((card["kind"], card["format"]), (kind, {"gbdk": 2, "gbstudio": 1}[kind]))
                self.assertEqual(library.game_project_file(root).name.lower().endswith(".gbsproj"), kind == "gbstudio")
                self.assertEqual((root / "build" / "game.gbc").read_bytes(), ROM)
                self.assertTrue(self.run_of(kind)["kept"])
                with self.assertRaises(store.StoreError) as again:
                    results.keep(self.id, folder)
                self.assertEqual(again.exception.code, "ALREADY_KEPT")

    def test_a_batch_with_a_game_of_each_kind_is_deleted_whole(self):
        hermes = Hermes(rows={f"s-{folder}": set() for folder in self.folders.values()})
        batches.update(self.id, lambda body: body.update(state="finished"))
        self.assertEqual(removal.begin([self.id], store.store_id(), hermes), [self.id])
        removal.resume(hermes, lambda _event: None)
        for thread in threading.enumerate():
            if thread.name == "hermretro-benchmark-delete":
                thread.join(10)
        self.assertFalse((self.home / "benchmark" / "batch" / self.id).exists())
        self.assertEqual(sorted(hermes.deleted), sorted(f"s-{folder}" for folder in self.folders.values()))


class OldBatch(unittest.TestCase):
    """A batch recorded before results named their game's kind: its files as that driver wrote them."""

    def setUp(self):
        self.home = isolated_home(self).home
        made = batches.create("a" * 16, {"name": None, "text": "Make a game."}, [OPUS, SOL], "high", 300)
        self.id, (self.made, self.none) = made["id"], (run["folder"] for run in made["runs"])
        game = gb_studio_game(batches.game_path(self.id, self.made).parent)
        for folder, made_game in ((self.made, True), (self.none, False)):
            batches.write_run(
                self.id,
                folder,
                batches.RESULT,
                {
                    "version": 1,
                    "state": "finished" if made_game else "failed",
                    "seconds": 61.5,
                    "cost": {"usd": 0.42, "status": "estimated"},
                    "tools": {"chromatic_rom_build": 1},
                    "tool_errors": 0,
                    "game": {
                        "folder": str(game) if made_game else None,
                        "title": "Game" if made_game else None,
                        "rom": str(game / "build" / "game.gbc") if made_game else None,
                    },
                },
            )
        self.files = sorted((self.home / "benchmark" / "batch" / self.id).rglob("*.json"))

    def stored(self) -> dict:
        return {path: path.read_bytes() for path in self.files}

    def test_a_game_it_made_reads_as_gb_studio_and_a_run_without_one_as_none(self):
        before = self.stored()
        runs = results.view(self.id)["runs"]
        self.assertEqual([run["result"]["kind"] for run in runs], ["gbstudio", None])
        compared = report.compare(
            [self.id, batches.create("b" * 16, {"name": None, "text": "Make a game."}, [OPUS], "high", 300)["id"]]
        )
        self.assertEqual([run["result"]["kind"] for run in compared["batches"][0]["runs"]], ["gbstudio", None])
        exported = json.loads(Path(report.export(self.id)["path"]).read_text())
        self.assertEqual([run["result"]["kind"] for run in exported["runs"]], ["gbstudio", None])
        self.assertEqual(self.stored(), before)
        self.assertNotIn("kind", batches.read_run(self.id, self.made, batches.RESULT))

    def test_a_kind_that_is_not_one_reads_as_none(self):
        result = batches.read_run(self.id, self.made, batches.RESULT)
        for kind in ("rust", None, 2):
            with self.subTest(kind=kind):
                self.assertIsNone(results.game_kind({**result, "kind": kind}))
