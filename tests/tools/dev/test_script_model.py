import importlib.util
import json
import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path
from unittest import mock

TOP = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(TOP / "tools" / "dev"))
_spec = importlib.util.spec_from_file_location("script_model", TOP / "tools" / "dev" / "script_model.py")
script_model = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(script_model)

SCRIPT = {
    "match": "make the robot brighter",
    "file": "t.json",
    "steps": [
        {"say": "Repainting.", "call": [{"tool": "chromatic_rom_build", "args": {"outputPath": "{GAMES}/x.gbc"}}]},
        {"say": "Here it is."},
    ],
}


def turn(*replies: str) -> list[dict]:
    messages = [
        {"role": "system", "content": "you are"},
        {"role": "user", "content": "Please MAKE THE ROBOT BRIGHTER."},
    ]
    for reply in replies:
        messages += [{"role": "assistant", "content": reply}, {"role": "tool", "content": "{}"}]
    return messages


class ScriptModelTest(unittest.TestCase):
    def test_steps_follow_the_replies_since_the_user_spoke(self):
        self.assertEqual(script_model.next_step(turn(), [SCRIPT]), (SCRIPT["steps"][0], "t.json"))
        self.assertEqual(script_model.next_step(turn("Repainting."), [SCRIPT]), (SCRIPT["steps"][1], "t.json"))
        self.assertEqual(script_model.next_step(turn("a", "b"), [SCRIPT]), ({}, "t.json"))

    def test_unmatched_words_get_one_plain_reply(self):
        messages = [{"role": "user", "content": [{"type": "text", "text": "hello"}]}]
        self.assertEqual(script_model.next_step(messages, [SCRIPT])[0], {"say": script_model.UNMATCHED})
        self.assertEqual(script_model.next_step([*messages, {"role": "assistant", "content": "x"}], [SCRIPT])[0], {})

    def test_names_fill_strings_at_any_depth(self):
        filled = script_model.fill(SCRIPT["steps"][0], {"GAMES": "/g"})
        self.assertEqual(filled["call"][0]["args"]["outputPath"], "/g/x.gbc")
        self.assertEqual(script_model.fill("{UNKNOWN}", {}), "{UNKNOWN}")

    def test_tools_hermes_has_not_loaded_go_through_its_tool_call_door(self):
        step = {"call": [{"tool": "chromatic_rom_build", "args": {"a": 1}}, {"tool": "clarify", "args": {}}]}
        calls = script_model.tool_calls(step, {"tool_call", "clarify"})
        self.assertEqual(calls[0]["function"]["name"], "tool_call")
        self.assertEqual(
            json.loads(calls[0]["function"]["arguments"]),
            {"calls": [{"name": "chromatic_rom_build", "arguments": {"a": 1}}]},
        )
        self.assertEqual(calls[1]["function"]["name"], "clarify")

    def test_the_server_streams_words_then_tool_calls(self):
        words, calls, finish = self.streamed({"shows": "a state", "saved": True, "scripts": [SCRIPT]})
        self.assertEqual(words, "Repainting.")
        self.assertEqual(calls[0]["function"]["name"], "tool_call")
        self.assertEqual(finish, "tool_calls")

    def test_state_files_that_do_not_read_are_the_answer(self):
        words, calls, finish = self.streamed({"saved": True})
        self.assertIn("(The sandbox's state files do not read: ", words)
        self.assertIn("t.json", words)
        self.assertEqual((calls, finish), ([], "stop"))

    def test_a_step_with_a_status_fails_the_completion_with_its_words(self):
        refusal = {"match": SCRIPT["match"], "steps": [{"status": 402, "say": "Out of credits."}]}
        status, body = self.completion({"shows": "a state", "saved": True, "scripts": [refusal]})
        self.assertEqual((status, json.loads(body)["error"]["message"]), (402, "Out of credits."))

    def streamed(self, state: dict) -> tuple[str, list, str]:
        """The completion's words, tool calls and finish."""
        status, body = self.completion(state)
        events = [line[6:] for line in body.splitlines() if line.startswith("data: ")]
        chunks = [json.loads(event) for event in events[:-1]]
        self.assertEqual((status, events[-1]), (200, "[DONE]"))
        words = "".join(chunk["choices"][0]["delta"].get("content", "") for chunk in chunks)
        calls = [call for chunk in chunks for call in chunk["choices"][0]["delta"].get("tool_calls", [])]
        return words, calls, chunks[-1]["choices"][0]["finish_reason"]

    def completion(self, state: dict) -> tuple[int, str]:
        """One completion of the turn, from a states folder holding ``state``: its HTTP status and body."""
        with tempfile.TemporaryDirectory() as folder:
            (Path(folder) / "t.json").write_text(json.dumps(state), encoding="utf-8")
            script_model.Handler.folder = Path(folder)
            script_model.Handler.names = {"GAMES": "/g"}
            script_model.Handler.log = None
            with mock.patch("socket.getfqdn", side_effect=AssertionError("the scripted model looked its address up")):
                server = script_model.Server(("127.0.0.1", 0), script_model.Handler)
            threading.Thread(target=server.serve_forever, daemon=True).start()
            try:
                body = {"stream": True, "messages": turn(), "tools": [{"function": {"name": "tool_call"}}]}
                request = urllib.request.Request(
                    f"http://127.0.0.1:{server.server_address[1]}/v1/chat/completions", data=json.dumps(body).encode()
                )
                try:
                    with urllib.request.urlopen(request, timeout=10) as answer:
                        return answer.status, answer.read().decode()
                except urllib.error.HTTPError as refused:
                    with refused:
                        return refused.code, refused.read().decode()
            finally:
                server.shutdown()
                server.server_close()
