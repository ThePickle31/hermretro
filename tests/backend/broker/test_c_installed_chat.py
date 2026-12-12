"""A game written in C installed from a link is built only with the user's consent, as a GB Studio game is: in its
chat and in the install's test build. The engine is a stub that answers a C build as the engine does."""

import os
from pathlib import Path

from backend.broker.broker import Denied
from backend.hermes import host
from backend.catalog import BUILD_SOURCES, freshness, game_card, release
from backend.catalog.install import install_build
from tests.backend.broker.test_installed_chat import Base, Engine
from tests.support import make_installed_game


class CEngine(Engine):
    """Its ``rom_build`` reports the digest of the sources it compiled, as the engine's C build does."""

    def call_tool(self, tool, arguments, timeout=None):
        answer = super().call_tool(tool, arguments, timeout)
        if tool == "rom_build":
            answer["structuredContent"]["builder"] = "gbdk"
            answer["_meta"] = {BUILD_SOURCES: freshness.source_digest(Path(self.root))}
        return answer


class CWithSource(Base):
    def setUp(self):
        super().setUp()
        self.game_id, self.root = make_installed_game(self.home, source=True, c=True, chat="st-c")
        self.real = os.path.realpath(self.root)
        self.engines = []

    def new_engine(self, _name, workspace=None):
        self.started.append(workspace)
        self.engines.append(CEngine(workspace or self.home.base, workspace))
        return self.engines[-1]

    def test_it_is_a_c_game_installed_with_its_source(self):
        self.assertEqual(release.installed(self.root)["mode"], "game+source")
        self.assertEqual(game_card.load(self.root)["kind"], "gbdk")
        self.assertTrue((Path(self.real) / "gbdk.json").is_file())

    def test_its_chat_builds_it_only_with_consent(self):
        self.refused("BUILD_NOT_ALLOWED", "st-c", "rom_build")
        self.refused("BUILD_NOT_ALLOWED", "st-c", "rom_build", {"sourcePath": "src/main.c"})
        install_build.allow(self.root)
        self.assertTrue(self.call("st-c", "rom_build")["ok"])

    def test_the_test_build_needs_consent_then_builds_its_gbdk_json(self):
        with self.assertRaises(Denied) as refused:
            self.broker.installed.test_build({"root": self.real})
        self.assertEqual(refused.exception.code, "BUILD_NOT_ALLOWED")
        self.assertEqual(self.started, [])
        install_build.allow(self.root)
        built = self.broker.installed.test_build({"root": self.real})
        record = release.installed(self.root)
        self.assertEqual((built["built"], built["matches"]), (True, True))
        self.assertEqual(record["testBuild"]["commit"], record["commit"])
        selected = [arguments for tool, arguments in self.broker_calls() if tool == "project_select"]
        self.assertEqual(selected, [{"projectPath": str(Path(self.real) / "gbdk.json")}])
        last = host.registry().get(self.game_id)["lastBuild"]
        self.assertEqual((last["ok"], last["sources"]), (True, record["sourceDigest"]))
        self.assertIsNot(release.local_edits(self.root), True)

    def test_an_edit_does_not_undo_the_consent(self):
        install_build.allow(self.root)
        (Path(self.real) / "src" / "main.c").write_text("void main(void) { int mine; }\n")
        self.assertTrue(self.call("st-c", "rom_build")["ok"])

    def broker_calls(self):
        return [call for engine in self.engines for call in engine.calls]


class CWithoutSource(Base):
    """A game written in C installed alone has no project here: the same ROM-only guard as any game alone."""

    def setUp(self):
        super().setUp()
        self.game_id, self.root = make_installed_game(self.home, c=True, chat="st-c-rom")
        self.real = os.path.realpath(self.root)
        self.rom = str(Path(self.real) / "build" / "game.gbc")

    def test_its_chat_plays_and_inspects_its_checked_rom_and_edits_or_builds_nothing(self):
        self.assertEqual(game_card.load(self.root)["kind"], "gbdk")
        self.assertTrue(self.call("st-c-rom", "rom_inspect", {"romPath": self.rom})["ok"])
        self.assertTrue(self.call("st-c-rom", "emulator_run", {"romPath": self.rom})["ok"])
        self.assertEqual(self.started, [self.real])
        for tool in ("rom_build", "asset_import", "variable_set"):
            self.refused("INSTALLED_WITHOUT_SOURCE", "st-c-rom", tool)
        with self.assertRaises(Denied) as refused:
            self.broker.installed.test_build({"root": self.real})
        self.assertEqual(refused.exception.code, "NOT_INSTALLED_WITH_SOURCE")
