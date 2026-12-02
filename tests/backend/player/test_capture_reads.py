"""Capture reads use the selected directory and the checked regular file."""

import json
import os
import unittest
from unittest import mock

from backend.player import captures
from backend.player.server import PlayerServer
from backend.system import paths
from tests.backend.player.http_client import fetch
from tests.support import isolated_home

GAME = "aaa111aaa111"


class CaptureReadTest(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.root = self.base / "projects" / "game"
        self.directory = self.root / "captures"
        self.directory.mkdir(parents=True)

    def test_listing_ignores_nonregular_media_and_sidecars(self):
        other = self.base / "other"
        other.write_text(json.dumps({"kind": "outside"}))
        (self.directory / "link.png").symlink_to(other)
        os.link(other, self.directory / "hardlink.png")
        (self.directory / "directory.png").mkdir()
        os.mkfifo(self.directory / "pipe.png")
        media = self.directory / "screen.png"
        media.write_bytes(b"screen")
        sidecar = self.directory / "screen.png.json"
        sidecar.symlink_to(other)
        self.assertEqual(
            [(row["file"], row["kind"]) for row in captures.list_captures(self.root, GAME)],
            [("screen.png", "screenshot")],
        )

    def test_listing_does_not_follow_replaced_directory_components(self):
        (self.directory / "screen.png").write_bytes(b"screen")
        for directory in (self.directory, self.root, self.root.parent):
            with self.subTest(directory=directory):
                moved = directory.with_name(directory.name + "-moved")
                directory.rename(moved)
                directory.symlink_to(moved, target_is_directory=True)
                try:
                    self.assertEqual(captures.list_captures(self.root, GAME), [])
                finally:
                    directory.unlink()
                    moved.rename(directory)

    def test_demo_listing_opens_both_capture_directory_levels(self):
        root = paths.library_dir()
        folder = captures.captures_dir(root, "demo")
        folder.mkdir(parents=True)
        (folder / "screen.png").write_bytes(b"screen")
        self.assertEqual([row["file"] for row in captures.list_captures(root, "demo")], ["screen.png"])
        for directory in (folder, folder.parent):
            with self.subTest(directory=directory):
                moved = directory.with_name(directory.name + "-moved")
                directory.rename(moved)
                directory.symlink_to(moved, target_is_directory=True)
                try:
                    self.assertEqual(captures.list_captures(root, "demo"), [])
                finally:
                    directory.unlink()
                    moved.rename(directory)

    def test_demo_uses_configured_parent_alias_and_handles_a_loop(self):
        library = paths.library_dir()
        directory = captures.captures_dir(library, "demo")
        directory.mkdir(parents=True)
        (directory / "screen.png").write_bytes(b"screen")
        alias = self.base / "library-parent"
        alias.symlink_to(library.parent, target_is_directory=True)
        root = alias / library.name
        server = PlayerServer(lambda _: None)
        self.addCleanup(server.close)
        cid = captures.capture_id("demo", "screen.png")
        url = server.capture_url("demo", cid)
        with mock.patch.dict(os.environ, HERMRETRO_LIBRARY_DIR=str(root)):
            self.assertEqual([row["file"] for row in captures.list_captures(root, "demo")], ["screen.png"])
            self.assertEqual(fetch(url)[2], b"screen")
            alias.unlink()
            alias.symlink_to(alias, target_is_directory=True)
            self.assertEqual(captures.list_captures(root, "demo"), [])
            status, _, body = fetch(url)
            self.assertEqual((status, body), (404, b"This capture is unavailable."))

    def test_a_directory_replaced_during_lookup_does_not_redirect_the_read(self):
        name = "recording.webm"
        (self.directory / name).write_bytes(b"original")
        cid = captures.capture_id(GAME, name)
        replacement = self.base / "new-captures"
        replacement.mkdir()
        (replacement / name).write_bytes(b"replacement")
        scandir = os.scandir

        def move_then_scan(directory):
            self.directory.rename(self.root / "old-captures")
            replacement.rename(self.directory)
            return scandir(directory)

        with (
            mock.patch.object(captures.os, "scandir", side_effect=move_then_scan),
            captures.open_capture(self.root, GAME, cid, metadata=False) as (opened, stream, mime),
        ):
            self.assertEqual((opened, stream.read(), mime), (name, b"original", "video/webm"))

    def test_file_replacement_between_inspection_and_open_is_unavailable(self):
        for metadata in (False, True):
            with self.subTest(metadata=metadata):
                self._assert_replaced_file_unavailable(metadata)

    def _assert_replaced_file_unavailable(self, metadata):
        name = "screen.png"
        (self.directory / name).write_bytes(b"screen")
        selected = name + ".json" if metadata else name
        target = self.directory / selected
        target.write_bytes(b"original")
        replacement = self.base / "new-file"
        replacement.write_bytes(b"replacement")
        open_fd = os.open

        def replace_then_open(path, flags, *args, dir_fd=None):
            if path == selected and dir_fd is not None:
                replacement.replace(target)
            return open_fd(path, flags, *args, dir_fd=dir_fd)

        with (
            mock.patch.object(captures.os, "open", side_effect=replace_then_open),
            self.assertRaises(OSError),
            captures.open_capture(self.root, GAME, captures.capture_id(GAME, name), metadata=metadata),
        ):
            self.fail("a different file passed validation")

    def test_repeated_sidecar_failures_close_the_media_and_directory_descriptors(self):
        name = "screen.png"
        (self.directory / name).write_bytes(b"screen")
        sidecar = self.directory / (name + ".json")
        sidecar.write_bytes(b"{}")
        cid = captures.capture_id(GAME, name)
        open_fd, inspect = os.open, os.fstat
        sidecar_stat = sidecar.stat()
        opened = set()

        def tracked_open(*args, **kwargs):
            fd = open_fd(*args, **kwargs)
            opened.add(fd)
            return fd

        def fail_sidecar(fd):
            info = inspect(fd)
            if (info.st_dev, info.st_ino) == (sidecar_stat.st_dev, sidecar_stat.st_ino):
                raise OSError("Could not inspect sidecar")
            return info

        with (
            mock.patch.object(captures.os, "open", side_effect=tracked_open),
            mock.patch.object(captures.os, "fstat", side_effect=fail_sidecar),
        ):
            for _ in range(12):
                with self.assertRaises(OSError), captures.open_capture(self.root, GAME, cid, metadata=True):
                    self.fail("sidecar inspection should fail")
                self.assertGreaterEqual(len(opened), 3)
                for fd in opened:
                    with self.assertRaises(OSError):
                        inspect(fd)
                opened.clear()

    def test_legacy_and_current_http_responses_for_games_and_demo(self):
        server = PlayerServer({GAME: self.root}.get)
        self.addCleanup(server.close)
        for identifier, root in ((GAME, self.root), ("demo", paths.library_dir())):
            with self.subTest(identifier=identifier):
                directory = captures.captures_dir(root, identifier)
                directory.mkdir(parents=True, exist_ok=True)
                for filename, media_type in (("screen.PNG", "image/png"), ("recording.mp4", "video/mp4")):
                    media = directory / filename
                    media.write_bytes(b"capture")
                    cid = captures.capture_id(identifier, filename)
                    url = server.capture_url(identifier, cid).removesuffix("/media")
                    status, headers, body = fetch(url + "/media")
                    self.assertEqual((status, headers["Content-Type"], body), (200, media_type, b"capture"))
                    status, _, body = fetch(url + "/metadata")
                    self.assertEqual((status, json.loads(body)), (200, {"id": cid, "media": filename}))
                    sidecar = media.with_name(media.name + ".json")
                    sidecar.write_bytes(b'{"kind": "custom", "createdAt": "2026-01-02T00:00:00.000Z"}')
                    status, headers, body = fetch(url + "/metadata")
                    self.assertEqual(
                        (status, headers["Content-Type"], body),
                        (200, "application/json; charset=utf-8", sidecar.read_bytes()),
                    )
                    status, headers, body = fetch(url + "/metadata", method="HEAD")
                    self.assertEqual((status, headers["Content-Length"], body), (200, str(sidecar.stat().st_size), b""))
                    sidecar.write_bytes(b"malformed")
                    self.assertEqual(fetch(url + "/metadata")[2], b"malformed")
                self.assertEqual(
                    {row["file"]: row["kind"] for row in captures.list_captures(root, identifier)},
                    {"screen.PNG": "screenshot", "recording.mp4": "video"},
                )

    def test_http_reports_unavailable_for_missing_media_and_nonregular_metadata(self):
        server = PlayerServer({GAME: self.root}.get)
        self.addCleanup(server.close)
        name = "screen.png"
        cid = captures.capture_id(GAME, name)
        url = server.capture_url(GAME, cid)
        status, _, body = fetch(url)
        self.assertEqual((status, body), (404, b"This capture is unavailable."))

        (self.directory / name).write_bytes(b"screen")
        (self.directory / (name + ".json")).mkdir()
        status, _, body = fetch(url.removesuffix("/media") + "/metadata")
        self.assertEqual((status, body), (404, b"This capture is unavailable."))
