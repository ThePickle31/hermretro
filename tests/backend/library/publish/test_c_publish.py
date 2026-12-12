"""A game written in C goes out through the same check and push as a GB Studio game, to a GitHub of local bare
repositories, and comes back in through an install from that repository into another library."""

from pathlib import Path

from backend.hermes import host as hermes_host
from backend.catalog import game_card, ownership, play, project, release
from backend.catalog.games import Registry
from backend.catalog.install import install_build
from backend.library.install import installs
from tests.backend.library.install.test_installs import Workers
from tests.backend.library.publish.publish_fakes import REPO, PublishBase
from tests.backend.library.publish.test_c_ready import ready_c_game
from tests.support import git, make_library_game

C_CHAT = "c-chat"
PUBLISHED = [
    ".gitignore", "CHANGELOG.md", "LICENSE", "README.md", "art/sprites/hero.mjs", "assets/music/theme.uge",
    "build/game.gbc", "cover.png", "game.json", "gbdk.json", "src/main.c", "src/sprites/hero.h",
]  # fmt: skip
GB_STUDIO = [
    ".gitignore", "CHANGELOG.md", "LICENSE", "README.md", "build/game.gbc", "cover.png", "game.json",
    "project/scene.gbsres", "space-game.gbsproj",
]  # fmt: skip


class CGamePublish(PublishBase):
    def setUp(self):
        super().setUp()
        self.studio = self.root
        self.game_id, self.root = make_library_game(self.home, "Dot Run", c=True, chat=C_CHAT)
        for name, text in (
            ("src/sprites/hero.h", "extern const unsigned char hero[];\n"),
            ("assets/music/theme.uge", "uge"),
            ("art/sprites/hero.mjs", "export default 1;\n"),
            ("scratch/tool.py", "print(1)\n"),
            ("docs/plan.md", "# Plan\n"),
            ("captures/shot.png", "png"),
            ("src/main.c.bak", "old"),
            ("src/.hidden.c", "int hidden;\n"),
        ):
            (self.root / name).parent.mkdir(parents=True, exist_ok=True)
            (self.root / name).write_text(text)
        ready_c_game(self.root)
        self.rebuild()
        self.github_repo()
        self.games = self.home.base / "elsewhere-games"
        self.games.mkdir()
        self.other = Registry(self.home.base / "elsewhere-library")
        self.workers = Workers()

    def install_elsewhere(self, **options) -> dict:
        found = installs.inspect(self.remote(REPO).as_uri(), registry=self.other, allow_local=True)
        self.assertTrue(found["ok"], found)
        return installs.install(found["source"], found["commit"], workers=self.workers, registry=self.other,
                                games_dir=self.games, allow_local=True, **options)  # fmt: skip

    def test_check_and_push_carry_exactly_its_kinds_files(self):
        checked = self.call(C_CHAT, action="check")
        self.assertTrue(checked["ok"], checked["blocking"])
        self.assertEqual(checked["files"], PUBLISHED)
        answer = self.call(C_CHAT, action="push", repo=REPO, changes="First.")
        self.assertTrue(answer.get("ok"), answer)
        tree = git(self.remote(REPO), "ls-tree", "-r", "--name-only", answer["commit"]).splitlines()
        self.assertEqual(sorted(tree), PUBLISHED)
        record = release.published(self.root)
        self.assertEqual((record["version"], record["source"]), ("0.0.1", True))
        self.assertEqual(record["baseline"], release.payload_digest(self.root, source=True))
        self.assertEqual(game_card.load(self.root)["kind"], "gbdk")

    def test_a_c_game_is_held_to_its_build_before_it_goes_out(self):
        (self.root / "src" / "main.c").write_text("void main(void) { int changed; }\n")
        checked = self.call(C_CHAT, action="check")
        self.assertTrue(checked["ok"])
        self.assertIsNone(checked["rom"])
        blocking = self.call(C_CHAT, action="check", mode="game")["blocking"]
        self.assertIn("ROM_OLD", [item["code"] for item in blocking])
        refused = self.call(C_CHAT, action="push", repo=REPO, changes="First.", mode="game")
        self.assertEqual(refused["code"], "ROM_OLD")
        self.assertEqual(self.refs(), {})

    def test_published_it_installs_into_another_library_and_waits_for_consent_to_build(self):
        self.assertTrue(self.call(C_CHAT, action="push", repo=REPO, changes="First.")["ok"])
        done = self.install_elsewhere()
        root = Path(done["root"])
        self.assertEqual((done["mode"], done["testBuildDue"]), ("game+source", True))
        card = game_card.load(root)
        self.assertEqual((card["kind"], card["format"], card["gameVersion"]), ("gbdk", 2, "0.0.1"))
        self.assertEqual(card["romSha256"], game_card.load(self.root)["romSha256"])
        self.assertEqual(release.files(root, source=True), PUBLISHED)
        for name in PUBLISHED:
            if name not in (".gitignore", "game.json"):
                self.assertEqual((root / name).read_bytes(), (self.root / name).read_bytes(), name)
        record = release.installed(root)
        built = hermes_host.registry().get(self.game_id)["lastBuild"]
        self.assertEqual(record["sourceDigest"], built["sources"], "the ROM published is the build of its source")
        self.assertEqual(record["fingerprint"], release.installed_digest(root, mode="game+source"))
        self.assertEqual((play.verified(root) or {}).get("sha256"), built["sha256"])
        self.assertEqual(project.game_kind(root), "gbdk")
        self.assertTrue(ownership.editable(root))
        self.assertFalse(install_build.allowed(root))
        self.assertEqual(self.workers.built, [])

    def test_allowed_at_install_it_is_built_once(self):
        self.assertTrue(self.call(C_CHAT, action="push", repo=REPO, changes="First.")["ok"])
        done = self.install_elsewhere(allow_build=True)
        self.assertTrue(install_build.allowed(Path(done["root"])))
        self.assertEqual(self.workers.built, [done["root"]])

    def test_its_next_version_updates_the_install_and_go_back_restores_the_first(self):
        self.assertTrue(self.call(C_CHAT, action="push", repo=REPO, changes="First.")["ok"])
        root = Path(self.install_elsewhere()["root"])
        (root / "build" / "game.gbc.debug").mkdir()
        (root / "build" / "game.gbc.debug" / "game.noi").write_text("this computer's build")
        (self.root / "src" / "main.c").write_text("void main(void) { int second; }\n")
        self.rebuild()
        self.assertTrue(self.call(C_CHAT, action="push", changes="Second.")["ok"])
        updated = installs.update(root, workers=self.workers, registry=self.other, allow_local=True)
        self.assertTrue(updated["changed"], updated)
        self.assertEqual(game_card.load(root)["gameVersion"], "0.0.2")
        self.assertEqual((root / "src" / "main.c").read_text(), "void main(void) { int second; }\n")
        self.assertFalse((root / "build" / "game.gbc.debug").exists(), "the symbols of another ROM")
        back = installs.go_back(root, workers=self.workers, registry=self.other)
        self.assertTrue(back["changed"], back)
        self.assertEqual(game_card.load(root)["gameVersion"], "0.0.1")
        self.assertEqual((root / "src" / "main.c").read_text(), "void main(void) {}\n")
        noi = root / "build" / "game.gbc.debug" / "game.noi"
        self.assertEqual(
            noi.read_text(), "this computer's build", "the first version's ROM comes back with its symbols"
        )

    def test_a_gb_studio_games_publish_is_unchanged(self):
        checked = self.call(action="check")
        self.assertTrue(checked["ok"], checked["blocking"])
        self.assertEqual(checked["files"], GB_STUDIO)
        self.assertEqual(
            release.files(self.studio, source=False),
            [".gitignore", "CHANGELOG.md", "LICENSE", "README.md", "build/game.gbc", "cover.png", "game.json"],
        )
        self.assertEqual(checked["warnings"], [])
