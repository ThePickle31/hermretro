import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend.benchmark import batches, store, transcript  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402 - as above

OPUS = {"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}
BODY = "int main(void) {\n" + "  tick();\n" * 100_000 + "}\n"


def write(path: str, text: str) -> dict:
    arguments = json.dumps({"path": path, "content": text})
    return {"id": "w1", "type": "function", "function": {"name": "write_file", "arguments": arguments}}


class Transcript(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).home
        batch = batches.create("a" * 16, {"name": "Bolt", "text": "Make a game."}, [OPUS], "high", 300)
        self.id, self.folder = batch["id"], batch["runs"][0]["folder"]
        self.messages = [
            {
                "role": "assistant",
                "content": "",
                "reasoning": "A main loop first.",
                "timestamp": 10.0,
                "tool_calls": [write("src/main.c", BODY)],
                "api_content": "unread",
                "finish_reason": "tool_calls",
            },
            {
                "role": "tool",
                "tool_call_id": "w1",
                "content": json.dumps({"ok": True, "echo": BODY}),
                "timestamp": 12.5,
            },
            {
                "role": "assistant",
                "content": "",
                "timestamp": 14.0,
                "tool_calls": [
                    {
                        "id": "t1",
                        "type": "function",
                        "function": {"name": "terminal", "arguments": '{"command":"make"}'},
                    }
                ],
            },
            {"role": "tool", "tool_call_id": "t1", "content": "built", "timestamp": 15.0},
            {"role": "assistant", "content": "The game is made.", "timestamp": 18.0},
        ]

    def end(self, *, partial=False, messages=None):
        batches.write_run(self.id, self.folder, batches.RESULT, {"version": 1, "state": "finished", "seconds": 8.0})
        stored = {"version": 1, "partial": partial, "messages": self.messages if messages is None else messages}
        batches.write_run(self.id, self.folder, batches.TRANSCRIPT, stored)
        batches.append_event(
            self.id, self.folder, {"at": 12.4, "id": "w1", "tool": "write_file", "status": "ok", "seconds": 0.2}
        )
        batches.append_event(
            self.id, self.folder, {"at": 15.0, "id": "t1", "tool": "terminal", "status": "ok", "seconds": 0.9}
        )

    def code(self, call, *args) -> str:
        with self.assertRaises(store.StoreError) as raised:
            call(*args)
        return raised.exception.code

    def test_an_ended_run_answers_its_messages_cut_and_its_calls_seconds(self):
        self.end()
        told = transcript.read(self.id, self.folder)["transcript"]
        self.assertFalse(told["partial"])
        self.assertEqual(told["seconds"], {"w1": 0.2, "t1": 0.9})
        first, result, *_rest = told["messages"]
        self.assertNotIn("api_content", first)
        self.assertNotIn("finish_reason", first)
        self.assertEqual(first["reasoning"], "A main loop first.")
        sent = json.loads(first["tool_calls"][0]["function"]["arguments"])
        self.assertEqual(sent["path"], "src/main.c")
        self.assertEqual(sent["content"], BODY[: transcript.MAX_PART])
        self.assertEqual(json.loads(result["content"]), {"ok": True, "echo": BODY[: transcript.MAX_PART]})
        self.assertEqual(told["messages"][2:], self.messages[2:])
        self.assertEqual(set(told["cut"]), {"w1"})
        self.assertEqual(told["cut"]["w1"]["returned"], len(self.messages[1]["content"]))
        self.assertGreater(told["cut"]["w1"]["sent"], len(BODY))

    def test_one_answer_stays_small_however_large_the_parts(self):
        self.end()
        stored = (self.home / "benchmark" / "batch" / self.id / self.folder / "transcript.json").stat().st_size
        answered = len(json.dumps(transcript.read(self.id, self.folder)))
        self.assertGreater(stored, 2_000_000)
        self.assertLess(answered, 4 * transcript.MAX_PART + 2_000)

    def test_a_call_cut_is_answered_whole(self):
        self.end()
        whole = transcript.call(self.id, self.folder, "w1")["call"]
        self.assertEqual(whole["name"], "write_file")
        self.assertEqual(json.loads(whole["sent"])["content"], BODY)
        self.assertEqual(whole["returned"], self.messages[1]["content"])
        self.assertIsNone(transcript.call(self.id, self.folder, "nowhere")["call"])
        for bad in (None, "", "x" * 201, 7):
            self.assertEqual(self.code(transcript.call, self.id, self.folder, bad), "INVALID_ARGUMENTS")

    def test_a_compacted_turn_is_partial(self):
        self.end(partial=True)
        self.assertTrue(transcript.read(self.id, self.folder)["transcript"]["partial"])

    def test_a_run_that_has_not_ended_answers_none(self):
        batches.write_run(
            self.id, self.folder, batches.TRANSCRIPT, {"version": 1, "partial": False, "messages": self.messages}
        )
        self.assertIsNone(transcript.read(self.id, self.folder)["transcript"])
        self.assertIsNone(transcript.call(self.id, self.folder, "w1")["call"])

    def test_no_transcript_or_one_that_cannot_be_read_answers_none(self):
        self.end()
        path = self.home / "benchmark" / "batch" / self.id / self.folder / "transcript.json"
        for text in (None, "{not json", json.dumps({"version": 2, "messages": []}), json.dumps({"version": 1})):
            if text is None:
                path.unlink()
            else:
                path.write_text(text, encoding="utf-8")
            self.assertIsNone(transcript.read(self.id, self.folder)["transcript"], text)

    def test_a_name_outside_the_batch_reads_nothing(self):
        self.end()
        for batch, folder in (
            (self.id, "../" + self.folder),
            (self.id, "02-other"),
            ("../" + self.id, self.folder),
            (self.id, None),
        ):
            self.assertEqual(self.code(transcript.read, batch, folder), "BATCH_UNKNOWN", (batch, folder))
            self.assertEqual(self.code(transcript.call, batch, folder, "w1"), "BATCH_UNKNOWN", (batch, folder))


if __name__ == "__main__":
    unittest.main()
