import os
import subprocess
import sys
import unittest
from unittest import mock

from backend import benchmark
from backend.hermes import image_generation
from backend.system import paths
from tests.support import isolated_home, registered_hook


class _Ctx:
    def __init__(self, **settings):
        self.settings = settings

    def get_config(self, key, default=None):
        return self.settings.get(key, default)


class ImageGenerationInTheStudio(unittest.TestCase):
    def setUp(self):
        isolated_home(self)

    def ask(self, tool="image_generate", chat="chat", **settings):
        hook = registered_hook("pre_tool_call", _Ctx(**settings))
        return hook(tool_name=tool, args={"prompt": "a lighthouse"}, conversation_id=chat, session_id=chat)

    def test_it_runs_unless_the_setting_turns_it_off(self):
        self.assertIsNone(self.ask())
        self.assertIsNone(self.ask(image_generation=True))
        self.assertEqual(self.ask(image_generation=False), {"action": "block", "message": image_generation.OFF})
        self.assertIsNone(self.ask(tool="vision_analyze", image_generation=False))

    def test_a_benchmark_run_never_generates(self):
        with mock.patch.object(benchmark, "session_of", lambda ids: object() if "run" in ids else None):
            self.assertEqual(self.ask(chat="run"), {"action": "block", "message": image_generation.BENCHMARK})
            self.assertIsNone(self.ask(chat="chat"))

    def test_nothing_generates_while_a_command_line_benchmark_runs(self):
        marker = paths.hermretro_home() / image_generation.RUN_MARKER
        marker.parent.mkdir(parents=True, exist_ok=True)
        ended = subprocess.Popen([sys.executable, "-c", "pass"])
        ended.wait()
        for text, answer in (
            (str(os.getpid()), {"action": "block", "message": image_generation.BENCHMARK}),
            (str(ended.pid), None),
            ("not a process", None),
            ("9" * 40, None),
        ):
            with self.subTest(text):
                marker.write_text(text, encoding="ascii")
                self.assertEqual(self.ask(), answer)
        marker.unlink()
        self.assertIsNone(self.ask())
