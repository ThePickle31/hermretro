"""The Benchmark page's RPCs (backend/benchmark/rpcs.py): the flag comes before the store, and the store's
refusals are answers, not errors."""

import os
import sys
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend.benchmark import rpcs, store  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402

CTX = SimpleNamespace(get_config=lambda _key, default=None: default, profile_name="hermretro")
FACTORIES = (
    rpcs.rpc_benchmark,
    rpcs.rpc_benchmark_prompt_save,
    rpcs.rpc_benchmark_prompt_delete,
    rpcs.rpc_benchmark_setup_save,
    rpcs.rpc_benchmark_lineup_save,
    rpcs.rpc_benchmark_lineup_delete,
)


class BenchmarkRpcs(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).home
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "benchmark"}))
        os.environ.pop("HERMRETRO_EVERY_PROFILE", None)  # a developer's override would make every profile the studio

    def test_with_the_flag_off_nothing_is_read_or_made(self):
        with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": ""}), mock.patch.object(store, "read") as read:
            for factory in FACTORIES:
                answer = factory(CTX)({"store": store.store_id(), "name": "One", "text": "a"})
                self.assertEqual((answer["ok"], answer["code"]), (False, "FLAG_OFF"))
            read.assert_not_called()
        self.assertFalse((self.home / "benchmark").exists())

    def test_another_profile_reads_and_changes_nothing(self):
        store.save_setup(store.store_id(), {"prompt": None, "text": "the studio's words"})
        other = SimpleNamespace(get_config=CTX.get_config, profile_name="default")
        with mock.patch.object(store, "_open_folder") as opened:
            for factory in FACTORIES:
                answer = factory(other)({"store": store.store_id(), "name": "One", "text": "a"})
                self.assertEqual((answer["ok"], answer["code"]), (False, "NOT_STUDIO"))
            opened.assert_not_called()

    def test_a_prompt_is_saved_chosen_read_and_deleted(self):
        state = rpcs.rpc_benchmark(CTX)({})
        self.assertEqual(
            (state["ok"], state["prompts"], state["setup"]),
            (True, [], {"prompt": None, "text": "", "models": [], "effort": "high"}),
        )
        saved = rpcs.rpc_benchmark_prompt_save(CTX)({"store": state["store"], "name": "One", "text": "a"})
        self.assertEqual((saved["ok"], [p["name"] for p in saved["prompts"]]), (True, ["One"]))
        kept = rpcs.rpc_benchmark_setup_save(CTX)({"store": state["store"], "prompt": saved["prompt"], "text": "a!"})
        self.assertEqual(
            kept, {"ok": True, "setup": {"prompt": saved["prompt"], "text": "a!", "models": [], "effort": "high"}}
        )
        self.assertEqual(rpcs.rpc_benchmark(CTX)(None)["setup"], kept["setup"])
        gone = rpcs.rpc_benchmark_prompt_delete(CTX)({"store": state["store"], "id": saved["prompt"]})
        self.assertEqual(gone, {"ok": True, "prompts": []})

    def test_models_and_a_lineup_through_the_rpcs(self):
        state = rpcs.rpc_benchmark(CTX)({})
        pair = {"provider": "anthropic", "model": "claude-opus-5-5"}
        kept = rpcs.rpc_benchmark_setup_save(CTX)({"store": state["store"], "models": [pair], "effort": "max"})
        self.assertEqual((kept["setup"]["models"], kept["setup"]["effort"]), ([pair], "max"))
        # A page from before the models names the prompt alone: the models stay.
        older = rpcs.rpc_benchmark_setup_save(CTX)({"store": state["store"], "prompt": None, "text": "words"})
        self.assertEqual((older["setup"]["text"], older["setup"]["models"]), ("words", [pair]))
        saved = rpcs.rpc_benchmark_lineup_save(CTX)(
            {"store": state["store"], "id": None, "name": "One", "models": [pair]}
        )
        self.assertEqual((saved["ok"], rpcs.rpc_benchmark(CTX)({})["lineups"]), (True, saved["lineups"]))
        gone = rpcs.rpc_benchmark_lineup_delete(CTX)({"store": state["store"], "id": saved["lineup"]})
        self.assertEqual(gone, {"ok": True, "lineups": []})

    def test_refusals_are_answers_with_a_code(self):
        answer = rpcs.rpc_benchmark_setup_save(CTX)({"store": "elsewhere", "text": "a"})
        self.assertEqual((answer["ok"], answer["code"]), (False, "STORE_CHANGED"))
        answer = rpcs.rpc_benchmark_prompt_save(CTX)("not params")
        self.assertEqual((answer["ok"], answer["code"]), (False, "STORE_CHANGED"))

    def test_a_disk_failure_is_an_answer_too(self):
        with mock.patch.object(store, "save_setup", side_effect=OSError("disk full")):
            answer = rpcs.rpc_benchmark_setup_save(CTX)({"store": store.store_id(), "text": "a"})
        self.assertEqual((answer["ok"], answer["code"]), (False, "STATE_UNAVAILABLE"))


if __name__ == "__main__":
    unittest.main()
