# backend/broker

The per-user broker process (`python -m backend.broker`): the single authority over engine workers, project writers and the hardware gate (`broker.py`, `lane.py`, `control.py`, `lifecycle.py` (admission, shutdown, retirement for newer code, the notices kept for conversations), `install.py` (the desktop page's toolchain install: start, MCP cancel, stall
watch, journal), `server.py`, `engine.py`, `leases.py` (a dead worker's emulator lease cleared; the lease the broker holds while it prunes a game's recordings), `control.py`'s `prune_idle_games` (a game idle for `lane_idle` that no lane holds has its recordings pruned, `library.prune_recordings`; a call on it meanwhile waits), `operations_file.py` (`chromatic_scene_apply`'s `operationsPath`: the operations read from a JSON file in the project or Hermes's scratch folder, code `OPERATIONS_FILE`), `holds.py` (`hold_game` / `release_game`: a game held while an installed game's update or go back replaces its files, `GAME_BUSY`; while a hold lasts the broker does not stop: a plain shutdown is `BUSY`, retirement and the idle exit wait, and a retiring broker takes no new hold, `RESTARTING`. The gateway's `BrokerWorkers.hold` starts the broker when none runs, so a conversation that starts one meanwhile finds the game held), `page_flash.py` (control op `page_flash`: the Games page's Install on Chromatic, its session holding the device lock, its single-use confirmation; the game is flashing meanwhile, so a hold of it is `GAME_BUSY`, and the broker does not stop: `page_flash_busy`; a stop agreed first refuses its write, `RESTARTING`), `flash_follow.py` (its write followed to its end, and the session released whatever its record writes do), `flash_receipts.py` (its device reads, the flash receipts of page and chat flashes, and Check), `installed.py` (installed games' conversations: a game without its source's worker has its folder as its workspace and runs only an allowlist of tools on its checked ROM; no browser copy of an installed game; a build only with the user's consent; control op `test_build`), `selection.py` (which projects a conversation may open, its game selected for it, ownership: a game's project file is the library's one rule, a `.gbsproj` or, for a game written in C, a `gbdk.json`), `lane.py`'s `take_build_meta` (what the engine reports beside a build in `_meta`, taken off before the agent sees it: the direct player's receipt and a C build's source digest, which the library keeps as the build's `sources`; a game written in C plays in the shell, so its build makes no browser copy)), and the client the gateway uses to reach it (`client.py`). Standard library only, no Hermes: `tests/repo/test_broker_imports.py` walks everything it imports. The broker never emits events (their listeners live in the gateway).

After Node discovery, the client bounds broker startup, including replacement. It also bounds handshakes, status and install start and cancel acknowledgements. The gateway checks the boot UUID tied to the Desktop's grant and sends the broker a deadline on the host's monotonic clock. The broker checks it under the install lock and acknowledges the admitted run without reading progress from disk. Install status reports when an installer worker outlives its run so callers can honor the same busy guard as shutdown. Engine tool calls use their own execution budgets.

## What it adds

- RPCs, tools, hooks: none (the setup RPCs and the engine tool handler call it).
- Events emitted: none. Listens to: none.

## Front door

`backend.broker`: `ensure_broker`, `try_connect`, `request_shutdown`, `game_hold`, `test_build`, `BrokerUnavailable` and its subclasses `BrokerNotRunning`, `BrokerRestarting` and `OtherCopyBusy`. `BrokerNotRunning` means the socket was missing or refused the connection; `BrokerRestarting` that a broker of older code is finishing its work before it makes way for this code, or (`waits` false) is from before retirement and cannot make way (nothing ran). The broker itself imports other features only through their front doors (`backend.library`, `backend.setup`), which therefore stay stdlib-only. Read `tests/backend/broker/test_broker_socket.py` before changing the socket protocol.

## Tests

`tests/backend/broker/test_game_selection.py` covers which projects a conversation may open and how its bound game is selected. `tests/backend/broker/test_operations_file.py` covers the operations file, `test_game_holds.py` the game holds, `test_installed_chat.py` installed games' conversations, `test_c_game_broker.py` a game written in C (its selection, writer lease, ROM path, build digest and no browser copy). The real-engine checks live in `tests/acceptance/`.

## Adding here

The broker declares no RPCs, tools, hooks, events or listeners (it stays standard library only, outside Hermes);
the gateway's features reach it only through this front door.

- an RPC, a tool or an event that needs the broker: declare it in a gateway-side feature (`backend/setup/`,
  `backend/library/`, or the one it belongs to),
  and have its handler call the broker through `backend.broker` (`ensure_broker`, `try_connect`).
- a new broker operation: add it on the broker side and a client function in `client.py`, export that from this
  front door, and cover it in `tests/backend/broker/` (read `test_broker_socket.py` first).
