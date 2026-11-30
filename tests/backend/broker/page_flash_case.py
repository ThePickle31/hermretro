"""The page flash tests' case (backend/broker/page_flash.py): an isolated home, an installed game, a bare broker and
fake engine workers (page_device.py) with no device, no vendor CLI and no USB."""

import threading
import time
import unittest
from unittest import mock

from backend.broker import flash_follow
from backend.broker.lane import Denied
from backend.hermes import host as hermes_host
from backend.library import device_records, layout
from tests.backend.broker.bare import bare_broker
from tests.backend.broker.page_device import FakeDevice
from tests.support import isolated_home, make_installed_game

PROFILE = "/profiles/hermretro/plugin-data/hermretro"
REAL_MONOTONIC = time.monotonic


class PageFlashCase(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(mock.patch.object(flash_follow, "POLL_EVERY", 0.01))
        self.game, self.root = make_installed_game(self.home)
        self.identity = layout.game_identity(self.root)
        self.devices = [FakeDevice()]
        self.broker = self.make_broker()

    def make_broker(self):
        broker = bare_broker(
            games=hermes_host._registry(),
            hardware_lock=threading.Lock(),
            prepare_lock=threading.Lock(),
            install={"state": "idle"},
            install_lock=threading.Lock(),
            install_engine=None,
            last_activity=0.0,
        )
        broker.page_flash_init(self.home.base / "device")
        broker.new_engine = lambda _name, workspace=None: self.devices.pop(0) if self.devices else FakeDevice()
        return broker

    def act(self, action, **fields):
        return self.broker.page_flash({"action": action, **fields})

    def opened(self, **fields):
        answer = self.act(
            "devices", game=self.game, root=str(self.root), profile=PROFILE, hardware_enabled=True, **fields
        )
        self.assertTrue(answer["ok"], answer)
        return answer

    def confirmed(self):
        session = self.opened()["session"]
        answer = self.act("confirm", session=session, choice="1", profile=PROFILE)
        self.assertTrue(answer["ok"], answer)
        return session, answer

    def flash(self, session, confirm, hardware_enabled=True):
        return self.act("flash", session=session, confirm=confirm, profile=PROFILE, hardware_enabled=hardware_enabled)

    def settled(self, seconds=5.0):
        deadline = time.monotonic() + seconds
        while self.broker.page_session is not None and time.monotonic() < deadline:
            time.sleep(0.01)
        self.assertIsNone(self.broker.page_session, "the flash did not end")
        return device_records.page_record(self.broker.device_dir, self.identity)

    def refused(self, code, call):
        with self.assertRaises(Denied) as refused:
            call()
        self.assertEqual(refused.exception.code, code, str(refused.exception))
