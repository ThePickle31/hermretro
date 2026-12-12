---
name: hermretro-dev-architecture
description: How hermretro's backend fits together and where each piece goes. Use when adding or changing a backend feature, RPC, tool, hook, event or stored state, or when you need an RPC's exact shape.
---

# Architecture

- [references/architecture.md](references/architecture.md): the two halves and the broker, the full folder Map,
  each feature's declarations and front door, **"Adding things"** (every place an RPC, tool, hook, event, state or
  feature touches), splitting a module, where state lives, what runs where.
- [references/contract.md](references/contract.md) is the index for shared names, declarations, events,
  routing and RPCs. Follow its links for [setup](references/setup.md), [maintenance](references/maintenance.md),
  [installed games and hardware](references/installed-games.md), [Benchmark](references/benchmark.md),
  [planning and builds](references/build-workflow.md), [playtesting](references/playtesting.md)
  and [game data](references/game-data.md). When adding an RPC or tool, update the relevant reference and the index.

Features reach each other only through front doors and events; `tests/repo/test_boundaries.py` enforces it.
Modules the broker imports stay standard library only.
