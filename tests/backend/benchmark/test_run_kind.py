import os
import threading
import unittest
from types import SimpleNamespace
from unittest import mock

from backend import benchmark
from backend.benchmark import batches, driver, rpcs, store
from backend.hermes.workflow import C_GAME_RULES, ON_ITS_OWN
from tests.backend.benchmark.driving import DONE, OPUS, SENT, SOL, Gateway
from tests.backend.benchmark.test_kinds import MAKERS
from tests.support import isolated_home

C_SENT = SENT + ' Create its project with chromatic_project_create, template "c". ' + C_GAME_RULES
C_WORDS = ("gbdk", 'template "c"', "c-game-development", "graphics_to_c")
GB_STUDIO_CREATORS = ("chromatic_project_create_blank", 'template "starter"', "GB Studio")
ASK = {
    "request": "a" * 16,
    "prompt": {"name": None, "text": "Make a game."},
    "models": [OPUS, SOL],
    "effort": "high",
}


class Watching(Gateway):
    """Also what the broker would read as the run's kind while each run's chat is going."""

    def __init__(self, *receipts):
        super().__init__(*receipts)
        self.kinds = []

    def receipt(self, session, admission):
        self.kinds.append(benchmark.made_in([session]))
        return super().receipt(session, admission)


class Switch(unittest.TestCase):
    """Custom games, read once as the page starts a batch, through the run RPC and the real driver; each run's chat
    makes the game of its batch's kind."""

    def setUp(self):
        isolated_home(self)
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "benchmark"}))
        os.environ.pop("HERMRETRO_EVERY_PROFILE", None)
        self.settings = {}
        self.ctx = SimpleNamespace(
            get_config=lambda key, default=None: self.settings.get(key, default), profile_name="hermretro"
        )
        self.flip = None
        self.enterContext(mock.patch.object(rpcs, "_announce", lambda _event: None))
        self.enterContext(mock.patch.object(driver, "_complete", return_value=True))
        self.enterContext(mock.patch.object(driver, "POLL_SECONDS", 0))

    def created(self, _session):
        """As a run's chat starts: the switch flipped when the test asks, and the game made as its batch says."""
        if self.flip is not None:
            self.settings["flag_custom_games"] = self.flip
        batch = batches.read(batches.active()["batch"])
        run = next(run for run in batch["runs"] if run["state"] == "running")
        MAKERS[batches.made_in(batch)](batches.game_path(batch["id"], run["folder"]).parent)

    def start(self, request="a" * 16) -> tuple[dict, Watching]:
        gateway = Watching([DONE], [DONE])
        gateway.on_created = self.created
        with mock.patch.object(rpcs, "_Gateway", lambda: gateway):
            answer = rpcs.rpc_benchmark_run_start(self.ctx)({"store": store.store_id(), **ASK, "request": request})
        self.assertTrue(answer["ok"], answer)
        for thread in threading.enumerate():
            if thread.name == "hermretro-benchmark":
                thread.join(30)
        return batches.detail(answer["batch"]["id"]), gateway

    def assertMadeIn(self, kind, batch, gateway):
        self.assertEqual(batches.record(batch["id"])["kind"], kind)
        self.assertEqual([chat["text"] for chat in gateway.started], [C_SENT if kind == "gbdk" else SENT] * 2)
        self.assertEqual(set(gateway.kinds), {kind})
        self.assertEqual([run["result"]["kind"] for run in batch["runs"]], [kind, kind])
        self.assertEqual([run["state"] for run in batch["runs"]], ["finished", "finished"])

    def test_off_at_the_start_every_run_is_made_in_gb_studio(self):
        for setting in ({}, {"flag_custom_games": False}):
            with self.subTest(setting=setting):
                self.settings = dict(setting)
                self.assertMadeIn("gbstudio", *self.start("b" * 16 if setting else "a" * 16))

    def test_on_at_the_start_every_run_is_made_in_c(self):
        self.settings["flag_custom_games"] = True
        self.assertMadeIn("gbdk", *self.start())

    def test_the_environment_form_turns_it_on(self):
        with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "benchmark,custom_games"}):
            self.assertMadeIn("gbdk", *self.start())

    def test_flipped_while_a_batch_runs_nothing_changes_for_it_and_the_next_batch_reads_it_again(self):
        for at_start, request, again in ((False, "a" * 16, "b" * 16), (True, "c" * 16, "d" * 16)):
            with self.subTest(at_start=at_start):
                self.settings["flag_custom_games"], self.flip = at_start, not at_start
                self.assertMadeIn("gbdk" if at_start else "gbstudio", *self.start(request))
                self.assertIs(self.settings["flag_custom_games"], not at_start)
                self.flip = None
                self.assertMadeIn("gbstudio" if at_start else "gbdk", *self.start(again))


class Context(unittest.TestCase):
    """What a run's chat is sent after the batch's prompt, by its batch's kind."""

    def test_a_gb_studio_runs_context_is_what_it_was_before_kinds_and_names_no_c(self):
        for batch in ({"prompt": {"text": "Make a game."}}, {"prompt": {"text": "Make a game."}, "kind": "gbstudio"}):
            with self.subTest(batch=batch):
                self.assertEqual(driver.sent(batch), SENT)
                for word in C_WORDS:
                    self.assertNotIn(word, driver.sent(batch))
        self.assertEqual(driver.kind_context("gbstudio"), "")

    def test_a_c_runs_context_names_template_c_and_the_c_skill_and_no_gb_studio_creator(self):
        sent = driver.sent({"prompt": {"text": "Make a game."}, "kind": "gbdk"})
        self.assertEqual(sent, C_SENT)
        self.assertTrue(sent.startswith(SENT + " "))
        for words in ('chromatic_project_create, template "c"', "hermretro:c-game-development", C_GAME_RULES):
            self.assertIn(words, sent)
        for words in GB_STUDIO_CREATORS:
            self.assertNotIn(words, sent)
        self.assertIn("do not ask questions or wait for approval", ON_ITS_OWN)

    def test_a_kind_that_is_not_one_is_gb_studio(self):
        for kind in ("rust", None, 2, "GBDK"):
            with self.subTest(kind=kind):
                batch = {"prompt": {"text": "Make a game."}, "kind": kind}
                self.assertEqual((batches.made_in(batch), driver.sent(batch)), ("gbstudio", SENT))


class OldBatch(unittest.TestCase):
    """A batch recorded before batches named their kind: GB Studio for its chat, the broker and recovery."""

    def setUp(self):
        self.home = isolated_home(self).home
        made = batches.create("a" * 16, {"name": None, "text": "Make a game."}, [OPUS], "high", 300, "gbdk")
        self.id, self.folder = made["id"], made["runs"][0]["folder"]
        batches.update(self.id, lambda body: body.pop("kind"))
        batches.set_active(self.id, "bench-chat", self.folder)

    def test_it_reads_as_gb_studio_everywhere(self):
        body = batches.read(self.id)
        self.assertNotIn("kind", batches.record(self.id))
        self.assertEqual((batches.made_in(body), driver.sent(body)), ("gbstudio", SENT))
        self.assertEqual(benchmark.made_in(["bench-chat"]), "gbstudio")

    def test_recovery_asks_hermes_for_the_text_it_was_sent(self):
        gateway = Gateway([DONE])
        gateway.holds = True
        batches.write_run(
            self.id, self.folder, batches.RUN, {"session": "session-1", "submission": "s", "started": 1.0}
        )
        batches.update(self.id, lambda body: body["runs"][0].update(state="running"))
        with mock.patch.object(gateway, "reconcile", wraps=gateway.reconcile) as asked:
            self.assertTrue(driver.recover_locked(gateway, pause=lambda _seconds: None))
        self.assertEqual(asked.call_args.args[:3], ("session-1", "s", SENT))


class MadeIn(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        made = batches.create("a" * 16, {"name": None, "text": "Make a game."}, [OPUS], "high", 300, "gbdk")
        self.id = made["id"]
        batches.set_active(self.id, "bench-chat", made["runs"][0]["folder"])

    def test_a_runs_chat_by_its_batch_and_no_other_chat(self):
        self.assertEqual(benchmark.made_in(["", "bench-chat"]), "gbdk")
        self.assertIsNone(benchmark.made_in(["plain-chat"]))
        self.assertIsNone(benchmark.made_in([]))

    def test_a_batch_that_cannot_be_read_names_none(self):
        with mock.patch.object(batches, "record", side_effect=store.StoreError("BATCH_UNKNOWN", "gone")):
            self.assertIsNone(benchmark.made_in(["bench-chat"]))
