import threading
import time
import unittest
from unittest import mock

from backend.broker import flash_follow
from backend.broker.lane import Denied
from backend.hermes import host as hermes_host
from backend.catalog import device_records, layout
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
        self.ended, self.ending = threading.Condition(), 0
        self.broker = self.make_broker()

    def make_broker(self):
        broker = bare_broker(
            games=hermes_host.registry(),
            device_dir=self.home.base / "device",
        )
        broker.device_flash.recover()
        broker.lanes.new_engine = lambda _name, workspace=None: self.devices.pop(0) if self.devices else FakeDevice()
        end = broker.device_flash.end_session

        def counted(session):
            with self.ended:
                self.ending += 1
            try:
                end(session)
            finally:
                with self.ended:
                    self.ending -= 1
                    self.ended.notify_all()

        broker.device_flash.end_session = counted
        return broker

    def act(self, action, **fields):
        return self.broker.device_flash.handle({"action": action, **fields})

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
        with self.ended:
            ended = self.ended.wait_for(lambda: self.broker.device_flash.session is None and not self.ending, seconds)
        self.assertTrue(ended, "the flash did not end")
        return device_records.page_record(self.broker.device_flash.device_dir, self.identity)

    def refused(self, code, call):
        with self.assertRaises(Denied) as refused:
            call()
        self.assertEqual(refused.exception.code, code, str(refused.exception))
