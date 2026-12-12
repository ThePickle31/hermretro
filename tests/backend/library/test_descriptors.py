"""One rule names a game's project file (backend/catalog/descriptors.py), and every consumer takes it from there: the
library, the broker's selection of a game's conversation, the forced ROM path's project file, the layout check, the
install's classification of a payload against its card, and what a publish carries."""

import json
import os
import shutil
import unittest

from backend import catalog
from backend.broker.broker import Denied, Lane, game_rom_arguments
from backend.catalog import games, layout, project, release
from backend.catalog.install import install_check
from backend.library.publish import publish_copy
from tests.backend.broker.bare import EngineStub, bare_broker
from tests.support import isolated_home, make_game_folder

PROFILE = "/profiles/studio"
FILE, FOLDER, LINK = "file", "folder", "link"
GB_CARD, C_CARD = "gbstudio", "gbdk"
# (case, the folder's entries, its project file by the rule, what an install that infers its mode does with a GB Studio
# game's card and with a C game's card, the project file a publish of the folder carries or the code it refuses with)
CASES = (
    (
        "a folder named like a .gbsproj beside a gbdk.json",
        {"example.gbsproj": FOLDER, "gbdk.json": FILE},
        "gbdk.json",
        ("KIND", "BAD_PROJECT"),
        "gbdk.json",
    ),
    (
        "a folder named gbdk.json beside a .gbsproj",
        {"gbdk.json": FOLDER, "space.gbsproj": FILE},
        "space.gbsproj",
        ("game+source space.gbsproj", "KIND"),
        "space.gbsproj",
    ),
    ("a folder named like a .gbsproj alone", {"example.gbsproj": FOLDER}, None, ("BAD_PROJECT", "BAD_PROJECT"), ""),
    ("a folder named gbdk.json alone", {"gbdk.json": FOLDER}, None, ("BAD_PROJECT", "BAD_PROJECT"), ""),
    ("a .GBSPROJ", {"Space.GBSPROJ": FILE}, "Space.GBSPROJ", ("game+source Space.GBSPROJ", "KIND"), "Space.GBSPROJ"),
    ("a GBDK.JSON", {"GBDK.JSON": FILE}, "GBDK.JSON", ("KIND", "game+source GBDK.JSON"), "GBDK.JSON"),
    (
        "a GBDK.JSON beside a .GBSPROJ",
        {"GBDK.JSON": FILE, "Space.GBSPROJ": FILE},
        "Space.GBSPROJ",
        ("game+source Space.GBSPROJ", "KIND"),
        "Space.GBSPROJ",
    ),
    (
        "both files",
        {"space.gbsproj": FILE, "gbdk.json": FILE},
        "space.gbsproj",
        ("game+source space.gbsproj", "KIND"),
        "space.gbsproj",
    ),
    (
        "a link named like a .gbsproj beside a gbdk.json",
        {"alias.gbsproj": LINK, "gbdk.json": FILE},
        "alias.gbsproj",
        ("BAD_PROJECT", "KIND"),
        "SOURCE_UNREADABLE",
    ),
    (
        "a link named gbdk.json beside a .gbsproj",
        {"gbdk.json": LINK, "space.gbsproj": FILE},
        "space.gbsproj",
        ("game+source space.gbsproj", "KIND"),
        "space.gbsproj",
    ),
    (
        "a link named like a .gbsproj alone",
        {"alias.gbsproj": LINK},
        "alias.gbsproj",
        ("BAD_PROJECT", "KIND"),
        "SOURCE_UNREADABLE",
    ),
    ("a link named gbdk.json alone", {"gbdk.json": LINK}, "gbdk.json", ("KIND", "BAD_PROJECT"), "SOURCE_UNREADABLE"),
)


def lay_out(root, entries: dict, outside) -> None:
    for name, kind in entries.items():
        if kind == FOLDER:
            (root / name).mkdir()
            (root / name / "inside.json").write_text("{}")
        elif kind == LINK:
            (root / name).symlink_to(outside)
        else:
            (root / name).write_text(json.dumps({"name": "Space"}))


class OneRule(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base.resolve()  # macOS: /var is a link to /private/var
        self.registry = games.Registry(self.base / "lib")
        self.broker = bare_broker(games=self.registry)
        self.outside = self.base / "outside.json"
        self.outside.write_text(json.dumps({"name": "Elsewhere"}))

    def test_every_consumer_agrees_with_the_rule(self):
        for index, (case, entries, expected, inferred, published) in enumerate(CASES):
            with self.subTest(case):
                root = self.base / f"game-{index}"
                root.mkdir()
                lay_out(root, entries, self.outside)
                if not all(name in os.listdir(root) for name in entries):
                    self.skipTest("this filesystem does not keep the case of the names")
                chosen = root / expected if expected else None
                kind = None if expected is None else ("gbdk" if expected.lower() == "gbdk.json" else "gbstudio")
                self.assertEqual(catalog.game_project_file(root), chosen)
                self.assertEqual(project.game_kind(root), kind)
                selectable = chosen is not None and entries[expected] == FILE  # a link leads out of the game
                self.assertEqual(self.selected(root, f"chat-{index}"), str(chosen) if selectable else "REFUSED")
                for name in entries:
                    self.assertEqual(self.builds_from(root, name), name == expected, name)
                codes = [problem["code"] for problem in layout.check(root)["problems"]]
                self.assertEqual("NO_PROJECT" in codes, expected is None, codes)
                for card, taken in zip((GB_CARD, C_CARD), inferred, strict=True):
                    self.assertEqual(self.installed(root, entries, None, card), taken, card)
                    alone = "KIND" if expected is not None and kind != card else "game"
                    self.assertEqual(self.installed(root, entries, "game", card), alone, card)
                self.assertEqual(self.published(root), published)

    def selected(self, root, conversation) -> str:
        self.registry.upsert(str(root))
        self.registry.bind(games.game_id(root), conversation, PROFILE)
        lane = Lane((PROFILE, conversation))
        engine = lane.engine = EngineStub(root)
        try:
            self.broker.selection.select_bound_game(lane, engine)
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

    def installed(self, root, entries: dict, mode, card) -> str:
        """The mode the install takes the payload in, with the project file it carries, or the code it refuses with."""
        payload = self.base / "payload"
        game = self.base / "taken"
        for folder in (payload, game):
            shutil.rmtree(folder, ignore_errors=True)
        make_game_folder(payload, c=card == C_CARD)
        lay_out(payload, entries, self.outside)
        taken, problems = install_check.take_payload(payload, game, mode)
        if problems:
            return problems[0]["code"]
        self.assertEqual(install_check.check(game)["mode"], taken)
        carried = sorted(name for name in os.listdir(game) if catalog.descriptors.is_project_name(name))
        return f"{taken} {' '.join(carried)}".strip()

    def published(self, root) -> str:
        """The project file a publish of the folder copies, or the code it refuses with."""
        problems, _digest = publish_copy.snapshot(root, self.base / f"copy-{root.name}")
        if problems:
            return problems[0]["code"]
        return " ".join(name for name in release.files(root, source=True) if catalog.descriptors.is_project_name(name))


if __name__ == "__main__":
    unittest.main()
