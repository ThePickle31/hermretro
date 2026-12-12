# backend/broker

The per-user broker process (`python -m backend.broker`) owns the workers, project writers and hardware gate.
`server.py` accepts connections from the gateway client (`client.py`). `Broker` in `broker.py` loads the contracts
and fingerprints and creates one set of collaborators before accepting requests. All imports are standard library
or local code (`tests/repo/test_broker_imports.py`). The broker never emits events.

| Owner | Responsibilities |
| --- | --- |
| `CallDispatcher` in `dispatch.py` | Tool calls through `Broker.call`, including validation and worker dispatch. See also `operations_file.py` and `leases.py`. |
| `LaneManager` in `lane.py` | The lane table, writer leases and engine workers (`engine.py`). |
| `SelectionGuard` in `selection.py`, `InstalledGameGuard` in `installed.py` | Project ownership, installed game restrictions and test builds. |
| `BrokerControl` in `control.py` | Control operations through `Broker.control`, idle worker cleanup and recording pruning. |
| `BrokerLifecycle` in `lifecycle.py` | Connections, admitted work, shutdown, retirement and restart notices. |
| `GameHolds` in `holds.py` | The games reserved while an update or deletion changes their files. |
| `ToolchainInstaller` in `install.py` | Installer state, worker and cancellation. The prepare lock also covers setup from a chat and the first-run probe. |
| `PageFlashCoordinator` in `page_flash.py` | The page session, worker and hardware lock shared with chat calls. `FlashFollower` in `flash_follow.py` follows writes and `FlashReceipts` in `flash_receipts.py` records their outcomes. |

The same reentrant lock (`broker.lanes.lock`) guards lane changes, admission, game holds and the games being
flashed. The lifecycle and recording-prune conditions both use it. A worker's start lock comes first when both
locks must be acquired with a wait. Housekeeping only tries the start lock without waiting while it holds the table.

Every worker starts in a runtime verified against the loaded engine manifest. `LaneManager.new_engine` opens a
shared lease on that runtime and another on the verified CLI installation when one is available. The launcher
passes both descriptors to the server. The broker closes its copies after startup, so the server keeps the files
it needs until it exits, even if an update replaces the plugin before the worker first starts Python. Workers
can build and play games without a CLI. Setup and cleanup take exclusive leases before replacing or removing a
cached installation. See `backend/toolchain/README.md`.

After Node discovery, the client bounds broker startup, including replacement. It also bounds handshakes, status and install start and cancel acknowledgements. The gateway checks the boot UUID tied to the Desktop's grant and sends the broker a deadline on the host's monotonic clock. The broker checks it under the install lock and acknowledges the admitted run without reading progress from disk. Install status reports when an installer worker outlives its run so callers can honor the same busy guard as shutdown. Engine tool calls use their own execution budgets.

## What it adds

- RPCs, tools, hooks: none (the setup RPCs and the engine tool handler call it).
- Events emitted: none. Listens to: none.

## Front door

`backend.broker`: `LOG_FILES`, `ensure_broker`, `try_connect`, `request_shutdown`, `game_hold`, `test_build`, `page_flash_request`, `BrokerUnavailable` and its subclasses `BrokerNotRunning`, `BrokerRestarting` and `OtherCopyBusy`. `BrokerNotRunning` means the socket was missing or refused the connection; `BrokerRestarting` that a broker of older code is finishing its work before it makes way for this code, or (`waits` false) is from before retirement and cannot make way (nothing ran). The broker itself imports other features only through their front doors (`backend.catalog`, `backend.toolchain`, `backend.runs`), which therefore stay stdlib-only. Read `tests/backend/broker/test_broker_socket.py` before changing the socket protocol.

## Tests

`tests/backend/broker/test_game_selection.py` covers which projects a conversation may open and how its bound game is selected. `tests/backend/broker/test_operations_file.py` covers the operations file, `test_game_holds.py` the game holds, `test_installed_chat.py` installed games' conversations, `test_c_game_broker.py` a game written in C (its selection, writer lease, ROM path, build digest and no browser copy). `test_broker_worker_setup.py` exercises the worker leases and restart decision. `test_broker_retire.py` covers ongoing work during a broker update. The real-engine checks live in `tests/acceptance/`.

## Adding here

The broker declares no RPCs, tools, hooks, events or listeners (it stays standard library only, outside Hermes);
the gateway's features reach it only through this front door.

- an RPC, a tool or an event that needs the broker: declare it in a gateway-side feature (`backend/setup/`,
  `backend/library/`, or the one it belongs to),
  and have its handler call the broker through `backend.broker` (`ensure_broker`, `try_connect`).
- a new broker operation: add it on the broker side and a client function in `client.py`, export that from this
  front door, and cover it in `tests/backend/broker/` (read `test_broker_socket.py` first).
