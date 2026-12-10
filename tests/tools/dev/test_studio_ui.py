import argparse
import contextlib
import io
import sys
import unittest
from pathlib import Path
from unittest import mock

TOP = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(TOP / "tools" / "dev"))
import studio
import studio_ui


def parsed(*words):
    parser = argparse.ArgumentParser()
    studio_ui.arguments(parser, (*studio_ui.VERBS, "run"))
    return parser.parse_args(list(words))


class UiTest(unittest.TestCase):
    def setUp(self):
        self.calls = []
        self.answers = {}
        self.enterContext(mock.patch.object(studio, "call", self.call))
        self.enterContext(mock.patch.object(studio, "held", contextlib.nullcontext))
        self.printed = io.StringIO()
        self.enterContext(contextlib.redirect_stdout(self.printed))

    def call(self, verb, **args):
        self.calls.append((verb, args))
        answer = self.answers.get(verb, {})
        if isinstance(answer, Exception):
            raise answer
        return answer

    def test_a_run_plays_its_steps_in_order_each_with_its_own_words(self):
        self.answers = {"shot": {"file": "/shots/card.png"}, "text": {"text": "- button Install"}}
        code = studio_ui.run(parsed("run", "go games", "click 'Tinker Shop'", "shot card --of .cs-card", "text"))
        self.assertEqual(code, 0)
        self.assertEqual(
            self.calls,
            [
                ("go", {"page": "games"}),
                ("click", {"target": "Tinker Shop"}),
                ("shot", {"name": "card", "full": False, "target": ".cs-card", "widths": None, "themes": None}),
                ("text", {"target": None}),
            ],
        )
        self.assertEqual(self.printed.getvalue(), "/shots/card.png\n- button Install\n")

    def test_a_failed_step_names_itself_and_ends_the_run(self):
        self.answers = {"click": studio.StudioError('nothing visible matches "Instal"')}
        with self.assertRaises(studio.StudioError) as failed:
            studio_ui.run(parsed("run", "go games", "click Instal", "shot after"))
        self.assertEqual(str(failed.exception), "step 'click Instal': nothing visible matches \"Instal\"")
        self.assertEqual([verb for verb, _ in self.calls], ["go", "click"])

    def test_a_mistyped_step_stops_the_run_before_its_first_step(self):
        with self.assertRaises(SystemExit), contextlib.redirect_stderr(io.StringIO()) as said:
            studio_ui.run(parsed("run", "go games", "clik Install"))
        self.assertEqual(self.calls, [])
        self.assertIn("clik", said.getvalue())

    def test_a_run_is_not_a_step(self):
        with self.assertRaises(SystemExit), contextlib.redirect_stderr(io.StringIO()):
            studio_ui.run(parsed("run", "run 'go games'"))
        self.assertEqual(self.calls, [])

    def test_a_shot_at_several_widths_and_themes_prints_every_picture(self):
        files = ["/shots/card.900.dark.png", "/shots/card.900.light.png"]
        self.answers = {"shot": {"files": files}}
        studio_ui.run(parsed("shot", "card", "--widths", "900", "--themes", "dark,light"))
        self.assertEqual(self.calls[0][1]["widths"], [900])
        self.assertEqual(self.calls[0][1]["themes"], ["dark", "light"])
        self.assertEqual(self.printed.getvalue().splitlines(), files)

    def test_a_single_verb_still_makes_one_call(self):
        self.answers = {"url": {"url": "http://127.0.0.1:1/#/hermretro"}}
        studio_ui.run(parsed("url"))
        self.assertEqual(self.calls, [("url", {})])
        self.assertEqual(self.printed.getvalue(), "http://127.0.0.1:1/#/hermretro\n")
