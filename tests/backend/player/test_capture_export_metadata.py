"""Legacy export metadata rechecked by the streaming capture route."""

import errno
import hashlib
import json
import os
import re
import shutil
import unittest
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from pathlib import Path
from threading import Barrier
from unittest import mock

from backend.catalog import game_id, project, shelf_reads
from backend.player import captures, frame
from backend.player.server import PlayerServer
from tests.backend.player.http_client import fetch, multipart
from tests.backend.player.test_player_server import make_export
from tests.support import isolated_home

MANIFEST = ".codex-web-build.json"
MEDIA = b"synthetic capture"


class CaptureExportMetadataTest(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_export(self.home.base)
        self.web = self.root / "build/web"
        self.rom_sha = hashlib.sha256((self.web / "rom/test.gbc").read_bytes()).hexdigest()
        another = self.home.base / "another"
        another.mkdir()
        self.other = make_export(another)
        games = {game_id(root): root for root in (self.root, self.other)}
        self.server = PlayerServer(games.get)
        self.addCleanup(self.server.close)
        self.form, self.content_type = multipart(
            [("kind", b"video", None, None), ("media", MEDIA, "capture.webm", "video/webm")]
        )

    def generation(self, root):
        status, _, html = fetch(self.server.url(game_id(root)))
        self.assertEqual(status, 200, html)
        context = re.search(rb'id="codex-web-annotations-context">(.*?)</script>', html).group(1)
        return json.loads(context)["captures"]["generation"]

    def capture(self, root, generation, expected=200):
        status, _, response = fetch(
            self.server.base(game_id(root)) + "codex-captures",
            method="POST",
            data=self.form,
            headers={"Content-Type": self.content_type, "x-codex-preview-capture": generation},
        )
        self.assertEqual(status, expected, response)
        return json.loads(response)

    def assert_capture(self, receipt, revision):
        self.assertEqual(Path(receipt["path"]).read_bytes(), MEDIA)
        sidecar = json.loads(Path(receipt["metadataPath"]).read_bytes())
        self.assertEqual((sidecar["romSha256"], sidecar["sourceRevision"]), (self.rom_sha, revision))

    def assert_clean_stages(self):
        self.assertEqual(list(self.home.runtime.glob("capture-*")), [])
        self.assertEqual(list(self.home.runtime.glob(".capture-copy-*")), [])

    def test_legacy_revisions_with_large_older_and_absent_manifests(self):
        manifest = self.web / MANIFEST
        # Use the exporter inventory's formatting and long, valid directory components.
        files = [{"path": f"{'directory/' * 90}{index}", "sha256": "a" * 64, "sizeBytes": 1} for index in range(4096)]
        manifest.write_text(
            json.dumps({"version": 1, "sourceRevision": "rev-123", "files": files}, indent=2), encoding="utf-8"
        )
        self.assertGreater(manifest.stat().st_size, 4 * 1024 * 1024)
        self.assert_capture(self.capture(self.root, self.generation(self.root)), "rev-123")
        fallback = "hermes-" + self.rom_sha[:16]
        manifest.write_text('{"version":0}', encoding="utf-8")
        self.assert_capture(self.capture(self.root, self.generation(self.root)), fallback)
        manifest.unlink()
        self.assert_capture(self.capture(self.root, self.generation(self.root)), fallback)
        self.assert_clean_stages()

    def test_oversized_record_after_cross_volume_copy_has_no_body_read_or_publication(self):
        cases = (
            ("gbstudio.json", project._MAX_WEB_CONFIG_BYTES),
            (MANIFEST, project._MAX_WEB_MANIFEST_BYTES),
        )
        copy = shutil.copyfileobj
        rename = captures.rename_unoccupied
        for name, limit in cases:
            with self.subTest(name=name):
                record = self.web / name
                initial = record.read_bytes()
                generation = self.generation(self.root)
                first = True

                def cross_volume(*args, **kwargs):
                    nonlocal first
                    if first:
                        first = False
                        raise OSError(errno.EXDEV, "simulated separate volume")
                    return rename(*args, **kwargs)

                def copy_then_grow(*args, record=record, limit=limit, **kwargs):
                    copy(*args, **kwargs)
                    with record.open("r+b") as stream:
                        stream.truncate(limit + 1)

                with (
                    mock.patch.object(captures, "rename_unoccupied", side_effect=cross_volume),
                    mock.patch.object(captures.shutil, "copyfileobj", side_effect=copy_then_grow) as copied,
                    mock.patch.object(shelf_reads, "_regular_text", wraps=shelf_reads._regular_text) as read,
                ):
                    self.capture(self.root, generation, expected=409)
                copied.assert_called_once()
                # The record body is read only before the upload.
                self.assertEqual(sum(call.args[0] == record for call in read.call_args_list), 1)
                self.assertEqual(list((self.root / "captures").iterdir()), [])
                self.assert_clean_stages()
                self.assert_capture(self.capture(self.other, self.generation(self.other)), "rev-123")
                record.write_bytes(initial)

    def test_record_and_directory_replacements_during_recheck_refuse_publication(self):
        hash_file = frame.catalog.file_sha256
        rom = self.web / "rom/test.gbc"
        manifest = self.web / MANIFEST

        def replace_entry():
            next_record = manifest.with_suffix(".next")
            next_record.write_bytes(manifest.read_bytes())
            next_record.replace(manifest)

        def replace_directory():
            previous = self.web.with_name("previous")
            self.web.rename(previous)
            shutil.copytree(previous, self.web)

        for replace in (replace_entry, replace_directory):
            with self.subTest(replace=replace.__name__):
                generation = self.generation(self.root)
                rom_hashes = 0

                def replace_after_hash(path, *args, replace=replace, **kwargs):
                    nonlocal rom_hashes
                    value = hash_file(path, *args, **kwargs)
                    if path == rom:
                        rom_hashes += 1
                        if rom_hashes == 2:
                            replace()
                    return value

                with mock.patch.object(frame.catalog, "file_sha256", side_effect=replace_after_hash):
                    self.capture(self.root, generation, expected=409)
                self.assertEqual(rom_hashes, 2)
                self.assertFalse((self.root / "captures").exists())
                self.assert_clean_stages()

    def test_read_size_stays_bounded_when_the_manifest_grows_after_stat(self):
        generation = self.generation(self.root)
        manifest = self.web / MANIFEST
        info = manifest.stat()
        opened = os.fdopen
        requested = []

        @contextmanager
        def growing(stream):
            def read(size=-1):
                requested.append(size)
                with manifest.open("ab") as output:
                    output.write(b" " * 100)
                return stream.read(size)

            with stream:
                reader = mock.Mock()
                reader.read.side_effect = read
                yield reader

        def observe(fd, *args, **kwargs):
            stream = opened(fd, *args, **kwargs)
            current = os.fstat(fd)
            return growing(stream) if (current.st_dev, current.st_ino) == (info.st_dev, info.st_ino) else stream

        with mock.patch.object(shelf_reads.os, "fdopen", side_effect=observe):
            self.capture(self.root, generation, expected=409)
        self.assertEqual(requested, [info.st_size + 1])
        self.assertFalse((self.root / "captures").exists())
        self.assert_clean_stages()

    def test_unreadable_manifest_cannot_match_a_generation_using_the_fallback(self):
        manifest = self.web / MANIFEST
        manifest.unlink()
        generation = self.generation(self.root)
        read = shelf_reads._regular_text
        manifest.write_text('{"version":0}', encoding="utf-8")

        def unreadable(path, *args, **kwargs):
            if path == manifest:
                raise PermissionError("simulated unreadable metadata")
            return read(path, *args, **kwargs)

        with mock.patch.object(shelf_reads, "_regular_text", side_effect=unreadable):
            self.capture(self.root, generation, expected=409)
        self.assertFalse((self.root / "captures").exists())
        self.assert_clean_stages()

    def test_simultaneous_captures_from_two_legacy_exports_keep_their_revisions(self):
        (self.other / "build/web" / MANIFEST).write_text('{"sourceRevision":"other-revision"}', encoding="utf-8")
        games = [(root, self.generation(root)) for root in (self.root, self.other)]
        ready = Barrier(2)

        def upload(game):
            ready.wait(timeout=5)
            return self.capture(*game)

        with ThreadPoolExecutor(max_workers=2) as pool:
            first, second = pool.map(upload, games)
        self.assert_capture(first, "rev-123")
        self.assert_capture(second, "other-revision")
        self.assert_clean_stages()
