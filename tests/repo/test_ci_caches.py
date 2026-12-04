"""tools/ci/caches.py: which GitHub Actions caches the prune deletes (the older toolchain caches of dev and main,
and closed pull requests' caches) and which it never touches."""

import contextlib
import io
import json
import sys
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools" / "ci"))

import caches  # noqa: E402 - tools/ci/caches.py is imported from its own folder

DEV = "refs/heads/dev"
LINUX = "toolchain-v1-Linux-X64-" + "a" * 64
MAC = "toolchain-v1-macOS-ARM64-" + "a" * 64


def cache(number: int, key: str, ref: str = DEV, day: int = 1) -> caches.Cache:
    return caches.Cache(number, key, ref, f"2026-12-{day:02d}T00:00:00Z")


class Superseded(unittest.TestCase):
    def test_the_newest_two_toolchains_of_each_system_stay(self):
        entries = [cache(day, f"{LINUX}-{day:016x}", day=day) for day in range(1, 5)]
        entries += [cache(10 + day, f"{MAC}-{day:016x}", day=day) for day in range(1, 4)]
        self.assertEqual([each.id for each in caches.superseded(entries)], [1, 11, 2])

    def test_a_key_from_before_the_contract_hash_is_a_toolchain_too(self):
        entries = [cache(day, LINUX[:-1] + str(day), day=day) for day in range(1, 4)]
        self.assertEqual([each.id for each in caches.superseded(entries)], [1])

    def test_each_branch_keeps_its_own(self):
        entries = [cache(1, LINUX, DEV, 1), cache(2, LINUX, DEV, 2), cache(3, LINUX, "refs/heads/main", 3)]
        self.assertEqual(caches.superseded(entries), [])

    def test_other_keys_and_other_refs_are_never_touched(self):
        entries = [cache(day, f"node-cache-Linux-x64-npm-{day:064x}", day=day) for day in range(1, 6)]
        entries += [cache(20 + day, f"{LINUX}-{day:016x}", "refs/heads/feature", day) for day in range(1, 6)]
        self.assertEqual(caches.superseded(entries), [])


class Closed(unittest.TestCase):
    def test_only_closed_pull_requests_lose_their_caches(self):
        entries = [
            cache(1, "anything", "refs/pull/7/merge"),
            cache(2, "anything", "refs/pull/8/merge"),
            cache(3, "anything", "refs/pull/9/merge"),
            cache(4, "anything"),
        ]
        states = {7: "closed", 8: "open", 9: None}
        self.assertEqual([each.id for each in caches.closed(entries, states.get)], [1])


class Prune(unittest.TestCase):
    def setUp(self):
        self.calls: list[list[str]] = []
        listing = [
            {"id": day, "key": f"{LINUX}-{day:016x}", "ref": DEV, "created_at": f"2026-12-0{day}T00:00:00Z"}
            for day in range(1, 4)
        ]
        listing.append({"id": 9, "key": "k", "ref": "refs/pull/7/merge", "created_at": "2026-12-01T00:00:00Z"})
        self.listing = json.dumps([{"actions_caches": listing}])
        self.printed = io.StringIO()  # a line for each cache
        quiet = contextlib.redirect_stdout(self.printed)
        quiet.__enter__()
        self.addCleanup(quiet.__exit__, None, None, None)

    def run_gh(self, args: list[str]) -> str:
        self.calls.append(args)
        if args[-1].endswith("/actions/caches?per_page=100"):
            return self.listing
        if "/pulls/" in args[1]:
            return "closed\n"
        if args[-1].endswith("/actions/caches/9"):
            raise RuntimeError("gh failed: gh: Not Found (HTTP 404)")
        return ""

    def deleted(self) -> list[str]:
        return [args[-1].rsplit("/", 1)[1] for args in self.calls if "DELETE" in args]

    def test_it_deletes_by_id_and_passes_over_one_github_already_evicted(self):
        caches.prune("owner/name", False, self.run_gh)
        self.assertEqual(self.deleted(), ["1", "9"])

    def test_a_dry_run_deletes_nothing(self):
        caches.prune("owner/name", True, self.run_gh)
        self.assertEqual(self.deleted(), [])

    def test_any_other_failure_stops_it(self):
        def failing(args: list[str]) -> str:
            if "DELETE" in args:
                raise RuntimeError("gh failed: HTTP 403")
            return self.run_gh(args)

        with self.assertRaises(RuntimeError):
            caches.prune("owner/name", False, failing)

    def test_a_pull_request_whose_state_cannot_be_read_keeps_its_caches(self):
        def unreadable(args: list[str]) -> str:
            if "/pulls/" in args[1]:
                raise RuntimeError("gh failed: HTTP 502")
            return self.run_gh(args)

        caches.prune("owner/name", False, unreadable)
        self.assertEqual(self.deleted(), ["1"])
        self.assertIn("Kept the caches of pull request 7: its state could not be read", self.printed.getvalue())


class Main(unittest.TestCase):
    def test_a_failed_run_ends_with_a_fix_line(self):
        errors = io.StringIO()
        failing = mock.patch.object(caches, "prune", side_effect=RuntimeError("gh failed: HTTP 502"))
        with failing, contextlib.redirect_stderr(errors):
            code = caches.main(["prune", "--dry-run", "--repository", "owner/name"])
        self.assertEqual(code, 1)
        self.assertIn("gh failed: HTTP 502\nFIX: run it again when GitHub answers", errors.getvalue())


if __name__ == "__main__":
    unittest.main()
