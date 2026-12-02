"""host.make_pre_tool_call: hardware tools go through Hermes's approval prompt while hardware is on, and every push to
GitHub (chromatic_game_publish) goes through it whatever hardware says.

Run alone: python -m unittest tests.backend.hermes.test_hardware_approval
"""

import unittest

from backend.hermes import contracts, host
from backend.library import release
from tests.support import isolated_home, make_library_game


class _Ctx:
    def __init__(self, hardware):
        self.hardware = hardware

    def get_config(self, key, default=None):
        return self.hardware if key == "hardware_enabled" else default


def ask(tool, args, hardware=True, **kwargs):
    return host.make_pre_tool_call(_Ctx(hardware))(tool_name=tool, args=args, **kwargs)


class HardwareApproval(unittest.TestCase):
    def test_a_flash_asks_with_the_rom_and_a_key_for_that_request_only(self):
        args = {"requestId": "r1", "romPath": "/g/rom.gbc", "expectedSizeBytes": 32768, "expectedSha256": "ab"}
        answer = ask("chromatic_flash", args)
        self.assertEqual(answer["action"], "approve")
        self.assertIn("/g/rom.gbc", answer["message"])
        self.assertNotEqual(answer["rule_key"], ask("chromatic_flash", {**args, "requestId": "r2"})["rule_key"])

    def test_connecting_or_recording_the_capture_feed_asks_with_a_fresh_key_every_time(self):
        hook = host.make_pre_tool_call(_Ctx(True))

        def capture(**args):
            return hook(tool_name="chromatic_device_capture", args=args, tool_call_id="provider-reused-this-id")

        connect_args = {"action": "connect", "selection": {"videoLabel": "Chromatic - Player 01"}}
        connect = capture(**connect_args)
        self.assertEqual(connect["action"], "approve")
        self.assertIn("Chromatic - Player 01", connect["message"])
        self.assertIn("video and audio", capture(action="connect", selection={"audioId": "a"})["message"])
        self.assertNotEqual(connect["rule_key"], capture(**connect_args)["rule_key"])
        record_args = {"action": "start_recording", "durationMs": 60_000}
        record = capture(**record_args)
        self.assertEqual(record["action"], "approve")
        self.assertIn("60 s", record["message"])
        self.assertIn("1.5 s", capture(action="start_recording", durationMs=1500.0)["message"])
        self.assertIn("180 s", capture(action="start_recording", durationMs=True)["message"])
        self.assertNotEqual(record["rule_key"], capture(**record_args)["rule_key"])
        self.assertNotEqual(connect["rule_key"], record["rule_key"])

    def test_every_other_capture_action_and_a_malformed_one_does_not_ask(self):
        actions = next(t for t in contracts.pinned_tools() if t["name"] == "device_capture")["inputSchema"][
            "properties"
        ]
        others = set(actions["action"]["enum"]) - host._CAPTURE_APPROVAL_ACTIONS
        self.assertGreaterEqual(len(others), 10)
        for action in [*others, None, ["connect"], {"connect": 1}]:
            self.assertIsNone(ask("chromatic_device_capture", {"action": action}), action)

    def test_nothing_asks_while_hardware_is_off_or_for_other_tools(self):
        self.assertIsNone(ask("chromatic_device_capture", {"action": "connect"}, hardware=False))
        self.assertIsNone(ask("chromatic_flash", {}, hardware=False))
        self.assertIsNone(ask("chromatic_build", {}))


if __name__ == "__main__":
    unittest.main()


class PublishApproval(unittest.TestCase):
    """A push to GitHub asks every time, hardware or not, naming what goes out; check never asks."""

    def setUp(self):
        self.home = isolated_home(self)
        _, self.root = make_library_game(self.home, "Space Game", chat="chat-1")

    def ask(self, args, call="call-1", hardware=False):
        hook = host.make_pre_tool_call(_Ctx(hardware))
        return hook(tool_name="chromatic_game_publish", args=args, conversation_id="chat-1", session_id="chat-1",
                    tool_call_id=call)  # fmt: skip

    def test_a_push_asks_with_its_repo_version_licence_changelog_and_files_and_a_key_for_that_call_only(self):
        args = {"action": "push", "repo": "pixel-maker/Space-Game", "changes": "First release."}
        for hardware in (False, True):
            answer = self.ask(args, hardware=hardware)
            self.assertEqual(answer["action"], "approve")
        message = answer["message"]
        files = len(set(release.files(self.root, source=True)) | {"LICENSE"})
        for part in ("pixel-maker/Space-Game", "version: 0.0.1", "licence: MIT", '"First release."', f"files: {files}"):
            self.assertIn(part, message)
        self.assertNotEqual(answer["rule_key"], self.ask(args, call="call-2")["rule_key"], "never the same key twice")
        self.assertNotEqual(self.ask(args, call="")["rule_key"], self.ask(args, call="")["rule_key"])

    def test_an_updates_version_follows_the_last_publish_and_bump(self):
        release.record_publish(self.root, repo="pixel-maker/Space-Game", commit="c" * 40, version="0.0.4", source=True,
                               payload="p")  # fmt: skip
        self.assertIn("version: 0.0.5", self.ask({"action": "push", "changes": "More."})["message"])
        self.assertIn("version: 0.1.0", self.ask({"action": "push", "changes": "More.", "bump": "minor"})["message"])
        self.assertIn("pixel-maker/Space-Game", self.ask({"action": "push", "changes": "More."})["message"])

    def test_check_does_not_ask_and_another_chats_push_still_asks(self):
        self.assertIsNone(self.ask({"action": "check"}))
        hook = host.make_pre_tool_call(_Ctx(False))
        answer = hook(tool_name="chromatic_game_publish", args={"action": "push"}, conversation_id="other")
        self.assertEqual(answer["action"], "approve")
