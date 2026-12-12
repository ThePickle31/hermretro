import hashlib
import json
import os
import threading
import unittest
from pathlib import Path

from backend import catalog
from backend.benchmark import driver, removal, report, results
from backend.runs import batches, kinds, store
from backend.catalog import game_card, pipeline
from backend.system import paths
from tests.backend.benchmark.driving import DONE, OPUS, SOL
from tests.backend.benchmark.test_removal import Hermes
from tests.backend.benchmark.test_results import cover_png
from tests.support import isolated_home, make_c_game, make_project, make_rom, recorded_build

ROM = make_rom()


def c_game(parent: Path) -> Path:
    return make_c_game(parent, "Game")


def gb_studio_game(parent: Path) -> Path:
    root = make_project(parent, "Game", web=False)
    (root / "build" / "game.gbc").write_bytes(ROM)
    return root


MAKERS = {"gbdk": c_game, "gbstudio": gb_studio_game}


def batch_of(kind: str, request: str = "a" * 16, models=(OPUS,)) -> dict:
    return batches.create(request, {"name": "Bolt", "text": "Make a game."}, list(models), "high", 300, kind)


class EitherKind(unittest.TestCase):
    """A batch started with Custom games on made its game in C, one started with it off in GB Studio, each found as
    the driver finds it."""

    def setUp(self):
        self.home = isolated_home(self).home
        self.ids, self.folders = {}, {}
        for kind, request, model in zip(MAKERS, ("a" * 16, "b" * 16), (OPUS, SOL), strict=True):
            made = batch_of(kind, request, (model,))
            self.ids[kind], self.folders[kind] = made["id"], made["runs"][0]["folder"]
            self.end(self.folders[kind], MAKERS[kind], made["id"])

    def end(self, folder, maker=None, batch=None):
        game = batches.game_path(batch, folder)
        if maker is not None:
            self.assertTrue(os.path.samefile(maker(game.parent), game))
            (game / "cover.png").write_bytes(cover_png())
        batches.write_run(batch, folder, batches.RUN, {"version": 1, "session": f"s-{folder}", "started": 100.0})
        batches.append_event(batch, folder, {"at": 104.0, "tool": "chromatic_rom_build", "status": "ok"})
        batches.write_run(batch, folder, batches.RESULT, driver.result_of(batch, folder, 100.0, "finished", DONE))

    def run_of(self, kind) -> dict:
        return results.view(self.ids[kind])["runs"][0]

    def test_the_result_names_its_game_and_the_kind_its_batch_recorded(self):
        for kind, folder in self.folders.items():
            with self.subTest(kind=kind):
                self.assertEqual(batches.record(self.ids[kind])["kind"], kind)
                result = batches.read_run(self.ids[kind], folder, batches.RESULT)
                game = batches.game_path(self.ids[kind], folder)
                self.assertEqual(
                    (result["kind"], result["game"]),
                    (kind, {"folder": str(game), "title": "Game", "rom": str(game / "build" / "game.gbc")}),
                )
                self.assertEqual(result["cost"], {"usd": 0.42, "status": "estimated"})

    def test_a_run_that_made_no_game_has_no_kind(self):
        for kind in MAKERS:
            with self.subTest(kind=kind):
                other = batch_of(kind, "c" * 16 if kind == "gbdk" else "d" * 16)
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
                batch = self.ids[kind]
                self.assertTrue(results.cover(batch, folder).startswith("data:image/png;base64,"))
                played = results.play(batch, folder)
                self.assertEqual((played["romSha256"], played["title"]), (hashlib.sha256(ROM).hexdigest(), "Game"))
                self.assertEqual(results.rate(batch, folder, 3), {"rating": 3})
                self.assertEqual(self.run_of(kind)["rating"], 3)
                self.assertEqual(
                    report.timeline(batch, folder)["steps"],
                    [{"at": 4.0, "tool": "chromatic_rom_build", "calls": 1, "errors": 0, "seconds": 0.0}],
                )

    def test_compare_and_export_carry_each_runs_kind(self):
        compared = report.compare([self.ids["gbdk"], self.ids["gbstudio"]])["batches"]
        self.assertEqual([batch["kind"] for batch in compared], ["gbdk", "gbstudio"])
        self.assertEqual(
            [[run["result"]["kind"] for run in batch["runs"]] for batch in compared], [["gbdk"], ["gbstudio"]]
        )
        for kind, batch in self.ids.items():
            with self.subTest(kind=kind):
                exported = json.loads(Path(report.export(batch)["path"]).read_text())
                self.assertEqual([run["result"]["kind"] for run in exported["runs"]], [kind])

    def test_each_kind_is_kept_as_a_game_of_its_kind(self):
        registry = catalog.Registry(paths.library_dir())
        for kind, folder in self.folders.items():
            with self.subTest(kind=kind):
                game = batches.game_path(self.ids[kind], folder)
                registry.upsert(str(game), build=recorded_build(game))
                kept = registry.get(results.keep(self.ids[kind], folder)["game"])
                root = Path(kept["projectRoot"])
                card = game_card.load(root)
                self.assertIsNone(
                    pipeline.rom_state(root, kept.get("lastBuild"))["problem"], "its ROM is its source's build"
                )
                self.assertEqual((card["kind"], card["format"]), (kind, {"gbdk": 2, "gbstudio": 1}[kind]))
                self.assertEqual(catalog.game_project_file(root).name.lower().endswith(".gbsproj"), kind == "gbstudio")
                self.assertEqual((root / "build" / "game.gbc").read_bytes(), ROM)
                self.assertTrue(self.run_of(kind)["kept"])
                with self.assertRaises(store.StoreError) as again:
                    results.keep(self.ids[kind], folder)
                self.assertEqual(again.exception.code, "ALREADY_KEPT")

    def test_a_batch_of_each_kind_is_deleted_whole(self):
        hermes = Hermes(rows={f"s-{folder}": set() for folder in self.folders.values()})
        for batch in self.ids.values():
            batches.update(batch, lambda body: body.update(state="finished"))
        ids = sorted(self.ids.values())
        self.assertEqual(sorted(removal.begin(ids, store.store_id(), hermes)), ids)
        removal.resume(hermes, lambda _event: None)
        for thread in threading.enumerate():
            if thread.name == "hermretro-benchmark-delete":
                thread.join(10)
        for batch in ids:
            self.assertFalse((self.home / "benchmark" / "batch" / batch).exists())
        self.assertEqual(sorted(hermes.deleted), sorted(f"s-{folder}" for folder in self.folders.values()))


class OldBatch(unittest.TestCase):
    """A batch recorded before results named their game's kind: its files as that driver wrote them."""

    def setUp(self):
        self.home = isolated_home(self).home
        made = batches.create("a" * 16, {"name": None, "text": "Make a game."}, [OPUS, SOL], "high", 300, "gbdk")
        self.id, (self.made, self.none) = made["id"], (run["folder"] for run in made["runs"])
        batches.update(self.id, lambda body: body.pop("kind"))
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
        self.assertNotIn("kind", batches.record(self.id))
        before = self.stored()
        runs = results.view(self.id)["runs"]
        self.assertEqual([run["result"]["kind"] for run in runs], ["gbstudio", None])
        compared = report.compare(
            [self.id, batches.create("b" * 16, {"name": None, "text": "Make a game."}, [OPUS], "high", 300)["id"]]
        )
        self.assertEqual([run["result"]["kind"] for run in compared["batches"][0]["runs"]], ["gbstudio", None])
        self.assertEqual([batch["kind"] for batch in compared["batches"]], ["gbstudio", "gbstudio"])
        exported = json.loads(Path(report.export(self.id)["path"]).read_text())
        self.assertEqual([run["result"]["kind"] for run in exported["runs"]], ["gbstudio", None])
        self.assertEqual(self.stored(), before)
        self.assertNotIn("kind", batches.read_run(self.id, self.made, batches.RESULT))

    def test_a_kind_that_is_not_one_reads_as_none(self):
        result = batches.read_run(self.id, self.made, batches.RESULT)
        for kind in ("rust", None, 2):
            with self.subTest(kind=kind):
                self.assertIsNone(kinds.game_kind({**result, "kind": kind}))


class Untrusted(unittest.TestCase):
    """A run's game is read without following a link out of the run, and a C game's name within the engine's limit."""

    def setUp(self):
        self.home = isolated_home(self).home
        self.outside = self.home / "outside"
        self.outside.mkdir(parents=True)

    def result(self, kind: str, request: str, place) -> dict:
        made = batch_of(kind, request)
        folder = made["runs"][0]["folder"]
        place(batches.game_path(made["id"], folder))
        return driver.result_of(made["id"], folder, 100.0, "finished", DONE)

    def assertNoGame(self, result: dict):
        self.assertEqual((result["kind"], result["game"]), (None, {"folder": None, "title": None, "rom": None}))

    def test_a_game_folder_that_is_a_link_out_of_the_run_is_no_game(self):
        for kind, request in zip(MAKERS, ("a" * 16, "b" * 16), strict=True):
            with self.subTest(kind=kind):
                elsewhere = MAKERS[kind](self.outside / kind)

                def linked(game, to=elsewhere):
                    game.parent.mkdir(parents=True)
                    game.symlink_to(to)

                self.assertNoGame(self.result(kind, request, linked))

    def test_a_project_file_that_is_a_link_out_of_the_game_is_no_game_and_its_name_is_not_read(self):
        secret = self.outside / "secret.json"
        secret.write_text(json.dumps({"_resourceType": "project", "name": "Secret"}))
        for kind, request, name in zip(MAKERS, ("a" * 16, "b" * 16), ("gbdk.json", "game.gbsproj"), strict=True):
            with self.subTest(kind=kind):

                def linked(game, kind=kind, name=name):
                    MAKERS[kind](game.parent)
                    (game / name).unlink()
                    (game / name).symlink_to(secret)

                result = self.result(kind, request, linked)
                self.assertNoGame(result)
                self.assertNotIn("Secret", json.dumps(result))

    def test_a_project_file_hard_linked_to_a_file_outside_the_run_is_not_read_for_its_name(self):
        secret = self.outside / "secret.json"
        secret.write_text(json.dumps({"_resourceType": "project", "name": "Secret"}))
        for kind, request, name in zip(MAKERS, ("a" * 16, "b" * 16), ("gbdk.json", "game.gbsproj"), strict=True):
            with self.subTest(kind=kind):

                def linked(game, kind=kind, name=name):
                    MAKERS[kind](game.parent)
                    (game / name).unlink()
                    os.link(secret, game / name)

                result = self.result(kind, request, linked)
                self.assertEqual(result["game"]["title"], Path(name).stem)
                self.assertNotIn("Secret", json.dumps(result))

    def test_a_name_that_is_not_text_gives_the_files_own_name(self):
        for request, raw in (("a" * 16, b'{"name": "\xed\xa0\x80"}'), ("b" * 16, b'{"name": "\\ud800"}')):
            with self.subTest(raw=raw):

                def unpaired(game, raw=raw):
                    c_game(game.parent)
                    (game / "gbdk.json").write_bytes(raw)

                self.assertEqual(self.result("gbdk", request, unpaired)["game"]["title"], "gbdk")

    def test_an_oversized_c_project_file_is_not_read_for_its_name(self):
        def oversized(game):
            c_game(game.parent)
            (game / "gbdk.json").write_text('{"name": "Huge"' + " " * (20 * 1024 * 1024) + "}")

        result = self.result("gbdk", "a" * 16, oversized)
        self.assertEqual((result["kind"], result["game"]["title"]), ("gbdk", "gbdk"))
