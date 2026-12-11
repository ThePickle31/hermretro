"""Custom games decides only what a new game is made in. A game written in C is its own: its publish, its install
into another library, its update, Go back and a remix work the same with the switch on and off (every test of
test_c_publish and test_c_update, run each way)."""

import os
import unittest
from unittest import mock

from tests.backend.library.install import test_c_update
from tests.backend.library.publish import test_c_publish


class Switch:
    flags = ""

    def setUp(self):
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": self.flags}))
        super().setUp()


class PublishedWithTheSwitchOff(Switch, test_c_publish.CGamePublish):
    pass


class PublishedWithTheSwitchOn(Switch, test_c_publish.CGamePublish):
    flags = "custom_games"


class UpdatedWithTheSwitchOff(Switch, test_c_update.CUpdate):
    pass


class UpdatedWithTheSwitchOn(Switch, test_c_update.CUpdate):
    flags = "custom_games"


if __name__ == "__main__":
    unittest.main()
