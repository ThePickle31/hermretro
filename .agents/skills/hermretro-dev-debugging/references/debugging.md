# Debugging

## Where to look

| What | Where |
|---|---|
| What the broker did (every dispatch, denial, start and stop) | `~/.hermes/hermretro/run/trace.jsonl` (rotates at 5 MB) |
| Why the broker crashed | `~/.hermes/hermretro/run/broker.stderr.log` |
| The last toolchain install | `~/.hermes/hermretro/.cache/toolchain/last-run.json` |
| Hardware operations (read only) | `~/.codex-gb-studio/chromatic/<id>/operation.json` (the engine's journal) |
| What a tool returned in a chat | the profile's `state.db`, table `messages` (open read-only) |
| What the broker holds now (lanes, worker pids and their processes, leases) | `python tools/debug/broker_stats.py` (read-only, never starts one; exits 2 when no broker runs, 3 when one does not answer) |
| A screenshot or recording from the player | `<project>/captures/` (the demo's: `~/.hermes/hermretro/library/captures/demo`), each with a `.json` sidecar: "Player captures" below |
| What the page's RPC answers | `node tools/debug/gateway_rpc.mjs <profile> plugin.hermretro.status` (never prints the attach ticket) |

When the user's home is long, the run folder may be the short fallback `/tmp/hermretro-<uid>` (socket paths are
capped at 104 bytes on macOS).

## Player captures

`publish_capture` in `backend/player/captures.py` writes each screenshot or recording (a page-sent game screen reaches it through `save_capture`) as `<project>/captures/<stamp>-<kind>.<png|webm|mp4>`:
`<stamp>` is the UTC save time, `YYYY-MM-DDTHH-MM-SS-mmmZ` (`_stamp`), `<kind>` is `screenshot`, `video` or
`annotation` (a page-sent game screen), and a name already taken gets `-2`, `-3`… (`_free_name`). Beside it,
`<file>.json` holds `id`, `kind`, `media` (the file name), `mimeType`, `bytes`, `sha256`, `createdAt`, `game` (the game id),
`romSha256` and `sourceRevision` (the build it came from; player saves only) and `metadata` (what the engine sent, null
for an `annotation`). Which RPCs read and write them: [backend/library/README.md, "Captures"](../../../../backend/library/README.md#captures).

## Calling a page RPC by hand

`node tools/debug/gateway_rpc.mjs <profile|default> <method> [params-json]` calls one gateway JSON-RPC method the
way the page does (`hermes [-p <profile>] gateway attach --json`, then one request over its WebSocket), e.g.
`node tools/debug/gateway_rpc.mjs hermretro plugin.hermretro.games`. It needs Node 22 or newer and a running gateway
for that profile: `hermes -p <profile> gateway ensure` starts a local one without installing a service (`hermes
gateway start` only starts an installed systemd/launchd service). `params-json` defaults to `{}`. It prints one JSON
line, never the attach ticket: `{ profile, method, result, error }` cut to 1800 characters (all of it with
`GATEWAY_RPC_FULL=1`), exit 0; or exit 1 with `{ profile, error: "no gateway: <what hermes said>" }`,
`{ profile, error: "timeout" }` (no answer in 60 s), `{ profile, error: "socket error ..." }` or
`{ profile, closed, reason }`.

## A build hangs or the broker seems stuck

1. `python tools/debug/broker_stats.py` prints the broker's `stats` answer (each lane's `engine_pid`, `alive`,
   `inflight` calls, writer leases) and, for each live worker, the worker and every process descended from it,
   each with its pid, ppid, pgid, elapsed time and command line (`engine_processes`). They come from one
   `ps -A -o pid=,ppid=,pgid=,etime=,command=` snapshot (the same on Linux and macOS) by following parent pids,
   so the ROM and web compilers, which the engine starts in sessions of their own, show there too: a hung `make`
   or emulator shows with its own pgid. Add `--activity hermretro <chat id>` for the broker's record of one chat
   (its current tool, recent events, last build and last frame). It sends only read-only operations and waits at most `--timeout` seconds
   (default 5) for the connect, the handshake and each answer. Exit codes: 0 printed, 2 no broker runs (no
   socket, a stale one, or the handshake was refused), 3 a broker accepted the connection but did not answer in
   time or closed it.
2. The trace (`trace.jsonl` in the run folder, above) has one JSON record per line with `t` and
   `broker_generation`: `dispatch` when a call goes to a worker, `outcome_unknown` when it timed out,
   `denied`, `broker_error`, `worker_closed`, `broker_started`, `broker_stopped`, `broker_idle_exit`,
   `broker_retiring` and `broker_retired` (a client of newer code asked it to make way), `preview_in_use` (a
   retiring broker's preview refused to close: someone records or saves in it) and others
   (`grep -o 'trace(event="[a-z_]*"' backend/broker/*.py` lists them all).
3. The broker's own stderr goes to `broker.stderr.log` in the same run folder (`backend/broker/client.py`
   `spawn_broker`; kept to 5 MB, the previous one as `broker.stderr.log.1`).
4. An engine worker's stderr is **not on disk**: the broker reads it into memory
   (`EngineProcess.stderr_tail` in `backend/broker/engine.py`, the last 400 lines) and only its last 20 lines
   reach an `EngineError` when the worker has died. To see more, run the engine by hand.
5. Timeouts: a tool call waits `DEFAULT_CALL_TIMEOUT` (900 s, `backend/broker/lane.py`) unless the request sets
   `timeout`; a worker's start waits 60 s for its `initialize` answer and other requests 60 s by default
   (`backend/broker/engine.py`). A timed-out call is reported as outcome unknown (the engine may still finish
   it), never as not done. The broker client begins its 20 s default startup budget after Node discovery. It bounds the connect, handshake
   and quick control acknowledgements (including install start, status and cancel) to 3 s each. Lane status gets
   20 s and a shutdown from Setup gets 15 s. Replacement requests also share the startup budget. Engine tool
   calls keep their own budgets. The broker also expires install starts that have not reached admission by the
   end of their request window.

## Logging

Each backend module logs through `logger = logging.getLogger(__name__)` and starts every message with
`hermretro:` (`logger.debug("hermretro: no chat project for the build snapshot", exc_info=True)`), so its lines
are found with `grep hermretro:`. Hermes loads the plugin as `hermes_plugins.<name>`, so a gateway records INFO
and above in the profile's `logs/gateway.log` and `logs/agent.log` (its `logging.level`, INFO by default), and
WARNING and above also in `logs/errors.log`; DEBUG is recorded nowhere by default. So: `debug` for an expected,
handled failure (a missing optional file), `info` for something the user did that is worth a line, `warning` for
something wrong that hermretro worked around, and never a token, ticket or file content. The broker writes its own
trace (above), not these logs.

## Common symptoms

- **Setup says "The hermretro broker did not start", and the trace shows `broker_started`/`broker_stopped` pairs
  about twice a second.** The gateway loaded an older backend than the one on disk and keeps retiring new brokers.
  Restart the gateway (`hermes gateway restart`, from a terminal outside Hermes). The toolchain is fine.
- **A page action fails with -32601.** The gateway has not loaded the new RPC yet: restart it (Python changes
  need a gateway restart; page changes need an app reload).
- **No `chromatic_*` tools in a chat.** They exist only in the `hermretro` profile (or everywhere with
  `HERMRETRO_EVERY_PROFILE=1` in the gateway's environment). `hermes plugins doctor` cannot show them: it
  registers the plugin in a temporary home. Use `hermes -p hermretro tools list`.
- **A chat's calls answer `RESTARTING` ("hermretro was updated, and its game tools restart as soon as …").** The
  plugin's code changed under a broker that still runs work in some chat (a build, a replay, the page's install, a
  call that timed out, a recording, a preview someone records in). It admits nothing new and stops once that work
  has ended; tool calls wait up to two minutes in all for the new one. The trace shows `broker_retiring`, then
  `broker_retired`. "the version before it still has game workers open" means the broker answering is from before
  this replacement (it ignores `replace`): nothing is dispatched to it, and it goes once its workers have closed; a
  worker with an emulator open keeps it (stop it by hand, below).
- **"hermretro is still running an older session for a game in a chat."** A broker from older code is kept
  alive by a live game; it retires when that chat's game closes. A forced restart kills open players.
- **The player stays black.** Open the app's developer console: errors inside the player frame arrive as
  `[Chromatic player] <text>` warnings (`page/shared/player/bridge.js`; the frame forwards its `console.error`,
  uncaught errors and rejections, `page/frame/sandbox.js`). The stage (`page/app/player/stage.js`) shows "Reading
  your games…" before the library answers, "Starting the player for <game>…" while the `player` RPC runs, "The
  player could not start" with Refresh above an empty stage when that RPC fails (with -32601: reload the plugin),
  and "The player could not start" with Build it in chat when there is no playable build. Check `webExport` and
  `web` in the `games` answer (`node tools/debug/gateway_rpc.mjs hermretro plugin.hermretro.games`). For a direct
  build, compare `web.buildId` with the `player` result's `buildId` to see settings-only changes. For a web export,
  compare `web.sha256` with the result's `romSha256`. A newer build shows "Hermes rebuilt <game> · Load the new
  build" (`page/pages/emulator/emulator-bar.js`), which reloads the frame.
- **The emulator lease is stuck** (`recordingAccessFailure`). The broker clears it only when its owner is dead
  (`backend/broker/leases.py`); the trace says so.

## Environment variables

For development, tests and unusual setups; users need none of them.

| Variable | What it does |
|---|---|
| `HERMRETRO_HOME` | Moves the whole hermretro folder (default `~/.hermes/hermretro`) |
| `HERMRETRO_GAMES_DIR` | Moves only the games folder |
| `HERMRETRO_LIBRARY_DIR` | Moves only the library (the Games shelf) |
| `HERMRETRO_RUNTIME_DIR` | Moves the broker's run folder (socket, token, lock, trace) |
| `HERMRETRO_DEPS_ROOT` | Uses another downloaded-tools folder (`.cache`); "Remove downloaded tools" then refuses |
| `HERMRETRO_NODE` | The Node.js executable to use, tried first |
| `HERMRETRO_EVERY_PROFILE` | `1`: register the agent side in every profile, not only `hermretro` (development) |
| `HERMRETRO_FLAGS` | `name[,name]`: turn on those feature flags (`page/app/flags.js`) |
| `HERMRETRO_BROKER_IDLE_SECONDS` | How long an idle broker stays (default 600). A conversation that used a worker within the last 30 minutes keeps its state in the broker. |
| `HERMRETRO_LANE_IDLE_SECONDS` | How long an ordinary idle chat worker stays (default 300). Above four live workers, the broker can reclaim the oldest confirmed idle workers sooner: after `HERMRETRO_LANE_PRESSURE_SECONDS`, or this timeout if it is shorter. |
| `HERMRETRO_LANE_PRESSURE_SECONDS` | How long a confirmed idle worker stays once more than four are live (default 60). The broker acceptance run raises both, so each chat keeps its one worker through the run. |
| `HERMRETRO_PREVIEW_IDLE_SECONDS` | Minimum time before an unused engine preview can be closed for eviction (default 7200). Live browser views, recordings and unresolved work keep the worker. |
| `HERMRETRO_WRITER_HANDOFF_SECONDS` | How long a chat keeps a project's writer lease while idle (default 45) |

`tests/repo/test_lockstep.py` checks that every `HERMRETRO_*` variable the backend reads is in this table.

## Stopping the broker by hand

Send `{"op": "shutdown", "force": true}` through `backend.broker.client.ensure_broker()` (or stop the process). Workers
exit when the broker's pipe closes. Open emulator tabs stop working until the next start.
