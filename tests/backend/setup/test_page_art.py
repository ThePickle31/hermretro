import base64
import re
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.setup import rpcs as setup_rpcs
from backend.system import paths

BRAND_TABLE = paths.PLUGIN_ROOT / "page" / "shared" / "art" / "providers" / "index.js"


def ask():
    return setup_rpcs.rpc_page_art(None)({})


def decoded(url: str, kind: str) -> bytes:
    prefix = f"data:{kind};base64,"
    assert url.startswith(prefix), url[:40]
    return base64.b64decode(url[len(prefix) :])


class PageArt(unittest.TestCase):
    def test_the_cartridge_comes_as_its_own_png(self):
        answer = ask()

        self.assertTrue(answer["ok"])
        self.assertEqual(decoded(answer["cart"], "image/png"), (paths.ART_DIR / "cart-hermretro.png").read_bytes())

    def test_every_logo_the_page_names_comes_byte_for_byte_by_its_file_name(self):
        named = set(re.findall(r"\b(?:light|dark): '([\w.-]+)'", BRAND_TABLE.read_text(encoding="utf-8")))
        logos = ask()["logos"]

        self.assertIn("openai-dark.png", named)
        self.assertEqual(named - logos.keys(), set())
        for name in named:
            kind = "image/svg+xml" if name.endswith(".svg") else "image/png"
            self.assertEqual(decoded(logos[name], kind), (paths.ART_DIR / "providers" / name).read_bytes(), name)

    def test_missing_pictures_answer_unavailable(self):
        with tempfile.TemporaryDirectory() as tmp, mock.patch.object(paths, "ART_DIR", Path(tmp)):
            answer = ask()

        self.assertEqual((answer["ok"], answer["code"]), (False, "UNAVAILABLE"))


if __name__ == "__main__":
    unittest.main()
