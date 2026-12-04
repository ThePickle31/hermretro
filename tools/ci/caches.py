"""Delete the GitHub Actions caches nothing reads any more (`.github/workflows/caches.yml`).

    python tools/ci/caches.py prune [--dry-run] [--repository owner/name]

GitHub keeps 10 GB of caches for a repository and past that evicts the least recently used, whatever they hold. A
toolchain cache is about 0.5 GB for each system, and every new key saves another whole one, so twenty of them push
out the one a run needs and that run installs the toolchain afresh. Two kinds go:

- The older toolchain caches of `dev` and `main`: the newest two of each system on each branch stay. A run restores
  its exact key or, through `restore-keys`, the newest the same installer made (`integration.yml`), so an older one
  of the same installer is never read again. The two are the newest whatever installer made them: a pull request
  that goes back to an earlier installer finds no cache and installs afresh.
- Every cache of a closed pull request. A pull request's runs save caches only that pull request can read
  (`refs/pull/<n>/merge`).

A key of any other kind on a branch is never touched. Needs `gh` signed in: listing (all a `--dry-run` does) reads
Actions, deleting writes it (in CI the job's `actions: write`).
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
from collections import defaultdict
from collections.abc import Callable
from typing import NamedTuple

BRANCHES = ("refs/heads/dev", "refs/heads/main")
PULL = re.compile(r"refs/pull/(\d+)/merge")
# integration.yml's key: toolchain-v1-<OS>-<arch>-<installer hash>-<contract hash> (one hash before the two split).
TOOLCHAIN = re.compile(r"toolchain-v\d+-([A-Za-z0-9]+-[A-Za-z0-9]+)-[0-9a-f]+(?:-[0-9a-f]+)?")
KEEP = 2

Run = Callable[[list[str]], str]


class Cache(NamedTuple):
    id: int
    key: str
    ref: str
    created: str


def superseded(caches: list[Cache]) -> list[Cache]:
    """The toolchain caches of dev and main past the newest KEEP of each system on each branch, oldest first."""
    kinds: dict[tuple[str, str], list[Cache]] = defaultdict(list)
    for cache in caches:
        match = TOOLCHAIN.fullmatch(cache.key)
        if match and cache.ref in BRANCHES:
            kinds[cache.ref, match[1]].append(cache)
    older = [
        cache
        for entries in kinds.values()
        for cache in sorted(entries, key=lambda each: each.created, reverse=True)[KEEP:]
    ]
    return sorted(older, key=lambda each: each.created)


def closed(caches: list[Cache], state: Callable[[int], str | None]) -> list[Cache]:
    """The caches of pull requests whose state is ``closed``; one whose state is unknown keeps its own."""
    numbers = {int(match[1]) for cache in caches if (match := PULL.fullmatch(cache.ref))}
    shut = {number for number in numbers if state(number) == "closed"}
    return [cache for cache in caches if (match := PULL.fullmatch(cache.ref)) and int(match[1]) in shut]


def gh(args: list[str]) -> str:
    done = subprocess.run(["gh", *args], capture_output=True, text=True)
    if done.returncode != 0:
        raise RuntimeError(f"gh failed: {done.stderr.strip()}")
    return done.stdout


def listed(repository: str, run: Run = gh) -> list[Cache]:
    """Every ref's caches. Read as JSON: a pull request's workflows choose its caches' keys."""
    pages = json.loads(run(["api", "--paginate", "--slurp", f"repos/{repository}/actions/caches?per_page=100"]))
    return [
        Cache(int(cache["id"]), cache["key"], cache["ref"], cache["created_at"])
        for page in pages
        for cache in page["actions_caches"]
    ]


def prune(repository: str, dry_run: bool, run: Run = gh) -> None:
    def state(number: int) -> str | None:
        try:
            return run(["api", f"repos/{repository}/pulls/{number}", "--jq", ".state"]).strip()
        except RuntimeError as error:
            print(f"Kept the caches of pull request {number}: its state could not be read ({error})")
            return None

    caches = listed(repository, run)
    for cache in [*superseded(caches), *closed(caches, state)]:
        if not dry_run:
            try:
                run(["api", "-X", "DELETE", f"repos/{repository}/actions/caches/{cache.id}"])
            except RuntimeError as error:
                if "HTTP 404" not in str(error):  # GitHub evicted it since it was listed
                    raise
        print(f"{'Would delete' if dry_run else 'Deleted'} {cache.id} on {cache.ref} ({cache.created})")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=(__doc__ or "").strip().splitlines()[0])
    commands = parser.add_subparsers(dest="command", required=True)
    pruning = commands.add_parser("prune")
    pruning.add_argument("--dry-run", action="store_true")
    pruning.add_argument("--repository", default=os.environ.get("GITHUB_REPOSITORY"))
    args = parser.parse_args(argv)
    if not args.repository:
        print("No repository. FIX: pass --repository owner/name or set GITHUB_REPOSITORY", file=sys.stderr)
        return 2
    try:
        prune(args.repository, args.dry_run)
    except RuntimeError as error:
        print(
            f"{error}\nFIX: run it again when GitHub answers (what it already deleted stays deleted); a "
            "permission error means gh's token cannot read Actions or, to delete, write it (in CI the job's "
            "actions: write; locally gh auth status)",
            file=sys.stderr,
        )
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
