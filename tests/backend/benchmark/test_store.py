"""The benchmark's saved prompts and remembered setup (backend/benchmark/store.py): what is kept, what is refused,
and that a file this version cannot use, or a link in a file's place, is never read or replaced."""

import json
import os
import sys
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend.benchmark import store  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402


class StoreCase(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).home
        self.folder = self.home / "benchmark"
        self.store = store.store_id()

    def refused(self, code, call, *args):
        with self.assertRaises(store.StoreError) as raised:
            call(*args)
        self.assertEqual(raised.exception.code, code)


class Reading(StoreCase):
    def test_a_first_read_answers_nothing_and_creates_nothing(self):
        self.assertEqual(
            store.read(),
            {
                "store": self.store,
                "prompts": [],
                "lineups": [],
                "setup": {"prompt": None, "text": "", "models": [], "effort": "high"},
            },
        )
        self.assertFalse(self.folder.exists())

    def test_what_was_saved_is_read_back(self):
        saved = store.save_prompt(self.store, None, "  Bolt Bounce ", "Make a platformer.")
        store.save_setup(self.store, {"prompt": saved["prompt"], "text": "Make a platformer. With a boss."})
        state = store.read()
        self.assertEqual([(p["name"], p["text"]) for p in state["prompts"]], [("Bolt Bounce", "Make a platformer.")])
        self.assertEqual(
            state["setup"],
            {"prompt": saved["prompt"], "text": "Make a platformer. With a boss.", "models": [], "effort": "high"},
        )
        self.assertEqual(json.loads((self.folder / "prompts.json").read_text(encoding="utf-8"))["version"], 1)

    def test_the_folder_and_its_files_are_private(self):
        store.save_setup(self.store, {"prompt": None, "text": "draft"})
        self.assertEqual(self.folder.stat().st_mode & 0o777, 0o700)
        self.assertEqual((self.folder / "last-setup.json").stat().st_mode & 0o777, 0o600)

    def test_text_is_stored_as_utf8_not_escapes(self):
        store.save_setup(self.store, {"prompt": None, "text": "🎮 jeu"})
        self.assertIn("🎮 jeu", (self.folder / "last-setup.json").read_text(encoding="utf-8"))


class Prompts(StoreCase):
    def test_saving_with_an_id_replaces_that_prompt_in_place(self):
        first = store.save_prompt(self.store, None, "One", "a")["prompt"]
        store.save_prompt(self.store, None, "Two", "b")
        prompts = store.save_prompt(self.store, first, "One again", "c")["prompts"]
        self.assertEqual(
            [(p["id"] == first, p["name"], p["text"]) for p in prompts], [(True, "One again", "c"), (False, "Two", "b")]
        )

    def test_a_name_is_unique_without_regard_to_case(self):
        first = store.save_prompt(self.store, None, "Bolt", "a")["prompt"]
        self.refused("INVALID", store.save_prompt, self.store, None, "bolt", "b")
        store.save_prompt(self.store, first, "BOLT", "c")  # its own name, recased

    def test_limits_are_refused_not_truncated(self):
        self.refused("INVALID", store.save_prompt, self.store, None, "   ", "a")
        self.refused("INVALID", store.save_prompt, self.store, None, "n" * 81, "a")
        self.refused("INVALID", store.save_prompt, self.store, None, "Name", "")
        self.refused("INVALID", store.save_prompt, self.store, None, "Name", "x" * 8_001)
        self.refused("INVALID", store.save_prompt, self.store, None, "Name", "lone \ud800 surrogate")
        self.refused("INVALID", store.save_prompt, self.store, "not-an-id", "Name", "a")
        self.refused("INVALID", store.save_setup, self.store, {"prompt": None, "text": "x" * 8_001})
        self.refused("INVALID", store.save_setup, self.store, {"prompt": 7, "text": "a"})
        self.assertFalse(self.folder.exists() and any(self.folder.iterdir()))

    def test_the_hundred_and_first_prompt_is_refused(self):
        with mock.patch.object(store, "MAX_PROMPTS", 2):
            store.save_prompt(self.store, None, "One", "a")
            store.save_prompt(self.store, None, "Two", "b")
            self.refused("INVALID", store.save_prompt, self.store, None, "Three", "c")

    def test_saving_a_deleted_prompt_does_not_bring_it_back(self):
        gone = store.save_prompt(self.store, None, "One", "a")["prompt"]
        self.assertEqual(store.delete_prompt(self.store, gone), {"prompts": []})
        self.refused("NOT_FOUND", store.save_prompt, self.store, gone, "One", "b")
        self.assertEqual(store.delete_prompt(self.store, gone), {"prompts": []})

    def test_a_deleted_prompt_leaves_the_remembered_text(self):
        chosen = store.save_prompt(self.store, None, "One", "a")["prompt"]
        store.save_setup(self.store, {"prompt": chosen, "text": "typed words"})
        store.delete_prompt(self.store, chosen)
        self.assertEqual(store.read()["setup"], {"prompt": None, "text": "typed words", "models": [], "effort": "high"})

    def test_remembering_an_unknown_prompt_keeps_only_the_text(self):
        kept = store.save_setup(self.store, {"prompt": "0123456789abcdef", "text": "words"})["setup"]
        self.assertEqual((kept["prompt"], kept["text"]), (None, "words"))


class Refusals(StoreCase):
    def test_a_change_read_from_another_store_is_refused_before_anything_is_made(self):
        for call, args in (
            (store.save_prompt, ("0" * 16, None, "One", "a")),
            (store.delete_prompt, (None, "0123456789abcdef")),
            (store.save_setup, ("", {"prompt": None, "text": "a"})),
        ):
            self.refused("STORE_CHANGED", call, *args)
        self.assertFalse(self.folder.exists())

    def test_the_store_is_this_folder(self):
        with mock.patch.dict(os.environ, {"HERMRETRO_HOME": str(self.home.parent / "another")}):
            self.assertNotEqual(store.store_id(), self.store)

    def unusable(self, name, body):
        self.folder.mkdir(parents=True, exist_ok=True)
        (self.folder / name).write_text(body, encoding="utf-8")
        before = (self.folder / name).read_bytes()
        self.refused("STATE_UNAVAILABLE", store.read)
        self.refused("STATE_UNAVAILABLE", store.save_setup, self.store, {"prompt": None, "text": "new"})
        if name == "prompts.json":  # the setup's own file does not stop a prompt being saved
            self.refused("STATE_UNAVAILABLE", store.save_prompt, self.store, None, "New", "new")
            self.refused("STATE_UNAVAILABLE", store.delete_prompt, self.store, "0" * 16)
        self.assertEqual((self.folder / name).read_bytes(), before)
        self.assertEqual(sorted(path.name for path in self.folder.iterdir()), [name])

    def test_a_newer_versions_file_is_never_replaced(self):
        self.unusable("prompts.json", json.dumps({"version": 2, "prompts": [], "lineups": ["kept"]}))

    def test_a_newer_setup_is_never_replaced(self):
        newer = {"version": 3, "prompt": None, "text": "", "models": [], "effort": "high", "repeats": 3}
        self.unusable("last-setup.json", json.dumps(newer))

    def test_a_broken_file_is_never_replaced(self):
        self.unusable("prompts.json", "{not json")

    def test_prompts_holding_null_are_unusable_not_absent(self):
        self.unusable("prompts.json", "null")

    def test_a_setup_holding_null_is_unusable_not_absent(self):
        self.unusable("last-setup.json", "null")

    def test_repeated_ids_or_names_are_refused(self):
        one = {"id": "0" * 16, "name": "One", "text": "a", "updated": 1}
        self.unusable("prompts.json", json.dumps({"version": 1, "prompts": [one, {**one, "name": "Two"}]}))

    def test_a_link_in_a_files_place_is_not_followed(self):
        secret = self.home.parent / "secret.json"
        secret.write_text(json.dumps({"version": 1, "prompts": []}), encoding="utf-8")
        self.folder.mkdir(parents=True)
        (self.folder / "prompts.json").symlink_to(secret)
        self.refused("STATE_UNAVAILABLE", store.read)
        self.refused("STATE_UNAVAILABLE", store.save_prompt, self.store, None, "One", "a")
        self.assertEqual(json.loads(secret.read_text(encoding="utf-8")), {"version": 1, "prompts": []})

    def test_a_link_in_the_folders_place_is_not_followed(self):
        elsewhere = self.home.parent / "elsewhere"
        elsewhere.mkdir()
        self.home.mkdir(parents=True, exist_ok=True)
        self.folder.symlink_to(elsewhere, target_is_directory=True)
        self.refused("STATE_UNAVAILABLE", store.read)
        self.refused("STATE_UNAVAILABLE", store.save_setup, store.store_id(), {"prompt": None, "text": "a"})
        self.assertEqual(list(elsewhere.iterdir()), [])

    def test_a_file_over_the_read_limit_is_refused(self):
        store.save_setup(self.store, {"prompt": None, "text": "words"})
        with mock.patch.object(store, "MAX_FILE_BYTES", 8):
            self.refused("STATE_UNAVAILABLE", store.read)


class Writing(StoreCase):
    def test_a_failed_write_leaves_the_file_and_no_temporary(self):
        store.save_setup(self.store, {"prompt": None, "text": "kept"})
        with mock.patch.object(store.os, "replace", side_effect=OSError("disk")), self.assertRaises(OSError):
            store.save_setup(self.store, {"prompt": None, "text": "lost"})
        self.assertEqual(store.read()["setup"]["text"], "kept")
        self.assertEqual(sorted(path.name for path in self.folder.iterdir()), ["last-setup.json"])

    def test_a_crashed_writes_temporary_is_cleared_by_the_next_write(self):
        store.save_setup(self.store, {"prompt": None, "text": "first"})
        (self.folder / ".benchmark-crashed").write_text("half", encoding="utf-8")
        store.save_setup(self.store, {"prompt": None, "text": "second"})
        self.assertEqual(sorted(path.name for path in self.folder.iterdir()), ["last-setup.json"])


if __name__ == "__main__":
    unittest.main()


OPUS = {"provider": "anthropic", "model": "claude-opus-5-5[1m]"}
SOL = {"provider": "openai-codex", "model": "gpt-6.1-sol"}


class Models(StoreCase):
    def test_a_save_changes_only_the_groups_it_names(self):
        store.save_setup(self.store, {"prompt": None, "text": "words", "models": [OPUS, SOL], "effort": "max"})
        self.assertEqual(
            store.save_setup(self.store, {"prompt": None, "text": "more words"})["setup"]["models"], [OPUS, SOL]
        )
        self.assertEqual(store.save_setup(self.store, {"models": [SOL]})["setup"]["text"], "more words")
        kept = store.save_setup(self.store, {"effort": "low"})["setup"]
        self.assertEqual(kept, {"prompt": None, "text": "more words", "models": [SOL], "effort": "low"})
        self.assertEqual(store.read()["setup"], kept)
        self.assertEqual(json.loads((self.folder / "last-setup.json").read_text(encoding="utf-8"))["version"], 2)

    def test_a_setup_from_before_the_models_reads_with_defaults_and_is_not_rewritten_by_a_read(self):
        self.folder.mkdir(parents=True)
        old = json.dumps({"version": 1, "prompt": None, "text": "from before"})
        (self.folder / "last-setup.json").write_text(old, encoding="utf-8")
        self.assertEqual(store.read()["setup"], {"prompt": None, "text": "from before", "models": [], "effort": "high"})
        self.assertEqual((self.folder / "last-setup.json").read_text(encoding="utf-8"), old)
        self.assertEqual(store.save_setup(self.store, {"models": [OPUS]})["setup"]["text"], "from before")

    def test_the_prompt_and_its_text_are_saved_together(self):
        self.refused("INVALID", store.save_setup, self.store, {"text": "alone"})
        self.refused("INVALID", store.save_setup, self.store, {"prompt": None})

    def test_models_and_effort_past_their_limits_are_refused(self):
        for models in (
            "anthropic",
            [OPUS, OPUS],
            [{"provider": "", "model": "m"}],
            [{"provider": "p", "model": "m" * 201}],
            [{"provider": "p", "model": "a\nb"}],
            [{"provider": "custom", "model": "whatever-the-config-points-at"}],
            [{"provider": "p", "model": f"m{index}"} for index in range(25)],
        ):
            self.refused("INVALID", store.save_setup, self.store, {"models": models})
        self.refused("INVALID", store.save_setup, self.store, {"effort": "ultra"})
        self.assertFalse(self.folder.exists() and (self.folder / "last-setup.json").exists())

    def test_a_pair_is_kept_as_given_with_nothing_else(self):
        kept = store.save_setup(self.store, {"models": [{**OPUS, "name": "Opus", "extra": 1}]})["setup"]["models"]
        self.assertEqual(kept, [OPUS])


class Lineups(StoreCase):
    def test_a_lineup_is_saved_replaced_and_deleted(self):
        saved = store.save_lineup(self.store, None, " Flagships ", [OPUS, SOL])
        self.assertEqual([(l["name"], l["models"]) for l in saved["lineups"]], [("Flagships", [OPUS, SOL])])
        replaced = store.save_lineup(self.store, saved["lineup"], "Flagships", [SOL])
        self.assertEqual((replaced["lineup"], replaced["lineups"][0]["models"]), (saved["lineup"], [SOL]))
        self.assertEqual(store.read()["lineups"], replaced["lineups"])
        self.assertEqual(store.delete_lineup(self.store, saved["lineup"]), {"lineups": []})
        self.assertEqual(store.delete_lineup(self.store, saved["lineup"]), {"lineups": []})
        self.refused("NOT_FOUND", store.save_lineup, self.store, saved["lineup"], "Flagships", [SOL])

    def test_a_lineup_needs_a_name_of_its_own_and_a_model(self):
        store.save_lineup(self.store, None, "Flagships", [OPUS])
        self.refused("INVALID", store.save_lineup, self.store, None, "flagships", [SOL])
        self.refused("INVALID", store.save_lineup, self.store, None, "Empty", [])
        self.refused("INVALID", store.save_lineup, self.store, None, "  ", [SOL])
        self.refused("STORE_CHANGED", store.save_lineup, "elsewhere", None, "Other", [SOL])
        self.refused("STORE_CHANGED", store.delete_lineup, "elsewhere", "0" * 16)

    def test_a_deleted_lineup_leaves_the_chosen_models(self):
        saved = store.save_lineup(self.store, None, "Flagships", [OPUS, SOL])
        store.save_setup(self.store, {"models": [OPUS, SOL]})
        store.delete_lineup(self.store, saved["lineup"])
        self.assertEqual(store.read()["setup"]["models"], [OPUS, SOL])

    def test_unusable_lineups_leave_the_prompts_and_the_setup_readable(self):
        store.save_setup(self.store, {"prompt": None, "text": "words"})
        (self.folder / "lineups.json").write_text('{"version": 2, "lineups": [], "newer": true}', encoding="utf-8")
        before = (self.folder / "lineups.json").read_bytes()
        state = store.read()
        self.assertEqual((state["lineups"], state["setup"]["text"]), (None, "words"))
        store.save_setup(self.store, {"prompt": None, "text": "still saved"})
        self.refused("STATE_UNAVAILABLE", store.save_lineup, self.store, None, "New", [OPUS])
        self.refused("STATE_UNAVAILABLE", store.delete_lineup, self.store, "0" * 16)
        self.assertEqual((self.folder / "lineups.json").read_bytes(), before)
