"""Every hint the library gives the agent about a game, walked for a game of each kind: a game written in C never hears
a GB Studio-only word, and a GB Studio game never hears a C-only one (``kind_words``)."""

import json
import os
import shutil
import time
import unittest
from unittest import mock

from backend.hermes import host as hermes_host
from backend.hermes import results, workflow
from backend.library import hooks as library_hooks
from backend.catalog import plan_stages
from backend.library.workflow import stage_tools
from backend.library import tools as library_tools
from tests.backend.library.kind_words import foreign
from tests.support import complete_card, isolated_home, make_library_game

CHAT = "kind-chat"
KINDS = {"gbdk": True, "gbstudio": False}
SOURCE = {"gbdk": "src", "gbstudio": "project"}
GUIDANCE = {
    "first turn": ({}, True),
    "presented": ({"presented": {"t": 2}}, False),
    "plan first, bound": ({"initialPlan": True}, False),
    "build it, bound": ({"initialPlan": False}, False),
    "planned, building": ({"stages": {"approved": list(plan_stages.STAGES), "finishedAt": 1}}, False),
    **{
        f"{stage} review": ({"stages": {"approved": list(plan_stages.STAGES[:index])}}, False)
        for index, stage in enumerate(plan_stages.STAGES)
        if index
    },
}
BUILT = {"ok": True, "result": {"content": [], "structuredContent": {"success": True}}}


class KindHints(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        patch = mock.patch.object(hermes_host, "try_connect", lambda _dir: (None, None))
        patch.start()
        self.addCleanup(patch.stop)

    def game(self, kind):
        self.chat = f"{CHAT}-{kind}"
        _id, root = make_library_game(self.home, f"Hint {kind}", c=KINDS[kind], chat=self.chat)
        complete_card(root)
        return root

    def context(self, root, entry, first):
        registry = mock.Mock()
        registry.binding_for.return_value = ("game", {"title": "Hint", "projectRoot": str(root), **entry})
        with (
            mock.patch.object(hermes_host, "registry", return_value=registry),
            mock.patch.object(hermes_host, "profile_identity", return_value=None),
            mock.patch.object(plan_stages, "answered"),
        ):
            return library_hooks.build_context(session_id=CHAT, is_first_turn=first)["context"]

    def present(self):
        with mock.patch.object(
            library_tools.player_server, "get_server", **{"return_value.play_url.return_value": "http://player/"}
        ):
            answer = json.loads(library_tools.present_game_handler({}, conversation_id=self.chat, session_id=self.chat))
        return " ".join(str(answer.get(key) or "") for key in ("error", "nextStep"))

    def hints(self, kind) -> dict[str, str]:
        root = self.game(kind)
        found = {f"context, {name}": self.context(root, *case) for name, case in GUIDANCE.items()}
        game_json = root / "game.json"
        card = game_json.read_text()
        game_json.write_text(json.dumps({**json.loads(card), "tagline": ""}))
        found["present, card incomplete"] = self.present()
        game_json.write_text(card)
        later = time.time() + 60
        source = next(path for path in (root / SOURCE[kind]).rglob("*") if path.is_file())
        source.write_bytes(source.read_bytes() + b"\n")
        os.utime(source, (later, later))
        found["present, stale"] = self.present()
        shutil.rmtree(root / SOURCE[kind])
        with (
            mock.patch.object(library_tools.play, "playable_freshness", return_value=(True, None, None)),
            mock.patch.object(library_tools.direct_play, "playable", return_value=None),
            mock.patch.object(library_tools.pipeline, "gate", return_value=None),
        ):
            found["present, layout"] = self.present()
        for player in ({"ready": True}, None):
            built = {**BUILT, **({"player": player} if player else {})}
            found[f"rom_build, player {player}"] = results.encode(built, "chromatic_rom_build", None, False)
        found.update({f"plan, {code}": text for code, text in stage_tools.NEXT_STEPS.items()})
        held = {"approved": [], "held": True}
        found["plan, held"] = plan_stages.refusal(plan_stages.state({"stages": held}), "write_file")
        found["plan, waiting"] = plan_stages.refusal(
            plan_stages.state({"stages": {"approved": []}}), "chromatic_project_create"
        )
        return found

    def test_no_hint_names_the_other_kinds_ways(self):
        for kind in KINDS:
            for name, hint in self.hints(kind).items():
                with self.subTest(kind=kind, hint=name):
                    self.assertTrue(hint, "every case gives a hint")
                    self.assertEqual(foreign(kind, hint), [], hint)

    def test_the_walk_reaches_the_hints_that_differ_by_kind(self):
        c_game, gb_studio = self.hints("gbdk"), self.hints("gbstudio")
        self.assertIn("gbdk.json, its src/ folder", c_game["present, layout"])
        self.assertIn(".gbsproj, its project/ folder", gb_studio["present, layout"])
        self.assertIn(workflow.C_GAME_RULES, c_game["context, first turn"])
        self.assertIn(workflow.GAME_RULES, gb_studio["context, first turn"])
        for stage in ("art", "levels"):
            self.assertIn(workflow.KIND_STAGE_WORK["gbdk"][stage], c_game[f"context, {stage} review"])
            self.assertIn(workflow.KIND_STAGE_WORK["gbstudio"][stage], gb_studio[f"context, {stage} review"])
        self.assertIn("chromatic_rom_build", c_game["present, stale"])
        self.assertIn("chromatic_web_preview", gb_studio["present, stale"])
        self.assertIn("chromatic_game_info", c_game["present, card incomplete"])


if __name__ == "__main__":
    unittest.main()
