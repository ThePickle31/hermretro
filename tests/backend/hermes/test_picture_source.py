import base64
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
REST = {"outputPath": "art/title.png", "width": 160}


class Game(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.game, self.outside = self.base / "game", self.base / "generated"
        self.game.mkdir()
        self.outside.mkdir()
        self.enterContext(mock.patch.object(hermes_host, "_chat_project", lambda *_ids: str(self.game)))
        self.sent = []
        self.reduce = picture_source.bringing_in(lambda args, **_kwargs: self.sent.append(args) or "sent")

    def call(self, **arguments):
        answer = self.reduce({**CALL, **arguments}, conversation_id="chat", session_id="chat")
        return answer if answer == "sent" else json.loads(answer)

    def sent_png(self):
        call = self.sent.pop()
        self.assertNotIn("sourcePath", call)
        return base64.b64decode(call.pop("sourcePng")), call

    def files(self):
        return sorted(path.relative_to(self.base).as_posix() for path in self.base.rglob("*") if path.is_file())


class APictureForTheEngine(Game):
    def test_a_png_from_outside_the_game_goes_as_its_bytes_and_nothing_is_written(self):
        (self.outside / "painting.png").write_bytes(PICTURE)
        before = self.files()
        self.assertEqual(self.call(sourcePath=str(self.outside / "painting.png")), "sent")
        self.assertEqual(self.sent_png(), (PICTURE, REST))
        self.assertEqual(self.files(), before)

    def test_a_png_in_the_game_is_read_where_it_is(self):
        (self.game / "painting.png").write_bytes(PICTURE)
        for source in ("painting.png", str(self.game / "painting.png")):
            self.assertEqual(self.call(sourcePath=source), "sent")
            self.assertEqual(self.sent.pop(), {**CALL, "sourcePath": source})

    def test_a_png_in_the_game_under_another_name_goes_as_its_bytes(self):
        (self.game / "scratch").mkdir()
        (self.game / "scratch/title.picture").write_bytes(PICTURE)
        self.assertEqual(self.call(sourcePath="scratch/title.picture"), "sent")
        self.assertEqual(self.sent_png(), (PICTURE, REST))

    def test_a_chat_with_no_game_is_left_for_the_engine_to_refuse(self):
        with mock.patch.object(hermes_host, "_chat_project", lambda *_ids: None):
            self.assertEqual(self.call(sourcePath="/nowhere/painting.png"), "sent")
        self.assertEqual(self.sent, [{**CALL, "sourcePath": "/nowhere/painting.png"}])

    def test_what_cannot_be_read_is_refused_and_nothing_is_sent(self):
        (self.outside / "painting.png").write_bytes(PICTURE)
        (self.outside / "notes.png").write_bytes(b"not a picture")
        before = self.files()
        for code, source in (
            ("PICTURE_IS_A_LINK", "https://example.com/painting.png"),
            ("PICTURE_NOT_FOUND", str(self.outside / "missing.png")),
            ("PICTURE_NOT_FOUND", str(self.outside)),
            ("PICTURE_FORMAT", str(self.outside / "notes.png")),
        ):
            with self.subTest(source):
                answer = self.call(sourcePath=source)
                self.assertEqual((answer["ok"], answer["code"]), (False, code))
                self.assertIn("nextStep", answer)
        with mock.patch.object(picture_source, "MAX_BYTES", len(PICTURE) - 1):
            self.assertEqual(self.call(sourcePath=str(self.outside / "painting.png"))["code"], "PICTURE_TOO_LARGE")
        self.assertEqual((self.sent, self.files()), ([], before))

    def test_a_jpeg_without_pillow_is_refused_with_what_to_do(self):
        (self.outside / "painting.jpg").write_bytes(b"\xff\xd8\xff\xe0" + b"\0" * 64)
        with mock.patch.dict(sys.modules, {"PIL": None}):
            answer = self.call(sourcePath=str(self.outside / "painting.jpg"))
        self.assertEqual(answer["code"], "PICTURE_FORMAT")
        self.assertIn("Convert it to a PNG", answer["error"])
        self.assertEqual(self.sent, [])

    def test_the_registered_tool_takes_the_step_and_its_schema_names_a_file_only(self):
        tool = next(tool for tool in hermes_tools.TOOLS() if tool.schema["name"] == "chromatic_graphics_reduce")
        parameters = tool.schema["parameters"]
        self.assertIn("JPEG or WebP", parameters["properties"]["sourcePath"]["description"])
        self.assertNotIn("sourcePng", parameters["properties"])
        self.assertEqual(parameters["required"], ["sourcePath", "outputPath"])
        answer = tool.make(mock.Mock())({**CALL, "sourcePath": "https://example.com/painting.png"})
        self.assertEqual(json.loads(answer)["code"], "PICTURE_IS_A_LINK")


@unittest.skipUnless(importlib.util.find_spec("PIL"), "this Python has no Pillow")
class APictureThatIsNotAPng(Game):
    def save(self, kind, size=(48, 40), **options):
        from PIL import Image

        path = self.outside / f"painting.{kind.lower()}"
        Image.new("RGB", size, (200, 40, 40)).save(path, kind, **options)
        return str(path)

    def sent_size(self):
        png, rest = self.sent_png()
        self.assertEqual((png[:8], rest), (PICTURE[:8], REST))
        return struct.unpack(">II", png[16:24])

    def test_a_jpeg_and_a_webp_go_as_a_png_of_the_same_size(self):
        for kind in ("JPEG", "WEBP"):
            with self.subTest(kind):
                self.assertEqual(self.call(sourcePath=self.save(kind)), "sent")
                self.assertEqual(self.sent_size(), (48, 40))
        (self.game / "painting.jpg").write_bytes((self.outside / "painting.jpeg").read_bytes())
        self.assertEqual(self.call(sourcePath="painting.jpg"), "sent")
        self.assertEqual(self.sent_size(), (48, 40))

    def test_a_photo_stored_on_its_side_goes_the_way_it_is_shown(self):
        from PIL import Image

        exif = Image.Exif()
        exif[0x0112] = 6
        self.assertEqual(self.call(sourcePath=self.save("JPEG", exif=exif)), "sent")
        self.assertEqual(self.sent_size(), (40, 48))

    def test_a_picture_too_large_or_broken_is_refused(self):
        source = self.save("JPEG")
        for limit in ({"MAX_PIXELS": 48 * 40 - 1}, {"MAX_SIDE": 47}):
            with self.subTest(limit), mock.patch.multiple(picture_source, **limit):
                self.assertEqual(self.call(sourcePath=source)["code"], "PICTURE_TOO_LARGE")
        (self.outside / "cut.webp").write_bytes(b"RIFF\x10\0\0\0WEBPVP8 ")
        self.assertEqual(self.call(sourcePath=str(self.outside / "cut.webp"))["code"], "PICTURE_FORMAT")
        self.assertEqual(self.sent, [])
