# backend/runs

The broker, plugin tools and Benchmark page share this standard-library package.
It has no gateway registrations. The page drives runs and handles reset in [the Benchmark feature](../benchmark/README.md).

- `store.py`, `batches.py` and `deletions.py` own the setup, batches and deletion records.
- `sessions.py` and `kinds.py` identify running chats, their destinations, allowed tools and project types.
- `locations.py` routes each game to its registry. Ordinary games use the library. Benchmark games
  keep their own records beside the game. Other folders inside Benchmark have no registry.

The front door exports `store`, `batches`, `deletions`, `sessions` and `kinds`, along with the
`in_benchmark` and `registry_dir` routing functions and the policy functions other features use.
Tests live in `tests/backend/benchmark/` alongside the page driver tests. See the [Benchmark reference](../../.agents/skills/hermretro-dev-architecture/references/benchmark.md) for the page contract.
