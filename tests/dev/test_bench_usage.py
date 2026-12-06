"""tools/dev/bench_usage.py: each model call's logged usage, its prompt charged by the cache band each source's tokens
fall in, until a compaction, and the main chat's cost shared out by it; nothing when the logs miss the first call."""

import json
import sqlite3
import sys
import time
import unittest
from pathlib import Path

TOP = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOP / "tools" / "dev"))

import bench_usage as usage  # noqa: E402 - tools/dev, put on the path just above
from bench_usage import CARRIED, MODEL, OUTPUT, PROMPT, READ, SCREENSHOT, SYSTEM, UNCACHED, WRITE, ApiCall  # noqa: E402 - the same
from tests.dev.test_bench import SESSION, Fixture, call  # noqa: E402 - after tools/dev, as test_bench imports bench

ARGUMENTS = {"name": "x"}  # 13 characters as JSON
BUILD = [call("tool_call", {"calls": [{"name": "chromatic_rom_build", "arguments": ARGUMENTS}]})]
SYSTEM_TOKENS = 1000  # the first call's 1250 tokens less the prompt's 250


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
        self.assertEqual(found[SESSION][1], ApiCall(found[SESSION][1].at, 2, 900, 6, 800, 100))
        self.assertEqual(found[SESSION][2].write, 0)
        self.assertEqual(len(found["other"]), 1)

    def test_a_call_without_usage_is_kept(self):
        logs = self.home / "logs"
        stamp = time.strftime("%Y-%m-%d %H:%M:%S", time.localtime(100))
        (logs / "agent.log").write_text(
            f"{stamp},1 INFO [{SESSION}] agent.conversation_loop: API call #1: model=m provider=p in=? out=? total=? "
            "latency=1.0s usage=unavailable\n",
            encoding="utf-8",
        )
        self.assertEqual(usage.api_calls(logs)[SESSION][0][1:4], (1, usage.UNLOGGED, usage.UNLOGGED))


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
        self.assistant([call("skill_view", ARGUMENTS)], tokens=10, message_uid="u-a1")  # call 1, at 1002
        self.tool("skill_view", "y" * 387, tool_call_id="c1")
        self.assistant(BUILD, message_uid="u-a2")
        self.tool("chromatic_rom_build", "z" * 87, tool_call_id="c2")
        self.assistant([])  # call 3, at 1006

    def assistant(self, calls, tokens=0, **columns):
        self.message(
            "assistant",
            content="",
            tool_calls=json.dumps(calls) if calls else None,
            display_metadata=json.dumps({"reasoning_tokens": tokens}),
            **columns,
        )

    def tool(self, name, text, **columns):
        self.message("tool", tool_name=name, content=text, **columns)

    def calls(self, *inputs, missed=(), retried_at=None):
        """A call per input, each reading the call before's whole prompt from the cache and writing what it added,
        but the ``missed`` ones (by number), which write their whole prompt."""
        found, before = [], 0
        for number, tokens in enumerate(inputs, start=1):
            read = 0 if number in missed else before
            found.append(ApiCall(1000.0 + 2 * number, number, tokens, 40, read, tokens - read))
            before = tokens
        if retried_at is not None:
            found.insert(1, ApiCall(retried_at, 2, 99999, 1, 0, 0))
        return found

    def test_growth_goes_to_what_entered_and_every_later_call_reads_it_again(self):
        found = usage.usage(self.db, SESSION, self.calls(1250, 1650, 1750), 1.0)
        sources = found.sources
        self.assertEqual((sources[SYSTEM].entered, sources[SYSTEM].reread), (SYSTEM_TOKENS, 2 * SYSTEM_TOKENS))
        self.assertEqual(sources[SYSTEM].weight, SYSTEM_TOKENS * WRITE + 2 * SYSTEM_TOKENS * READ)
        # The first call's input past the system prompt and schemas is the prompt, read again by calls 2 and 3.
        self.assertEqual((sources[PROMPT].entered, sources[PROMPT].reread), (250, 500))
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
        # Every logged token is weighed once, by its band.
        logged = 1250 * WRITE + (1250 * READ + 400 * WRITE) + (1650 * READ + 100 * WRITE) + 3 * 40 * OUTPUT
        self.assertAlmostEqual(sum(source.weight for source in sources.values()), logged)
        self.assertEqual(found.mean_context(), (1250 + 1650 + 1750) / 3)
        self.assertEqual(found.peak_context(), 1750)

    def test_a_cache_miss_charges_its_prompt_as_written_and_an_uncached_one_as_uncached(self):
        hit = usage.usage(self.db, SESSION, self.calls(1250, 1650, 1750), 1.0).sources
        missed = usage.usage(self.db, SESSION, self.calls(1250, 1650, 1750, missed={3}), 1.0).sources
        self.assertEqual(missed[SYSTEM].reread, SYSTEM_TOKENS)  # call 3 wrote it again
        self.assertEqual(missed[SYSTEM].weight - hit[SYSTEM].weight, SYSTEM_TOKENS * (WRITE - READ))
        self.assertAlmostEqual(missed["skill_view"].weight - hit["skill_view"].weight, 400 * (WRITE - READ))
        uncached = [ApiCall(1000.0 + 2 * n, n, tokens, 40, 0, 0) for n, tokens in enumerate((1250, 1650, 1750), 1)]
        sources = usage.usage(self.db, SESSION, uncached, 1.0).sources
        self.assertEqual(sources[SYSTEM].weight, 3 * SYSTEM_TOKENS * UNCACHED)

    def test_a_retried_request_in_the_log_is_skipped_by_its_time(self):
        found = usage.usage(self.db, SESSION, self.calls(1250, 1650, 1750, retried_at=1003.0), 1.0)
        self.assertAlmostEqual(found.sources["skill_view"].entered, 400)

    def test_a_pruned_message_counts_once_where_it_stood_as_its_full_copy(self):
        expected = usage.usage(self.db, SESSION, self.calls(1250, 1650, 1750), 1.0).sources
        # The prune's stub where the result stood, its full copy and an archived copy of the call in later rows.
        self.db.execute("UPDATE messages SET content = '[skill_view] pruned' WHERE tool_call_id = 'c1'")
        self.tool("skill_view", "y" * 387, tool_call_id="c1")
        self.assistant([call("skill_view", ARGUMENTS)], tokens=10, message_uid="u-a1")
        found = usage.usage(self.db, SESSION, self.calls(1250, 1650, 1750), 1.0).sources
        for name in (SYSTEM, "skill_view", "chromatic_rom_build", MODEL):
            self.assertAlmostEqual(found[name].entered, expected[name].entered, msg=name)
            self.assertAlmostEqual(found[name].weight, expected[name].weight, msg=name)

    def test_a_compaction_starts_a_new_context_with_its_summary_and_kept_messages(self):
        self.message("user", content="s" * 30, _compressed_summary=1)
        self.tool("chromatic_rom_build", "z" * 87, timestamp=1005.0)  # a copy kept, with its first time
        self.assistant([])  # call 4, the first in the new context
        logged = [*self.calls(1250, 1650, 1750), ApiCall(self.clock, 4, 1200, 5, 1000, 200)]
        found = usage.usage(self.db, SESSION, logged, 1.0)
        self.assertAlmostEqual(found.sources[CARRIED].entered, 1200 - SYSTEM_TOKENS)
        self.assertEqual(found.sources[SYSTEM].reread, 3 * SYSTEM_TOKENS)
        self.assertEqual(found.sources["skill_view"].reread, 400)  # not read again after the compaction

    def test_a_summary_folded_into_a_kept_message_still_marks_the_copies_kept(self):
        # Hermes folds the summary into the first kept message, which keeps its first time; the copies after it are
        # newer than that, and known by their identities.
        self.message("user", content="s" * 30 + "p" * 50, _compressed_summary=1, timestamp=1001.0)
        self.assistant(BUILD, message_uid="u-a2", timestamp=1004.0)
        self.tool("chromatic_rom_build", "z" * 87, tool_call_id="c2", timestamp=1005.0)
        self.assistant([])  # call 4, the first in the new context
        logged = [*self.calls(1250, 1650, 1750), ApiCall(self.clock, 4, 1200, 5, 1000, 200)]
        sources = usage.usage(self.db, SESSION, logged, 1.0).sources
        self.assertAlmostEqual(sources[CARRIED].entered, 1200 - SYSTEM_TOKENS)
        self.assertAlmostEqual(sources[MODEL].output, 10 + 40 + 5)  # call 4 answered the new message, not the copy

    def test_a_shrunk_prompt_loses_old_frames_first_and_gives_what_entered_its_size(self):
        # skill_view's result carries a frame; call 3's request leaves out 50 tokens of it (Hermes drops old frames).
        self.db.execute("UPDATE messages SET content = ? WHERE tool_call_id = 'c1'", ("y" * 374 + "\n" + SCREENSHOT,))
        logged = [*self.calls(1250, 1650), ApiCall(1006.0, 3, 1600, 40, 1500, 100)]
        sources = usage.usage(self.db, SESSION, logged, 1.0).sources
        self.assertAlmostEqual(sources["chromatic_rom_build"].entered, 100 / usage.CHARS_PER_TOKEN)
        self.assertEqual((sources[SYSTEM].reread, sources[PROMPT].reread), (2 * SYSTEM_TOKENS, 500))
        # Call 3 read the first 1500 tokens from the cache: the system prompt, the prompt and 250 of skill_view's.
        self.assertAlmostEqual(sources["skill_view"].reread, 250)
        logged_weight = 1250 * WRITE + (1250 * READ + 400 * WRITE) + (1500 * READ + 100 * WRITE) + 3 * 40 * OUTPUT
        self.assertAlmostEqual(sum(source.weight for source in sources.values()), logged_weight)

    def test_a_shrunk_prompt_without_frames_comes_off_every_source_alike(self):
        logged = [*self.calls(1250, 1650), ApiCall(1006.0, 3, 1600, 40, 1500, 100)]
        sources = usage.usage(self.db, SESSION, logged, 1.0).sources
        self.assertLess(sources[SYSTEM].reread, 2 * SYSTEM_TOKENS)
        self.assertAlmostEqual(sources["chromatic_rom_build"].entered, 100 / usage.CHARS_PER_TOKEN)

    def test_logs_missing_a_call_or_its_usage_are_unknown(self):
        found = self.calls(1250, 1650, 1750)
        self.assertEqual(usage.gap([found[0], found[2]]), "agent.log misses its call #2")
        unlogged = found[1]._replace(input=usage.UNLOGGED, output=usage.UNLOGGED)
        self.assertEqual(usage.gap([found[0], unlogged, found[2]]), "its call #2 logged no usage")
        self.assertIsNone(usage.usage(self.db, SESSION, [found[0], unlogged, found[2]], 1.0))
        # A session a new process resumed counts its calls from 1 again.
        self.assertIsNone(usage.gap([*found, found[0]._replace(at=2000.0)]))

    def test_logs_without_the_first_call_are_unknown(self):
        self.assertIsNone(usage.usage(self.db, SESSION, [], 1.0))
        tail = self.calls(1250, 1650, 1750)[1:]
        self.assertIsNone(usage.usage(self.db, SESSION, tail, 1.0))
        self.assertEqual(usage.gap(tail), "agent.log begins at its call #2")
        self.assertEqual(
            usage.where_it_went(None, usage.gap(tail)), ["  where it went: unknown (agent.log begins at its call #2)"]
        )

    def test_where_it_went_lists_the_costliest_sources(self):
        found = usage.usage(self.db, SESSION, self.calls(1250, 1650, 1750), 2.0)
        lines = usage.where_it_went(found, shown=2)
        self.assertEqual(lines[0], "  where it went, estimated (3 model calls):")
        self.assertEqual(len(lines), 3)
        self.assertTrue(lines[1].startswith(f"    {SYSTEM}: 1k tokens in, $"))


class MeasuredTest(unittest.TestCase):
    def test_an_attached_image_weighs_as_text(self):
        def measured(content):
            return usage.measured({"content": content})

        image = usage.IMAGE_CHARS
        self.assertEqual(measured("x" * 10), (10, 0))
        stepped = json.dumps({"result": "Completed", "images": [{"path": "a.png"}, {"path": "b.png"}]})
        self.assertEqual(measured(f"{stepped}\n[screenshot]"), (len(stepped) + 13 + 2 * image, 2 * image))
        self.assertEqual(measured("Image loaded.\n[screenshot]"), (26 + image, image))
        parts = [{"type": "text", "text": "t" * 20}, {"type": "image_url", "image_url": {"url": "data:" + "A" * 5000}}]
        self.assertEqual(measured(usage.MULTIPART + json.dumps(parts)), (20 + image, image))
