"""The pre-publish scan (backend/library/publish_scan.py): secrets, home-folder paths and what an install would refuse,
in exactly the files a publish holds, read safely; and the snapshot's source digest (backend/library/publish_copy.py),
which reads the build's other sources just as safely.

Run alone: python -m unittest tests.backend.library.test_publish_scan
"""

import os
import sys
import time
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import freshness, install_check, publish_copy, publish_ready, release  # noqa: E402 - root first
from tests.backend.library.test_publish_ready import Base, codes  # noqa: E402
from tests.support import make_rom  # noqa: E402


class Scan(Base):
    def scanned(self, name: str, content, *, warnings=False) -> list[str]:
        path = self.root / "project" / name
        path.write_bytes(content if isinstance(content, bytes) else content.encode())
        found = publish_ready.publish_scan.scan(self.root, [f"project/{name}"])
        return codes(found["warnings" if warnings else "blocking"])

    def test_the_scan_finds_tokens_of_every_known_shape(self):
        tokens = {
            "classic": "gh" + "p_" + "a1B2c3D4" * 5,
            "app": "gh" + "s_" + "12345_eyJhbGciOiJSUzI1NiJ9.eyJpc3MiOiIxMjMifQ.c2lnbmF0dXJlLXZhbHVl",
            "aws": "AK" + "IA" + "ABCDEFGHIJ234567",
            "slack": "xo" + "xb-" + "123456789012-abcdefghij",
            "google": "AI" + "za" + "Sy" + "A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q",
            "api": "s" + "k-" + "proj-" + "A1b2C3d4E5f6G7h8I9j0",
            "key": "-----BEGIN RSA PRIVATE" + " KEY-----",
        }
        for name, token in tokens.items():
            self.assertEqual(self.scanned(f"{name}.gbsres", f'{{"note": "{token}"}}'), ["SECRET"], name)

    def test_the_scan_finds_assigned_secrets_but_not_words_or_ids(self):
        self.assertEqual(self.scanned("a.json", '{"apiKey": "Zq81xL0pW4mNc7Vb2Rt9"}'), ["SECRET"])
        self.assertEqual(self.scanned("b.env", "password=hunter2"), ["SECRET"], "a short password, said to be one")
        self.assertEqual(self.scanned("c.json", '{"password": "sw0rdfish"}'), ["SECRET"])
        self.assertEqual(self.scanned("d.gbsres", '{"token": "sceneTransitionFade"}'), [], "a word is not a secret")
        self.assertEqual(self.scanned("e.gbsres", '{"id": "9b7e6c2a-4f1d-4e8a-b3c5-1d2e3f4a5b6c"}'), [])

    def test_the_scan_finds_home_folders_and_not_urls_or_placeholders(self):
        self.assertEqual(self.scanned("a.gbsres", r'{"p": "c:\\users\\ada\\x.png"}'), ["HOME_PATH"], "any case")
        self.assertEqual(self.scanned("b.gbsres", '{"p": "/home/u/x.png"}'), ["HOME_PATH"])
        self.assertEqual(self.scanned("c.md", "see https://example.invalid/home/u/docs"), [], "a URL is no path")
        self.assertEqual(self.scanned("d.gbsres", '{"p": "/Users/you/x.png"}'), [], "a placeholder names no one")
        self.assertEqual(self.scanned("e.md", "kept in ~/games/space"), [], "a home-relative path names no one")
        with mock.patch.dict(os.environ, {"HOME": str(self.home.base / "you")}):
            self.assertEqual(self.scanned("f.md", f"at {self.home.base / 'you'}/x"), ["HOME_PATH"], "this user's own")

    def test_the_scan_reads_utf16_text_and_rom_strings_and_reports_what_it_cannot_read(self):
        token = "gh" + "p_" + "a1B2c3D4" * 5
        self.assertEqual(self.scanned("a.txt", f"note {token}".encode("utf-16")), ["SECRET"])
        self.assertEqual(self.scanned("b.txt", b"\xff\x00\xfe\x81 not text", warnings=True), ["NOT_TEXT"])
        rom = bytearray(make_rom())
        rom[0x200 : 0x200 + 40] = f"{token}".encode()[:40]
        self.rom.write_bytes(bytes(rom))
        self.assertIn("SECRET", codes(publish_ready.publish_scan.scan(self.root, ["build/game.gbc"])["blocking"]))
        (self.root / "project" / "linked").symlink_to(self.root / "project")
        self.assertEqual(
            codes(publish_ready.publish_scan.scan(self.root, ["project/linked/scene.gbsres"])["blocking"]),
            ["UNREADABLE"],
        )

    def test_a_long_line_costs_little(self):
        started = time.monotonic()
        self.scanned("long.gbsres", "a" * 200_000 + "=" + "b-" * 200_000 + ' "x": ' * 20_000)
        self.assertLess(time.monotonic() - started, 5)

    def test_gb_studios_backups_are_not_published(self):
        (self.root / "project" / "scene.gbsres.bak").write_text("{}")
        (self.root / "project" / "scene.gbsres.new").write_text("{}")
        self.assertNotIn("project/scene.gbsres.bak", release.files(self.root, source=True))
        self.assertNotIn("project/scene.gbsres.new", release.files(self.root, source=True))

    def test_the_scan_refuses_what_an_install_would_and_lists_plugin_code(self):
        big = self.root / "assets" / "music.uge"
        big.parent.mkdir()
        with big.open("wb") as stream:
            stream.truncate(21 * 1024 * 1024)
        (self.root / "plugins" / "fx" / "events").mkdir(parents=True)
        (self.root / "plugins" / "fx" / "events" / "eventShake.js").write_text("module.exports = {};")
        found = publish_ready.scan(self.root, source=True)
        self.assertEqual(codes(found["blocking"]), ["FILE_TOO_LARGE"])
        self.assertEqual(found["warnings"][0]["files"], ["plugins/fx/events/eventShake.js"])
        with mock.patch.object(publish_ready.publish_scan.install_check, "MAX_TOTAL_BYTES", 1024):
            self.assertIn("TOO_LARGE", codes(publish_ready.scan(self.root, source=False)["blocking"]))
        with mock.patch.object(publish_ready.publish_scan.install_check, "MAX_FILES", 2):
            self.assertIn("TOO_MANY", codes(publish_ready.scan(self.root, source=False)["blocking"]))


class LinksMetadataAndSize(Base):
    """What a hard link, a binary file's metadata and a too-big tree cannot carry out of the game."""

    def outside(self, text: str) -> Path:
        path = self.home.base / "private-notes.txt"
        path.write_text(text)
        return path

    def test_a_hard_link_is_refused_unread_by_the_scan_and_the_snapshot(self):
        os.link(self.outside("my bank pin is 1234"), self.root / "project" / "notes.gbsres")
        found = publish_ready.scan(self.root, source=True)["blocking"]
        self.assertEqual([(item["code"], item["path"]) for item in found], [("HARD_LINK", "project/notes.gbsres")])
        copy = self.home.base / "copy"
        with mock.patch.object(freshness, "file_sha256", side_effect=AssertionError("reopened")):
            problems, sources = publish_copy.snapshot(self.root, copy)
        self.assertEqual([(item["code"], item["path"]) for item in problems], [("HARD_LINK", "project/notes.gbsres")])
        self.assertFalse((copy / "project" / "notes.gbsres").exists(), "its bytes are never copied")
        self.assertIsNone(sources, "nor reopened for the digest")

    def test_binary_files_have_their_metadata_strings_scanned(self):
        token = "gh" + "p_" + "a1B2c3D4" * 5
        art = self.root / "assets" / "sprites"
        art.mkdir(parents=True)
        (art / "ship.png").write_bytes(
            b"\x89PNG\r\n\x1a\n\x00\x00\x00\x20tEXtComment\x00" + token.encode() + b"\x00\x01"
        )
        (art / "boom.wav").write_bytes(b"RIFF\x00\x01WAVEINFOISFT\x00/home/u/sounds/boom.wav\x00\xff")
        (art / "clean.png").write_bytes(bytes(range(256)) * 64)
        found = publish_ready.publish_scan.scan(
            self.root, [f"assets/sprites/{name}" for name in ("ship.png", "boom.wav", "clean.png")]
        )
        self.assertEqual(
            [(item["code"], item["path"]) for item in found["blocking"]],
            [("SECRET", "assets/sprites/ship.png"), ("HOME_PATH", "assets/sprites/boom.wav")],
        )

    def test_a_secret_or_home_path_is_found_across_any_length_of_printable_bytes(self):
        token = "gh" + "p_" + "a1B2c3D4" * 5
        art = self.root / "assets" / "sprites"
        art.mkdir(parents=True)
        for pad in (506, 4090, 70_000):  # the token or the path at, and far past, any window's edge
            (art / "ship.png").write_bytes(b"\x89PNG\x00" + b" " * pad + token.encode() + b"\x00")
            (art / "boom.wav").write_bytes(b"RIFF\x00" + b" " * (pad + 2) + b"/home/u/sounds/boom.wav\x00")
            found = publish_ready.publish_scan.scan(self.root, ["assets/sprites/ship.png", "assets/sprites/boom.wav"])
            self.assertEqual(codes(found["blocking"]), ["SECRET", "HOME_PATH"], pad)

    def test_the_snapshot_stops_before_it_would_cross_an_installs_limits(self):
        (self.root / "assets").mkdir()
        for number in range(4):
            (self.root / "assets" / f"music{number}.uge").write_bytes(b"x" * 4096)
        copy = self.home.base / "copy"
        with mock.patch.object(install_check, "MAX_TOTAL_BYTES", 6000):
            problems, _sources = publish_copy.snapshot(self.root, copy)
        self.assertEqual(codes(problems), ["TOO_LARGE"])
        written = sum(path.stat().st_size for path in copy.rglob("*") if path.is_file())
        self.assertLessEqual(written, 6000)
        with mock.patch.object(install_check, "MAX_FILES", 2):
            problems, _sources = publish_copy.snapshot(self.root, self.home.base / "copy-2")
        self.assertEqual(codes(problems), ["TOO_MANY"])
        self.assertFalse((self.home.base / "copy-2").exists(), "nothing is written")


class SourceDigest(Base):
    """The source digest a publish's ROM is judged by: the build's sources the publish leaves out are read like the
    ones it holds, and one that cannot be leaves it unknown."""

    outside = LinksMetadataAndSize.outside

    def digest(self) -> tuple[list[str], str | None]:
        with mock.patch.object(freshness, "file_sha256", side_effect=AssertionError("read outside the safe reader")):
            problems, sources = publish_copy.snapshot(self.root, self.home.base / f"copy-{time.monotonic_ns()}")
        return [(item["code"], item["path"]) for item in problems], sources

    def test_the_leftovers_count_in_the_digest_as_a_build_reads_them(self):
        (self.root / "project" / "scene.gbsres.bak").write_text("{}")
        self.assertEqual(self.digest(), ([], freshness.source_digest(self.root)))

    def test_a_leftover_that_is_a_hard_link_or_too_large_leaves_the_digest_unknown(self):
        leftover = self.root / "project" / "scene.gbsres.bak"
        os.link(self.outside("my bank pin is 1234"), leftover)
        self.assertEqual(self.digest(), ([("SOURCE_UNREADABLE", "project/scene.gbsres.bak")], None))
        leftover.unlink()
        leftover.write_bytes(b"x" * 4096)
        with mock.patch.object(publish_copy, "MAX_UNPUBLISHED_BYTES", 4000):
            self.assertEqual(self.digest(), ([("SOURCE_UNREADABLE", "project/scene.gbsres.bak")], None))
        real = publish_copy.read

        def over_the_limit(root, name):  # the leftover past the per-file limit, the rest as they are
            return (None, 4096) if name.endswith(".bak") else real(root, name)

        with mock.patch.object(publish_copy, "read", over_the_limit):
            self.assertEqual(self.digest(), ([("SOURCE_UNREADABLE", "project/scene.gbsres.bak")], None))

    def test_a_linked_source_folder_or_file_leaves_the_digest_unknown(self):
        elsewhere = self.home.base / "elsewhere"
        (elsewhere / "sprites").mkdir(parents=True)
        (elsewhere / "sprites" / "ship.png").write_bytes(b"\x89PNG")
        (self.root / "assets").symlink_to(elsewhere)  # a build reads it, a publish holds none of it
        self.assertEqual(self.digest(), ([("SOURCE_UNREADABLE", "assets/")], None))
        (self.root / "assets").unlink()
        (self.root / "assets").mkdir()
        (self.root / "assets" / "sprites").symlink_to(elsewhere / "sprites")
        self.assertEqual(self.digest(), ([("SOURCE_UNREADABLE", "assets/sprites/")], None))
        (self.root / "assets" / "sprites").unlink()
        (self.root / "assets" / "ship.png").symlink_to(elsewhere / "sprites" / "ship.png")
        self.assertEqual(self.digest(), ([("SOURCE_UNREADABLE", "assets/ship.png")], None))


if __name__ == "__main__":
    unittest.main()
