# Installation, repair, removal and updates

[Shared contract and reference index](contract.md)

## `install` — params `{ action, admission?, run_id? }`

The page's own toolchain install (first-run setup and tool repair), with no chat.
`start_admitted` has the broker run the engine's `toolchain_prepare` for `["build", "emulator"]` in a throwaway worker on
a background thread and returns the admitted run. Another start joins the running install. Start is refused with
`NO_SPACE` when the disk cannot hold even the estimate, or `WORKER_STILL_RUNNING` while an earlier installer worker's
exit is unconfirmed. Each run has a `run_id`; `cancel` acts only on the running install with that `run_id` (any
other, such as a stale Cancel for a run that finished while a retry runs, returns the status and stops nothing).
Cancelling takes three steps: the broker sends the engine MCP's own `notifications/cancelled` for the
`toolchain_prepare` request; it waits up to 120 s for the engine to release its setup lock (the install keeps
`state: "running"` with `cancelling: true` meanwhile); then it closes the worker, and that close falls back to
SIGTERM and then SIGKILL for the worker's process group when the worker does not exit on its own. The result is
`cancelled`, or `failed` with `SETUP_LOCK_KEPT` when this run's engine kept its lock (never removed by hermretro), or
`WORKER_STILL_RUNNING` when even the close could not confirm the worker exited: then the user quits and reopens
Hermes before trying again. While the worker is still alive, status reports `install.worker_left: true` even in a
terminal state. The page blocks Start, Update and Reload, the broker stays up, and a chat's
`chromatic_toolchain_prepare` and `remove_tools` are refused. `status` and `cancel` never start the broker.
With no broker running, `status` reports the last install from its journal
(`<deps root>/page-install.json`), a `running` one as `interrupted`. An unanswered broker request returns
`UNAVAILABLE`. `prepare_start` returns `{ ok: true, admission: { boot_id, deadline } }`. The deadline is on the
gateway host's monotonic clock and the boot UUID stays stable across gateway restarts. The page saves both values
before submitting `start_admitted`. The gateway echoes `admission` in the Start
reply and bounds both startup and the broker request by the admission. The broker checks expiry under the install
lock before admitting the run. After a lost acknowledgement or page remount, the page includes the saved
admission in status requests. A confirmed status can echo `expired_admission` when the grant was already unusable
before the status read, including after reboot. Start requires a boot-bound grant. The page requires a
fresh idle result before changing the plugin. A busy reply prevents the action. Status and cancel return:

```json
{
  "ok": true,
  "manifest": { "items": [{ "id": "gbdk", "component": "gbdk", "name": "GBDK compiler", "version": "4.5.0",
                 "source": "github.com/gbdk-2020/gbdk-2020", "bytes": 6870728, "purpose": "...", "approx": false }],
                "bytes": 708271425, "disk_bytes": 2300000000, "measured_on": "linux-x64", "exact": true },
  "root": "/abs/.hermes/hermretro/.cache/toolchain",
  "space": { "free_bytes": 50000000000, "needed_bytes": 2300000000, "enough": true, "estimate": "fresh | reuse | unknown",
             "warning": null },
  "install": { "state": "idle | running | done | failed | cancelled | interrupted", "run_id": "9f2c…", "started_at": 0, "finished_at": 0,
               "code": null, "error": null, "hint": null, "seeded": false, "fraction": 0.4,
               "downloaded_bytes": 281000000, "current": "cli", "elapsed_seconds": 151, "quiet_seconds": 12,
               "cancelling": false, "elsewhere": false, "worker_left": false,
               "run": { "components": { "gbdk": { "state": "done | running | failed | pending", "status": "prepared",
                        "version": "4.5.0", "reused": false, "error": null,
                        "checks": [{ "file": "gbdk-linux64.tar.gz", "sha256": "...", "reused": false }] } } } }
}
```

`manifest` lists every download (pins from the engine's dependency catalog, sizes measured on `measured_on`).
`run` is read from the engine's own `last-run.json`; `fraction` combines finished components with bytes arriving
in the toolchain's `downloads/` and `cache/` folders. While it runs, a chat's `chromatic_toolchain_prepare` is
refused with `OPERATION_IN_PROGRESS` (and the other way round; `elsewhere` is true while a chat holds that lock), and
the broker neither retires nor idles out. `code` names a known cause (`NETWORK`, `NO_SPACE`, `SETUP_LOCKED`,
`SETUP_LOCK_KEPT`, `WORKER_STILL_RUNNING`, `STALLED`, `CANCELLED`, `INTERRUPTED`, or the engine's stage) and `hint` its
next step, read from the engine's structured result (its error codes such as `DOWNLOAD_FAILED`, `ENOSPC`, and the
tails of captured command output) before the message is shortened. `SETUP_LOCKED` is a lock this run never took (the
engine's plan reported it, or another setup took it first): its hint says to check that the owner recorded in the
lock's `owner.json` has stopped before moving it aside. `space.needed_bytes` is the full install unless the folder
holds a ready component receipt or cached downloads; then it is a lower estimate, and `warning` says the fit is
uncertain while less than the full size is free. The install
is stopped (`STALLED`, through the same cancellation) only after 30 minutes with no change in the toolchain folder or
the worker's output, not because bytes stopped growing; `quiet_seconds` is how long that has been.

## `remove_tools` — no params

Setup's "Remove downloaded tools": empties `<hermretro home>/.cache` (toolchain, engine runtimes, ModRetro's CLI
and their receipts; only its lock file stays); games and the library stay, and links inside are removed, never
followed. Asks a running broker to stop, then holds the broker's election lock for the whole removal (no broker of
this install's run folder can start meanwhile; another's, such as a test run's, can). Returns
`{ ok, removed_bytes, left_bytes, root }` or `{ ok: false, code, error }` with `code`
`BUSY` (a game's chat has a live worker, an install runs, or the broker did not stop within 15 s),
`IN_USE` (a worker still holds a runtime or CLI lease, even after its broker exits),
`UNAVAILABLE` (the handshake or shutdown could not be confirmed),
`CUSTOM_LOCATION` (`HERMRETRO_DEPS_ROOT` / `GB_STUDIO_SETUP_ROOT` set), `UNEXPECTED_LOCATION` or `PARTLY_REMOVED`
(some files could not be deleted; a retry finishes them). Setup can then install again.

The provision lock protects removal and publication. Workers lease the manifest-verified runtime and
the separately installed CLI through process exit. The CLI's receipt and five pinned files are published
together. Removal checks all engine and CLI leases before moving anything. Only removal after broker
shutdown can treat a legacy copy without a lease file as unused.

## `reset_plan` — no params

What the factory reset (Settings → Plugins → hermretro) would delete, part by part, for its choices:

```
{ ok: true, parts: {
    games: { bytes, count },        // what deleting the games removes; count: the library's games
    benchmark: { bytes },           // <hermretro home>/benchmark: saved prompts, lineups and every batch with its
                                    // games, without what a reset keeps there; zero when never used or just
                                    // reset (the page then does not offer the part)
    history: { bytes },             // kept versions: build snapshots and image versions (this profile's)
    chats: { count },               // the studio profile's chats, forks included; null when they cannot be read
    profile: { ours, holds },       // ours: the hermretro profile is the one hermretro made; holds: hermretro's
                                    // own folders, its toolchain or a library game are inside it
    settings: {},                   // hermretro's settings in Hermes
    toolchain: { bytes, custom },   // <hermretro home>/.cache; custom: a folder the user configured (left alone)
    logs: { bytes } } }             // the broker's logs, saved frames, the captures of the games in the games folder
{ ok: false, error }
```

The studio profile is Hermes's own: the page deletes it through Hermes (`host.deleteProfile`), which takes its chats,
build history and its copy of the plugin settings with it. Every call of the reset, `status` first, goes through an explicit profile
route on the Hermes connection the app is on as the dialog opens, so switching the app's connection or profile does
not move it. A profile named hermretro that hermretro did not make and set up is never asked.

## `reset` — params `{ part, parts? }`

One step of the factory reset; the page calls it once per part it deletes, in this order: `stop`, `history`, `logs`,
`games`, `benchmark`, `chats` (not when the studio profile is deleted), `settings`, `toolchain`, and `links` after the profile; before each one it checks that no studio chat is building. Every part but `settings` and `links` first asks the broker to stop with its idle workers
(`{"op": "shutdown", "replace": true}`) and holds its election lock while it deletes (`backend/setup/broker_stop.py`);
`stop` does only that, and takes `parts`, the parts the page will ask for next: `benchmark` among them while a batch
is driven is refused there (`BATCH_RUNNING`), before anything is stopped or deleted; no other part is checked ahead. `games` empties the games folder (only the library's games in it when `HERMRETRO_GAMES_DIR`
is set), deletes the library's own files (`games.json`, `thumbs/`, `saves/`), except the kinds `games.json` keeps for
studio chats (`chatKinds`, which `chats` and `links` drop for the chats that went), and leaves the lock a chat's turn
may hold while it saves one; a
game in a folder of the user's own leaves the library but stays on disk with its captures, and a game folder a link
now stands in for is never followed, nor is a games or library folder (or `games.json`) that is a link. The library
goes only once every game folder is gone, so a retry still finds what is left (`LIBRARY_UNREADABLE` when a games
folder the user configured has no readable library to say which games are hermretro's). `benchmark` empties `<hermretro home>/benchmark` (a link in its place is removed, never followed; a file or another
user's folder there is refused with `NOT_OURS`). It is refused with `BATCH_RUNNING` while a batch is driven, asked
before the broker is stopped (at `stop` too, when it is among its `parts`), and holds the benchmark's run lock and store lock while it deletes, so no batch starts
and no save lands meanwhile. The reset keeps `run.lock`, `deletions.json` (pending cleanup and retired batch ids), `reset-sessions.json` (every chat held in
`held-sessions.json` or left in `active.json` is first written there, so a prompt that arrives late is still a
benchmark chat's) and
`generation.json`, written anew so the store answers to another id; then `plugin.hermretro.benchmark`
`{ reset: true }` tells every open Benchmark page to read it again. Its runs' chats are the studio's and go with
`chats`. `logs` deletes the broker's
logs, saved frames, the demo cartridge's captures (`<library>/captures/demo`) and the captures of the games in the
games folder. The player pauses capture publication while `logs` removes files and while `games` removes the games
and their library files. An upload that overlaps either pause is refused when it would publish. `games` clears
the cached install reviews after releasing the capture pause. `chats` deletes each studio chat with Hermes's
`hermes sessions delete` (its ids read-only from the
studio profile's `state.db`, never one that is a link, in rounds until one changes nothing, since a deleted chat's forks become chats of their own), only in the profile
hermretro made (`NOT_OURS` otherwise), `CHATS_LEFT` when some remain, `CHATS_UNREADABLE` when its database cannot be read; then every game
lets go of the conversations that went (`Registry.forget_chats`: its Build session, its chat link and the pending New
Game conversations), even when some remain. `links` (no choice of its own) does that for all of them: the page asks
it, through the profile hermretro is installed in, after Hermes deleted the studio profile with its chats. `settings` clears `plugins.entries.hermretro.settings` (and the older `config`, which Hermes still
reads) in this profile and the one hermretro was installed into, never through a `config.yaml` that is a link
(`CONFIG_LINKED` says which profile's were left), so each setting reads its default. `toolchain` is `remove_tools`. Returns `{ ok: true, removed_bytes }`
(the toolchain answers as `remove_tools` does) or `{ ok: false, code, error }` with `code` `UNKNOWN_PART`, `PARTLY_REMOVED` (something could not be deleted; `removed_bytes` says what was), `CHATS_LEFT`
(`partly` with either, and with `toolchain`'s `PARTLY_REMOVED`: some of the part did go), `LIBRARY_UNREADABLE`,
`CHATS_UNREADABLE`, `NOT_OURS`, `CONFIG_LINKED`, `BATCH_RUNNING`, `BUSY`
(a call is running or the broker did not stop within 15 s), `WORKER_STILL_RUNNING`, `UNAVAILABLE`, or one of
`remove_tools`'s.

`history` removes this profile's snapshots and asset versions. Writers share `history.lock` and
reset requires exclusive access (`backend/system/locks.py`). The lock lives outside the removal set.
An active writer makes this part return `GAME_BUSY`. The shared game library has its own reset under `games`.

## `releases` — no params

hermretro's published releases, for the page's update card and dialog: GitHub's releases of the repository, stable and
published ones only (no drafts, no `-rc` tags), newest first. Each one's `notes` come from its generated notes (the
squash-merged pull request titles): `feat` lines are `new`, `fix` lines `fixed`, without the `type(scope): ` prefix
and the author; other types and the `dev`, `ci`, `test`, `tests`, `docs` and `release` scopes are left out. An answer
is kept for 10 minutes; a failure is not kept. Never raises.

```
{ ok: true, releases: [{ version: "0.0.9", date: "2026-11-24T04:00:00Z", url, notes: [{ kind: "new" | "fixed", text }] }] }
{ ok: false, error }
```

## `page_art` — no params

The pictures the page asks for instead of carrying them in its bundle, read from `art/` in the plugin folder: the
cartridge (`--cs-cart`) and every provider logo in `art/providers/`, keyed by file name as the brand table
(`page/shared/art/providers/index.js`) names them. Only regular files are read, never through a link. The page asks
once per session: a setup provider picker (first run's and plugin settings') through the verified setup binding it is
shown with (`requestAt` with its route checks, no status discovery), and the studio page once the studio answers
`status`, with `callStudio` (the backend already chosen: it never changes the route or looks for another profile);
a setup screen without a picker asks nothing. Whichever asks first answers for the session; a failure, or an older backend without it, is kept for the session as no
pictures, under a key outside `[ID]` so a refresh or an update does not ask again (`page/app/art.js`). Never raises.

```
{ ok: true, cart: "data:image/png;base64,…", logos: { "openai.png": "data:image/png;base64,…", "xai.svg": "data:image/svg+xml;base64,…" } }
{ ok: false, code: "UNAVAILABLE", error }
```
