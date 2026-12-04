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
        self.assertEqual(store.read(), {"store": self.store, "prompts": [], "setup": {"prompt": None, "text": ""}})
        self.assertFalse(self.folder.exists())

    def test_what_was_saved_is_read_back(self):
        saved = store.save_prompt(self.store, None, "  Bolt Bounce ", "Make a platformer.")
        store.save_setup(self.store, saved["prompt"], "Make a platformer. With a boss.")
        state = store.read()
        self.assertEqual([(p["name"], p["text"]) for p in state["prompts"]], [("Bolt Bounce", "Make a platformer.")])
        self.assertEqual(state["setup"], {"prompt": saved["prompt"], "text": "Make a platformer. With a boss."})
        self.assertEqual(json.loads((self.folder / "prompts.json").read_text(encoding="utf-8"))["version"], 1)

    def test_the_folder_and_its_files_are_private(self):
        store.save_setup(self.store, None, "draft")
        self.assertEqual(self.folder.stat().st_mode & 0o777, 0o700)
        self.assertEqual((self.folder / "last-setup.json").stat().st_mode & 0o777, 0o600)

    def test_text_is_stored_as_utf8_not_escapes(self):
        store.save_setup(self.store, None, "🎮 jeu")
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
        self.refused("INVALID", store.save_setup, self.store, None, "x" * 8_001)
        self.refused("INVALID", store.save_setup, self.store, 7, "a")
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
        store.save_setup(self.store, chosen, "typed words")
        store.delete_prompt(self.store, chosen)
        self.assertEqual(store.read()["setup"], {"prompt": None, "text": "typed words"})

    def test_remembering_an_unknown_prompt_keeps_only_the_text(self):
        self.assertEqual(
            store.save_setup(self.store, "0123456789abcdef", "words"), {"setup": {"prompt": None, "text": "words"}}
        )


class Refusals(StoreCase):
    def test_a_change_read_from_another_store_is_refused_before_anything_is_made(self):
        for call, args in (
            (store.save_prompt, ("0" * 16, None, "One", "a")),
            (store.delete_prompt, (None, "0123456789abcdef")),
            (store.save_setup, ("", None, "a")),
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
        self.refused("STATE_UNAVAILABLE", store.save_setup, self.store, None, "new")
        if name == "prompts.json":  # the setup's own file does not stop a prompt being saved
            self.refused("STATE_UNAVAILABLE", store.save_prompt, self.store, None, "New", "new")
            self.refused("STATE_UNAVAILABLE", store.delete_prompt, self.store, "0" * 16)
        self.assertEqual((self.folder / name).read_bytes(), before)
        self.assertEqual(sorted(path.name for path in self.folder.iterdir()), [name])

    def test_a_newer_versions_file_is_never_replaced(self):
        self.unusable("prompts.json", json.dumps({"version": 2, "prompts": [], "lineups": ["kept"]}))

    def test_a_newer_setup_is_never_replaced(self):
        self.unusable("last-setup.json", json.dumps({"version": 2, "prompt": None, "text": "", "models": ["kept"]}))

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
        self.refused("STATE_UNAVAILABLE", store.save_setup, store.store_id(), None, "a")
        self.assertEqual(list(elsewhere.iterdir()), [])

    def test_a_file_over_the_read_limit_is_refused(self):
        store.save_setup(self.store, None, "words")
        with mock.patch.object(store, "MAX_FILE_BYTES", 8):
            self.refused("STATE_UNAVAILABLE", store.read)


class Writing(StoreCase):
    def test_a_failed_write_leaves_the_file_and_no_temporary(self):
        store.save_setup(self.store, None, "kept")
        with mock.patch.object(store.os, "replace", side_effect=OSError("disk")), self.assertRaises(OSError):
            store.save_setup(self.store, None, "lost")
        self.assertEqual(store.read()["setup"]["text"], "kept")
        self.assertEqual(sorted(path.name for path in self.folder.iterdir()), ["last-setup.json"])

    def test_a_crashed_writes_temporary_is_cleared_by_the_next_write(self):
        store.save_setup(self.store, None, "first")
        (self.folder / ".benchmark-crashed").write_text("half", encoding="utf-8")
        store.save_setup(self.store, None, "second")
        self.assertEqual(sorted(path.name for path in self.folder.iterdir()), ["last-setup.json"])


if __name__ == "__main__":
    unittest.main()
