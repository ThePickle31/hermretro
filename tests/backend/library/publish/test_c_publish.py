from backend.library import game_card, release
from tests.backend.library.publish.publish_fakes import REPO, PublishBase
from tests.backend.library.publish.test_publish import codes
from tests.support import make_library_game


class CGamePublish(PublishBase):
    def test_a_game_written_in_c_is_not_published_yet(self):
        chat = "c-chat"
        _, root = make_library_game(self.home, "Dot Run", c=True, chat=chat)
        game_card.set_fields(root, {"license": "MIT"})
        self.github_repo()
        self.assertIn("C_GAME", codes(self.call(chat, action="check")))
        refused = self.call(chat, action="push", repo=REPO, changes="First.")
        self.assertIn("C_GAME", [refused.get("code"), *codes(refused)])
        self.assertEqual(self.refs(), {})
        self.assertIsNone(release.published(root))

    def test_a_gb_studio_game_is_never_refused_as_one(self):
        self.github_repo()
        self.assertNotIn("C_GAME", codes(self.call(action="check")))
