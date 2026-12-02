"""Streaming uploads through the loopback player, including pauses and requests abandoned by the browser."""

import errno
import hashlib
import http.client
import io
import json
import os
import re
import shutil
import socket
import subprocess
import sys
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest import mock

from backend.library import game_id
from backend.player import capture_upload, captures
from backend.player.server import PlayerServer
from backend.setup import reset
from backend.system import capture_lock, capture_staging
from tests.backend.player.http_client import fetch, multipart
from tests.backend.player.test_player_server import make_export
from tests.support import isolated_home

BOUNDARY = b"----WebKitFormBoundaryGVmWkJvm"
CONTENT_TYPE = "multipart/form-data; boundary=" + BOUNDARY.decode()
PARTS = (
    b"--" + BOUNDARY + b'\r\nContent-Disposition: form-data; name="kind"\r\n\r\nvideo\r\n'
    b"--" + BOUNDARY + b'\r\nContent-Disposition: form-data; name="metadata"\r\n\r\n{"width":160}\r\n'
    b"--" + BOUNDARY + b'\r\nContent-Disposition: form-data; name="media"; filename="recording.webm"\r\n'
    b"Content-Type: video/webm\r\n\r\n"
)
END = b"\r\n--" + BOUNDARY + b"--\r\n"
CONTINUE = b"HTTP/1.1 100 Continue\r\n\r\n"
# A reset in another interpreter. The unit run keeps no bytecode, so it compiles its imports from source: under a
# second here, several on a loaded CI runner.
RESET_SECONDS = 60


def reset_in_another_process():
    subprocess.run(
        [
            sys.executable,
            "-c",
            "from pathlib import Path\nfrom backend.setup.reset import clear\n"
            "assert clear('logs', Path('unused'), [])['ok']",
        ],
        cwd=Path(__file__).resolve().parents[3],
        check=True,
        timeout=RESET_SECONDS,
    )


class ChunkedBytes(io.BytesIO):
    def read1(self, size):
        return super().read1(min(1, size))


class MultipartTest(unittest.TestCase):
    def test_boundaries_even_when_every_byte_arrives_alone(self):
        media = b"\x00\xff\r\n--" + BOUNDARY + b"xx" + END[:-2] + b"not-a-delimiter"
        body = PARTS + media + END[:-2]  # some FormData encoders omit the trailing CRLF
        reader = capture_upload.BodyReader(ChunkedBytes(body), len(body), lambda _timeout: None)
        output = io.BytesIO()
        answer = capture_upload.read_capture(reader, BOUNDARY, output)
        self.assertEqual(answer, ("video", "video/webm", {"width": 160}))
        self.assertEqual(output.getvalue(), media)

    def test_rejects_duplicate_fields_and_long_part_headers(self):
        body, kind = multipart([("kind", b"video", None, None)] * 2)
        cases = [
            (body, capture_upload.form_boundary(kind)),
            (PARTS.replace(b'name="kind"', b'X' * capture_upload.MAX_PART_HEADERS) + END, BOUNDARY),
        ]
        for form, boundary in cases:
            with self.subTest(length=len(form)):
                reader = capture_upload.BodyReader(io.BytesIO(form), len(form), lambda _timeout: None)
                with self.assertRaises(capture_upload.UploadError) as raised:
                    capture_upload.read_capture(reader, boundary, io.BytesIO())
                self.assertEqual(raised.exception.status, 400)

    def test_deadline_applies_when_the_next_byte_is_available(self):
        with mock.patch.object(capture_upload.time, "monotonic", side_effect=(0, capture_upload.READ_TOTAL_SECONDS)):
            reader = capture_upload.BodyReader(io.BytesIO(b"x"), 1, lambda _timeout: None)
            with self.assertRaises(capture_upload.UploadError) as raised:
                reader.read()
        self.assertEqual(raised.exception.status, 408)


class CaptureStreamTest(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_export(self.home.base)
        self.gid = game_id(self.root)
        self.server = PlayerServer(lambda identifier: self.root if identifier == self.gid else None)
        self.addCleanup(self.server.close)
        self.generation = self.open_frame()

    def open_frame(self, pin=None):
        status, _, html = fetch(self.server.url(self.gid, pin))
        self.assertEqual(status, 200, html)
        context = re.search(rb'id="codex-web-annotations-context">(.*?)</script>', html).group(1)
        return json.loads(context)["captures"]["generation"]

    def begin(self, length, *, pin=None, generation=None, content_type=CONTENT_TYPE, timeout=5):
        sock = socket.create_connection(("127.0.0.1", self.server.port), timeout=timeout)
        self.addCleanup(sock.close)
        route = f"rom-{pin}/" if pin else ""
        sock.sendall(
            (
                f"POST /{self.server.token}/{self.gid}/{route}codex-captures HTTP/1.1\r\n"
                f"Host: 127.0.0.1:{self.server.port}\r\n"
                f"Content-Length: {length}\r\n"
                f"Content-Type: {content_type}\r\n"
                f"x-codex-preview-capture: {generation or self.generation}\r\n"
                "Expect: 100-continue\r\n\r\n"
            ).encode()
        )
        return sock

    def expect_continue(self, sock):
        received = bytearray()
        while len(received) < len(CONTINUE):
            part = sock.recv(len(CONTINUE) - len(received))
            if not part:
                break
            received.extend(part)
        self.assertEqual(received, CONTINUE)

    def finish(self, sock, expected, *, closed=False):
        with http.client.HTTPResponse(sock) as response:
            response.begin()
            raw = response.read()
            self.assertEqual(response.status, expected, raw)
            if closed:
                self.assertEqual(response.getheader("Connection"), "close")
        if closed:
            self.assertEqual(sock.recv(1), b"")
        sock.close()
        return json.loads(raw)

    def assert_no_stage(self):
        self.assertEqual(list(self.home.runtime.glob("capture-*")), [])
        self.assertEqual(list(self.home.runtime.glob(".capture-copy-*")), [])

    def post_media(self, media=b"media", expected=200, timeout=5):
        form = PARTS + media + END
        sock = self.begin(len(form), timeout=timeout)
        self.expect_continue(sock)
        sock.sendall(form)
        return self.finish(sock, expected)

    def another_device(self):
        rename = captures.rename_unoccupied
        first = True

        def rename_first_stage(source, target, **kwargs):
            nonlocal first
            if first:
                first = False
                raise OSError(errno.EXDEV, "another volume")
            return rename(source, target, **kwargs)

        return mock.patch.object(captures, "rename_unoccupied", side_effect=rename_first_stage)

    def test_large_browser_recording_has_matching_metadata_and_media(self):
        chunk = b"\0\xfe\xff\r\n" * 8192
        repetitions = 200
        sock = self.begin(len(PARTS) + len(chunk) * repetitions + len(END))
        self.expect_continue(sock)
        sock.sendall(PARTS)
        digest = hashlib.sha256()
        for _ in range(repetitions):
            sock.sendall(chunk)
            digest.update(chunk)
        self.assertFalse((self.root / "captures").exists(), "the body stages outside the game")
        sock.sendall(END)
        receipt = self.finish(sock, 200)
        sidecar = json.loads(Path(receipt["metadataPath"]).read_bytes())
        self.assertEqual(sidecar["metadata"], {"width": 160})
        self.assertEqual(sidecar["sourceRevision"], "rev-123")
        self.assertEqual(receipt["sha256"], digest.hexdigest())
        with Path(receipt["path"]).open("rb") as stream:
            self.assertEqual(hashlib.file_digest(stream, "sha256").hexdigest(), digest.hexdigest())
        self.assert_no_stage()

    def test_generation_refusals_do_not_wait_for_reading_the_body(self):
        rom = self.root / "build/web/rom/test.gbc"
        pin = hashlib.sha256(rom.read_bytes()).hexdigest()
        pinned = self.open_frame(pin)
        size = len(PARTS + b"media" + END)
        self.finish(self.begin(size, generation="0" * 32), 409, closed=True)
        self.finish(self.begin(size, generation=pinned), 409, closed=True)
        self.finish(self.begin(size, pin=pin), 409, closed=True)
        revision = self.root / "build/web/.codex-web-build.json"
        revision.write_text('{"sourceRevision":"rev-456"}')
        self.finish(self.begin(size), 409, closed=True)
        revision.write_text('{"sourceRevision":"rev-123"}')
        rom.write_bytes(b"changed")
        self.finish(self.begin(size), 409, closed=True)
        self.assertFalse((self.root / "captures").exists())
        self.assert_no_stage()

    def test_pinned_generation_saves_on_its_route(self):
        pin = hashlib.sha256((self.root / "build/web/rom/test.gbc").read_bytes()).hexdigest()
        form = PARTS + b"media" + END
        sock = self.begin(len(form), pin=pin, generation=self.open_frame(pin))
        self.expect_continue(sock)
        sock.sendall(form)
        receipt = self.finish(sock, 200)
        self.assertEqual(json.loads(Path(receipt["metadataPath"]).read_bytes())["romSha256"], pin)

    def test_search_only_parent_permits_playback_and_capture(self):
        parent = self.root.parent
        mode = parent.stat().st_mode & 0o777
        parent.chmod(0o300)
        try:
            self.generation = self.open_frame()
            receipt = self.post_media()
            self.assertEqual(Path(receipt["path"]).read_bytes(), b"media")
        finally:
            parent.chmod(mode)

    def test_folder_replacement_during_upload_even_with_identical_build(self):
        form = PARTS + b"media" + END
        sock = self.begin(len(form))
        self.expect_continue(sock)
        original = self.root.with_name("original")
        self.root.rename(original)
        shutil.copytree(original, self.root)
        sock.sendall(form)
        self.finish(sock, 409)
        self.assertFalse((self.root / "captures").exists())
        self.assertFalse((original / "captures").exists())
        self.assert_no_stage()

    def test_revision_changed_during_upload(self):
        form = PARTS + b"media" + END
        sock = self.begin(len(form))
        self.expect_continue(sock)
        (self.root / "build/web/.codex-web-build.json").write_text('{"sourceRevision":"rev-456"}')
        sock.sendall(form)
        self.finish(sock, 409)
        self.assertFalse((self.root / "captures").exists())
        self.assert_no_stage()

    def test_reset_in_another_process_during_upload(self):
        form = PARTS + b"media" + END
        # The server waits for the body while the reset runs; its own idle limit is shorter than a slow reset.
        with mock.patch.object(capture_upload, "READ_IDLE_SECONDS", RESET_SECONDS):
            sock = self.begin(len(form))
            self.expect_continue(sock)
            reset_in_another_process()
            sock.sendall(form)
            answer = self.finish(sock, 400)
        self.assertIn("reset", answer["error"])
        self.assertFalse((self.root / "captures").exists())
        self.assert_no_stage()

    def test_reset_reclaims_abandoned_stage_and_leaves_active_stage_for_its_writer(self):
        abandoned = self.home.runtime / ("capture-" + "a" * 32)
        asked = captures.pauses()
        with captures.staged_media(asked) as active:
            active.write(b"active")
            abandoned.mkdir(mode=0o700)
            (abandoned / "media").write_bytes(b"abandoned")
            self.assertTrue(reset.clear("logs", self.home.data, [])["ok"])
            stages = list(self.home.runtime.glob("capture-*"))
            self.assertEqual(len(stages), 1)
            self.assertNotIn(abandoned, stages)
            self.assertEqual((stages[0] / "media").stat().st_mode & 0o777, 0o600)
        self.assert_no_stage()

    def test_logs_reset_reclaims_abandoned_demo_copy_and_its_receipt(self):
        library = captures.demo_captures_root()
        library.parent.mkdir(parents=True, exist_ok=True)
        alias = self.home.base / "library-parent"
        alias.symlink_to(library.parent, target_is_directory=True)
        folder = captures.captures_dir(library, captures.DEMO_ID)
        for configured in (library, alias / library.name):
            with (
                self.subTest(library=configured),
                mock.patch.dict(os.environ, {"HERMRETRO_LIBRARY_DIR": str(configured)}),
            ):
                folder.mkdir(parents=True)
                with (
                    capture_lock.capture_changes(),
                    capture_staging.open_directory(folder) as capture_dir,
                    capture_staging.runtime_directory() as records,
                    mock.patch.object(capture_staging, "_clear"),
                    capture_staging.stage_directory(
                        capture_dir, capture_staging.COPY_STAGE_PREFIX, records=records
                    ) as local,
                    capture_staging.new_file(local, "media", "wb") as stream,
                ):
                    stream.write(b"abandoned")
                self.assertEqual(len(list(self.home.runtime.glob(".capture-copy-*"))), 1)
                self.assertTrue(reset.clear("logs", self.home.data, [])["ok"])
                self.assertFalse(folder.exists())
                self.assert_no_stage()

    def test_short_body_closes_and_cleans_the_stage(self):
        sock = self.begin(len(PARTS) + 10 + len(END))
        self.expect_continue(sock)
        sock.sendall(PARTS + b"short")
        sock.shutdown(socket.SHUT_WR)
        self.finish(sock, 400, closed=True)
        self.assertFalse((self.root / "captures").exists())
        self.assert_no_stage()

    def test_size_limits_reject_before_publication(self):
        self.finish(self.begin(capture_upload.MAX_FORM + 1), 413, closed=True)
        form = PARTS + b"some media bytes" + END
        with mock.patch.dict(capture_upload.FIELD_LIMITS, media=10):
            sock = self.begin(len(form))
            self.expect_continue(sock)
            sock.sendall(form)
            self.finish(sock, 413)
        with mock.patch.dict(capture_upload.FIELD_LIMITS, metadata=3):
            sock = self.begin(len(form))
            self.expect_continue(sock)
            sock.sendall(form)
            self.finish(sock, 413)
        self.assertFalse((self.root / "captures").exists())
        self.assert_no_stage()

    def test_concurrent_saves_and_staging_limits(self):
        form = PARTS + b"x" * 4096 + END
        runtime = self.root.parent / "run"
        with (
            mock.patch.dict(os.environ, {"HERMRETRO_RUNTIME_DIR": str(runtime)}),
            mock.patch.object(capture_upload, "MAX_STAGED", 2 * len(form) + 1024),
        ):
            first, second = self.begin(len(form)), self.begin(len(form))
            self.expect_continue(first)
            self.expect_continue(second)
            self.finish(self.begin(len(form)), 429, closed=True)
            with ThreadPoolExecutor(max_workers=2) as pool:
                one = pool.submit(first.sendall, form)
                two = pool.submit(second.sendall, form)
                one.result(5)
                two.result(5)
                a, b = self.finish(first, 200), self.finish(second, 200)
        self.assertNotEqual(a["id"], b["id"])
        self.assertEqual(len(captures.list_captures(self.root, self.gid)), 2)
        self.assertEqual(list(runtime.glob("capture-*")), [])

    def test_capture_directory_symlink_is_never_followed(self):
        elsewhere = self.home.base / "elsewhere"
        elsewhere.mkdir()
        (self.root / "captures").symlink_to(elsewhere, target_is_directory=True)
        form = PARTS + b"media" + END
        with self.assertLogs("backend.player.server", level="ERROR"):
            sock = self.begin(len(form))
            self.expect_continue(sock)
            sock.sendall(form)
            self.finish(sock, 500)
        self.assertEqual(list(elsewhere.iterdir()), [])
        self.assert_no_stage()

    def test_sidecar_precedes_visibility_and_failure_removes_both(self):
        form = PARTS + b"media" + END
        rename = captures.rename_unoccupied
        saw_sidecar = []

        def fail_media(source, target, **kwargs):
            if target.endswith(".webm"):
                folder = self.root / "captures"
                saw_sidecar.append((folder / (target + ".json")).is_file())
                saw_sidecar.append(not (folder / target).exists())
                raise OSError("injected publication failure")
            return rename(source, target, **kwargs)

        with (
            mock.patch.object(captures, "rename_unoccupied", side_effect=fail_media),
            self.assertLogs("backend.player.server", level="ERROR"),
        ):
            sock = self.begin(len(form))
            self.expect_continue(sock)
            sock.sendall(form)
            self.finish(sock, 500)
        self.assertEqual(saw_sidecar, [True, True])
        self.assertEqual(list((self.root / "captures").iterdir()), [])
        self.assert_no_stage()

    def test_another_device_uses_a_hidden_local_copy(self):
        with self.another_device():
            receipt = self.post_media()
        self.assertEqual(Path(receipt["path"]).read_bytes(), b"media")
        self.assertEqual(Path(receipt["path"]).stat().st_mode & 0o777, 0o600)
        self.assertEqual(len(list((self.root / "captures").iterdir())), 2)
        self.assert_no_stage()

    def test_another_device_accepts_a_setgid_capture_directory(self):
        folder = self.root / "captures"
        folder.mkdir()
        folder.chmod(0o2770)
        with self.another_device():
            receipt = self.post_media()
        self.assertEqual(Path(receipt["path"]).read_bytes(), b"media")
        self.assertEqual(len(list(folder.iterdir())), 2)

    def test_another_device_reserves_bytes_for_both_copies(self):
        media = b"x" * 4096
        length = len(PARTS + media + END)
        with self.another_device() as rename, mock.patch.object(capture_upload, "MAX_STAGED", length + 1024):
            self.post_media(media, expected=429)
        rename.assert_called_once()
        self.assertEqual(list((self.root / "captures").iterdir()), [])
        self.assert_no_stage()

    def test_publication_reserves_the_encoded_sidecar_before_writing_it(self):
        form = PARTS + b"media" + END
        with mock.patch.object(capture_upload, "MAX_STAGED", len(form)):
            self.post_media(expected=429)
        self.assertEqual(list((self.root / "captures").iterdir()), [])
        self.assert_no_stage()

    def test_cross_volume_copy_does_not_block_reset_and_rechecks_after_copy(self):
        copy = shutil.copyfileobj

        def copy_during_reset(*args, **kwargs):
            reset_in_another_process()
            copy(*args, **kwargs)

        with self.another_device(), mock.patch.object(captures.shutil, "copyfileobj", side_effect=copy_during_reset):
            receipt = self.post_media(expected=400, timeout=RESET_SECONDS + 5)  # the reply waits for the reset
        self.assertIn("reset", receipt["error"])
        self.assertEqual(list((self.root / "captures").iterdir()), [])
        self.assert_no_stage()

    def test_existing_media_without_a_sidecar_remains_visible(self):
        folder = self.root / "captures"
        folder.mkdir()
        file = folder / "old.webm"
        file.write_bytes(b"old recording")
        receipt = self.post_media(b"new recording")
        found = {item["file"]: item for item in captures.list_captures(self.root, self.gid)}
        self.assertEqual(len(found), 2)
        self.assertEqual(found[Path(receipt["path"]).name]["id"], receipt["id"])
        self.assertTrue(Path(receipt["metadataPath"]).is_file())
        capture = found[file.name]
        self.assertEqual(capture["kind"], "video")
        status, _, content = fetch(self.server.capture_url(self.gid, capture["id"]))
        self.assertEqual((status, content), (200, b"old recording"))
