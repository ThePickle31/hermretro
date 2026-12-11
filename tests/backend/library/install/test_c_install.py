import json

from tests.backend.library.install.test_installs import Base
from tests.support import commit_all, make_game_repo


class CGameInstall(Base):
    def c_repo(self, name, *, project="gbdk.json", kind=None):
        repo, link = make_game_repo(self.repos, name=name, source=True)
        (repo / "space-game.gbsproj").unlink()
        (repo / "src").mkdir()
        (repo / "src" / "main.c").write_text("void main(void) {}\n")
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
