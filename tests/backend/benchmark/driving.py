import unittest
from unittest import mock

from backend.benchmark import driver
from backend.runs import batches
from backend.hermes.workflow import GAME_RULES, ON_ITS_OWN
from tests.support import isolated_home

# What a run's chat is sent for the batch prompt "Make a game.".
PREFIX = "Make a game.\n\n" + ON_ITS_OWN
SENT = PREFIX + " Create its project with chromatic_project_create or chromatic_project_create_blank. " + GAME_RULES
OPUS = {"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}
SOL = {"provider": "openai-codex", "model": "gpt-6.1-sol"}
# One model, its effort, turn limit and kind: what a GB Studio batch of Opus alone is started with.
SETTINGS = ([OPUS], "high", 300, "gbstudio")
DONE = {
    "status": "terminal",
    "outcome": "completed",
    "result": {
        "completed": True,
        "turn_exit_reason": "text_response(finish_reason=stop)",
        "model": "claude-opus-5-5",
        "provider": "anthropic",
        "input_tokens": 1200,
        "output_tokens": 340,
        "cache_read_tokens": 900,
        "api_calls": 7,
        "estimated_cost_usd": 0.42,
        "cost_status": "estimated",
        "messages": [{"role": "user", "content": "Make a game."}, {"role": "assistant", "content": "Done."}],
    },
}


class Gateway:
    """Hermes's gateway as the driver asks for it: each started chat answers the next of ``receipts`` (a list per
    run, the last one repeated), and a cancel makes the chat end interrupted."""

    def __init__(self, *receipts):
        self.receipts = [list(run) for run in receipts]
        self.started, self.cancelled, self.seen = [], [], []
        self.asked = 0
        self.on_created = lambda _session: None
        self.unreachable = set()
        # Chats whose prompt Hermes took while the answer was lost, and how often ``submit`` stays unanswered.
        self.lost, self.silent_submits, self.refuses_submit = set(), 0, False
        self.resubmitted = []
        self.fallback_pairs = []
        # reconcile(): whether Hermes shows the prompt waiting or running, and looks that find the session busy.
        self.looked, self.holds, self.busy_looks = [], False, []

    def start(self, *, created, **launch):
        self.asked += 1
        number = self.asked
        if number in self.unreachable:
            raise driver.GatewayError("the gateway is away")
        session = f"session-{number}"
        self.on_created(session)
        created(session)  # may raise: nothing is submitted then
        self.started.append({**launch, "session": session})
        if number in self.lost:
            raise driver.GatewayError("the answer was lost")
        return {"session": session, "admission": f"admission-{number}"}

    def reconcile(self, session, submission, text, may_submit):
        if self.silent_submits:
            self.silent_submits -= 1
            raise driver.GatewayError("the gateway is away")
        if self.refuses_submit:
            raise driver.GatewayRefused("runtime_draining")
        admission = "admission-" + session.rsplit("-", 1)[1]
        if self.holds:
            self.looked.append((session, submission))
            return {"admission": admission, "busy": True}
        if may_submit():
            self.resubmitted.append((session, submission, text))
            return {"admission": admission, "busy": True}
        self.looked.append((session, submission))
        return {"admission": None, "busy": bool(self.busy_looks and self.busy_looks.pop())}

    def fallbacks(self):
        return self.fallback_pairs

    @staticmethod
    def provider(name):
        return {"claude": "anthropic"}.get(name.lower(), name.lower())

    def receipt(self, session, admission):
        number = int(session.rsplit("-", 1)[1])
        self.seen.append(session)
        if (session, admission) in self.cancelled:
            return {"status": "terminal", "outcome": "interrupted", "result": {"interrupted": True}}
        answers = self.receipts[number - 1]
        return answers.pop(0) if len(answers) > 1 else answers[0]

    def cancel(self, session, admission):
        self.cancelled.append((session, admission))
        return {"status": "terminal", "outcome": "interrupted"}


class DriverCase(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).home
        self.events = []
        # Every run's game is complete unless a test says otherwise (test_driver.Complete judges real ones).
        self.complete = mock.patch.object(driver, "_complete", return_value=True).start()
        self.addCleanup(mock.patch.stopall)

    def batch(self, *models, turns=300):
        self.lock = batches.take_run_lock()
        made = batches.create("a" * 16, {"name": "Bolt", "text": "Make a game."}, list(models), "high", turns)
        batches.set_active(made["id"])
        return made["id"]

    def drive(self, batch, gateway):
        driver.drive(batch, self.lock, gateway, self.events.append, pause=lambda _seconds: None)
        return batches.detail(batch)

    def file(self, batch, folder, name):
        return self.home / "benchmark" / "batch" / batch / folder / name
