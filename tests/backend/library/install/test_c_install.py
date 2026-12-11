"""Installing a game written in C from a link: the payload's project file and its card are read together, by the one
rule (a ``.gbsproj``, else a ``gbdk.json``), before anything is taken."""

import json
import os
import shutil
import zipfile
from pathlib import Path

from backend.library import layout, ownership, project, release
from backend.library.freshness import source_digest
from backend.library.install import install_build, install_check, installs
from backend.system import paths
from backend.system.host import ignores_case
from tests.backend.library.install.test_installs import Base
from tests.support import commit_all, make_game_repo

MAIN = "void main(void) {}\n"

C_FILES = [
    ".gitignore",
    ".hermretro/identity.json",
    ".hermretro/install.json",
    "CHANGELOG.md",
    "assets/music/theme.uge",
    "build/game.gbc",
    "cover.png",
    "game.json",
    "gbdk.json",
    "src/main.c",
    "src/sprites/hero.h",
]


def files(root: Path) -> list[str]:
    found = []
    for directory, _folders, names in os.walk(root):
        found += [Path(directory, name).relative_to(root).as_posix() for name in names]
    return sorted(name for name in found if not name.endswith(".lock"))


class CPayload(Base):
    def c_repo(self, name="dot-run", **card):
        repo, link = make_game_repo(self.repos, name=name, source=True, c=True, identifier=f"{len(name):02x}" * 16)
        (repo / "src" / "sprites").mkdir()
        (repo / "src" / "sprites" / "hero.h").write_text("extern const unsigned char hero[];\n")
        (repo / "assets" / "music").mkdir(parents=True)
        (repo / "assets" / "music" / "theme.uge").write_bytes(b"uge")
        if card:
            self.write_card(repo, **card)
        commit_all(repo, "written in C")
        return repo, link

    def committed(self, repo):
        commit_all(repo, "changed")
        return repo.resolve().as_uri()


class Installing(CPayload):
    def test_a_c_game_installs_with_its_source_its_kind_and_its_format(self):
        repo, link = self.c_repo()
        (repo / "assets" / "engine").mkdir()
        (repo / "assets" / "engine" / "engine.json").write_text("{}")  # a GB Studio game's own engine; not here
        link = self.committed(repo)
        found = self.inspect(link)
        self.assertTrue(found["ok"])
        self.assertEqual((found["mode"], found["format"], found["needsBuildConsent"]), ("game+source", 2, True))
        self.assertTrue(found["modes"]["game+source"]["ok"], found["modes"])
        self.assertFalse(found["containsCode"])
        result = self.install(link)
        root = Path(result["root"])
        self.assertEqual((result["mode"], result["testBuildDue"]), ("game+source", True))
        self.assertEqual(files(root), sorted([*C_FILES, "assets/engine/engine.json"]))
        card = self.card(root)
        self.assertEqual((card["kind"], card["format"], card["rom"]), ("gbdk", 2, "build/game.gbc"))
        self.assertEqual(project.game_kind(root), "gbdk")
        record = release.installed(root)
        self.assertEqual(record["fingerprint"], release.installed_digest(root, mode="game+source"))
        self.assertEqual(record["sourceDigest"], source_digest(root))
        self.assertIs(release.local_edits(root), False)
        self.assertTrue(ownership.editable(root))
        self.assertEqual(self.registry.game_for_root(str(root))["kind"], "gbdk")
        self.assertFalse(install_build.allowed(root), "not built before the user allows it")
        self.assertEqual(self.workers.built, [])

    def test_the_game_alone_keeps_its_cards_kind_and_format(self):
        _repo, link = self.c_repo()
        root = Path(self.install(link, mode="game")["root"])
        self.assertEqual(
            files(root),
            [".hermretro/identity.json", ".hermretro/install.json", "CHANGELOG.md", "build/game.gbc", "cover.png",
             "game.json"],
        )  # fmt: skip
        card = self.card(root)
        self.assertEqual((card["kind"], card["format"]), ("gbdk", 2))
        self.assertEqual(project.game_kind(root), "gbdk")
        self.assertFalse(ownership.editable(root))
        self.assertEqual(self.registry.game_for_root(str(root))["kind"], "gbdk")

    def test_its_review_archive_holds_its_own_kinds_files(self):
        repo, link = self.c_repo()
        (repo / "project").mkdir()
        (repo / "project" / "scene.gbsres").write_text("{}")
        commit_all(repo, "a stray GB Studio folder")
        self.inspect(link)
        [archive] = sorted(paths.install_review_dir().glob("*.zip*"))
        with zipfile.ZipFile(archive) as review:
            names = review.namelist()
        self.assertIn("gbdk.json", names)
        self.assertIn("src/sprites/hero.h", names)
        self.assertNotIn("project/scene.gbsres", names)

    def test_a_debug_folder_a_link_or_a_climbing_path_never_comes_in(self):
        repo, link = self.c_repo()
        (repo / "build" / "game.gbc.debug").mkdir()
        (repo / "build" / "game.gbc.debug" / "game.noi").write_text("DEF _x 0xC000\n")
        commit_all(repo, "symbols")
        root = Path(self.install(link)["root"])
        self.assertFalse((root / "build" / "game.gbc.debug").exists())
        repo, link = self.c_repo("linked")
        (repo / "src" / "secret.c").symlink_to("../../../../etc/hostname")
        commit_all(repo, "a link")
        self.assertIn(
            "LINK", self.refused("NOT_INSTALLABLE", lambda: self.install(link)).details["problems"][0]["code"]
        )
        self.refused("BAD_LINK", lambda: self.install(link + "#../dot-run"))


class Refusals(CPayload):
    def assert_refused(self, link, code):
        found = self.inspect(link)
        reports = [report for report in found.get("modes", {}).values() if report is not None] or [found]
        for report in reports:
            self.assertIn(code, [problem["code"] for problem in report["problems"]])
        self.assertIn(code, self.problems(link))
        self.assertEqual(self.visible(), [])

    def test_a_gbdk_json_needs_a_card_of_kind_gbdk(self):
        for name, kind in (("no-kind", None), ("studio-kind", "gbstudio")):
            with self.subTest(name):
                repo, _link = self.c_repo(name)
                self.write_card(repo, kind=kind)
                self.assert_refused(self.committed(repo), "KIND")

    def test_a_gbdk_json_needs_format_two(self):
        repo, _link = self.c_repo()
        self.write_card(repo, format=1)
        self.assert_refused(self.committed(repo), "FORMAT")

    def test_a_newer_format_needs_a_newer_hermretro(self):
        repo, _link = self.c_repo()
        self.write_card(repo, format=3)
        self.assert_refused(self.committed(repo), "NEWER_FORMAT")

    def test_a_gbsproj_is_a_gb_studio_game_whose_card_is_not_gbdk(self):
        repo, _link = self.c_repo()
        (repo / "space-game.gbsproj").write_text(json.dumps({"name": "Dot"}))
        link = self.committed(repo)
        self.assert_refused(link, "KIND")

    def test_both_project_files_are_a_gb_studio_game(self):
        repo, link = make_game_repo(self.repos, name="both", source=True)
        (repo / "gbdk.json").write_text("{}")
        (repo / "src").mkdir()
        (repo / "src" / "main.c").write_text("void main(void) {}\n")
        commit_all(repo, "both")
        root = Path(self.install(link)["root"])
        self.assertEqual(self.card(root)["kind"], "gbstudio")
        self.assertFalse((root / "gbdk.json").exists() or (root / "src").exists())

    def test_two_gbdk_json_in_two_letter_cases_never_reach_a_disk(self):
        if ignores_case(self.repos.parent):
            self.skipTest("this disk ignores letter case")
        repo, _link = self.c_repo()
        (repo / "GBDK.json").write_text("{}")
        link = self.committed(repo)
        self.assertIn("COLLISION", self.problems(link))

    def test_a_c_game_without_src_has_no_source(self):
        repo, _link = self.c_repo()
        shutil.rmtree(repo / "src")
        link = self.committed(repo)
        self.assertIn("NO_SOURCE", self.problems(link))
        self.assertEqual(Path(self.install(link, mode="game")["root"]).name, "Space Game")

    def test_a_card_of_kind_gbdk_without_any_project_installs_alone(self):
        repo, _link = self.c_repo()
        for name in ("src", "assets"):
            shutil.rmtree(repo / name)
        (repo / "gbdk.json").unlink()
        link = self.committed(repo)
        found = self.inspect(link)
        self.assertEqual((found["mode"], found["modes"]["game+source"]), ("game", None))
        root = Path(self.install(link)["root"])
        self.assertEqual((self.card(root)["kind"], self.card(root)["format"]), ("gbdk", 2))

    def test_a_gb_studio_game_of_the_new_format_still_installs(self):
        repo, link = make_game_repo(self.repos, name="studio", source=True)
        (repo / "game.json").write_text(json.dumps({**self.card(repo), "format": 2, "kind": "gbstudio"}))
        commit_all(repo, "format 2")
        self.assertEqual(self.card(self.install(link)["root"])["kind"], "gbstudio")

    def test_the_payload_rule_reads_names_as_the_engine_does(self):
        self.assertEqual(install_check.source_names(["a.gbsproj", "gbdk.json", "src"]),
                         (["a.gbsproj"], layout.SOURCE_FOLDERS))  # fmt: skip
        self.assertEqual(install_check.source_names(["GBDK.json", "src"]), (["GBDK.json"], layout.C_SOURCE_FOLDERS))
        self.assertEqual(install_check.source_names(["src"]), ([], layout.SOURCE_FOLDERS))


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
