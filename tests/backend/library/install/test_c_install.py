import json
import os
from pathlib import Path

from backend.library import release
from backend.library.install import installs
from tests.backend.library.install.test_installs import Base
from tests.support import commit_all, make_game_repo

MAIN = "void main(void) {}\n"


class CGameInstall(Base):
    def c_repo(self, name, *, project="gbdk.json", kind=None):
        repo, link = make_game_repo(self.repos, name=name, source=True)
        (repo / "space-game.gbsproj").unlink()
        (repo / "src").mkdir()
        (repo / "src" / "main.c").write_text(MAIN)
        if project:
            (repo / project).write_text(json.dumps({"name": "Space Game"}))
        if kind:
            (repo / "game.json").write_text(json.dumps({**self.card(repo), "format": 2, "kind": kind}))
        commit_all(repo, "written in C")
        return link

    def test_a_game_written_in_c_is_refused_by_its_card_or_its_project_file(self):
        for name, options in (
            ("by-card", {"project": None, "kind": "gbdk"}),
            ("by-file", {}),
            ("by-capitals", {"project": "GBDK.json"}),
            ("by-both", {"kind": "gbdk"}),
        ):
            with self.subTest(name):
                self.assertIn("C_GAME", self.problems(self.c_repo(name, **options)))
        self.assertEqual(self.visible(), [])

    def test_a_gb_studio_game_of_the_new_format_still_installs(self):
        repo, link = make_game_repo(self.repos, name="studio", source=True)
        (repo / "game.json").write_text(json.dumps({**self.card(repo), "format": 2, "kind": "gbstudio"}))
        commit_all(repo, "format 2")
        self.assertEqual(self.card(self.install(link)["root"])["kind"], "gbstudio")


class LocalCSource(Base):
    """A game installed alone that gains a linked gbdk.json and a src/ folder here is a C game by its kind: those are
    the user's files, so an update and Go back ask before they replace the game, and Keep both keeps them."""

    def setUp(self):
        super().setUp()
        self.outside = self.home.base / "elsewhere.json"
        self.outside.write_text(json.dumps({"name": "Elsewhere"}))

    def installed(self):
        repo, link = make_game_repo(self.repos)
        root = Path(self.install(link)["root"])
        self.assertEqual(release.installed(root)["mode"], "game")
        return repo, root

    def add_c_source(self, root):
        (root / "src").mkdir()
        (root / "src" / "main.c").write_text(MAIN)
        (root / "gbdk.json").symlink_to(self.outside)

    def go_back(self, root, **options):
        return installs.go_back(root, workers=self.workers, registry=self.registry, **options)

    def test_the_fingerprint_counts_them(self):
        _, root = self.installed()
        self.assertIs(release.local_edits(root), False)
        self.add_c_source(root)
        self.assertIs(release.local_edits(root), True)
        linked = release.installed_digest(root, mode="game")
        (root / "gbdk.json").unlink()
        (root / "gbdk.json").symlink_to(self.home.base / "other.json")
        self.assertNotEqual(release.installed_digest(root, mode="game"), linked, "by its link text")
        (root / "gbdk.json").unlink()
        (root / "gbdk.json").write_text(json.dumps({"name": "Mine"}))
        regular = release.installed_digest(root, mode="game")
        (root / "src" / "main.c").write_text("void main(void) { while (1) {} }\n")
        self.assertNotEqual(release.installed_digest(root, mode="game"), regular, "src/ as the C build lists it")

    def test_an_update_asks_before_it_replaces_them(self):
        repo, root = self.installed()
        self.add_c_source(root)
        self.new_version(repo)
        asked = self.update(root)
        self.assertEqual((asked["ok"], asked["needsChoice"]), (False, True))
        self.assertEqual(((root / "src" / "main.c").read_text(), os.readlink(root / "gbdk.json")), self.mine())

    def test_go_back_asks_and_keep_both_keeps_them(self):
        repo, root = self.installed()
        self.new_version(repo)
        self.assertTrue(self.update(root)["changed"])
        self.add_c_source(root)
        asked = self.go_back(root)
        self.assertEqual((asked["ok"], asked["needsChoice"]), (False, True))
        remix = Path(self.go_back(root, choice="keep_both", expect=asked["expect"])["remix"])
        self.assertEqual(((remix / "src" / "main.c").read_text(), os.readlink(remix / "gbdk.json")), self.mine())
        self.assertFalse((root / "src").exists() or (root / "gbdk.json").is_symlink())

    def test_a_game_alone_with_no_local_files_asks_nothing(self):
        repo, root = self.installed()
        self.new_version(repo)
        self.assertTrue(self.update(root)["changed"])
        self.assertTrue(self.go_back(root)["changed"])

    def mine(self):
        return MAIN, str(self.outside)
