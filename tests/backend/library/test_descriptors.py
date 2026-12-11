"""One rule names a game's project file (backend/library/descriptors.py), and every consumer takes it from there: the
library, the broker's selection of a game's conversation, the forced ROM path's project file, the layout check and the
install's classification of a payload."""

import json
import os
import shutil
import unittest

from backend import library
from backend.broker.broker import Denied, Lane, game_rom_arguments
from backend.library import games, layout, project
from backend.library.install import install_check
from tests.backend.broker.bare import EngineStub, bare_broker
from tests.support import isolated_home, make_game_folder

PROFILE = "/profiles/studio"
FILE, FOLDER = "file", "folder"
CASES = (
    ("a folder named like a .gbsproj beside a gbdk.json", {"example.gbsproj": FOLDER, "gbdk.json": FILE}, "gbdk.json"),
    ("a folder named gbdk.json beside a .gbsproj", {"gbdk.json": FOLDER, "space.gbsproj": FILE}, "space.gbsproj"),
    ("a folder named like a .gbsproj alone", {"example.gbsproj": FOLDER}, None),
    ("a folder named gbdk.json alone", {"gbdk.json": FOLDER}, None),
    ("a .GBSPROJ", {"Space.GBSPROJ": FILE}, "Space.GBSPROJ"),
    ("a GBDK.JSON", {"GBDK.JSON": FILE}, "GBDK.JSON"),
    ("both files", {"space.gbsproj": FILE, "gbdk.json": FILE}, "space.gbsproj"),
)


def lay_out(root, entries: dict) -> None:
    for name, kind in entries.items():
        if kind == FOLDER:
            (root / name).mkdir()
            (root / name / "inside.json").write_text("{}")
        else:
            (root / name).write_text(json.dumps({"name": "Space"}))


class OneRule(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base.resolve()  # macOS: /var is a link to /private/var
        self.registry = games.Registry(self.base / "lib")
        self.broker = bare_broker(games=self.registry)

    def test_every_consumer_agrees_with_the_rule(self):
        for index, (case, entries, expected) in enumerate(CASES):
            with self.subTest(case):
                root = self.base / f"game-{index}"
                root.mkdir()
                lay_out(root, entries)
                if not all(name in os.listdir(root) for name in entries):
                    self.skipTest("this filesystem does not keep the case of the names")
                chosen = root / expected if expected else None
                kind = None if expected is None else ("gbdk" if expected.lower() == "gbdk.json" else "gbstudio")
                self.assertEqual(library.game_project_file(root), chosen)
                self.assertEqual(project.game_kind(root), kind)
                self.assertEqual(self.selected(root, f"chat-{index}"), str(chosen) if chosen else "REFUSED")
                for name in entries:
                    self.assertEqual(self.builds_from(root, name), name == expected, name)
                codes = [problem["code"] for problem in layout.check(root)["problems"]]
                self.assertEqual("NO_PROJECT" in codes, expected is None, codes)
                self.assertEqual(self.installed(root, entries, None), self.install_answer(kind, expected))
                self.assertEqual(self.installed(root, entries, "game"), "C_GAME" if kind == "gbdk" else "game")

    def selected(self, root, conversation) -> str:
        self.registry.upsert(str(root))
        self.registry.bind(games.game_id(root), conversation, PROFILE)
        lane = Lane((PROFILE, conversation))
        engine = lane.engine = EngineStub(root)
        try:
            self.broker.select_bound_game(lane, engine)
        except Denied as refused:
            self.assertEqual(refused.code, "PROJECT_RESELECT_REQUIRED")
            return "REFUSED"
        [(_tool, arguments)] = engine.calls
        return arguments["projectPath"]

    def builds_from(self, root, name) -> bool:
        try:
            game_rom_arguments(str(root), {"projectPath": name})
        except Denied as refused:
            self.assertEqual(refused.code, "ROM_PATH")
            return False
        return True

    def installed(self, root, entries: dict, mode) -> str:
        """The mode the install takes the payload in, with the project file it carries, or the code it refuses with."""
        payload = self.base / "payload"
        game = self.base / "taken"
        for folder in (payload, game):
            shutil.rmtree(folder, ignore_errors=True)
        make_game_folder(payload)
        lay_out(payload, entries)
        taken, problems = install_check.take_payload(payload, game, mode)
        if problems:
            return problems[0]["code"]
        self.assertEqual(install_check.check(game)["mode"], taken)
        carried = sorted(name for name in os.listdir(game) if library.is_project_name(name))
        return f"{taken} {' '.join(carried)}".strip()

    @staticmethod
    def install_answer(kind, expected) -> str:
        if kind == "gbdk":
            return "C_GAME"
        return f"game+source {expected}" if kind == "gbstudio" else "game"


if __name__ == "__main__":
    unittest.main()
