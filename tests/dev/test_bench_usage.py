"""tools/dev/bench_usage.py: each model call's logged usage, split across what put tokens into the context, read
again by every later call until a compaction, and the main chat's cost shared out by it."""

import json
import sqlite3
import sys
import time
from pathlib import Path

TOP = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOP / "tools" / "dev"))

import bench_usage as usage  # noqa: E402 - tools/dev, put on the path just above
from bench_usage import CARRIED, MODEL, PROMPT, SYSTEM, ApiCall  # noqa: E402
from tests.dev.test_bench import SESSION, Fixture, call  # noqa: E402

ARGUMENTS = {"name": "x"}  # 13 characters as JSON


def line(epoch: float, session: str, number: int, tokens_in: int, out: int, read=None, write=None) -> str:
    stamp = time.strftime("%Y-%m-%d %H:%M:%S", time.localtime(epoch))
    cache = f" cache={read}/{tokens_in} (90%)" if read is not None else ""
    written = f" write={write}" if write is not None else ""
    return (
        f"{stamp},123 INFO [{session}] agent.conversation_loop: API call #{number}: model=claude provider=p "
        f"in={tokens_in} out={out} total={tokens_in + out} latency=1.0s{cache}{written} id=x"
    )


class ApiCallsTest(Fixture):
    def test_reads_every_log_oldest_first_and_calls_without_cache_or_write(self):
        logs = self.home / "logs"
        (logs / "agent.log.2").write_text(line(100, SESSION, 1, 500, 5) + "\n", encoding="utf-8")
        (logs / "agent.log.1").write_text(line(200, SESSION, 2, 900, 6, read=800, write=100) + "\n", encoding="utf-8")
        (logs / "agent.log").write_text(
            "\n".join([line(300, SESSION, 3, 1000, 7, read=900), line(301, "other", 1, 50, 1), "noise"]),
            encoding="utf-8",
        )
        found = usage.api_calls(logs)
        self.assertEqual([c.input for c in found[SESSION]], [500, 900, 1000])
        self.assertEqual(found[SESSION][1], ApiCall(found[SESSION][1].at, 900, 6, 800, 100))
        self.assertEqual(found[SESSION][2].write, 0)
        self.assertEqual(len(found["other"]), 1)


class UsageTest(Fixture):
    def setUp(self):
        super().setUp()
        # Newer Hermes columns the usage reads when they are there.
        self.db.executescript(
            "ALTER TABLE messages ADD COLUMN reasoning TEXT; ALTER TABLE messages ADD COLUMN display_metadata TEXT;"
        )
        self.db.row_factory = sqlite3.Row
        self.session(ended=1100.0, reason="cli_close", calls=4, cost=1.0)
        self.message("user", content="p" * 50)
        self.assistant([call("skill_view", ARGUMENTS)], tokens=10)  # call 1, at 1002
        self.tool("skill_view", "y" * 387)
        self.assistant([call("tool_call", {"calls": [{"name": "chromatic_rom_build", "arguments": ARGUMENTS}]})])
        self.tool("chromatic_rom_build", "z" * 87)
        self.assistant([])  # call 3, at 1006

    def assistant(self, calls, tokens=0):
        self.message(
            "assistant",
            content="",
            tool_calls=json.dumps(calls) if calls else None,
            display_metadata=json.dumps({"reasoning_tokens": tokens}),
        )

    def tool(self, name, text, **columns):
        self.message("tool", tool_name=name, content=text, **columns)

    def calls(self, *inputs, retried_at=None):
        found = [ApiCall(1000.0 + 2 * n, tokens, 40, 0, 0) for n, tokens in enumerate(inputs, start=1)]
        if retried_at is not None:
            found.insert(1, ApiCall(retried_at, 99999, 1, 0, 0))
        return found

    def test_growth_goes_to_what_entered_and_every_later_call_reads_it_again(self):
        found = usage.usage(self.db, SESSION, self.calls(1250, 1650, 1750), 1.0)
        system = 1250 - usage.PROMPT_TOKENS
        sources = found.sources
        self.assertEqual(sources[SYSTEM].entered, system)
        self.assertEqual(sources[SYSTEM].reread, 3 * system)
        # Call 2 grew by 400: the skill_view arguments (13) and its result (387); call 3 read them again.
        self.assertAlmostEqual(sources["skill_view"].entered, 400)
        self.assertAlmostEqual(sources["skill_view"].reread, 400)
        self.assertAlmostEqual(sources["chromatic_rom_build"].entered, 100)
        self.assertEqual(sources["chromatic_rom_build"].reread, 0)
        self.assertEqual(sources["chromatic_rom_build"].calls, 1)  # unwrapped from tool_call
        # Call 1's 40 output tokens: 10 of thinking, the rest what the model wrote, all of it skill_view's arguments.
        self.assertAlmostEqual(sources[MODEL].output, 10 + 40)  # call 3 wrote nothing else
        self.assertAlmostEqual(sources["skill_view"].output, 30)
        self.assertAlmostEqual(sum(source.cost for source in sources.values()), 1.0)
        self.assertEqual(found.mean_context(), (1250 + 1650 + 1750) / 3)
        self.assertEqual(found.peak_context(), 1750)
        # The first call's input past the system prompt and schemas is the prompt, read again by calls 2 and 3.
        self.assertEqual((sources[PROMPT].entered, sources[PROMPT].reread), (250, 500))

    def test_a_retried_request_in_the_log_is_skipped_by_its_time(self):
        found = usage.usage(self.db, SESSION, self.calls(1250, 1650, 1750, retried_at=1003.0), 1.0)
        self.assertAlmostEqual(found.sources["skill_view"].entered, 400)

    def test_a_compaction_starts_a_new_context_with_its_summary_and_kept_messages(self):
        self.message("user", content="s" * 30, _compressed_summary=1)
        self.tool("chromatic_rom_build", "z" * 87, timestamp=1005.0)  # a copy kept, with its first time
        self.assistant([])  # call 4, the first in the new context
        logged = [*self.calls(1250, 1650, 1750), ApiCall(self.clock, 1200, 5, 0, 0)]
        found = usage.usage(self.db, SESSION, logged, 1.0)
        system = 1250 - usage.PROMPT_TOKENS
        self.assertAlmostEqual(found.sources[CARRIED].entered, 1200 - system)
        self.assertEqual(found.sources[SYSTEM].reread, 4 * system)
        self.assertEqual(found.sources["skill_view"].reread, 400)  # not read again after the compaction

    def test_no_logged_calls_is_unknown(self):
        self.assertIsNone(usage.usage(self.db, SESSION, [], 1.0))
        self.assertEqual(usage.where_it_went(None), ["  where it went: unknown (agent.log no longer holds its calls)"])

    def test_where_it_went_lists_the_costliest_sources(self):
        found = usage.usage(self.db, SESSION, self.calls(1250, 1650, 1750), 2.0)
        lines = usage.where_it_went(found, shown=2)
        self.assertEqual(lines[0], "  where it went (3 model calls):")
        self.assertEqual(len(lines), 3)
        self.assertTrue(lines[1].startswith(f"    {SYSTEM}: 1k tokens in, $"))
