"""The Games page's Delete RPC (backend/library/delete_rpcs.py): the studio profile only, the plan, and the delete as
a job the page follows."""

import os
import sys
import threading
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.hermes import api as hermes_api  # noqa: E402 - the repository root goes on sys.path first
from backend.hermes import host as hermes_host  # noqa: E402
from backend.library import delete_chats, delete_rpcs, jobs  # noqa: E402
from backend.system import trash  # noqa: E402
from tests.backend.library.delete_fakes import FakeHermes, FakeWorkers  # noqa: E402
from tests.support import isolated_home, make_library_game  # noqa: E402


def settle():
    for thread in threading.enumerate():
        if thread.name == "hermretro-job":
            thread.join()


class DeleteRpc(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(mock.patch.dict(jobs._jobs, clear=True))
        self.told = []
        self.enterContext(mock.patch.object(hermes_api, "broadcast", lambda event, payload: self.told.append(event)))
        self.hermes = FakeHermes()
        self.enterContext(mock.patch.object(delete_chats.api, "chat_footprints", self.hermes.footprints))
        self.enterContext(mock.patch.object(delete_chats.api, "delete_chat", self.hermes.delete))
        self.enterContext(mock.patch.object(delete_rpcs.game_workers, "BrokerWorkers", FakeWorkers))
        self.enterContext(mock.patch.object(trash, "_system", lambda: trash.Freedesktop))
        self.studio = mock.Mock(profile_name="hermretro", get_config=lambda key, default=None: default)
        self.game, self.root = make_library_game(self.home, chat="chat-1")
        self.hermes.add(Path(hermes_host._profile_identity()).parents[1], "chat-1")

    def call(self, params, ctx=None):
        return delete_rpcs.rpc_game_delete(ctx or self.studio)(params)

    def test_the_studio_profile_only(self):
        answer = self.call({"action": "plan", "id": self.game}, mock.Mock(profile_name="work"))
        self.assertEqual(answer["code"], "NOT_STUDIO")
        with mock.patch.dict(os.environ, {"HERMRETRO_EVERY_PROFILE": "1"}):
            self.assertTrue(self.call({"action": "plan", "id": self.game}, mock.Mock(profile_name="work"))["ok"])

    def test_the_plan_names_the_choices_the_trash_and_the_chats(self):
        plan = self.call({"action": "plan", "id": self.game})
        self.assertTrue(plan["ok"])
        self.assertEqual(plan["choices"], [{"part": "everything", "ok": True}])
        self.assertEqual(plan["trash"], {"ok": True})
        self.assertEqual([chat["ids"] for chat in plan["chats"]], [["chat-1"]])
        self.assertFalse(plan["busy"])
        self.assertRegex(plan["revision"], r"^[0-9a-f]{64}$")

    def test_the_delete_is_a_job(self):
        revision = self.call({"action": "plan", "id": self.game})["revision"]
        params = {
            "action": "delete",
            "requestId": "request-0001",
            "id": self.game,
            "part": "everything",
            "revision": revision,
        }
        answer = self.call(params)
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(answer["job"]["kind"], "delete")
        settle()
        [record] = jobs.status()
        self.assertEqual(record["state"], "succeeded", record)
        self.assertEqual(record["result"]["deleted"], ["chat-1"])
        self.assertIn("job", self.told)
        self.assertEqual(self.call(params)["job"]["state"], "succeeded")  # the same request is the same job

    def test_params_are_checked_before_anything_starts(self):
        for params in (
            {"action": "plan", "id": "nope"},
            {"action": "erase", "id": self.game},
            {"action": "delete", "requestId": "request-0002", "id": self.game, "part": "rom", "revision": "r"},
            {"action": "delete", "requestId": "request-0003", "id": self.game, "part": "everything"},
            {"action": "delete", "requestId": "x", "id": self.game, "part": "everything", "revision": "r"},
        ):
            with self.subTest(params):
                self.assertEqual(self.call(params)["code"], "BAD_PARAMS")
        self.assertEqual(jobs.status(), [])
        self.assertTrue(self.root.is_dir())


if __name__ == "__main__":
    unittest.main()
