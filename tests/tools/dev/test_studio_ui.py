import contextlib
import importlib.util
import io
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

TOP = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(TOP / "tools" / "dev"))
import studio
import studio_ui


_spec = importlib.util.spec_from_file_location("dev_cli", TOP / "tools" / "dev" / "__main__.py")
cli = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(cli)


def parsed(*words):
    return studio_ui.parsed(list(words))


class UiTest(unittest.TestCase):
    def setUp(self):
        self.calls = []
        self.answers = {}
        self.enterContext(mock.patch.object(studio, "call", self.call))
        self.enterContext(mock.patch.object(studio, "held", contextlib.nullcontext))
        self.sealed = self.enterContext(mock.patch.object(studio, "sealed"))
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

    def test_a_step_that_cannot_be_read_stops_the_run_before_its_first_step(self):
        for step in (
            "clik Install",
            "resize 9oo",
            "resize",
            "go",
            "click",
            "hover",
            "key",
            "key z --into .codex-game-view",
            "scroll",
            "scroll --by far",
            "say",
            "eval",
            "go ''",
            "say '  '",
            "click 'Tinker Shop",
            "shot card --widths wide",
            "shot card --themes blue",
            "run 'go games'",
        ):
            with self.subTest(step=step), self.assertRaises(studio.StudioError) as refused:
                studio_ui.run(parsed("run", "go games", step))
            self.assertTrue(str(refused.exception).startswith(f"step {step!r}: "), str(refused.exception))
            self.assertEqual(self.calls, [])

    def test_a_size_that_is_not_a_number_is_refused(self):
        with self.assertRaises(studio.StudioError) as refused:
            studio_ui.run(parsed("resize", "9oo"))
        self.assertIn("resize 900 700", str(refused.exception))
        self.assertEqual(self.calls, [])

    def test_a_shot_at_several_widths_and_themes_prints_every_picture(self):
        files = [f"/shots/card.{width}.{theme}.png" for theme in ("dark", "light") for width in (1440, 900)]
        self.answers = {"shot": {"files": files}}
        studio_ui.run(parsed("shot", "card", "--widths", "1440,900", "--themes", "dark,light"))
        self.assertEqual(self.calls[0][1]["widths"], [1440, 900])
        self.assertEqual(self.calls[0][1]["themes"], ["dark", "light"])
        self.assertEqual(self.printed.getvalue().splitlines(), files)

    def test_the_pointer_and_the_keys_are_driven_like_the_rest(self):
        studio_ui.run(
            parsed(
                "run",
                "hover 'Tinker Shop'",
                "scroll 'Comet Drift'",
                "scroll --by -300",
                "scroll .cs-shelf --by 400",
                "scroll .cs-shelf --by 0",
                "key ArrowRight z --ms 200",
                "key Control+a Backspace",
            )
        )
        self.assertEqual(
            self.calls,
            [
                ("hover", {"target": "Tinker Shop"}),
                ("scroll", {"target": "Comet Drift", "by": None}),
                ("scroll", {"target": None, "by": -300}),
                ("scroll", {"target": ".cs-shelf", "by": 400}),
                ("scroll", {"target": ".cs-shelf", "by": 0}),
                ("key", {"keys": ["ArrowRight", "z"], "ms": 200}),
                ("key", {"keys": ["Control+a", "Backspace"], "ms": None}),
            ],
        )

    def test_a_shot_named_with_a_folder_goes_there_and_a_bare_name_in_the_slot(self):
        folder = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.enterContext(contextlib.chdir(folder))
        studio_ui.run(parsed("run", "shot card", "shot round/card", f"shot {folder / 'after.png'}"))
        self.assertEqual(
            [words["name"] for _, words in self.calls],
            ["card", str(Path.cwd() / "round" / "card"), str(folder / "after.png")],
        )

    def test_a_time_limit_is_sent_only_when_one_is_given(self):
        studio_ui.run(
            parsed("run", "say Make it brighter. --timeout 900", "wait Export --timeout 600", "idle --timeout 30")
        )
        studio_ui.run(parsed("run", "say Make it brighter. --no-wait", "wait Export", "idle"))
        self.assertEqual(
            self.calls,
            [
                ("say", {"text": "Make it brighter.", "wait": True, "timeout": 900}),
                ("wait", {"target": "Export", "ms": None, "timeout": 600}),
                ("idle", {"timeout": 30}),
                ("say", {"text": "Make it brighter.", "wait": False}),
                ("wait", {"target": "Export", "ms": None}),
                ("idle", {}),
            ],
        )

    def test_a_gateway_that_can_reach_this_machines_logins_is_not_driven(self):
        self.sealed.side_effect = studio.StudioError("the sandbox's gateway can reach this machine's logins")
        for words in (("url",), ("run", "go games", "shot card")):
            with self.assertRaises(studio.StudioError):
                studio_ui.run(parsed(*words))
        self.assertEqual(self.calls, [])

    def test_words_and_options_come_in_any_order(self):
        with mock.patch.object(cli.shutil, "which", return_value="/bin/node"):
            self.assertEqual(cli.main(["ui", "say", "--no-wait", "Make", "it", "--timeout", "90", "brighter."]), 0)
        studio_ui.run(parsed("run", "shot --of .cs-card card", "type hello --into .box world --submit"))
        self.assertEqual(
            self.calls,
            [
                ("say", {"text": "Make it brighter.", "wait": False, "timeout": 90}),
                ("shot", {"name": "card", "full": False, "target": ".cs-card", "widths": None, "themes": None}),
                ("type", {"text": "hello world", "target": ".box", "submit": True}),
            ],
        )

    def test_words_after_a_double_dash_are_taken_as_written(self):
        with mock.patch.object(cli.shutil, "which", return_value="/bin/node"):
            self.assertEqual(cli.main(["ui", "--no-wait", "--", "say", "Explain", "--timeout", "90"]), 0)
            self.assertEqual(cli.main(["ui", "say", "--no-wait", "hi", "--", "--timeout", "90"]), 0)
        studio_ui.run(parsed("run", "--into .box -- type hello --submit", "type hello --into .box world -- --submit"))
        self.assertEqual(
            self.calls,
            [
                ("say", {"text": "Explain --timeout 90", "wait": False}),
                ("say", {"text": "hi --timeout 90", "wait": False}),
                ("type", {"text": "hello --submit", "target": ".box", "submit": False}),
                ("type", {"text": "hello world --submit", "target": ".box", "submit": False}),
            ],
        )

    def test_an_option_missing_its_value_before_a_double_dash_is_refused(self):
        with (
            mock.patch.object(cli.shutil, "which", return_value="/bin/node"),
            contextlib.redirect_stderr(io.StringIO()),
        ):
            with self.assertRaises(SystemExit):
                cli.main(["ui", "type", "hello", "--into", "--", ".box"])
        with self.assertRaises(studio.StudioError):
            studio_ui.run(parsed("run", "type hello --into -- .box"))
        self.assertEqual(self.calls, [])

    def test_a_single_verb_still_makes_one_call(self):
        self.answers = {"url": {"url": "http://127.0.0.1:1/#/hermretro"}}
        studio_ui.run(parsed("url"))
        self.assertEqual(self.calls, [("url", {})])
        self.assertEqual(self.printed.getvalue(), "http://127.0.0.1:1/#/hermretro\n")
