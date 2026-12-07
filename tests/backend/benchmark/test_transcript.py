import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from unittest import mock

from backend.benchmark import batches, results, store, transcript  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402 - as above

OPUS = {"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}
BODY = "int main(void) {\n" + "  tick();\n" * 100_000 + "}\n"


def write(path: str, text: str, call_id: str = "w1") -> dict:
    arguments = json.dumps({"path": path, "content": text})
    return {"id": call_id, "type": "function", "function": {"name": "write_file", "arguments": arguments}}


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
        self.timed(("w1", 0.2), ("t1", 0.9))

    def timed(self, *calls):
        for call_id, seconds in calls:
            batches.append_event(self.id, self.folder, {"at": 1.0, "id": call_id, "tool": "x", "seconds": seconds})

    def path(self) -> Path:
        return self.home / "benchmark" / "batch" / self.id / self.folder / "transcript.json"

    def code(self, call, *args) -> str:
        with self.assertRaises(store.StoreError) as raised:
            call(*args)
        return raised.exception.code

    def test_an_ended_run_answers_its_messages_cut_and_its_calls_seconds(self):
        self.end()
        told = transcript.read(self.id, self.folder)["transcript"]
        self.assertFalse(told["partial"])
        self.assertEqual(told["seconds"], {"0:w1": 0.2, "0:t1": 0.9})
        self.assertIsNone(told["next"])
        first, result, *_rest = told["messages"]
        self.assertNotIn("api_content", first)
        self.assertNotIn("finish_reason", first)
        self.assertEqual(first["reasoning"], "A main loop first.")
        sent = json.loads(first["tool_calls"][0]["function"]["arguments"])
        self.assertEqual(sent["path"], "src/main.c")
        self.assertEqual(sent["content"], BODY[: transcript.MAX_PART] + "…")
        self.assertEqual(json.loads(result["content"]), {"ok": True, "echo": BODY[: transcript.MAX_PART] + "…"})
        self.assertEqual(told["messages"][2:], self.messages[2:])
        self.assertEqual(set(told["cut"]), {"0:w1"})
        self.assertEqual(told["cut"]["0:w1"]["returned"], len(self.messages[1]["content"]))
        self.assertGreater(told["cut"]["0:w1"]["sent"], len(BODY))

    def test_one_answer_stays_small_however_large_the_parts(self):
        self.end()
        stored = self.path().stat().st_size
        answered = len(json.dumps(transcript.read(self.id, self.folder)))
        self.assertGreater(stored, 2_000_000)
        self.assertLess(answered, 4 * transcript.MAX_PART + 2_000)

    def test_a_call_cut_is_answered_whole(self):
        self.end()
        whole = transcript.call(self.id, self.folder, "0:w1")["call"]
        self.assertEqual(whole["name"], "write_file")
        self.assertEqual(json.loads(whole["sent"])["content"], BODY)
        self.assertEqual(whole["returned"], self.messages[1]["content"])
        self.assertIsNone(transcript.call(self.id, self.folder, "1:w1")["call"])
        self.assertIsNone(transcript.call(self.id, self.folder, "0:nowhere")["call"])
        for bad in (None, "", "w1", "0:" + "x" * 201, 7):
            self.assertEqual(self.code(transcript.call, self.id, self.folder, bad), "INVALID_ARGUMENTS")

    def test_a_compacted_turn_is_partial(self):
        self.end(partial=True)
        self.assertTrue(transcript.read(self.id, self.folder)["transcript"]["partial"])

    def test_a_run_that_has_not_ended_answers_none(self):
        batches.write_run(
            self.id, self.folder, batches.TRANSCRIPT, {"version": 1, "partial": False, "messages": self.messages}
        )
        self.assertIsNone(transcript.read(self.id, self.folder)["transcript"])
        self.assertIsNone(transcript.call(self.id, self.folder, "0:w1")["call"])

    def test_no_transcript_or_one_that_cannot_be_read_answers_none(self):
        self.end()
        path = self.path()
        unusable = (json.dumps({"version": 2, "messages": []}), json.dumps({"version": 1}))
        empty = (
            json.dumps({"version": 1, "partial": False, "messages": []}),
            json.dumps({"version": 1, "messages": [7]}),
        )
        for text in (None, "{not json", *unusable, *empty):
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
            self.assertEqual(self.code(transcript.call, batch, folder, "0:w1"), "BATCH_UNKNOWN", (batch, folder))

    def test_a_kept_game_and_its_library_are_not_read(self):
        self.end()
        batches.note_kept(self.id, self.folder, "bolt")
        with mock.patch.object(results.library, "Registry", side_effect=OSError("the library")):
            self.assertEqual(len(transcript.read(self.id, self.folder)["transcript"]["messages"]), 5)
            self.assertEqual(transcript.call(self.id, self.folder, "0:t1")["call"]["returned"], "built")

    def test_a_wrapped_call_keeps_every_member_with_its_name_however_large_one_is(self):
        members = [
            {"arguments": {"path": "a.c", "content": BODY}, "name": "write_file"},
            {"name": "terminal", "arguments": {"command": "make"}},
            {"name": "chromatic_rom_build", "arguments": {}},
        ]
        wrapped = {"id": "b1", "type": "function", "function": {"name": "tool_call"}}
        for arguments, said in (
            ({"calls": members}, lambda sent: sent["calls"]),
            ({"calls": json.dumps(members)}, lambda sent: sent["calls"]),
            ({"calls": members[0]}, lambda sent: [sent["calls"]]),
            (members[0], lambda sent: [sent]),
        ):
            wrapped["function"]["arguments"] = json.dumps(arguments)
            self.end(messages=[{"role": "assistant", "content": "", "tool_calls": [wrapped]}])
            told = transcript.read(self.id, self.folder)["transcript"]
            shown = said(told["messages"][0]["tool_calls"][0]["function"]["arguments"])
            self.assertEqual([call["name"] for call in shown], [call["name"] for call in members][: len(shown)])
            self.assertEqual(shown[0]["arguments"], {"path": "a.c", "content": BODY[: transcript.MAX_PART] + "…"})
            self.assertEqual(shown[1:], members[1 : len(shown)])
            self.assertGreater(told["cut"]["0:b1"]["sent"], len(BODY))
            self.assertEqual(transcript.call(self.id, self.folder, "0:b1")["call"]["sent"], json.dumps(arguments))
        wrapped["function"]["arguments"] = json.dumps({"calls": members[1:]})
        self.end(messages=[{"role": "assistant", "content": "", "tool_calls": [wrapped]}])
        told = transcript.read(self.id, self.folder)["transcript"]
        self.assertEqual(
            told["messages"][0]["tool_calls"][0]["function"]["arguments"], json.dumps({"calls": members[1:]})
        )
        self.assertEqual(told["cut"], {})

    def test_a_call_id_used_twice_names_each_call_by_its_place(self):
        again = [
            {"role": "assistant", "content": "", "tool_calls": [write("a.c", "short")]},
            {"role": "tool", "tool_call_id": "w1", "content": "first"},
            {"role": "assistant", "content": "", "tool_calls": [write("b.c", BODY)]},
            {"role": "tool", "tool_call_id": "w1", "content": "second " + BODY},
        ]
        self.end(messages=again)
        self.timed(("w1", 0.4))
        told = transcript.read(self.id, self.folder)["transcript"]
        self.assertEqual(told["seconds"], {"0:w1": 0.2, "1:w1": 0.4})
        self.assertEqual(set(told["cut"]), {"1:w1"})
        first, second = (transcript.call(self.id, self.folder, name)["call"] for name in ("0:w1", "1:w1"))
        self.assertEqual((json.loads(first["sent"])["path"], first["returned"]), ("a.c", "first"))
        self.assertEqual((json.loads(second["sent"])["path"], second["returned"]), ("b.c", "second " + BODY))

    def test_seconds_that_cannot_be_told_apart_are_left_out(self):
        self.end()
        self.timed(("w1", 0.4))
        self.assertEqual(transcript.read(self.id, self.folder)["transcript"]["seconds"], {"0:t1": 0.9})

    def test_many_small_calls_and_long_words_come_in_answers_of_a_bounded_size(self):
        listing = json.dumps({"files": [f"src/part{index}.c" for index in range(20_000)]})
        many = [{"role": "assistant", "content": "word " * 50_000, "reasoning": "thought " * 50_000}]
        for index in range(600):
            call_id = f"c{index}"
            many += [
                {
                    "role": "assistant",
                    "content": "",
                    "tool_calls": [{"id": call_id, "function": {"name": "ls", "arguments": "{}"}}],
                },
                {"role": "tool", "tool_call_id": call_id, "content": listing if index == 0 else "ok " * 300},
            ]
        self.end(messages=many)
        self.assertGreater(self.path().stat().st_size, 1_500_000)
        answers, start = [], 0
        while start is not None:
            told = transcript.read(self.id, self.folder, start)["transcript"]
            answers.append(told)
            start = told["next"]
        self.assertGreater(len(answers), 1)
        for told in answers:
            self.assertLessEqual(len(json.dumps(told)), transcript.MAX_ANSWER + 10_000)
        messages = [message for told in answers for message in told["messages"]]
        self.assertEqual(len(messages), len(many))
        self.assertEqual(messages[0]["content"], ("word " * 50_000)[: transcript.MAX_WORDS] + "…")
        self.assertLess(len(messages[2]["content"]), transcript.MAX_SHOWN + 1_000)
        self.assertIn("0:c0", answers[0]["cut"])
        self.assertEqual(
            json.loads(transcript.call(self.id, self.folder, "0:c0")["call"]["returned"])["files"][-1],
            "src/part19999.c",
        )
        self.assertEqual(self.code(transcript.read, self.id, self.folder, -1), "INVALID_ARGUMENTS")


if __name__ == "__main__":
    unittest.main()
