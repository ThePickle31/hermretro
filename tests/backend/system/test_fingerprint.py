import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.system import fingerprint, paths


class CodeFingerprint(unittest.TestCase):
    def test_a_loaded_file_that_an_update_moved_still_gives_a_fingerprint(self):
        before = fingerprint.code_fingerprint()
        with mock.patch.object(fingerprint, "LOADED_FILES", (*fingerprint.LOADED_FILES, "engine/contract/moved.json")):
            moved = fingerprint.code_fingerprint()
        self.assertNotEqual(moved, before)

    def test_without_plugin_yaml_only_the_full_fingerprint_answers(self):
        # The releases could not fingerprint a backend without its plugin.yaml, so their rule gives none.
        real_stamp = fingerprint._file_stamp
        gone = paths.PLUGIN_ROOT / "plugin.yaml"
        with mock.patch.object(
            fingerprint, "_file_stamp", lambda path: fingerprint.GONE if path == gone else real_stamp(path)
        ):
            code, released = fingerprint.loaded_fingerprints()
        self.assertNotEqual(code, fingerprint.code_fingerprint())
        self.assertIsNone(released)
        self.assertIsNotNone(fingerprint.release_fingerprint())

    def test_an_unreadable_file_only_the_full_rule_covers_keeps_the_release_fingerprint(self):
        # A released client does not read __init__.py, so it still computes its digest: the broker must report it too.
        unreadable, real_read = paths.PLUGIN_ROOT / "__init__.py", Path.read_bytes

        def read(path):
            if path.resolve() == unreadable:  # read as backend/../__init__.py
                raise PermissionError(13, "Permission denied", str(path))
            return real_read(path)

        fingerprint._fingerprint_for.cache_clear()
        self.addCleanup(fingerprint._fingerprint_for.cache_clear)
        with mock.patch.object(Path, "read_bytes", read):
            code, released = fingerprint.loaded_fingerprints()
        fingerprint._fingerprint_for.cache_clear()
        self.assertEqual(released, fingerprint.release_fingerprint())
        self.assertNotEqual(code, fingerprint.code_fingerprint())

    def test_a_file_that_cannot_be_looked_at_only_takes_its_rules_answer(self):
        # engine/contract/ without search permission: the releases do not read tools.json, so they still answer.
        real_stamp, hidden = fingerprint._file_stamp, paths.PLUGIN_ROOT / "engine" / "contract" / "tools.json"
        with mock.patch.object(
            fingerprint,
            "_file_stamp",
            lambda path: fingerprint.UNREADABLE if path.resolve() == hidden else real_stamp(path),
        ):
            code, released = fingerprint.loaded_fingerprints()
        self.assertEqual(released, fingerprint.release_fingerprint())
        self.assertNotEqual(code, fingerprint.code_fingerprint())

    def test_an_empty_file_and_an_unreadable_one_differ(self):
        with tempfile.TemporaryDirectory() as folder:
            backend = Path(folder) / "backend"
            backend.mkdir()
            (backend / "empty.py").write_bytes(b"")
            stamp = (("empty.py", *fingerprint._file_stamp(backend / "empty.py")),)
            with mock.patch.object(paths, "BACKEND_ROOT", backend):
                readable = fingerprint._fingerprint_for.__wrapped__(stamp)
                unreadable = fingerprint._fingerprint_for.__wrapped__((("empty.py", *fingerprint.UNREADABLE),))
        self.assertNotEqual(readable[0], unreadable[0])
        self.assertIsNotNone(readable[1])
        self.assertIsNone(unreadable[1])

    def test_a_loaded_file_that_goes_between_its_stamp_and_its_read_is_stamped_again(self):
        gone = paths.PLUGIN_ROOT / "engine" / "contract" / "tools.json"
        real_stamp, real_read = fingerprint._file_stamp, Path.read_bytes
        stamped = []

        def stamp(path):
            if path != gone:
                return real_stamp(path)
            stamped.append(path)
            return (1, 1, 1) if len(stamped) == 1 else fingerprint.GONE  # there when first stamped, gone after

        def read(path):
            if path.name == gone.name:
                raise FileNotFoundError(path)
            return real_read(path)

        with mock.patch.object(fingerprint, "_file_stamp", stamp), mock.patch.object(Path, "read_bytes", read):
            self.assertIsInstance(fingerprint.code_fingerprint(), str)
        self.assertEqual(len(stamped), 2)
