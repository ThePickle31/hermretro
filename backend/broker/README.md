# backend/broker

The per-user broker process (`python -m backend.broker`): the single authority over engine workers, project writers and the hardware gate. `Broker` (`broker.py`) composes dedicated collaborator classes (`dispatch.py` `CallDispatcher`, `lane.py` `LaneManager`, `selection.py` `SelectionGuard`, `control.py` `BrokerControl`, `lifecycle.py` `BrokerLifecycle`, `install.py` `ToolchainInstaller`, `holds.py` `GameHolds`, `installed.py` `InstalledGameGuard`, `page_flash.py` `PageFlashCoordinator`, `flash_follow.py` `FlashFollower`, `flash_receipts.py` `FlashReceipts`), alongside `server.py`, `engine.py`, `leases.py`, `operations_file.py`, and the gateway client (`client.py`). Standard library only, no Hermes: `tests/repo/test_broker_imports.py` walks everything it imports. The broker never emits events (their listeners live in the gateway).

After Node discovery, the client bounds broker startup, including replacement. It also bounds handshakes, status and install start and cancel acknowledgements. The gateway checks the boot UUID tied to the Desktop's grant and sends the broker a deadline on the host's monotonic clock. The broker checks it under the install lock and acknowledges the admitted run without reading progress from disk. Install status reports when an installer worker outlives its run so callers can honor the same busy guard as shutdown. Engine tool calls use their own execution budgets.

## What it adds

- RPCs, tools, hooks: none (the setup RPCs and the engine tool handler call it).
- Events emitted: none. Listens to: none.

## Front door

`backend.broker`: `LOG_FILES`, `ensure_broker`, `try_connect`, `request_shutdown`, `game_hold`, `test_build`, `page_flash_request`, `BrokerUnavailable` and its subclasses `BrokerNotRunning`, `BrokerRestarting` and `OtherCopyBusy`. `BrokerNotRunning` means the socket was missing or refused the connection; `BrokerRestarting` that a broker of older code is finishing its work before it makes way for this code, or (`waits` false) is from before retirement and cannot make way (nothing ran). The broker itself imports other features only through their front doors (`backend.library`, `backend.toolchain`, `backend.benchmark`), which therefore stay stdlib-only. Read `tests/backend/broker/test_broker_socket.py` before changing the socket protocol.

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
