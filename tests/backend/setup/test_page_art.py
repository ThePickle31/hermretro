import base64
import os
import re
import tempfile
import threading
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

    def art_copy(self, tmp: str) -> Path:
        art = Path(tmp) / "art"
        (art / "providers").mkdir(parents=True)
        (art / "cart-hermretro.png").write_bytes(b"cart")
        (art / "providers" / "openai.png").write_bytes(b"logo")
        secret = Path(tmp) / "secret.svg"
        secret.write_bytes(b"secret")
        return art

    def test_a_linked_logo_is_left_out(self):
        with tempfile.TemporaryDirectory() as tmp:
            art = self.art_copy(tmp)
            (art / "providers" / "leak.svg").symlink_to(Path(tmp) / "secret.svg")
            (art / "providers" / "folder.png").mkdir()
            with mock.patch.object(paths, "ART_DIR", art):
                answer = ask()

        self.assertEqual(sorted(answer["logos"]), ["openai.png"])

    def test_a_linked_cartridge_logo_folder_or_art_folder_answers_unavailable(self):
        for linked in ("cart-hermretro.png", "providers", "."):
            with self.subTest(linked), tempfile.TemporaryDirectory() as tmp:
                art = self.art_copy(tmp)
                link = (art / linked).resolve()
                target = Path(tmp) / f"real-{link.name}"
                link.rename(target)
                link.symlink_to(target)
                with mock.patch.object(paths, "ART_DIR", art):
                    answer = ask()

                self.assertEqual((answer["ok"], answer["code"]), (False, "UNAVAILABLE"))

    @unittest.skipUnless(hasattr(os, "mkfifo"), "no FIFOs here")
    def test_a_fifo_cartridge_answers_unavailable_without_waiting_for_a_writer(self):
        with tempfile.TemporaryDirectory() as tmp:
            art = self.art_copy(tmp)
            (art / "cart-hermretro.png").unlink()
            os.mkfifo(art / "cart-hermretro.png")
            answers = []
            with mock.patch.object(paths, "ART_DIR", art):
                reader = threading.Thread(target=lambda: answers.append(ask()), daemon=True)
                reader.start()
                reader.join(timeout=10)

        self.assertFalse(reader.is_alive(), "the reader waits for a writer")
        self.assertEqual((answers[0]["ok"], answers[0]["code"]), (False, "UNAVAILABLE"))

    def test_missing_pictures_answer_unavailable(self):
        with tempfile.TemporaryDirectory() as tmp, mock.patch.object(paths, "ART_DIR", Path(tmp)):
            answer = ask()

        self.assertEqual((answer["ok"], answer["code"]), (False, "UNAVAILABLE"))


if __name__ == "__main__":
    unittest.main()
