import subprocess
import sys
import unittest
from unittest import mock

from backend import benchmark
from backend.hermes import image_generation
from backend.system import paths
from tests.support import isolated_home, registered_hook


HOLD = """
import fcntl, os, sys, time
fcntl.flock(os.open(sys.argv[1], os.O_RDWR), fcntl.LOCK_SH)
print("held", flush=True)
time.sleep(60)
"""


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
        lock = paths.bench_lock()
        lock.parent.mkdir(parents=True)
        lock.touch()
        self.assertIsNone(self.ask())
        runs = [subprocess.Popen([sys.executable, "-c", HOLD, lock], stdout=subprocess.PIPE) for _ in range(2)]
        for run in runs:
            self.addCleanup(run.stdout.close)
            self.addCleanup(run.kill)
            run.stdout.readline()
        self.assertEqual(self.ask(), {"action": "block", "message": image_generation.BENCHMARK})
        runs[0].kill()
        runs[0].wait()
        self.assertEqual(self.ask(), {"action": "block", "message": image_generation.BENCHMARK})
        runs[1].kill()
        runs[1].wait()
        self.assertIsNone(self.ask())
