"""The ``compactions`` RPC: what a Build chat's compactions left the model, for the game's own chat only.

Run alone: python -m unittest tests.backend.history.test_compactions
"""

import unittest
from unittest import mock

from backend.hermes import api as hermes_api
from backend.hermes import host
from backend.history import rpcs
from tests.support import isolated_home


class Compactions(unittest.TestCase):
    def setUp(self):
        self.profile = isolated_home(self).base
        self.read = [{"at": 20000, "text": "[CONTEXT SUMMARY]: first"}]
        bindings = {
            "chat": ("game", {"id": "bolt", "session": {"storedId": "chat"}}),
            "new": ("pending", {"storedId": "new"}),
            "alias": ("game", {"id": "bolt", "session": {"storedId": "chat"}}),
        }
        for patch in (
            mock.patch.object(host, "_chat_binding", lambda stored, _session: bindings.get(stored, (None, None))),
            mock.patch.object(host, "_data_dir", lambda: self.profile / "plugin-data" / "hermretro"),
            mock.patch.object(hermes_api, "chat_compactions", lambda home, stored: self.read),
        ):
            patch.start()
            self.addCleanup(patch.stop)
        self.listed = rpcs.rpc_compactions(None)

    def test_a_game_s_chat_and_a_new_game_s_are_read_from_the_profile_s_store(self):
        asked = []
        with mock.patch.object(hermes_api, "chat_compactions", lambda home, stored: asked.append((home, stored)) or []):
            self.assertEqual(self.listed({"stored": "chat"}), {"ok": True, "compactions": []})
            self.assertEqual(self.listed({"stored": "new"}), {"ok": True, "compactions": []})
        self.assertEqual(asked, [(self.profile, "chat"), (self.profile, "new")])
        self.assertEqual(self.listed({"stored": "chat"})["compactions"], self.read)

    def test_a_store_that_cannot_be_read_is_not_a_chat_without_compactions(self):
        self.read = None
        self.assertEqual(self.listed({"stored": "chat"})["code"], "UNAVAILABLE")

    def test_only_a_build_chat_by_its_own_stored_id_is_read(self):
        for params in ({"stored": "x"}, {"stored": "alias"}, {"stored": 7}, {}, None):
            with self.subTest(params=params):
                self.assertEqual(self.listed(params)["code"], "NO_CHAT")


if __name__ == "__main__":
    unittest.main()
