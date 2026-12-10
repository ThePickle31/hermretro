import unittest

from backend.library import rpcs as library_rpcs

from tests.support import isolated_home


class SkinsFolder(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.call = library_rpcs.rpc_skins_folder(None)

    def test_it_makes_the_folder_and_names_it(self):
        answer = self.call({})
        folder = self.home.home / "skins"
        self.assertEqual(answer, {"ok": True, "path": str(folder)})
        self.assertTrue(folder.is_dir())

    def test_an_existing_folder_keeps_its_skins(self):
        kept = self.home.home / "skins" / "mine" / "skin.webp"
        kept.parent.mkdir(parents=True)
        kept.write_bytes(b"art")
        self.assertTrue(self.call({})["ok"])
        self.assertEqual(kept.read_bytes(), b"art")

    def test_a_file_in_its_place_is_unavailable(self):
        self.home.home.mkdir(parents=True)
        (self.home.home / "skins").write_text("not a folder")
        answer = self.call({})
        self.assertFalse(answer["ok"])
        self.assertEqual(answer["code"], "UNAVAILABLE")


if __name__ == "__main__":
    unittest.main()
