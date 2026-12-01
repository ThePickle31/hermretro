"""Installing a game the library already has from another source: Overwrite and Rename
(backend/library/install_conflict.py), against real git repositories in a temporary folder and the test's own trash.

Run alone: python -m unittest tests.backend.library.test_install_conflict
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import deletion, game_card, install_conflict, installs, layout, release  # noqa: E402 - the repository root goes on sys.path first
from backend.library.install_conflict import Conflict  # noqa: E402
from backend.library.installs import InstallError  # noqa: E402
from backend.library.project import game_id  # noqa: E402
from backend.system import paths  # noqa: E402
from tests.backend.library.delete_case import DeleteCase  # noqa: E402
from tests.support import make_game_repo  # noqa: E402


class ConflictCase(DeleteCase):
    def setUp(self):
        super().setUp()
        self.games = paths.games_dir(create=True)
        self.repos = self.home.base / "repos"
        _, mine = make_game_repo(self.repos)
        self.mine = self.install(mine)
        _, self.elsewhere = make_game_repo(self.repos, name="copy")
        self.holder = self.inspect(self.elsewhere)["conflict"]["holder"]

    def inspect(self, link):
        return installs.inspect(link, registry=self.registry, allow_local=True)

    def install(self, link, conflict=None):
        found = self.inspect(link)
        return installs.install(
            found["source"], found["commit"], workers=self.workers, registry=self.registry, games_dir=self.games,
            allow_local=True, conflict=conflict, step=self.steps.append,
        )  # fmt: skip

    def overwrite(self, revision=None):
        root = Path(self.holder["root"])
        revision = revision or self.plan(self.holder["id"], root)["revision"]

        def trash(at, step):
            return deletion.delete(
                self.holder["id"], at, "everything", revision, registry=self.registry, workers=self.workers,
                games=self.games, home_of=self.home_of, step=step,
            )  # fmt: skip

        return self.install(self.elsewhere, Conflict("overwrite", self.holder["id"], trash=trash))

    def refused(self, code, step):
        with self.assertRaises(InstallError) as caught:
            step()
        self.assertEqual(caught.exception.code, code, caught.exception.details)
        return caught.exception

    def visible(self):
        return sorted(name for name in self.games.iterdir() if not name.name.startswith("."))


class Reading(ConflictCase):
    def test_inspect_names_the_game_you_have_and_what_overwrite_would_change(self):
        found = self.inspect(self.elsewhere)
        self.assertEqual(found["conflict"]["holder"]["title"], "Space Game")
        self.assertEqual(found["conflict"]["holder"]["root"], self.mine["root"])
        self.assertEqual(found["conflict"]["changes"]["game"], {"deleted": [], "replaced": [], "added": []})
        self.assertIsNone(found["conflict"]["changes"]["game+source"])  # it has no source to install
        taken = [{"id": self.holder["id"], "title": "Space Game"}]
        self.assertEqual(found["conflict"]["rename"], {"title": "Space Game (1)", "taken": taken})

    def test_nothing_chosen_is_refused_and_changes_nothing(self):
        self.refused("ALREADY_HAVE", lambda: self.install(self.elsewhere))
        self.assertEqual(self.visible(), [self.games / "Space Game"])

    def test_a_choice_about_another_game_is_refused(self):
        self.refused("CHANGED", lambda: self.install(self.elsewhere, Conflict("rename", "0" * 12)))
        self.assertEqual(self.visible(), [self.games / "Space Game"])


class Renaming(ConflictCase):
    def test_rename_installs_a_numbered_game_of_its_own_beside_yours(self):
        first = self.install(self.elsewhere, Conflict("rename", self.holder["id"]))
        second = self.install(self.elsewhere, Conflict("rename", self.holder["id"]))
        self.assertEqual((first["title"], second["title"]), ("Space Game (1)", "Space Game (2)"))
        self.assertEqual(
            self.visible(), [self.games / "Space Game", self.games / "Space Game (1)", self.games / "Space Game (2)"]
        )
        copy = Path(first["root"])
        card = game_card.load(copy)
        self.assertNotEqual(card["id"], "ab" * 16)
        self.assertEqual(card["remixOf"], {"id": "ab" * 16, "version": "0.1.0"})
        self.assertIsNone(release.installed(copy))  # a game of its own: no updates from the link
        self.assertEqual(
            layout.state(copy, layout.IMPORTED_FILE)["source"]["canonical"],
            self.inspect(self.elsewhere)["source"]["canonical"],
        )
        self.assertEqual(game_card.load(Path(self.mine["root"]))["title"], "Space Game")

    def test_rename_installs_as_the_title_the_user_chose(self):
        done = self.install(self.elsewhere, Conflict("rename", self.holder["id"], title="Comet Drift"))
        self.assertEqual(done["title"], "Comet Drift")
        self.assertEqual(game_card.load(Path(done["root"]))["title"], "Comet Drift")
        self.assertEqual(self.visible(), [self.games / "Comet Drift", self.games / "Space Game"])
        offer = self.inspect(self.elsewhere)["conflict"]["rename"]
        taken = [
            {"id": game_id(done["root"]), "title": "Comet Drift"},
            {"id": self.holder["id"], "title": "Space Game"},
        ]
        self.assertEqual(offer, {"title": "Space Game (1)", "taken": taken})

    def test_a_title_another_library_game_has_is_refused_and_changes_nothing(self):
        for title in ("Space Game", "space GAME", "SPACE GAME"):
            conflict = Conflict("rename", self.holder["id"], title=title)
            with self.subTest(title=title):
                self.refused("TITLE_TAKEN", lambda conflict=conflict: self.install(self.elsewhere, conflict))
        self.assertEqual(self.visible(), [self.games / "Space Game"])

    def test_a_chosen_title_a_stray_folder_has_goes_into_a_numbered_folder(self):
        (self.games / "Comet Drift").mkdir()
        done = self.install(self.elsewhere, Conflict("rename", self.holder["id"], title="Comet Drift"))
        self.assertEqual((done["title"], Path(done["root"]).name), ("Comet Drift", "Comet Drift (1)"))

    def test_a_copy_title_skips_every_title_and_folder_taken(self):
        taken = {"Space Game", "space game (1)", "Space Game (3)"}
        self.assertEqual(install_conflict.copy_title("Space Game", taken), "Space Game (2)")
        self.assertEqual(install_conflict.copy_title("A" * 60, set()), "A" * 56 + " (1)")

    def test_letter_case_is_set_aside_as_the_page_sets_it_aside(self):
        self.assertEqual(install_conflict.fold("Straße"), install_conflict.fold("STRASSE"))
        self.assertEqual(install_conflict.fold("Maß"), install_conflict.fold("MAẞ"))
        self.assertEqual(install_conflict.copy_title("Kır", {"KIR (1)"}), "Kır (2)")  # the page folds ı to i too


class Overwriting(ConflictCase):
    def test_overwrite_puts_the_game_in_place_of_yours_and_yours_in_the_trash(self):
        done = self.overwrite()
        self.assertEqual(done["root"], self.mine["root"])
        self.assertEqual(self.visible(), [self.games / "Space Game"])
        self.assertIn("Space Game", self.trashed())
        record = release.installed(Path(done["root"]))
        self.assertEqual(record["source"]["canonical"], self.inspect(self.elsewhere)["source"]["canonical"])
        self.assertIn("deleting", self.steps)
        self.assertEqual(done["replaced"], {"id": self.holder["id"], "deleted": []})

    def test_overwrite_of_a_game_that_changed_since_the_plan_is_refused(self):
        self.refused("CHANGED", lambda: self.overwrite(revision="0" * 64))
        self.assertEqual(self.trashed(), set())
        record = release.installed(Path(self.mine["root"]))
        self.assertNotEqual(record["source"]["canonical"], self.inspect(self.elsewhere)["source"]["canonical"])

    def test_overwrite_of_a_game_open_in_a_chat_is_refused(self):
        self.workers.busy = InstallError("GAME_BUSY", "This game is open in a conversation.")
        self.refused("GAME_BUSY", self.overwrite)
        self.assertEqual(self.trashed(), set())


class Comparing(DeleteCase):
    def test_changes_name_each_file_and_each_folder_only_one_side_has(self):
        old, new = self.home.base / "old", self.home.base / "new"
        for root, files in (
            (
                old,
                {"game.json": "1", "notes.md": "x", "project/a.txt": "a", "build/game.gbc": "rom", ".hermretro/i": "1"},
            ),
            (new, {"game.json": "2", "build/game.gbc": "rom", "build/web/index.html": "w", "LICENSE": "MIT"}),
        ):
            for name, text in files.items():
                (root / name).parent.mkdir(parents=True, exist_ok=True)
                (root / name).write_text(text)
        self.assertEqual(
            install_conflict.changes(old, new),
            {"deleted": ["notes.md", "project/"], "replaced": ["game.json"], "added": ["LICENSE", "build/web/"]},
        )


if __name__ == "__main__":
    unittest.main()
