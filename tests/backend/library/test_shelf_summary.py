import os
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

from backend.hermes import host
from backend.catalog import game_card, game_cover, layout, licence, play, release, shelf_reads
from backend.library import jobs, rpcs
from backend.catalog.install import install_build
from backend.catalog.games import game_id
from backend.system import paths
from tests.support import FakeBrokerClient, isolated_home, make_installed_game, make_library_game, make_project


class ShelfSummary(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.registry = host.registry()
        self.ctx = Mock()
        self.ctx.get_config.return_value = False
        self.games = rpcs.rpc_games(self.ctx)
        self.image = rpcs.rpc_game_image(self.ctx)
        self.status = rpcs.rpc_game_build_status(self.ctx)

    def summary(self):
        answer = self.games({"summary": True})
        self.assertTrue(answer["ok"], answer)
        return answer["games"]

    def test_build_player_gets_action_labels_in_the_summary(self):
        _, root = make_library_game(self.home)
        controls = {"Left": "Steer", "Right": "Steer", "A": "Accelerate", "B": "Brake"}
        game_card.set_fields(root, {"controls": controls})
        self.assertEqual(self.summary()[0]["card"]["controls"], controls)

    def test_install_metadata_does_not_read_special_or_oversized_files(self):
        _, root = make_library_game(self.home)
        record = root / layout.STATE_DIR / layout.INSTALL_FILE
        original_open = os.open

        def replace_record(path, flags, **kwargs):
            if path == record.name:
                self.assertTrue(flags & os.O_NONBLOCK)
                self.assertTrue(flags & os.O_NOFOLLOW)
                record.unlink()
                os.mkfifo(record)
            return original_open(path, flags, **kwargs)

        for cached in (False, True):
            with self.subTest(cached=cached), shelf_reads.reading(cached):
                layout.write_state(root, layout.INSTALL_FILE, {"source": {}, "mode": "game+source"})
                with patch.object(os, "open", side_effect=replace_record), self.assertRaises(OSError):
                    release.installed(root)
                record.unlink()

        # A valid but oversized install record must not grant the privileges of a locally authored game.
        record.write_text('{"mode":"game+source","source":{}}' + " " * layout.MAX_PLAY_RECORD_BYTES)
        with self.assertRaises(OSError):
            install_build.allowed(root)
        with self.assertRaises(OSError):
            play.plays_in_shell(root)
        self.assertIn(game_id(root), self.games({"summary": True})["unavailable"])

    def test_directory_replacement_closes_the_open_record_descriptor(self):
        _, root = make_library_game(self.home)
        record = root / layout.STATE_DIR / layout.INSTALL_FILE
        layout.write_state(root, layout.INSTALL_FILE, {"source": {}, "mode": "game"})
        original_open = os.open
        acquired = []

        def replace_with_directory(path, flags, **kwargs):
            if path != record.name:
                return original_open(path, flags, **kwargs)
            record.unlink()
            record.mkdir()
            fd = original_open(path, flags, **kwargs)
            acquired.append(fd)
            return fd

        with patch.object(os, "open", side_effect=replace_with_directory), self.assertRaises(OSError):
            release.installed(root)
        self.assertEqual(len(acquired), 1)
        with self.assertRaises(OSError):
            os.fstat(acquired[0])

    def test_provenance_reads_reject_linked_records_and_state_directories(self):
        _, root = make_library_game(self.home)
        folder = root / layout.STATE_DIR
        record = folder / layout.IMPORTED_FILE
        layout.write_state(root, layout.IMPORTED_FILE, {"source": {}, "mode": "game+source"})
        with shelf_reads.reading():
            self.assertEqual(release.imported(root)["mode"], "game+source")
            other = folder / "old.json"
            record.rename(other)
            record.symlink_to(other.name)
            with self.assertRaises(OSError):
                release.imported(root)
            record.unlink()
            other.rename(record)
            real = root / "records"
            folder.rename(real)
            folder.symlink_to(real.name, target_is_directory=True)
            with self.assertRaises(OSError):
                release.imported(root)

    def test_150_covers_need_no_decodes_or_layout_repairs_on_refresh(self):
        for number in range(150):
            _, root = make_library_game(self.home, f"Game {number}")
            game_card.set_fields(root, {"license": "MIT"})
            layout.ensure(root)
        with patch.object(game_cover, "_check_cover_bytes", wraps=game_cover._check_cover_bytes) as decode:
            cold = self.summary()
            self.assertEqual(len(cold), 150)
            self.assertTrue(all(row["imageVersion"] and "thumb" not in row for row in cold))
            decode.assert_not_called()

            selected = cold[0]
            request = {"id": selected["id"], "version": selected["imageVersion"]}
            image = self.image(request)
            self.assertTrue(image["cover"], image)
            self.assertEqual(decode.call_count, 1)

            read_open, text_reads = Path.open, []

            def track(path, mode="r", *args, **kwargs):
                if mode == "r":
                    text_reads.append(path.name)
                return read_open(path, mode, *args, **kwargs)

            with patch.object(Path, "open", track), patch.object(layout, "ensure", wraps=layout.ensure) as ensure:
                self.assertEqual(self.summary(), cold)
                self.assertEqual(text_reads, ["games.json"])
                ensure.assert_not_called()
            self.assertEqual(self.image(request), image)
            self.assertEqual(decode.call_count, 1)

        with patch.object(game_cover, "_check_cover_bytes", return_value={"ok": True}) as decode:
            full = self.games({})
            self.assertTrue(all(row["thumb"] and row["cover"] for row in full["games"]))
            self.assertEqual(self.games({}), full)
            self.assertEqual(decode.call_count, 149)

    def test_artwork_replacement_changes_its_version_and_uses_the_title_screen(self):
        identifier, root = make_library_game(self.home)
        cover = root / "cover.png"
        self.registry.save_thumb(identifier, cover.read_bytes())
        request = {"id": identifier, "version": self.summary()[0]["imageVersion"]}
        original = self.image(request)
        self.assertTrue(original["cover"])

        info = cover.stat()
        cover.write_bytes(b"?" * info.st_size)
        os.utime(cover, ns=(info.st_atime_ns, info.st_mtime_ns))
        self.assertEqual(self.image(request)["code"], "CHANGED")
        revision = self.summary()[0]["imageVersion"]
        self.assertNotEqual(revision, request["version"])
        self.assertEqual(self.image({**request, "version": revision}), {**original, "cover": False})

        self.registry.remove(identifier)
        self.assertEqual(self.image({**request, "version": revision})["code"], "NO_GAME")

    def test_versioned_artwork_recovers_from_cover_and_title_screen_read_errors(self):
        identifier, root = make_library_game(self.home)
        cover = root / "cover.png"
        thumbnail = self.registry.save_thumb(identifier, cover.read_bytes())
        original_open = Path.open
        failed_path = cover

        def fail(path, mode="r", *args, **kwargs):
            if path == failed_path and mode == "rb":
                raise OSError("Temporarily unavailable")
            return original_open(path, mode, *args, **kwargs)

        request = {"id": identifier, "version": self.summary()[0]["imageVersion"]}
        with patch.object(Path, "open", fail):
            self.assertEqual(self.image(request)["code"], "UNAVAILABLE")
        self.assertTrue(self.image(request)["cover"])

        cover.write_bytes(b"Invalid cover")
        failed_path = thumbnail
        request["version"] = self.summary()[0]["imageVersion"]
        with patch.object(Path, "open", fail):
            self.assertEqual(self.image(request)["code"], "UNAVAILABLE")
        image = self.image(request)
        self.assertTrue(image["ok"], image)
        self.assertFalse(image["cover"])
        self.assertTrue(image["thumb"])

    def test_versioned_artwork_uses_the_title_screen_when_the_card_is_a_directory(self):
        identifier, root = make_library_game(self.home)
        self.registry.save_thumb(identifier, (root / "cover.png").read_bytes())
        card = game_card.card_path(root)
        card.unlink()
        card.mkdir()

        request = {"id": identifier, "version": self.summary()[0]["imageVersion"]}
        image = self.image(request)
        self.assertTrue(image["ok"], image)
        self.assertFalse(image["cover"])
        self.assertTrue(image["thumb"])

    def test_versioned_cover_recovers_from_a_card_read_failure_with_the_same_version(self):
        identifier, root = make_library_game(self.home)
        card = game_card.card_path(root)
        original_stat = Path.stat

        def stat(path, **kwargs):
            if path == card:
                raise PermissionError("Temporarily unavailable")
            return original_stat(path, **kwargs)

        revision = self.summary()[0]["imageVersion"]
        request = {"id": identifier, "version": revision}
        with patch.object(Path, "stat", stat):
            self.assertEqual(self.image(request).get("code"), "UNAVAILABLE")
        self.assertEqual(self.summary()[0]["imageVersion"], revision)
        self.assertTrue(self.image(request)["cover"])

    def test_selected_artwork_reports_unavailable_when_its_metadata_cannot_be_read(self):
        identifier, root = make_library_game(self.home)
        request = {"id": identifier, "summary": True}
        self.assertTrue(self.status(request)["game"]["imageVersion"])
        original_stat = Path.stat

        def fail(path, **kwargs):
            if path == unreadable:
                raise PermissionError("Temporarily unavailable")
            return original_stat(path, **kwargs)

        for unreadable in (game_card.card_path(root), root / "cover.png", self.registry.thumb_path(identifier)):
            with self.subTest(path=unreadable.name), patch.object(Path, "stat", fail):
                result = self.status(request)
                self.assertEqual(result.get("code"), "UNAVAILABLE", result)

    def test_shelf_migrates_old_managed_licences_and_preserves_an_authors_file(self):
        _, root = make_library_game(self.home)
        license_path = root / licence.LICENSE_FILE
        game_card.set_fields(root, {"license": "MIT"})
        layout.ensure(root)
        prior = license_path.read_text()
        game_card.set_fields(root, {"license": "CC0-1.0"})
        layout.ensure(root)
        wanted = license_path.read_text()
        license_path.write_text(prior)
        self.summary()
        self.assertEqual(license_path.read_text(), wanted)

        template = (paths.ENGINE_ROOT / "examples" / "starter" / "LICENSE").read_text()
        license_path.write_text(template)
        self.assertTrue(self.games({})["ok"])
        self.assertEqual(license_path.read_text(), wanted)

        license_path.write_text(template)
        layout.write_state(root, layout.INSTALL_FILE, {"source": {}, "mode": "game+source"})
        with patch.object(layout, "ensure", wraps=layout.ensure) as ensure:
            self.summary()
        self.assertEqual(license_path.read_text(), template)
        ensure.assert_not_called()

    def test_installed_author_licence_is_never_opened_by_the_summary(self):
        _, root = make_installed_game(self.home, source=True)
        game_card.set_fields(root, {"license": "MIT"})
        license_path = root / licence.LICENSE_FILE
        license_path.write_text("The author's licence.\n" * 1250)
        self.assertGreater(license_path.stat().st_size, 16 * 1024)
        self.assertFalse(layout.state(root, layout.LICENCE_FILE))
        original_open = Path.open

        def reject(path, *args, **kwargs):
            if path == license_path:
                self.fail("The shelf opened the author's licence")
            return original_open(path, *args, **kwargs)

        with patch.object(Path, "open", reject):
            self.summary()
            self.summary()

    def test_legacy_layout_migrates_and_external_card_edits_still_appear(self):
        root = make_project(self.home.base, "Legacy", card=False)
        self.registry.upsert(str(root))
        [first] = self.summary()
        self.assertEqual(first["version"], "0.0.1")
        self.assertTrue(first["layout"]["ok"])
        self.assertIsNotNone(layout.game_identity(root))
        ignore = root / ".gitignore"
        ignore.write_text(ignore.read_text().replace("/scratch/\n", ""))
        self.summary()
        self.assertIn("/scratch/\n", ignore.read_text())

        card = game_card.card_path(root)
        before = card.stat()
        card.write_text(card.read_text().replace("Legacy", "Recent"))
        os.utime(card, ns=(before.st_atime_ns, before.st_mtime_ns))
        self.assertEqual(self.summary()[0]["displayTitle"], "Recent")

    def test_selected_install_status_uses_no_edit_digest_and_keeps_exact_detail_on_request(self):
        identifier, root = make_installed_game(self.home, source=True)
        request = {"id": identifier, "summary": True}
        self.assertFalse(self.status({"id": identifier})["game"]["install"]["edited"])
        (root / "assets").mkdir(exist_ok=True)
        (root / "assets" / "manual-edit.txt").write_text("Edited since install")
        with patch.object(release, "installed_digest", wraps=release.installed_digest) as digest:
            status = self.status(request)
            self.assertTrue(status["ok"], status)
            self.assertTrue(status["game"]["source"])
            self.assertNotIn("edited", status["game"]["install"])
            self.assertEqual(self.summary()[0]["install"]["mode"], "game+source")
            digest.assert_not_called()
            self.assertTrue(self.status({"id": identifier})["game"]["install"]["edited"])
            digest.assert_called_once()
        rom = Path(status["game"]["rom"]["path"])
        before = rom.stat()
        rom.write_bytes(b"x" * before.st_size)
        os.utime(rom, ns=(before.st_atime_ns, before.st_mtime_ns))
        self.assertNotEqual(self.status(request)["game"]["web"]["sha256"], status["game"]["web"]["sha256"])

    def test_targeted_status_can_seed_its_game_and_checks_jobs_before_removal(self):
        picked = make_project(self.home.base, "Picked")
        other = make_project(self.home.base, "Other")
        identifier = game_id(str(picked))
        request = {"id": identifier, "summary": True}
        lanes = [{"selected_root": str(root)} for root in (picked, other)]
        with patch.object(host, "try_connect", return_value=(FakeBrokerClient({"ok": True, "lanes": lanes}), None)):
            status = self.status(request)
        self.assertTrue(status["ok"], status)
        self.assertEqual(list(self.registry.load()["games"]), [identifier])

        picked.rename(picked.with_name("Away"))
        with patch.object(jobs, "for_games", return_value={identifier: {"state": "running"}}):
            self.assertEqual(self.status(request)["code"], "UNAVAILABLE")
        missing = self.status(request)
        self.assertEqual(missing["code"], "NO_GAME")
        self.assertTrue(missing["summary"])
