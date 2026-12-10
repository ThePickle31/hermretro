import importlib.util
import json
import struct
import sys
import unittest
from unittest import mock

from backend.hermes import host as hermes_host, picture_source, tools as hermes_tools
from tests.support import encode_png, isolated_home

PICTURE = encode_png(32, 24, lambda x, y: (200, 40 + x, 40 + y, 255))
CALL = {"sourcePath": "painting.png", "outputPath": "art/title.png", "width": 160}


class Game(unittest.TestCase):
    def setUp(self):
        base = isolated_home(self).base
        self.game, self.outside = base / "game", base / "generated"
        self.game.mkdir()
        self.outside.mkdir()
        self.enterContext(mock.patch.object(hermes_host, "_chat_project", lambda *_ids: str(self.game)))
        self.sent = []
        self.reduce = picture_source.bringing_in(lambda args, **_kwargs: self.sent.append(args) or "sent")

    def call(self, **arguments):
        answer = self.reduce({**CALL, **arguments}, conversation_id="chat", session_id="chat")
        return answer if answer == "sent" else json.loads(answer)

    def written(self):
        return sorted(path.relative_to(self.game).as_posix() for path in self.game.rglob("*") if path.is_file())


class BringingAPictureIn(Game):
    def test_a_png_from_outside_the_game_is_copied_in_beside_the_output(self):
        (self.outside / "painting.png").write_bytes(PICTURE)
        self.assertEqual(self.call(sourcePath=str(self.outside / "painting.png")), "sent")
        self.assertEqual(self.sent, [{**CALL, "sourcePath": "art/title.source.png"}])
        self.assertEqual((self.game / "art/title.source.png").read_bytes(), PICTURE)

    def test_a_png_in_the_game_is_read_where_it_is(self):
        (self.game / "painting.png").write_bytes(PICTURE)
        for source in ("painting.png", str(self.game / "painting.png")):
            self.assertEqual(self.call(sourcePath=source), "sent")
            self.assertEqual(self.sent.pop(), {**CALL, "sourcePath": source})
        self.assertEqual(self.written(), ["painting.png"])

    def test_a_chat_with_no_game_is_left_for_the_engine_to_refuse(self):
        with mock.patch.object(hermes_host, "_chat_project", lambda *_ids: None):
            self.assertEqual(self.call(sourcePath="/nowhere/painting.png"), "sent")
        self.assertEqual(self.sent, [{**CALL, "sourcePath": "/nowhere/painting.png"}])

    def test_what_cannot_be_brought_in_is_refused_and_nothing_is_written_or_sent(self):
        (self.outside / "painting.png").write_bytes(PICTURE)
        (self.outside / "notes.png").write_bytes(b"not a picture")
        outside = str(self.outside / "painting.png")
        for code, arguments in (
            ("PICTURE_IS_A_LINK", {"sourcePath": "https://example.com/painting.png"}),
            ("PICTURE_NOT_FOUND", {"sourcePath": str(self.outside / "missing.png")}),
            ("PICTURE_NOT_FOUND", {"sourcePath": str(self.outside)}),
            ("PICTURE_FORMAT", {"sourcePath": str(self.outside / "notes.png")}),
            ("INVALID_REDUCE_PATH", {"sourcePath": outside, "outputPath": "assets/backgrounds/title.png"}),
            ("INVALID_REDUCE_PATH", {"sourcePath": outside, "outputPath": "Build/title.png"}),
            ("INVALID_REDUCE_PATH", {"sourcePath": outside, "outputPath": "art/title.jpg"}),
            ("INVALID_REDUCE_PATH", {"sourcePath": outside, "outputPath": "../title.png"}),
        ):
            with self.subTest(arguments):
                answer = self.call(**arguments)
                self.assertEqual((answer["ok"], answer["code"]), (False, code))
                self.assertIn("nextStep", answer)
        with mock.patch.object(picture_source, "MAX_BYTES", len(PICTURE) - 1):
            self.assertEqual(self.call(sourcePath=outside)["code"], "PICTURE_TOO_LARGE")
        self.assertEqual((self.sent, self.written()), ([], []))

    def test_a_copy_already_there_is_kept(self):
        (self.outside / "painting.png").write_bytes(PICTURE)
        (self.game / "art").mkdir()
        (self.game / "art/title.source.png").write_bytes(b"an earlier picture")
        answer = self.call(sourcePath=str(self.outside / "painting.png"))
        self.assertEqual(answer["code"], "REDUCE_SOURCE_EXISTS")
        self.assertIn("art/title.source.png", answer["error"])
        self.assertEqual((self.game / "art/title.source.png").read_bytes(), b"an earlier picture")
        self.assertEqual(self.sent, [])

    def test_a_jpeg_without_pillow_is_refused_with_what_to_do(self):
        (self.outside / "painting.jpg").write_bytes(b"\xff\xd8\xff\xe0" + b"\0" * 64)
        with mock.patch.dict(sys.modules, {"PIL": None}):
            answer = self.call(sourcePath=str(self.outside / "painting.jpg"))
        self.assertEqual(answer["code"], "PICTURE_FORMAT")
        self.assertIn("Convert it to a PNG", answer["error"])
        self.assertEqual((self.sent, self.written()), ([], []))

    def test_the_registered_tool_takes_the_step_and_its_schema_says_so(self):
        tool = next(tool for tool in hermes_tools.TOOLS() if tool.schema["name"] == "chromatic_graphics_reduce")
        self.assertIn("JPEG or WebP", tool.schema["parameters"]["properties"]["sourcePath"]["description"])
        answer = tool.make(mock.Mock())({**CALL, "sourcePath": "https://example.com/painting.png"})
        self.assertEqual(json.loads(answer)["code"], "PICTURE_IS_A_LINK")


@unittest.skipUnless(importlib.util.find_spec("PIL"), "this Python has no Pillow")
class APictureThatIsNotAPng(Game):
    def save(self, kind):
        from PIL import Image

        path = self.outside / f"painting.{kind.lower()}"
        Image.new("RGB", (48, 40), (200, 40, 40)).save(path, kind)
        return str(path)

    def test_a_jpeg_and_a_webp_become_png_copies_of_the_same_size(self):
        for kind in ("JPEG", "WEBP"):
            with self.subTest(kind):
                self.assertEqual(self.call(sourcePath=self.save(kind), outputPath=f"art/{kind}.png"), "sent")
                self.assertEqual(self.sent.pop()["sourcePath"], f"art/{kind}.source.png")
                copy = (self.game / f"art/{kind}.source.png").read_bytes()
                self.assertEqual((copy[:8], struct.unpack(">II", copy[16:24])), (PICTURE[:8], (48, 40)))

    def test_a_picture_with_too_many_pixels_or_broken_is_refused_and_leaves_no_copy(self):
        with mock.patch.object(picture_source, "MAX_PIXELS", 48 * 40 - 1):
            self.assertEqual(self.call(sourcePath=self.save("JPEG"))["code"], "PICTURE_TOO_LARGE")
        (self.outside / "cut.webp").write_bytes(b"RIFF\x10\0\0\0WEBPVP8 ")
        self.assertEqual(self.call(sourcePath=str(self.outside / "cut.webp"))["code"], "PICTURE_FORMAT")
        self.assertEqual((self.sent, self.written()), ([], []))
