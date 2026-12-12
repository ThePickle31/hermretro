# backend/hermes

The Hermes layer: the one door to Hermes itself (`api.py`, every Hermes name in `USED`; `api.broadcast(event, payload)` tells the page's windows `plugin.hermretro.<event>`, Hermes's plugin event bridge; `api.chat_footprints` reads what deleting a chat reaches and whether Hermes's idle rule refuses it with Hermes's own reader (and its turn leases and compression locks read-only), `api.delete_chat` deletes one exact chat with `hermes sessions delete`, `api.chat_usage` reads what a chat has spent so far (its tokens, model calls and cost) with the same reader; those three are in `api_chats.py`, part of the same door, and `api.py` answers them; `api.on_gateway` runs calls on a profile's gateway over its own interface, and `finite_chat.py` drives one finite chat over it: make the session, submit a prompt, ask for its receipt, cancel it), how features declare what they add (`declare.py`), the helpers every feature's Hermes side shares and the engine tool handler (`host.py`), the engine's pinned tool contracts (`contracts.py`), result shaping (`results.py`), where a chat stands after a compaction (`chat_state.py`) and the helpers any feature's tool uses (`tool_args.py`: `tool_error`, `tool_project`). Importing it hands Hermes's answer for its home to `backend.system` (`__init__.py`).

Edit Build instructions in `workflow.py`. The system prompt, per-game hook and engine results share its wording. The system section and `profile/SOUL.md` are shared. The per-game hook supplies rules for the selected kind and current stage, including a plain chat's first choice. A benchmark gets the same kind rules from `backend/benchmark/told.py`. An open review ends without a delivery report. A compaction lists previously viewed pages so the agent can reload only what it still needs.

## What it adds

- RPCs: none.
- Tools (`tools.py`): every engine tool in `engine/contract/tools.json`, each as `chromatic_<name>`. `chromatic_graphics_reduce` first has its picture made one the engine can take (`picture_source.py`): one outside the game, a JPEG or WebP (read with Hermes's Pillow), or a PNG not named `.png`, goes in the call as a PNG's bytes (`sourcePng`, an argument the agent's schema leaves out), and the engine keeps it beside the output as `<output>.source.png`. Nothing is written before the broker lets the call through.
- Hooks (`hooks.py`): `pre_tool_call` (hardware approvals; `image_generation.py`: Hermes's `image_generate` is blocked while the `image_generation` setting, "Image generation in the studio", is off, always in a benchmark run's chat, and in every studio chat while a `python tools/dev bench run` goes, each of which holds a lock on `paths.bench_lock()`), `subagent_start`, `subagent_stop`; `post_tool_call` and `post_compaction` (`chat_state.py`: after a context compaction, the chat's next engine tool result leads with `hermretroContext`, where it stands: project, last build, emulator ROM and frame, recording, skill pages; the engine tool handler adds it).
- Skills and the prompt section (`prompt.py`): every `skills/<name>/SKILL.md` with the matching `SKILL_DESCRIPTIONS` entry for the Hermes index, and the `hermretro.guide` section.
- Events: none.

## Front door

A shared layer: features import `backend.hermes.host` (shared helpers, called as `host.<name>` so one test patch reaches every module), `backend.hermes.declare` and `backend.hermes.tool_args`. The layer itself reaches features only through their front doors. Hermes is imported only in `api.py`, `api_chats.py` and `api_images.py` (a profile's image generation: Hermes's providers, their models and the one chosen).

## Tests

`tests/backend/hermes/`; registration as a whole: `tests/backend/hermes/test_registration.py`.

## Adding here

Follow [Adding things](../../.agents/skills/hermretro-dev-architecture/references/architecture.md#adding-things) for changes to
RPCs, tools, hooks, events or listeners. Update the relevant [contract reference](../../.agents/skills/hermretro-dev-architecture/references/contract.md)
and this README with the tests.

Plugin-owned tools belong to the feature that implements them. This layer's `TOOLS()` in
`backend/hermes/tools.py` builds engine tools from their pinned schemas. See `tests/repo/test_lockstep.py`
for the checks on registration and page labels. To declare a Hermes-layer event, first add
`EVENTS: dict[str, str] = {}` to this feature's `__init__.py`. Listeners here import `host` from `.`.
