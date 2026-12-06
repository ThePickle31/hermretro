import hashlib
import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import plan_checks, playtest, playtest_tools  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.library.playtest_fakes import SESSION, PlaytestCase  # noqa: E402 - the repository root goes on sys.path first

TO_HALL = {"goal": {"scene": "Hall"}}
OIL = {"goal": {"variable": "Oil", "changes": True}, "avoid": [{"scene": "Far room"}]}


class GoalBinding(PlaytestCase):
    def tool(self, **args):
        return json.loads(playtest_tools.playtest_handler({"action": "bind", **args}, session_id="s1"))

    def test_a_check_binds_its_reach_steps_normalized_and_drops_its_result(self):
        bound = self.tool(
            check="T1",
            reach=[{"goal": {"scene": "  Hall "}}, {**OIL, "toward": {"x": 2047, "y": 0}, "budget": "extended"}],
        )
        self.assertTrue(bound["ok"], bound)
        binding = bound["binding"]
        self.assertEqual(binding["kind"], "reach")
        self.assertEqual(binding["reach"][0], TO_HALL)
        self.assertEqual(binding["reach"][1]["toward"], {"x": 2047, "y": 0})
        self.assertNotIn("recording", binding)
        stored = playtest.read(self.root)["bindings"][plan_checks.check_key("T1")]
        self.assertEqual(stored, binding)
        self.assertEqual(bound["bound"], ["T1"])

    def test_a_step_a_run_would_refuse_is_refused_at_bind_and_nothing_is_kept(self):
        cases = {
            "an empty stop": [{"goal": {}}],
            "two subjects": [{"goal": {"scene": "Hall", "variable": "Oil", "equals": 1}}],
            "a variable with no comparison": [{"goal": {"variable": "Oil"}}],
            "a scene with a comparison": [{"goal": {"scene": "Hall", "above": 2}}],
            "a blank name": [{"goal": {"scene": "   "}}],
            "a pixel past the map": [{"goal": {"player": "x", "above": 2048}}],
            "a value out of range": [{"goal": {"variable": "Oil", "equals": 40000}}],
            "changes false": [{"goal": {"variable": "Oil", "changes": False}}],
            "an unknown field": [{**TO_HALL, "margins": False}],
            "a toward off the map": [{**TO_HALL, "toward": {"x": -1, "y": 3}}],
            "an unknown budget": [{**TO_HALL, "budget": "forever"}],
            "seven avoids": [{**TO_HALL, "avoid": [{"scene": "Far room"}] * 7}],
            "nine steps": [TO_HALL] * 9,
            "no steps": [],
        }
        for label, reach in cases.items():
            with self.subTest(label):
                refused = self.tool(check="T1", reach=reach)
                self.assertEqual(refused["code"], "INVALID_BINDING", refused)
        self.assertEqual(playtest.read(self.root)["bindings"], {})

    def test_the_finishable_check_and_a_mixed_call_are_refused(self):
        self.assertIn("F1 binds the recording", self.tool(check="F1", reach=[TO_HALL])["error"])
        self.recording()
        mixed = self.tool(check="T1", recording=SESSION, reach=[TO_HALL])
        self.assertEqual(mixed["code"], "INVALID_BINDING")
        self.assertIn("unknown field 'reach'", mixed["error"])
        several = self.tool(bindings=[{"check": "T1", "reach": [TO_HALL]}, {"check": "T2", "toActionIndex": 3}])
        self.assertEqual(several["code"], "INVALID_BINDING")
        self.assertIn("T2: a binding has unknown field 'toActionIndex'", several["error"])
        self.assertEqual(playtest.read(self.root)["bindings"], {})

    def test_several_checks_bind_their_steps_in_one_call(self):
        bound = self.tool(bindings=[{"check": "T1", "reach": [TO_HALL]}, {"check": "T2", "reach": [TO_HALL, OIL]}])
        self.assertEqual([binding["id"] for binding in bound["bindings"]], ["T1", "T2"])

    def test_a_goal_bindings_revision_covers_its_steps_and_a_recordings_keeps_its_own(self):
        self.recording()
        recorded, _ = self.bind("T2")
        fields = [recorded.get(name) for name in playtest.REVISED]
        legacy = hashlib.sha256(json.dumps(fields, sort_keys=True).encode()).hexdigest()[:16]
        self.assertEqual(recorded["revision"], legacy)
        first = self.tool(check="T1", reach=[TO_HALL])["binding"]
        moved = {**first, "reach": [OIL]}
        self.assertNotEqual(playtest.revision(moved), first["revision"])
        self.assertEqual(playtest.revision({**first, "recording": "elsewhere"}), first["revision"])

    def test_the_reach_steps_budget_is_described_in_emulated_frames(self):
        budget = playtest_tools.PLAYTEST_TOOL["parameters"]["properties"]["reach"]["items"]["properties"]["budget"]
        self.assertEqual(budget["enum"], ["normal", "extended"])
        self.assertIn("360000", budget["description"])
        self.assertNotIn("30 s", budget["description"])


if __name__ == "__main__":
    unittest.main()
