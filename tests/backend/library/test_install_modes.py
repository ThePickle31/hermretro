"""Install modes (backend/library/installs.py, install_check.py): what the review reports for each, installing the game
alone from a repository with its source, NO_SOURCE, and updates that keep the mode.

Run alone: python -m unittest tests.backend.library.test_install_modes
"""

import json
import os
import shutil
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import release  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.library.test_installs import Base  # noqa: E402
from tests.support import commit_all, make_game_repo  # noqa: E402


class Reviewing(Base):
    def test_both_modes_are_reported_with_their_sizes(self):
        repo, link = make_game_repo(self.repos, source=True)
        (repo / "plugins").mkdir()
        (repo / "plugins" / "fx.c").write_text("void fx(void) {}")
        commit_all(repo, "a plugin")
        found = self.inspect(link)
        alone, source = found["modes"]["game"], found["modes"]["game+source"]
        self.assertTrue(alone["ok"] and source["ok"], found["modes"])
        self.assertLess(alone["size"], source["size"])
        self.assertTrue(found["containsCode"])
        self.assertEqual(found["plugins"], ["plugins/fx.c"])

    def test_a_broken_project_still_lets_the_game_install_alone(self):
        repo, link = make_game_repo(self.repos, source=True)
        (repo / "other.gbsproj").write_text("{}")  # two projects: the source cannot be taken
        commit_all(repo, "two projects")
        found = self.inspect(link)
        self.assertTrue(found["ok"])
        self.assertTrue(found["modes"]["game"]["ok"])
        self.assertEqual([p["code"] for p in found["modes"]["game+source"]["problems"]], ["PROJECTS"])
        root = Path(self.install(link, mode="game")["root"])
        self.assertEqual(release.installed(root)["mode"], "game")

    def test_a_game_without_source_offers_no_source_mode(self):
        _, link = make_game_repo(self.repos)
        found = self.inspect(link)
        self.assertIsNone(found["modes"]["game+source"])
        self.assertFalse(found["containsCode"])
        self.refused("NO_SOURCE", lambda: self.install(link, mode="game+source"))
        self.assertEqual(self.visible(), [])

    def test_the_card_the_review_shows(self):
        repo, link = make_game_repo(self.repos)
        self.write_card(repo, author="Someone", license="MIT")
        commit_all(repo, "author")
        found = self.inspect(link)
        self.assertEqual((found["author"], found["licence"], found["version"]), ("Someone", "MIT", "0.1.0"))

    def test_a_tree_problem_stops_both_modes(self):
        repo, link = make_game_repo(self.repos, source=True)
        os.symlink("/etc/passwd", repo / "cover-link.png")
        commit_all(repo, "link")
        found = self.inspect(link)
        self.assertFalse(found["ok"])
        self.assertIn("LINK", [problem["code"] for problem in found["problems"]])
        self.assertNotIn("modes", found)


class InstallingAlone(Base):
    def test_the_game_alone_from_a_repository_with_its_source_leaves_the_source(self):
        repo, link = make_game_repo(self.repos, source=True)
        (repo / "space-game.gbsproj").write_text("{not json")  # never read in game mode
        commit_all(repo, "broken project")
        result = self.install(link, mode="game")
        root = Path(result["root"])
        self.assertEqual(result["mode"], "game")
        self.assertFalse((root / "project").exists() or (root / "space-game.gbsproj").exists())
        record = release.installed(root)
        self.assertEqual((record["mode"], record["rom"]["published"]), ("game", True))

    def test_direct_callers_keep_the_folders_own_mode(self):
        _, link = make_game_repo(self.repos, source=True)
        self.assertEqual(release.installed(Path(self.install(link)["root"]))["mode"], "game+source")

    def test_an_unknown_mode_is_refused(self):
        _, link = make_game_repo(self.repos)
        self.refused("BAD_MODE", lambda: self.install(link, mode="rom"))

    def test_a_source_install_without_the_authors_checksum_is_not_published(self):
        repo, link = make_game_repo(self.repos, source=True)
        card = self.card(repo)
        del card["romSha256"]
        (repo / "game.json").write_text(json.dumps(card))
        commit_all(repo, "no checksum")
        record = release.installed(Path(self.install(link, mode="game+source")["root"]))
        self.assertIs(record["rom"]["published"], False)


class UpdatesKeepTheMode(Base):
    def new_version(self, repo):
        (repo / "CHANGELOG.md").write_text("# Changelog\n\n## 0.2.0\n")
        return commit_all(repo, "0.2.0")

    def test_a_game_installed_alone_updates_alone(self):
        repo, link = make_game_repo(self.repos, source=True)
        root = Path(self.install(link, mode="game")["root"])
        moved = self.new_version(repo)
        self.assertEqual(self.update(root)["commit"], moved)
        self.assertEqual(release.installed(root)["mode"], "game")
        self.assertFalse((root / "project").exists())

    def test_a_source_install_whose_repository_dropped_its_source_stays_as_it_is(self):
        repo, link = make_game_repo(self.repos, source=True)
        root = Path(self.install(link, mode="game+source")["root"])
        commit = release.installed(root)["commit"]
        os.remove(repo / "space-game.gbsproj")
        shutil.rmtree(repo / "project")
        commit_all(repo, "no source")
        self.refused("NO_SOURCE", lambda: self.update(root))
        self.assertEqual((release.installed(root)["commit"], (root / "project").is_dir()), (commit, True))

    def test_another_mode_is_refused_for_an_installed_game(self):
        _, link = make_game_repo(self.repos, source=True)
        self.install(link, mode="game")
        self.refused("MODE_DIFFERS", lambda: self.install(link, mode="game+source"))


if __name__ == "__main__":
    unittest.main()
