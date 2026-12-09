import json
import os
import unittest
from pathlib import Path

from backend.hermes import host
from tests.support import isolated_home, make_library_game


class ToolResultPayload(unittest.TestCase):
    def test_json_text_a_dict_and_the_multimodal_summary_read_the_same(self):
        payload = {"structuredContent": {"success": True}}
        self.assertEqual(host.tool_result_payload(json.dumps(payload)), payload)
        self.assertEqual(host.tool_result_payload(payload), payload)
        envelope = {"_multimodal": True, "text_summary": json.dumps(payload), "content": []}
        self.assertEqual(host.tool_result_payload(envelope), payload)

    def test_anything_else_is_none(self):
        for result in (None, "not json", "[1, 2]", 3, {"_multimodal": True, "text_summary": None}):
            self.assertIsNone(host.tool_result_payload(result), result)


class LibraryGameFor(unittest.TestCase):
    def setUp(self):
        self.game, self.root = make_library_game(isolated_home(self))

    def test_the_project_or_a_path_inside_it_finds_the_game(self):
        real = Path(os.path.realpath(self.root))
        self.assertEqual(host.library_game_for([str(self.root)]), (self.game, real))
        inside = str(self.root / "build" / "web" / "rom.gb")
        self.assertEqual(host.library_game_for([None, 7, "", inside]), (self.game, real))

    def test_a_path_outside_every_game_finds_nothing(self):
        self.assertIsNone(host.library_game_for([str(self.root.parent), "/nowhere", None]))
