"""The Games page's Install on Chromatic RPC (backend/library/device_rpcs.py): the studio profile only,
``hardware_enabled`` read from the RPC's own profile at each action, the game checked before the broker is asked, and
never a ROM path from the page. The broker is a fake: no device is reached."""

import os
import sys
import unittest
from contextlib import nullcontext
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.hermes import host as hermes_host  # noqa: E402 - the repository root goes on sys.path first
from backend.library import device_rpcs, layout  # noqa: E402
from tests.support import isolated_home, make_installed_game, make_rom  # noqa: E402


class DeviceInstall(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.asked = []
        self.answer = {"ok": True}
        self.enterContext(mock.patch.object(hermes_host, "ensure_broker", lambda: nullcontext()))
        self.enterContext(mock.patch.object(device_rpcs, "page_flash_request", self.broker))
        self.hardware = True
        self.studio = mock.Mock(profile_name="hermretro")
        self.studio.get_config = lambda key, default=None: self.hardware if key == "hardware_enabled" else default
        self.game, self.root = make_installed_game(self.home)

    def broker(self, _client, action, **fields):
        self.asked.append((action, fields))
        return self.answer

    def call(self, params, ctx=None):
        return device_rpcs.rpc_device_install(ctx or self.studio)(params)

    def test_the_studio_profile_only(self):
        other = mock.Mock(profile_name="work", get_config=lambda key, default=None: True)
        self.assertEqual(self.call({"action": "status"}, other)["code"], "NOT_STUDIO")
        with mock.patch.dict(os.environ, {"HERMRETRO_EVERY_PROFILE": "1"}):
            self.assertTrue(self.call({"action": "status"}, other)["ok"])

    def test_devices_names_the_game_and_its_folder_never_a_rom(self):
        self.call({"action": "devices", "game": self.game, "romPath": "/elsewhere/other.gb"})
        [(action, fields)] = self.asked
        self.assertEqual(action, "devices")
        self.assertEqual(fields["game"], self.game)
        self.assertEqual(fields["root"], str(self.root))
        self.assertEqual(fields["profile"], hermes_host._profile_identity())
        self.assertNotIn("romPath", fields)

    def test_hardware_enabled_is_read_at_each_action(self):
        self.hardware = False
        self.assertEqual(self.call({"action": "devices", "game": self.game})["code"], "HARDWARE_DISABLED")
        self.assertEqual(self.asked, [])
        self.call({"action": "flash", "session": "s", "confirm": "c"})
        self.assertIs(self.asked[-1][1]["hardware_enabled"], False)
        self.hardware = True
        self.call({"action": "flash", "session": "s", "confirm": "c"})
        self.assertIs(self.asked[-1][1]["hardware_enabled"], True)

    def test_a_game_that_may_not_flash_is_refused_before_the_broker(self):
        (self.root / "build" / "game.gbc").write_bytes(make_rom(fill=5))
        self.assertEqual(self.call({"action": "devices", "game": self.game})["code"], "ROM_CHANGED")
        self.assertEqual(self.asked, [])

    def test_a_refusal_from_the_broker_is_its_code_and_sentence(self):
        self.answer = {
            "ok": False,
            "dispatched": False,
            "denied": {"code": "CONFIRM_INVALID", "message": "Start again."},
        }
        answer = self.call({"action": "confirm", "session": "s", "choice": "1"})
        self.assertEqual(answer, {"ok": False, "code": "CONFIRM_INVALID", "error": "Start again."})

    def test_check_asks_by_the_games_identity(self):
        self.call({"action": "check", "game": self.game})
        self.assertEqual(self.asked, [("check", {"identity": layout.game_identity(self.root)})])

    def test_params_are_checked(self):
        for params in (
            {"action": "erase"},
            {"action": "confirm"},
            {"action": "flash", "session": "s"},
            {"action": "devices", "game": "x"},
        ):
            with self.subTest(params):
                self.assertEqual(self.call(params)["code"], "BAD_PARAMS")
        self.assertEqual(self.asked, [])


if __name__ == "__main__":
    unittest.main()
