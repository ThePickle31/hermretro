# Internal contract: names shared by backend, desktop page and skills

## Identity

- Plugin id: `hermretro`. Display name: `hermretro`.
- Toolset: `chromatic`.
- Where things register (`__init__.register`): the tools, skills, hooks and the `hermretro.guide` prompt section only
  in the profile named `hermretro` (`studio_profile.is_studio`; `HERMRETRO_EVERY_PROFILE=1` for plugin development);
  the page's RPCs in every profile the plugin is on. Registering in the `hermretro` profile also replaces a `SOUL.md`
  an earlier release shipped (`studio_profile.refresh_soul`: its hash is in `OLDER_SOULS`, every entry of
  `SHIPPED_SOULS` but the last; an edited one or a link is kept). A change to `profile/SOUL.md` adds its hash at the
  end of `SHIPPED_SOULS` (a test fails until it does; the update check fails when the hash of the SOUL it updates
  from, the newest release's or the tested dev base's, was dropped). Fresh creation installs the studio SOUL
  before publishing the profile and sets no `agent.max_turns` (Hermes then has no turn limit). Repair keeps any
  custom or missing SOUL. Repair and registering in the `hermretro` profile remove an `agent.max_turns` of exactly
  1000, which earlier releases seeded (`studio_settings.refresh_turn_limit`, `OLDER_TURN_LIMITS`); any other limit is
  the user's. The compaction cap `compression.threshold_tokens` (Hermes compacts at
  the lower of it and its ratio) is set to 300,000 (`COMPACT_AT_TOKENS`) where the profile's raw config has no such
  key or a value an earlier release set (`OLDER_COMPACT_AT`): by creation and repair, and by registering in the
  `hermretro` profile (`studio_settings.refresh_compaction_cap`), so a Studio-only or `hermes plugins update` gets it
  too. Any other value is the user's and is kept, an explicit `null` (the ratio alone decides) included.
  `agent.disabled_toolsets` is `DISABLED_TOOLSETS` (`code_execution` among them: one-shot chats refuse `execute_code`
  and the `chromatic_*` tools refuse calls from inside it; and `memory`: nothing is carried from one chat to the
  next; and `browser`: games are tried in hermretro's own emulator), set by creation, which records it in the profile's marker
  (`studio-profile.json`, `disabled_toolsets`), and by repair and once by registering where the profile still has
  exactly the list the marker records (`OLDER_DISABLED_TOOLSETS` for a marker without one;
  `studio_settings.refresh_disabled_toolsets` records the new one); any other list, or none, is the user's, and a
  repair that keeps it leaves the marker's record as it was. Repair also keeps an absolute `terminal.cwd`, there or
  not; one that is unset, not absolute or exactly the workspace the plugin gave (the marker's `workspace`, another
  path once the Hermes home moved, or the profile's own for a marker without one;
  `studio_settings.cwd_is_the_plugins`) gets the profile's `workspace` folder, which the marker then records. The finish answer's `disabled_toolsets` and `workspace` are the plugin's own, whichever
  the profile kept. Hermes loads saved notes into every chat whatever the toolsets, so `memory.memory_enabled` and
  `memory.user_profile_enabled` are set to false where the profile's raw config does not have them, by creation,
  repair and registering (`studio_settings.refresh_memory`, `MEMORY_OFF`); a value the user sets is theirs. The
  registration updates of the config (the cap, the list, memory and the turn limit, which Repair removes the same way)
  change only their own keys (`studio_settings._update_config`, through
  `api.write_profile_config_key`), never through a `config.yaml` link (it would write the linked profile's) and never
  over a change made meanwhile (read again just before the write; a changed or linked config keeps what it has).
  Checked by `tests/backend/setup/test_studio_profile.py`, `test_studio_soul.py`, `test_turn_limit.py`, `test_disabled_toolsets.py` and
  `tests/backend/hermes/test_registration.py`.
- After a context compaction (any kind but `prune_tool_results`), the chat's next engine tool result that reached the
  engine leads with `hermretroContext`, images or not: the project, the last build and its SHA-256, the live
  emulator session's ROM and frame, its recording (path, session id, branch, status) and the skill pages loaded with
  `skill_view` (each skill's main page, which it says to load again first, and the newest 12 of the others), after
  that result is taken in (`backend/hermes/chat_state.py`, per process; the engine tool handler
  adds it, `results.encode`). Emulator state follows the tool and action: `emulator_run`, `emulator_status` and a
  checkpoint restore describe the whole session (no recording in them clears it), `emulator_replay` the ROM it was
  given, `emulator_recording` only `stop` or the live attempt, and `emulator_close` ends the session and leaves its
  recording stopped. A delegated subagent has a state of its own (`subagent_start`). Checked by
  `tests/backend/hermes/test_chat_state.py`.
- Who declares what: each backend feature, in its own folder (`backend/<feature>/rpcs.py`, `tools.py`,
  `hooks.py`; the table in `.agents/skills/hermretro-dev-architecture/references/architecture.md`, "The agent half"). Adding an RPC: `@rpc("name")` in the feature's
  `rpcs.py` and a section below; `node tools/bundle/bundle.mjs` regenerates the page's name list. Adding a plugin tool: a `Tool(...)` in the
  feature's `tools.py` (with its Build-page step words), `plugin.yaml` `provides_tools`, the page's
  `step-words.js` and a line here.

## Events between backend features

Declared by the owning feature in its front door (`EVENTS`), emitted only by it, heard in other features'
`listeners.py` (`backend/system/events.py`; a failing listener is logged and never breaks the emitter).

| Event | Payload | Emitted when | Heard by |
|---|---|---|---|
| `library.build_reported` | `game` (library id, str; `null` without a project), `assets` (absolute image paths, list of str) | `chromatic_build_report` accepted a build card | assets (keeps the shown images) |
| `library.game_deleted` | `id` (library id, str), `root` (its folder, str), `part` (`everything` or `source`, str) | Delete removed a game, or a downloaded game's source (`backend/library/deletion.py`) | history (removes the game's snapshots), assets (fences its images' kept versions) |
| `library.game_moved` | `old`, `new` (library ids, str), `old_root`, `new_root` (folders, str), `identity` (the game id it had, str or None) | an installed game's update kept the user's edited copy as a game of its own in a new folder (`keep_both`); told again the other way, the copy moved back, when a listener failed | history (moves the game's snapshots, labelled the remix's), assets (moves its images' kept versions, never a fenced folder's) |
- Tool names: every engine tool `X` in `engine/contract/tools.json` is exposed as `chromatic_X`
  (`project_select` → `chromatic_project_select`, `flash` → `chromatic_flash`), but those in
  `contracts.ENGINE_ONLY` (`emulator_smoke`, which only answers that goal checks were removed: a gateway of the
  release that had them, not yet restarted after an update, still calls it). Besides them, the
  plugin-owned tools that are not engine tools (not in the pinned manifest): `chromatic_studio_device_cli`,
  `chromatic_present_game` (shows the built game in the Studio emulator beside the chat; see
  `.agents/skills/hermretro-dev-page/references/player.md`), `chromatic_game_info` (the game card, below), `chromatic_playtest`
  (the test plan's bound checks replayed, below), `chromatic_build_report` (the Build page's build card, below),
  `chromatic_plan_ask`, `chromatic_plan_review` and `chromatic_plan_progress` (a Plan first game's planning
  session, below) and
  `chromatic_game_publish` (publishing the game to GitHub, below).
- Skills are loaded as `skill_view("hermretro:<skill>")`:
  `setup`, `game-planning`, `authoring`, `pixel-art`, `rom-debugging`, `deployment`, `hermretro-game-uploading`.

## Backend RPC (desktop → Python)

Called with `host.request('plugin.hermretro.<name>', params)`. RPC names are global and flat: one namespace,
`plugin.hermretro.<name>`, for every feature, with no feature or page prefix and no dots in `<name>` (`builds`,
not `history.builds`). One name is declared once across all features: the page-name generator
(`tools/bundle/rpc_names.py`) and `tests/backend/hermes/test_declare.py` fail on a second.
A disabled or missing backend answers JSON-RPC error `-32601`.
Which profile the page asks is chosen by what the handler reads, not by its feature: one reading the Build
conversations or the plugin data folder (`host._data_dir()`, one per profile: history snapshots, asset versions) is
called with `callStudioOnly` (the hermretro profile only: `build`, `builds`, `build_restore`, `asset`, `asset_info`,
`asset_restore`, `assets`, and the downloaded games' `game_inspect`, `game_install`, `game_update`, `game_go_back`,
`game_updates`, `game_jobs`, which answer `NOT_STUDIO` in any other profile; the Benchmark page's ten go there too, through its own `page/pages/benchmark/target.js`); the others with `callStudio` or
`callBackend` (`page/app/backend.js`).
The page's copy of these names, `RPC_<NAME>` from `page/app/rpc.js`, is generated from the `@rpc` declarations into
`page/app/rpc-names.js` by `tools/bundle/rpc_names.py` (`node tools/bundle/bundle.mjs` runs it; the bundle check
fails when it is stale); the agent tool names it reacts to are in
`page/app/tools.js`.

### `first_run` — params `{ action?, snapshot?, session?, operation?, adoptable?, visit? }`

`status` (default) reads local setup evidence and the download manifest. Its result includes
`state`, `snapshot`, `installation`, `studio_route`, `session`, `operation`, `provider_decision` and `image_decision`.
The projection also includes `completed`, `admitted`, `profile_state`, `repair_paused` and `adoptable`: for a `conflict` whose marker and record were written for this profile before it was restored or copied to the same path, a proof fingerprint, otherwise null. `adopt` takes that `adoptable` with the displayed snapshot and session and rebinds the record, then the marker, keeping the record's settled state; any other proof answers `SETUP_CHANGED`. An adoption stopped between its two writes reads as an adoptable `conflict` again. So does a folder whose marker names the identity the record's last adoption began from (`adopted_from`): one replaced once more before that adoption ended, or one from before it. For a record that is not legacy, that marker must also carry the record's session. Explicit removal or a failed repair waits for a manual retry.
`maintain` accepts the session, snapshot and available revision on the verified studio route. It runs the Hermes unattended updater only when maintenance is enabled and the studio is idle.
`welcome` requires an explicit `begin` with the displayed snapshot and session. `profile` publishes
the session's studio. `install` and `retry_install` name both the session and operation. Inspect progress
and cancel a known run through `install`.
`verify` on the bound studio route probes project build and play before returning `ready`. A completed
studio on another route reports `connect`. A failed probe persists `repair` across reloads, including
for an incomplete studio. The caller can run `retry_install` after a finished install fails verification.
After admission the replacement reports `installing`. Reattach with `install` and verify after the
worker finishes. An owned studio with a missing plugin reports `repair_profile`: send the `repair_profile` action
with the displayed snapshot and session from the installing profile, then read status again. An owned
profile whose route is unavailable can use the same action to enable the plugin. Repair preserves the
studio’s provider configuration and its recorded source profile.
Changes to managed tool receipts or required files invalidate cached readiness. Verification reserves
the toolchain throughout the probe. It returns `INSTALL_IN_PROGRESS` if a Desktop or chat install is
active, or `VERIFY_UNAVAILABLE` if the broker cannot supply a result. Both preserve the last known health. Replay `profile` for a session whose publication reports `recover`. A stale snapshot
or operation requires another read.

Every provider picker starts a visit with `manage_providers`, passing the session and snapshot: a first run's own
pending step from the profile running setup, a completed studio on its bound studio route. It answers the status
with `visit`, a new token that replaces any earlier one; `discover_providers`, `import_providers`,
`provider_sign_in` and `skip_providers` take it as `visit` and answer `PROVIDERS_REOPENED` once it is no longer the
current one, as does a browser sign-in whose visit was replaced or ended while the browser was open. A visit on a
completed studio remembers the decision it replaced: status keeps reporting that decision, and maintenance and
`verify` are not held by the visit. `skip_providers` ends the visit and restores that decision (`skipped` when there
was none, as in a first run); a successful import ends it too. Opening a legacy studio's providers switches it to
selective import. A completed studio whose step reads `pending` with no visit (one left open by an earlier release)
reads as `skipped`. After a visit imports, an `import_providers` or `provider_sign_in` sent with that visit's token, the same sorted
`sources` and the same `default_model` answers the same success, until the next `manage_providers` ends that
acknowledgement; any other request with an ended token answers `PROVIDERS_REOPENED`.
With a published studio and pending decision, `discover_providers` takes the session and returns
`model_revision` and one row per provider. Each source exposes its opaque `id`, profile, authentication
`kind` and locally known `models`. An unavailable private login or missing studio plugin has a reason.
Confirm with `import_providers`, the session, selected `sources` and optional
`default_model: {source, model, revision}` using the displayed model revision. A changed source needs
fresh discovery. An empty selection confirms an empty scan. Retry or skip an interrupted import.
For `SIGN_IN_REQUIRED`, offer `provider_sign_in` with the same confirmation and returned source ID.
A successful browser reply completes the import. Root-shared OAuth remains under Hermes ownership.
A private Codex grant cannot be imported independently of its owner.

The image generation step follows the provider step in a new studio (`image_decision` `pending`; a studio from before
the step has none and is never asked) and holds `verify` back with `IMAGE_PENDING` until it is answered. Its actions
take the session and the studio's current `snapshot`, and work on the studio profile. `image_options` returns
`selected: {provider, model}` (what the studio's config holds, each null when unset) and `providers`, one row per
provider Hermes offers for its `image_gen` toolset: `id`, `label`, `status` (`ready`, `needs_key`, `needs_sign_in` or
`unavailable`, as Hermes judges it for the studio: its own `.env`, and the sign-ins it shares with the main Hermes)
and `keys` (the `.env` names it reads; a provider that takes a sign-in or a key has both that status and a key).
`image_models` takes `provider` and returns `default` and `models` (`id`, `label`, `price`). `image_key` takes `provider`, one of its `keys` as `name` and a `value`, saves it in the
studio's `.env` and returns the options again. `image_select` takes a ready `provider` and one of its `model`s,
writes both through Hermes's own writer (`image_gen.provider`, `image_gen.model`: one provider and one model, all
Hermes takes) and records `set`. `skip_image` records `skipped` and writes nothing. A completed studio sends the same
actions from plugin settings, and they answer only the studio's own route (`STUDIO_REQUIRED` anywhere else). A setup
still running answers the profile that runs it, and only in the step's turn: after the provider step and until it is
answered (`SETUP_CHANGED` otherwise; a skip already recorded may be sent again). What Hermes refuses, or cannot list,
answers `IMAGE_UNAVAILABLE`, as does a write when the studio's `.env` or `config.yaml` is a link; skipping still
works.

### `status` — params `{ sync?: boolean }`

```json
{
  "ok": true,
  "plugin": { "id": "hermretro", "version": "<plugin.yaml version>",
              "installed_in": { "profile": "default", "linked": false }, "root": "/abs/path",
              "home": "/abs/path" },
  "platform": { "system": "linux | darwin", "machine": "x64 | arm64", "rosetta": false, "supported": true,
                "qualified": true },
  "node": { "found": true, "version": "26.13.0", "required": "22" },
  "engine": { "present": true, "identity": "0123456789ab", "verified": true, "detail": "" },
  "auto_update": true,
  "hardware_enabled": false,
  "live_player": true,
  "image_generation": true,
  "flag_benchmark": false,
  "flag_custom_games": false,
  "flags": [],
  "env_flags": []
}
```

Every bool in `plugin.yaml`'s `config_schema` is answered by its key, as this profile's Hermes reads it.
`flags` names the feature flags that are on, sorted (`backend/system/flags.py`; `page/app/flags.js` lists them);
`env_flags` the ones `HERMRETRO_FLAGS` turns on, whatever their settings say (Labs shows those On, read-only).
`plugin.installed_in` names the profile Hermes installed this copy into (the studio profile only links it), where the
page runs Hermes's `plugins.manage update`; it is `{ "profile": null, "linked": true }` for a checkout linked in from
elsewhere, which Hermes does not update.
`plugin.root` is the folder the running code was loaded from and `restart_needed` says its files changed since:
together, whether the gateway runs what a profile loads now (`python tools/dev bench run` checks both).
`plugin.home` is the hermretro home as this process names it (`paths.hermretro_home()`), where `bench run` holds its
lock.
Each call also brings the studio profile's providers up to date in the background; `sync: false` skips that, so
the call only reads. It never starts the broker or a worker.

### `plugin_setting` — params `{ key, value }`

Sets one of hermretro's own settings in Hermes, as Hermes's Settings → Plugins → hermretro does:
`plugins.entries.hermretro.settings.<key>` in this profile's `config.yaml`, through the plugin context's `set_config`,
the writer Hermes's own settings page uses (its lock, and its refusals of a managed install and of a key an
administrator manages). `key` is a bool in `plugin.yaml`'s `config_schema` (`backend/setup/plugin_settings.py`),
`value` true or false. Only in the profile named `hermretro`, `HERMRETRO_EVERY_PROFILE` or not: the studio profile's
settings are the ones its tools read. Called with `callStudioOnly`.

```
{ ok: true, settings: { auto_update, hardware_enabled, live_player, image_generation, flag_benchmark, flag_custom_games } }
{ ok: false, code: "NOT_STUDIO" | "UNKNOWN_SETTING" | "BAD_VALUE", error }
{ ok: false, code: "MANAGED", error }     // Hermes refused it: a managed install or an administrator's key
{ ok: false, code: "DENIED", error }      // the system refused it: no write permission on the profile's files
{ ok: false, error }                      // the write failed
```

`settings` is read back through Hermes as the next `status` reads it. Turning `hardware_enabled` on is the user's own
gate, as in Hermes; each hardware action still asks (Hardware, below).

### `doctor` — params `{ probe?: boolean }`

```json
{
  "ok": true,
  "ready": { "authoring": true, "projectBuild": true, "cBuild": true, "play": true, "desktop": false },
  "components": [
    { "id": "cli", "label": "GB Studio CLI", "status": "ready", "required": "4.3.2",
      "detected": "4.3.2", "optional": false, "detail": "" }
  ],
  "missing_required": [],
  "setup_root": "/abs/path"
}
```

`status` is `ready`, `missing`, `incompatible`, `broken` or `unknown`. `optional: true` marks the GB Studio
desktop editor. On failure both methods return `{ "ok": false, "error": "message" }` instead of throwing.

## Hardware

Off by default. Setting `hardware_enabled` (plugin settings, `config_schema`) turns the five hardware
tools on: `chromatic_device`, `chromatic_setup`, `chromatic_play`, `chromatic_flash`,
`chromatic_device_capture`. While off they return a denial explaining how to enable them.
Developer Mode activation always stays in the official ModRetro Updater.
Each hardware action goes through Hermes's approval prompt (`pre_tool_call`, `backend/hermes/hooks.py`), or, for the
Games page's Install on Chromatic, through hermretro's own confirm dialog, every time (`device_install`, below): a
single-use confirmation bound to the profile, the game as reviewed, its ROM's SHA-256 and size, the session and the
device. No agent tool, skill, chat, the player frame or a capture route reaches `device_install` or the broker's
`page_flash`. Neither guards against a process running as the user: Hermes skips its prompt when Approvals are off,
and the agent's terminal can run the toolchain's Chromatic CLI directly.
The engine's `device` tool (`engine/src/device/chromatic.js`, `ChromaticService`): `status` answers at
once without touching USB (`{success, sessionId, platform, arch, backend: {supported, target | reason}, drivers,
acceptingOperations, operations, ...}`); `list_devices` starts a scan and answers `{operationId, state: "running", ...}`;
`operation_status` with that `operationId` answers, once `state` is `succeeded`, a `result` of `{devices: [{player,
location, ..., deviceToken, expiresAt}], conflicts, unmatched, diagnostics, selection, identityScope}`.
Control ops `hold_game` / `release_game` `{root}` (`backend/broker/holds.py`, client `game_hold` in the broker's front door) hold a game while an installed game's update replaces its files: `GAME_BUSY` while a conversation's worker has it selected (or as its workspace) and alive, then every call that would reach it is refused with `GAME_BUSY` until the release (at most 600 s), which closes a worker that opened it meanwhile.
Control op `test_build {root}` (`backend/broker/installed.py`, client `test_build`; the library's `BrokerWorkers.test_build`, which `installs.install`/`update` call after an install the user allowed to build) builds a game installed with its source once, in a worker of its own, under an exclusive hold that outlasts the build and the game's folder lock, and records it there: `install.json`'s `testBuild: {sha256, commit, matches, t}` (`matches`: the ROM it was installed with) and an ordinary `lastBuild`; `{ ok, built, sha256, matches, commit, t, error }`, `BUILD_NOT_ALLOWED` without the user's consent for the commit installed (`buildConsent`), `GAME_BUSY` while anything else holds or has the game. It is work: a retiring broker waits for it. Holds are exclusive (a second `hold_game` is `GAME_BUSY`). A game without its source (installed so, or the edited copy an update kept, `kept-rom.json`) is worked on in its own conversation only, whose worker has its folder as its workspace (`GB_STUDIO_WORKSPACE_ROOT`), rechecked on every call (delegated ones too): only read-only tools, `emulator_run`, `emulator_step`, `emulator_replay`, `emulator_checkpoint`, `emulator_close`, `web_preview_close` and the hardware tools run there (anything else, a new tool included, is `INSTALLED_WITHOUT_SOURCE`); a `romPath` must be its checked ROM (`ROM_OUTSIDE_GAME`), still those bytes, and `flash`'s `expectedSha256` its SHA-256 (`ROM_CHANGED`). No installed game gets `web_build` or `web_preview` (`INSTALLED_PLAYS_ROM`, checked again once its game is selected), and an installed game with its source gets `rom_build` only with consent (`BUILD_NOT_ALLOWED`). A worker of a chat that no longer owns such a game is closed before a hold, so Stop editing does not keep it busy.
A page read that needs the engine is a broker control op (`backend/broker/control.py`) running
`engine = self.new_engine("<name>")`, `engine.call_tool(...)`, `engine.close()`, as `doctor` does, called from an
RPC through `host.ensure_broker()`; `doctor` reads no hardware, so a device read must also refuse unless the RPC's
`ctx.get_config("hardware_enabled")` is on (the gate `Broker.call` applies to the hardware tools).

### `studio_profile` — params `{ create? }`

Finishes an existing `hermretro` profile, or with `create: true` prepares a new one and publishes it after its
initial preferences and finish marker have been written. If a deleted profile left a directory with no identity
and no gateway owner, creation keeps that directory under a hidden sibling in `profiles/` and publishes the new
profile under the studio name. Returns
`{ ok, profile, plugin, providers[], provider_sync, disabled_toolsets[], soul_written, workspace }` or
`{ ok: false, code, error }` with `code` one of `SETUP_CHANGED`, `NOT_CREATED`, `NAME_TAKEN`, `LINK_BLOCKED`, `LINK_FAILED`,
`HERMES_COMMAND_FAILED`. A model-provider plugin Hermes installed into the studio profile on its own is removed and
linked to the installing profile's copy, keeping the studio's settings for it. A plugin link whose copy is gone (the
profile it was in was deleted) is replaced. Anything else in a plugin's place stays: a folder or link holding a
`plugin.yaml` is taken as the studio's own copy, one without is `LINK_BLOCKED`, and a link whose copy cannot be read
just now is `LINK_FAILED`. `provider_sync` is
`{ changed[], kept[], claude_login }` (`backend/setup/provider_sync.py`): the units copied from the installing profile
and those kept because they were changed in the studio profile itself, by name only, never a value. Units: the
sections `model`, `providers`, `custom_providers`, `fallback_providers` whole; the route fields of `delegation` and of
each `auxiliary.<task>`; each provider plugin setting; `env:<NAME>` for the providers' .env keys and any key a copied
unit names (`${NAME}`, `key_env`); `claude_config_dir`. A unit the studio still holds as last copied follows the
installing profile, removals included. `status` runs the same sync in the background (linking and turning on a
provider plugin turned on since) whenever the installing profile's config or .env changed since the last one, only
for the profile that made the studio profile, and never once that profile is deleted or gone
(`studio_providers.sync_pair`): the studio keeps the providers it has.
Safe to call again, and single-flight: a call made while another runs in the same process waits for it and gets its
answer (`shared: true`) or its error. `status` reports `profile: { name, is_studio, studio: { name, exists,
installed, ours, conflict, claude_login } }`; `conflict` is a `hermretro` profile someone else made (finishing it is
refused with `NAME_TAKEN`), so the page names it before any download. `claude_login` is null unless the finished
studio profile uses the Claude Subscription DirectSDK provider, then `{ provider, signed_in, via }` with `via` one of
`token` (`CLAUDE_CODE_OAUTH_TOKEN` in its .env), `folder` (its `claude_config_dir`) or null (none). `signed_in` is
Claude Code's own answer (`claude auth status`, asked at most once a minute per login). While it is false the page's
repair banner offers `studio_claude_sign_in` (`page/app/setup/repair-banner.js`).

### `studio_claude_sign_in` — no params

Gives the studio profile a Claude login of its own: Claude Code's browser sign-in (`claude auth login --claudeai`)
into `<studio profile>/claude`, then selects that folder as its `claude_config_dir`. Needed on macOS when the
installing profile uses Claude Code's default login, whose Keychain entry a second profile cannot reach
(`backend/setup/claude_login.py`). Waits up to ten minutes for the browser. Returns `{ ok, claude_login }` or
`{ ok: false, code?, error }` with `code` one of `NOT_CREATED`, `CLAUDE_NOT_FOUND`, `SIGN_IN_TIMEOUT`, `SIGN_IN_FAILED`,
`HERMES_COMMAND_FAILED`, and none for a failure it did not expect.

### `install` — params `{ action, admission?, run_id? }`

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

### `remove_tools` — no params

Setup's "Remove downloaded tools": empties `<hermretro home>/.cache` (toolchain, prepared engine, ModRetro's CLI
and their receipts; only its lock file stays); games and the library stay, and links inside are removed, never
followed. Asks a running broker to stop, then holds the broker's election lock for the whole removal (no broker of
this install's run folder can start meanwhile; another's, such as a test run's, can). Returns
`{ ok, removed_bytes, left_bytes, root }` or `{ ok: false, code, error }` with `code`
`BUSY` (a game's chat has a live worker, an install runs, or the broker did not stop within 15 s),
`IN_USE` (a worker still runs in a prepared engine copy: one of another run folder's broker, or one a killed broker
left),
`UNAVAILABLE` (the handshake or shutdown could not be confirmed),
`CUSTOM_LOCATION` (`HERMRETRO_DEPS_ROOT` / `GB_STUDIO_SETUP_ROOT` set), `UNEXPECTED_LOCATION` or `PARTLY_REMOVED`
(some files could not be deleted; a retry finishes them). Setup can then install again.

### `reset_plan` — no params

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

### `reset` — params `{ part, parts? }`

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
and no save lands meanwhile. Three files stay: `run.lock`, `reset-sessions.json` (every chat held in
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

### `releases` — no params

hermretro's published releases, for the page's update card and dialog: GitHub's releases of the repository, stable and
published ones only (no drafts, no `-rc` tags), newest first. Each one's `notes` come from its generated notes (the
squash-merged pull request titles): `feat` lines are `new`, `fix` lines `fixed`, without the `type(scope): ` prefix
and the author; other types and the `dev`, `ci`, `test`, `tests`, `docs` and `release` scopes are left out. An answer
is kept for 10 minutes; a failure is not kept. Never raises.

```
{ ok: true, releases: [{ version: "0.0.9", date: "2026-11-24T04:00:00Z", url, notes: [{ kind: "new" | "fixed", text }] }] }
{ ok: false, error }
```

### `page_art` — no params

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

## Studio pages (desktop) and their RPCs

The page at `/hermretro` has one segmented control over its pages (`PAGES` in `page/pages/index.js`): **Build** (one game,
one conversation; the page opens here), **Setup** (the step wizard over `status` / `doctor` / `studio_profile`),
**Games** (the library shelf, with New game opening the form on Build)
and **Emulator** (ModRetro's real player in a `SandboxedFrame`). Full contract, result shapes and the
page ↔ frame messages: `.agents/skills/hermretro-dev-page/` (its references). All RPCs answer `{ ok: false, error }` on failure
instead of throwing.

| RPC | Params | Result |
|---|---|---|
| `games` | none or `{ summary?: true, catalog?: true }` | `{ ok, games[], unavailable[], pending[], demo, device, gamesDir }`: the library (`<hermretro home>/library/games.json`, see `backend/system/paths.py`). Each game (`describe` in `backend/library/shelf.py`): `id, title, projectRoot, kind, state, rom: { path, sha256, size, builtAt } \| null, webExport, web: { sha256, builtAt, buildId? } \| null, thumb, cover` (whether `thumb` is the cover art), `card` (below, or null), `layout: { ok, problems[], warnings[] }` (the game folder's layout, `backend/library/layout.py`), `install: { source, url, ref, commit, mode, rom, romSha256, installedAt, edited, testBuild, buildAllowed } \| null` (where a game installed from a link came from, `backend/library/install/installs.py`; `romSha256` the ROM its install checked; `testBuild: { sha256, commit, matches, t } \| null`, the one build here of the commit installed of a game with its source; `buildAllowed`, the user's consent to build it; null for a game made here), `duplicateId` (the other library folders holding a game with this one's id, a folder copied by hand; null when none), `shell` (true for a game the bundled player plays, `backend/library/play.py`: an installed game, the edited copy kept of one, or a game written in C; `rom`, `webExport` and `web` describe the ROM it plays, and a game without its source has only its checked ROM: `state` `romChanged` and no `rom` when that ROM changed), `displayTitle, chat, session, error`; what each means: `.agents/skills/hermretro-dev-page/references/player.md`, "`games` → library". |
| `game_build_status` | `{ id, summary?: true }` | `{ ok, game: { id, title, projectRoot, rom, webExport, web, state, section, source, version, flash, chat, session, install }, device: { hardwareEnabled } }`: one game's artifacts and chat routing, with the same field shapes as `games` (chat title is null; `state` skips the source-age check, so it never says `changed`). `INVALID` for an invalid id, `NO_GAME` for an absent entry or project folder, `UNAVAILABLE` for a read failure. |
| `game_thumb` | `{ id, png }` | `{ ok }`: stores the first title screen for the shelf and preserves any existing thumbnail |
| `game_image` | `{ id, version }` | `{ ok, thumb, cover }`: the requested `imageVersion` of a registered game's artwork. `thumb` is a PNG data URL or null, and `cover` identifies validated cover art. `CHANGED` asks the caller to resolve the latest image version from its game. `INVALID`, `NO_GAME` and `UNAVAILABLE` describe invalid input, removal and a read failure. |
| `player` | `{ id? }` (none or `demo`: the demo cartridge) | `{ ok, url, romSha256, title, demo?, buildId?, builtAt?, skins, skin }` on the loopback player server (`skins`: `{ id, name, swatch }` of each device skin; `skin`: the default). A direct frame adds `buildId` and `builtAt`. |
| `skins_folder` | none | `{ ok, path }`: the user's skins folder (`<hermretro home>/skins`, made when missing) for the page to show in the file manager; `UNAVAILABLE` when it cannot be made. |
| `presentations` | `{ since?, cursorOnly? }` | `{ ok, now, presentations[] }`. Each record has `{ gameId, title, t, note, sessionId, conversationId, profile, thisProfile, buildConversation }` (for a game without its source, no `sessionId`, `conversationId` or `buildConversation`: it has no chat). With `cursorOnly: true`, returns the backend time and an empty list without reading the library. |
| `captures` | `{ id }` | `{ ok, captures[] }`: screenshots and videos saved from the player |
| `capture_image` | `{ id, png }` | `{ ok, path }`: saves a frame for Ask Hermes / annotate |
| `builds` | `{ game, stored? }` | `{ ok, builds[] }` newest first, or `NO_GAME`: the game's build history (below) |
| `build_restore` | `{ game, id, buildRef?, buildAt? }` | `{ ok: true, restored, backup, changed, removed }`. `PARTIAL` returns `ok: false`, the same IDs and counts, and `problems`. Preflight errors are `NO_GAME`, `NO_SOURCE` (a game without its source), `MISSING`, `INVALID_SNAPSHOT`, `TOO_LARGE` and `BACKUP_FAILED`. |

| `game_inspect` | `{ link }` | What a game link holds, read synchronously (the page waits up to 660 s): `{ ok, source, commit, title, id, version, format, author, licence, mode, modes, containsCode, rom, cover, readme, problems, warnings, needsBuildConsent, plugins, alreadyInstalled, conflict }` (below, "Downloaded games"). |
| `game_install` | `{ requestId, source, commit, mode, title, identity, holder?, choice?, expect?, conflict? }` | `{ ok, job }`: installs exactly `commit` of `source` as `mode` (`game` or `game+source`); with `holder` (a library id) a reviewed update of that game; with `conflict` the user's choice about the same game from another source (below). |
| `game_update` | `{ requestId, id, choice?, expect?, repair? }` | `{ ok, job }`: the game's update (its branch's tip), or with `repair` its Reinstall. |
| `game_go_back` | `{ requestId, id, choice?, expect? }` | `{ ok, job }`: the previous version kept for Go back in place of the game. |
| `game_updates` | `{}` | `{ ok, checking }`: starts the update check of the downloaded games that are due. |
| `game_jobs` | `{ ids? }` | `{ ok, jobs: [JOB] }`: the jobs this gateway knows (those named in `ids`), newest first. |
| `game_delete` | `{ action: "plan", id }` or `{ action: "delete", requestId, id, part, revision }` | The plan, or `{ ok, job }` (kind `delete`): below, "Delete". |
| `device_install` | `{ action, ... }` | Install on Chromatic: below, "Install on Chromatic". |

`games` can include an empty `games` array in an error reply. Only `ok: true` supplies shelf and ownership data.
`unavailable` lists the registered game IDs the shelf could not read, and a registered game whose folder is away while
a job changes it (it is not removed).
Each public pending record has `storedId`, `name` (up to 120 characters or null), `createdAt`
(finite seconds or null), `exists`, and `stages` (as a game's `stages`, null unless it is a Plan first one).
The `build` start reply includes `pending.storedId`, `pending.name`, and the registry's `pending.createdAt` before Desktop sends the first message.
The start also records on the pending record the `kind` of game the conversation makes, read once from Custom games
(`flag_custom_games`, or `HERMRETRO_FLAGS=custom_games`): `gbdk`, a game written in C, while it is on, else `gbstudio`;
a record without one is `gbstudio`. Every later turn, and the broker, read the record, never the switch. While the
record is pending, a second start of the same conversation returns it unchanged, without reading the switch.
A studio chat with no game and no pending record (Hermes's own chat window, a messaging gateway) reads the switch the
same way on its first turn and keeps the kind for that chat (`chatKinds`); a benchmark run's chat and a subagent's keep
none. With `gbdk` each turn names the C template and the rules for C; with `gbstudio` it adds nothing to the system
prompt's GB Studio rules.
`game_build_status` also returns `UNAVAILABLE` if an existing web export's ROM cannot be read.

Desktop calls both readers with `summary: true`. The shelf summary supplies `imageVersion` (a version string or null) in
place of `thumb`, and keeps the display card fields `title, tagline, description, genres, complete, hasCover`. Its cover flags are
provisional until `game_image` validates the image. Both summary readers include only `commit, mode, update, previous,
repair` under `install`. The selected game summary also supplies `imageVersion, displayTitle, job, deviceOp` and confirms registration with the
broker when needed. It returns `UNAVAILABLE` while a job has the folder away or artwork metadata cannot be read.
It marks confirmed `NO_GAME` with `summary: true`. The full shapes above remain available by omitting the option.

### Downloaded games

Handled in `backend/library/install/install_rpcs.py` (`backend/library/README.md`, "Installing a game from a link" and
"Updating, going back and the update check"). Params are checked first: `BAD_PARAMS`, `BAD_MODE`, `BAD_CHOICE`,
`BAD_COMMIT`; an unknown or missing game is `NO_GAME`. A new Go back request can also return `GAME_BUSY` during
replacement or `CHANGED` when the game at the registered path has changed. A choice (`take_theirs`, `keep_both`) is sent with the `expect`
its `needsChoice` gave. An install's `conflict` is `{ choice: "rename", holder, title? }` or `{ choice: "overwrite",
holder, revision }` (`holder`: the library id of the game the user has; `title`: Rename's, 1 to 60 characters, and one
another library game has is `TITLE_TAKEN`, none the suggested one; `revision`: its `game_delete` plan's, so a game that
changed since is `CHANGED`); without one, the same game from another source is `ALREADY_HAVE`. Overwrite's `result`
has `replaced` (`{ id, deleted }`: the game it replaced and the chats deleted with it) and, when Delete left
something, `warning`. Each failure is `{ ok: false, code, error }`, and the page shows `error` as it is.

- **`game_inspect`**: `modes` is `{ game: REPORT, "game+source": REPORT | null }` (null without an entry named like a
  project file, `.gbsproj` or `gbdk.json`), each `REPORT` `{ ok, problems, size }`; `ok: false` (with `problems`)
  when the link holds no game this hermretro reads;
  each `alreadyInstalled` holder is `{ root, id, title, sameSource, mode, ref, commit }`; `conflict`, for the same
  game from another source (else null), is `{ holder: { id, title, root }, changes: { game: CHANGES | null,
  "game+source": CHANGES | null }, rename: { title, taken } }`, `CHANGES` `{ deleted, replaced, added }` (paths in
  the game, a folder with a trailing `/`): what Overwrite would do in that mode; `rename`: the title Rename suggests
  (`Title (1)`, …) and the library's games (`{ id, title }`), whose titles it refuses. `containsCode`: the source has plugins
  (listed in `plugins`) or its own engine (a GB Studio game's: a game written in C has neither).
- **What an install takes**: a payload's project file (the one rule, `descriptors.py`) and its card are read together
  before anything is taken, in either mode. A `.gbsproj` is a GB Studio game (a `gbdk.json` beside it is not taken),
  whose card must not say `kind` `gbdk`; a `gbdk.json` and no `.gbsproj` is a game written in C, whose card must say
  `kind` `gbdk` (`KIND`) and `format` 2 or later (`FORMAT`); a card whose `format` is above `layout.FORMAT_VERSION` is
  `NEWER_FORMAT`. With its source a GB Studio game takes its `.gbsproj`, `project/`, `assets/`, `plugins/` and `art/`,
  a game written in C its `gbdk.json` under the name it has, `src/` (`NO_SOURCE` without it), `assets/` and `art/`; a
  payload with neither project file installs alone and keeps its card's kind and format. A `build/<rom>.debug/`
  folder is never taken.
- **A job**: the RPC answers at once with its record, `JOB` = `{ id, kind, game, title, state, step, result?, error?,
  choices?, expect? }`: `kind` `install`, `update` or `go_back`; `game` the library id (an install's: the game id read,
  as it has no folder yet); `state` `running` (`step`: `fetching`, `checking`, `installing`), `needsChoice` (`choices`
  and `expect`: `{ baseline, source, commit }` for an update, `{ baseline, previous }` for a go back), `succeeded`
  (`result`: the install's `{ ok, root, title, mode, commit, changed, testBuildDue, kept?, remix?, replaced?, warning? }`) or `failed`
  (`error`: `{ ok: false, code, error, kept? }`). The same `requestId` with the same params is the same job (running or
  ended); with others it is `REQUEST_REUSED`. Each step and end is the gateway event `plugin.hermretro.job` (the
  record as its payload). Jobs live in memory: after a gateway restart `game_jobs` knows none.
- **Codes a job ends with**: `SOURCE_MOVED` (the branch moved since it was read), `NOT_INSTALLABLE` (`problems`),
  `NO_SOURCE`, `MODE_DIFFERS`, `KIND_DIFFERS` (an update or a Go back to a version of the other kind, by the
  installed version's `install.json` `kind` against the incoming version's: its project file and card for an update,
  its `install.json` for a Go back; a game keeps its kind; refused before its source is required, a choice is asked
  or any folder is swapped), `ALREADY_HAVE`,
  `ANOTHER_GAME`, `CHANGED` (the game changed since the change was read or
  asked; nothing changed), `GAME_BUSY` (another change has it, a conversation has it open, or a reset runs),
  `NO_GAME` (the game was removed before Go back started), `RESTARTING`, `NO_PREVIOUS`, `MOVED` (Reinstall of a branch that moved: update it instead), `SWAP_FAILED` (nothing
  was changed; Keep both too when the edited copy's build history or image versions could not move with it), `RECOVERY_NEEDED` (`kept`: the folder that holds what the user may need, named in `error`),
  `IO_ERROR`, `INTERNAL`.
- **`game_updates`**: one batch at a time (`checking: true` while one runs), each game at most every 15 minutes,
  `git ls-remote` only (and for a GitHub source the new commit's `game.json` read for its version). Each observation
  is the gateway event `plugin.hermretro.updates` (`{ game }`: its game id); the page reads `games` again.

### Delete

`game_delete` (`backend/library/delete_rpcs.py`, the logic `backend/library/deletion.py`), studio profile only.
- **`plan`** (synchronous, read only): `{ ok, choices: [{ part, ok, code? }], trash: { ok, code?, error? },
  chats: [{ profile, ids, targets }], kept: [{ profile, ids, targets }], busy, revision }`. `part` is `everything` (My games,
  a downloaded game alone) or `game`, `source` and `everything` (downloaded with its source); a choice that cannot run
  has its `code`: `OUTSIDE_GAMES`, `NESTED_GAME`, `NO_ROM_SHA`, `NO_CHECKED_ROM`. `trash` is `NO_TRASH` when a path
  cannot go to the system trash. `chats` are the game's conversations as Hermes deletes them
  (`targets`: every row), `kept` those that reach another game's chat (left whole); `busy` while one has what Hermes's
  idle rule refuses (unfinished work, a live turn lease or compression lock) or its store cannot be read. `revision` digests the game, its install's commit and mode, and those chats.
- **`delete`**: a job (kind `delete`, `step` `checking`, `deleting`) that reserves the game, checks everything again
  (`CHANGED` when it is not the planned game now, `GAME_BUSY`, the codes above, `NO_TRASH`), marks the cached reviews
  for removal, moves the paths to the trash, removes the marked reviews, changes the records, then deletes the chats.
  `result` is `{ part, trashed, deleted, kept }` (`deleted` holds the chat ids it deleted).
  `IO_ERROR` can refuse the move when the cache cannot be marked. `TRASH_FAILED` names what moved in `part` and
  `trashed` and reports any leftover trash placeholder or pending cache cleanup. `DELETE_UNFINISHED` lists the
  record and cache steps that failed in `unfinished` and any chats refused in `left`. The cache retries pending
  archive removals after the game moves. `CHATS_LEFT` lists the chats Hermes refused in `left` after everything else.

### Install on Chromatic

`device_install` (`backend/library/device_rpcs.py`; the broker's control op `page_flash`, `backend/broker/page_flash.py`),
studio profile only, every action synchronous, `hardware_enabled` read from its own RPC's profile:
- `{ action: "devices", game }` → `{ ok, session, devices: [{ choice, player, location }], conflicts, unmatched,
  diagnostics }`, or `NO_DEVICE` (with the diagnostics), `HARDWARE_DISABLED`, `OPERATION_IN_PROGRESS`, or the game's
  refusal (`NOT_BUILT`, `CHANGED`, `ROM_CHANGED`, `NO_PROVENANCE`, `NOT_A_ROM`; `backend/library/flash_rules.py`).
  The page sends it with `timeoutMs: 120000`.
- `{ action: "confirm", session, choice }` → `{ ok, confirm, title, version, device, sizeBytes, sha256, lastFlashed:
  { gameVersion, romSha256, device, finishedAt } | null }`: the game read again, and its single-use confirmation (120 s).
- `{ action: "flash", session, confirm }` → `{ ok, record }`, or `CONFIRM_INVALID`, `CONFIRM_STALE`, `ROM_CHANGED`,
  `GAME_BUSY`, `HARDWARE_DISABLED`, the engine's refusal.
- `{ action: "status" }` → `{ ok, session: { game, state } | null, records: { <identity>: RECORD } }`.
- `{ action: "cancel", session }` → `{ ok, cancelled }`, `FLASH_RUNNING` once it writes.
- `{ action: "check", game }` → `{ ok, record }`: an `unknown` record asked again; only a terminal answer settles it.

`RECORD` (`<hermretro home>/device/page-flash.json`, `backend/library/device_records.py`): `{ requestId, operationId,
profile, game, title, version, commit, romSha256, sizeBytes, device, phase, outcome, stage, error?, t }`, `phase`
`dispatching`, `admitted` or `settled`, `outcome` `succeeded`, `failed`, `refused` or `unknown`. The flash receipts
(`device/flashes.json`) say what was last flashed from this computer for each game, page or chat.

`captures` reads `<project>/captures/` (the player's screenshots and videos; `backend/library/README.md`, "Captures").
Save states are the engine's: `<project>/save-states/<build digest>/<sha256>.gbstate.json`, written by its web preview
(`engine/src/preview/web-preview-states.js`), at most 8 kept per build; no RPC reads them
(`backend/library/README.md`, "Save states", has the fields).

`chromatic_present_game` `{ note?, unfinished?, project? }` is the agent's way to show a finished game. Authored
games need a verified direct build or a fresh official web export of the current sources (else `BUILD_FIRST`; with
`unfinished`, `freshness.intact_export` can accept an intact older export). Installed games play their own ROM.
Presenting requires the pipeline gate's go (below, "The
pipeline gate"; `unfinished` passes it) and a complete game card (else
`GAME_INFO_INCOMPLETE` with `missing`, `problems` and `nextStep`; before the card, a game folder out of its layout gets
`LAYOUT` with `nextStep`: `layout.check`'s problems, `backend/library/README.md`, "The game folder"), records the presentation and returns `{ ok, studio: { gameId, playerUrl,
title, note, presentedAt, buildConversation }, unfinished?: { request, notVerified[], notCurrent? }, organization? }`
(`organization`: the layout's `art/` warnings, `organization.check`, when there are any)
(`buildConversation`: the game's own Build conversation presented it, so the Build page plays it; `unfinished` when the
call gave it and the gate held or the export was not fresh: `notVerified` the gate's `reasons`, `notCurrent` why the
export is not the current sources). The library keeps `unfinished` with the presentation (`presented`,
`presentations`), and the Build page marks the build Unfinished; otherwise the desktop opens the emulator in a tab docked right of the chat. Builds
open nothing. Setting `live_player` ("Keep the playable copy current", default on) makes every successful
`rom_build` prepare Desktop playback. `player.mode: "direct"` reports verified direct playback from the canonical
ROM. Other supported player results use the official web export.

Every plugin tool's failure is `{ ok: false, error, code, nextStep? }` (`tool_error(message, code, next_step)`):
`nextStep` says what the agent does about it, and `ADAPTER_ERROR` always has one. `chromatic_game_info`,
`chromatic_present_game` and `chromatic_build_report` act on the chat's own game: a library game is acted on only
from its own Build conversation. In a game's Build conversation a `project` naming another folder is refused with
`ONE_GAME_PER_CONVERSATION`; in a New Game conversation, one naming an existing game with `NEW_GAME_ONLY`, and a creator
of the other kind than its pending record's with `CUSTOM_GAMES_OFF` (a C project for a `gbstudio` record) or
`MADE_IN_C` (a GB Studio project for a `gbdk` one), and a benchmark run's chat the same by its batch's `kind`; from any
other chat, a creator of the other kind than the one kept for it, with the same codes, and a library game (named, or found through a chat link left after Stop editing) with `GAME_CHAT_ONLY`. A game
with a Build conversation keeps it as its `chat` link whatever other chat touches it. An engine tool the broker cannot run answers
`UNAVAILABLE` with a `nextStep`; when another copy of the plugin's broker still runs games, it says whether one is
this chat's own (the plugin folder changed under it) or other chats'.

## The Benchmark page (behind the `benchmark` flag)

Its state is in `<hermretro home>/benchmark/` (`backend/benchmark/README.md`): three files and the batches. Every RPC answers only in
the hermretro profile (`NOT_STUDIO` elsewhere) and, while the flag is off, `{ ok: false, code: "FLAG_OFF" }`; either
way it opens nothing. A model is `{ provider, model }`: the slug and id of Hermes's `model.options`, as given.

| RPC | Params | Result |
|---|---|---|
| `benchmark` | none | `{ ok, store, prompts: [{ id, name, text, updated }], lineups: [{ id, name, models, updated }] \| null, setup: { prompt, text, models, effort } }`: `store` names this machine, user and folder (16 hex); `prompts` and `lineups` in the order saved (`id` 16 hex, `updated` in seconds; `lineups` null when its file cannot be used); `setup.prompt` a prompt's id or null, `setup.text` the text left in the box, `setup.models` the models in the order picked, `setup.effort` the effort a batch asks for (`none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`). Creates nothing. |
| `benchmark_prompt_save` | `{ store, id, name, text }` | `{ ok, prompts, prompt }`: adds a prompt (`id` null) or replaces the one with that id; `prompt` is the saved one's id. |
| `benchmark_prompt_delete` | `{ store, id }` | `{ ok, prompts }`; a prompt already gone is no error. |
| `benchmark_setup_save` | `{ store, prompt?, text?, models?, effort? }` | `{ ok, setup }`: changes the groups it names (`prompt` with `text`, always together; `models`; `effort`) and keeps the others; answers the whole setup as now kept. |
| `benchmark_lineup_save` | `{ store, id, name, models }` | `{ ok, lineups, lineup }`: adds a lineup (`id` null) or replaces the one with that id; at least one model. |
| `benchmark_lineup_delete` | `{ store, id }` | `{ ok, lineups }`; a lineup already gone is no error. |
| `benchmark_run_start` | `{ store, request, prompt: { name, text }, models, effort, turns? }` | `{ ok, batch }`: starts a batch (the prompt on each model in order, each a finite chat in the studio profile) and answers its `batch.json`. `request` is 16 hex the page makes: a start whose `request` is a batch's answers that batch. `name` is the saved prompt's or null; 1 to 24 models; `turns` 1 to 2000 (300 when left out). The request carries everything: the remembered setup is not read. The batch's `kind` (`gbdk` or `gbstudio`) is Custom games as this start reads it, as the `build` RPC's start reads it for a New Game, and nothing later reads the switch for that batch. |
| `benchmark_run_stop` | `{ store, batch }` | `{ ok, batch }`: nothing more of that batch is submitted and its running chat is cancelled at Hermes; the run is `stopped` once Hermes says its turn ended, and Stop may be asked again until then. A batch already ended is answered as it is. |
| `benchmark_runs` | `{ store }` | `{ ok, batches }`: every batch's `batch.json`, newest first (200 at most): `{ id, request, started, ended, state, stop, prompt, effort, turns, kind, runs: [{ place, folder, provider, model, state }] }` (`kind` absent in a batch recorded before batches named one: it is `gbstudio`), with no run file read (a run's state is the one the driver wrote as it ended). First ends a batch whose driver is gone (a gateway restart). |
| `benchmark_run` | `{ store, batch }` | `{ ok, batch }`: that batch, each run from one read of its `result.json`: `{ place, folder, provider, model, state, started, result, game: { title, made, playable }, rating, kept, chat, watch, live }`. A read alone: recovery is `benchmark_runs`'s. `result` is the file without the folders it names, plus `builds` (its `chromatic_rom_build` calls) and `tool_calls` (all its tool calls), with `kind` the game's (`gbdk` or `gbstudio`, null for a run that made no game; a result from before results named it is `gbstudio` when it made a game, null otherwise), or null before the run has ended. `made`: the runner recorded a ROM as the run ended. `playable`: the run has ended, no chat of it runs or is held, and the ROM it recorded is a file of a cartridge's size. `rating`: the owner's stars (1 to 5) or null. `kept`: a copy of its game is among the user's games. `chat`: the run's Hermes session id once the run is settled (the page opens it), else null. `watch`: that session whenever the run has one, for reading it only (`session.transcript`, which never attaches). `live`: while the run runs, its numbers so far in `result`'s shape (`tokens`, `calls`, `cost` from Hermes's own totals for the chat, null when Hermes cannot say; `tools`, `tool_errors`, `builds`, `tool_calls` from its tool calls), else null. |
| `benchmark_cover` | `{ store, batch, run }` | `{ ok, cover }`: the run's `cover.png` as a data URL when it is a cover the shelf shows, else null. Read through no link, the check made on the bytes answered. |
| `benchmark_play` | `{ store, batch, run }` | `{ ok, url, romSha256, title }`: a player frame for that run's game, its ROM read once (through no link, the file its result names) and played from the player server's memory under a URL with a token of its own (`backend/player/README.md`, Guests); the library is not involved. `NO_GAME` (with a sentence the page shows) while the run is not settled or has no ROM of a cartridge's size. |
| `benchmark_rate` | `{ store, batch, run, stars }` | `{ ok, rating }`: keeps the owner's rating of that run, `stars` 1 to 5, or null to take it away (`rating.json` in the run's folder). |
| `benchmark_timeline` | `{ store, batch, run }` | `{ ok, steps: [{ at, tool, calls, errors, seconds }], more, errors: { tool: count } }`: the run's tool calls in order, calls of one tool that follow each other as one step (`at`: seconds from the run's start, null when unknown; the first 500 steps, `more` counts the rest), and how many calls of each tool did not end well. From `events.jsonl`: no arguments, no results. |
| `benchmark_transcript` | `{ store, batch, run, from?, call? }` | `{ ok, transcript }`: an ended run's stored turn (`transcript.json`) as `{ partial, messages, cut, seconds, next }`, or null for a run that runs, has no transcript, or one that cannot be read (over 8 MiB, not JSON, another version, no message). The run is checked in the batch's own records only. `partial`: Hermes compacted the turn, so it holds only what followed. `messages`: the turn's raw messages from `from` (0 when left out; `INVALID_ARGUMENTS` for one that is not a whole number from 0) that fit in 256,000 characters, at least one; `next`: where the next answer starts, null at the end. Each message has only `role`, `content`, `tool_calls`, `tool_call_id`, `name`, `tool_name`, `reasoning`, `reasoning_content`, `reasoning_details`, `timestamp`; a call's arguments and a tool result are cut to 8,000 characters, each string in them to 2,000 (a string that holds JSON keeps its shape: its strings cut, a list or object keeps what fits; a wrapped `tool_call` keeps every member with its name and place, the members' arguments starting from one 8,000 between them and each given 1,000 at least, so a wrapper of many members goes over it), words and thoughts to 20,000; a cut string ends with `…`. A call is named `<n>:<id>`: the nth call with that id in the turn (from 0), a result answering the latest call of its id before it (`-1:<id>` for none). `cut`: `{ <call>: { sent?, returned?, members? } }`, the whole length in characters of each part cut (its arguments, its result), and for a wrapped call the places of the members whose arguments were cut. `seconds`: `{ <call>: seconds }` from `events.jsonl`, in order, for an id with as many events as calls. With `call` (a call's name, its id 1 to 200 characters; `INVALID_ARGUMENTS` otherwise), `{ ok, call }`: that call whole, `{ name, sent, returned }` (its arguments as stored and its result), null when the run has no such call. Reads only. |
| `benchmark_compare` | `{ store, batches }` | `{ ok, batches }`: two to eight different batches (their ids), each as `benchmark_run` answers it with `kind`, the kind it made its games in (`gbdk` or `gbstudio`; a batch from before batches named it is `gbstudio`), in the order asked. |
| `benchmark_export` | `{ store, batch }` | `{ ok, path }`: writes the batch as `export.json` in its own folder (replacing an earlier one) and answers where it is. Version 1: `{ version, hermretro, id, started, ended, state, prompt, effort, turns, runs: [{ place, provider, model, state, started, rating, game: { title, made }, result, steps, steps_not_listed, errors }] }`. No transcript and no session is in it; `result` is the run's numbers and what Hermes said, with its `kind` as `benchmark_run` answers it, without the folders it names; no text (the prompt, an error) names a folder of this computer: the user's home folder and hermretro's are written as `~`, and of a path with folders (bare, quoted or a `file:` URL) only the file's name stays. |
| `benchmark_keep` | `{ store, batch, run }` | `{ ok, game }`: copies a settled run's game into the user's games as their own (`library.keep_project`) and answers its library id; the run keeps its copy and remembers the copy's library id (`kept.json`); the copy says which run it was kept from. A keep whose note could not be written is finished by asking again. `NO_GAME` when there is nothing to keep now, `ALREADY_KEPT`, or the library's refusal: `NOT_PLAIN` (a link, a second name or a special file in the folder), `TOO_BIG`, `TOO_MANY`, `TOO_DEEP`, `NO_PROJECT`, `NOT_KEPT`, `GAME_BUSY` (a factory reset runs), `NO_FOLDER`. |
| `benchmark_batch_delete` | `{ store, batches }` | `{ ok, deleted }`: deletes 1 to 200 ended batches (their ids) for good, every one asked or none: each leaves the history at once, then its runs' Hermes chats (every row their delete reaches) and its folder (every run, its game and records) go on a thread of the gateway's, the folder only once Hermes says every row is gone (what is left is tried again every 30 seconds and after a restart); its id is never given to another batch. Games kept from it stay in the user's games. `BATCH_RUNNING` for a batch that runs, `BATCH_BUSY` while a Keep copies its game, `CHATS_BUSY` while Hermes is busy with one of its chats or cannot say, `STORE_FULL` when the record of deletions would be more than the store reads. A chat continued after the delete was accepted gives its batch back to the history. |

Every change carries the `store` the page read. Codes: `STORE_CHANGED` (another store answers now: read again),
`INVALID` (a name not 1 to 80 characters or already used, a text not 1 to 8,000, a hundred prompts or fifty lineups
already, more than 24 models or one twice, the unnamed `custom` provider, an effort that is not one, an id that is
not one), `NOT_FOUND` (a save of a prompt or lineup deleted meanwhile), `STATE_UNAVAILABLE` (a file that cannot be
read or was written by a newer hermretro: nothing is written). The batches' own: `INVALID_ARGUMENTS` (not a batch
that can be run), `BATCH_RUNNING` (one batch at a time in a store), `BATCH_UNKNOWN` (no batch of that id, or no such run in it), `NO_GAME` (`benchmark_play`, `benchmark_keep`: nothing to play or keep now),
`BATCH_BUSY`, `CHATS_BUSY`, `STORE_FULL` (`benchmark_batch_delete`: nothing was deleted),
`HERMES_UNREACHABLE` (the gateway did not answer: nothing was started or stopped).

As each run starts and ends the gateway sends `plugin.hermretro.benchmark` (`{ batch, place, state }`), `{ batches, deleted: true }`
once a deletion is accepted, `{ batch, deleted: true }` once a deleted batch is gone and `{ batch, deleted: false }` when one is given back.

## Planning session (`chromatic_plan_ask`, `chromatic_plan_review`, `chromatic_plan_progress`)

A game started with Plan first (`build` `start` with `plan: true`) is planned with its user in a session
(`backend/library/plan_stages.py`): the agent's questions, then seven review stages in order, `brief`, `style`,
`art`, `title`, `cover`, `level` (the first level, playable) and `levels` (the other levels' layouts). Every Plan
first game has all seven; Build it has none. The session is `stages = {profile, approved, shown, review, held, closed, finishedAt,
questions, sheet, cards, picked, tasks}` in `games.json`: on the pending record (`pending[stored].stages`) until
the conversation creates its project, then on the game (`games[id].stages`, `plan_stages.carry`).

- The Build conversation's context names the current stage and its work each turn (`workflow.PLAN_START`,
  `workflow.stage_guidance`); once every stage is approved, `workflow.PLAN_BUILD`.
- The three tools run in the main conversation only (`PARENT_ONLY`), on the session this conversation is bound to
  (`NO_PLAN` when it has none or it has closed), and are not steps in the Build page's step list. Ask and review
  take an optional `plan`, the plan panel's lines `[{ section, text, by: "user" | "agent" | "open" }]` (up to 30),
  which replaces `sheet`. A malformed argument is `INVALID`. Each call records the conversation's live session id
  (`note_alias`), so the user's next turn finds the session after a compaction.
  - `chromatic_plan_ask { questions, plan? }` (one to five questions of up to 300 characters) →
    `{ ok, asked, nextStep }`, with `questions` set, `shown` cleared and `held` true. `NO_STAGE` when every stage
    is approved.
  - `chromatic_plan_review { stage, brief? | options? | tuning?, plan? }` hands the current stage to the user:
    `{ ok, stage, nextStep }`, with the stage's card stored in `cards`, `shown` set, `review` raised by one,
    `questions` cleared and `held` true. `WRONG_STAGE` (not the current one), `NO_STAGE` (none left). The card (`plan_cards.card`): `brief` is
    `brief { title, summary, plays[], controls[{ action, button }], details[{ name, text }] }` (`button` one of
    `plan_stages.BUTTONS`; at least one control); `style`, `title` and `cover` are `options` (exactly three
    `{ name, note?, image }`), `levels` none to twelve; `level` is `tuning [{ name, value }]` (up to eight); `art`
    has none. An option's `image` is a PNG of up to 512 KB inside the project or the frames folder the tools save
    to (`<data dir>/frames`), with or without a leading `MEDIA:`; a `cover` option also passes the game card's
    cover check (`check_cover`) and is no unchanged copy of a game image (`copied_asset`), and the three of a
    picked stage are three different pictures (compared as pixels at the screen's size, so a rescaled or
    re-encoded copy is the same picture). Nothing is saved for a call that is refused. The card keeps a copy of each picture in the project's
    `.hermretro/plan/`, named by its SHA-256, so a review shows what it showed when it was handed over.
  - `chromatic_plan_progress { tasks: [{ name, state: "done" | "now" | "next" }] }` (one to twelve) →
    `{ ok, tasks }` (their count), replacing `tasks`. `NOT_BUILDING` until every stage is approved.
- The user's next message clears `held`, `questions` and `shown` (`pre_llm_call`, `plan_stages.answered`): a
  message without an approval withdraws the review, and the agent shows the stage again. Only the page approves:
  `build` `{action: "approve", game | stored, stage, review, pick?, rest?}` → `{ok, stages}` (the game object's
  `stages`). `STALE` unless `stage` is both shown and current and `review` is the shown review's number; `NO_PICK`
  when `style`, `title` or `cover` gets no `pick` that is the index of an option (kept in `picked`); `NO_PLAN`,
  also from a profile other than the one that started the session (`stages.profile`, kept through Stop editing
  and a new conversation). `rest` approves every remaining stage too.
- The page reads the session with `build` `{action: "plan", game | stored}` → `{ok, plan}`: `plan_cards.detail`,
  the game object's `stages` plus `sheet`, `cards` (each option's `image` as a PNG data URL, or null when the file
  cannot be read), `picked` (`{stage: index}`) and `tasks`; null without an open session, and in a profile other than
  the session's own (the `games` RPC gives such a game no `stages` either).
- `pre_tool_call` blocks the tools in `plan_stages.WAITS_FOR` in the bound conversation while a stage is left to
  approve: all of them while `held` (the authoring tools, `chromatic_game_info`, and Hermes's `write_file` and
  `patch`); `chromatic_project_create` and `chromatic_project_create_blank` until `brief`
  is approved; `chromatic_build_report` until every stage is. The order of the later stages is the agent's
  guidance, not a refusal (a build changes no source, so it is never held: a refused build would read as a failed
  one on the Build page).
- Once the last stage is approved (`finishedAt`), the conversation is guided to build the rest
  (`workflow.PLAN_BUILD`) until the game is presented as finished (`plan_stages.delivered`: a presentation after
  `finishedAt` with no `unfinished`). The user's first message after that presentation closes the session
  (`closed`): `stages` is null from then on. A pending Plan first conversation from before sessions (`plan` with
  no `stages`) keeps the Build it guidance.

## The build card (`chromatic_build_report`)

The agent calls `chromatic_build_report` once at the end of every turn that changed or built the game
(after `chromatic_rom_build`, its own playtest and `chromatic_present_game`), never in a subagent
(`PARENT_ONLY`). The Build page draws the call as the turn's build card, so the written reply after it stays
one or two sentences. The page reads the tool call and its result; the report stores, in one write, its `finishRun` and
only the checks it took on their own evidence (`playtest.report`, below, "The pipeline gate").

```
args   { title (1–48), summary (1–280), changes?: [{ kind: added|changed|removed, text (1–100), asset? }] (≤8),
         tested?: [1–80] (≤6), untested?: [1–80] (≤6),
         checks?: [{ id (1–9), text (1–80), result: passed|failed|not run|blocked|needs review,
                     evidence? (1–4096) }] (≤100),
         difficulty? (1–200), finishRun? (1–4096), unfinished? (1–160), notes?: [1–160] (≤3),
         suggestions?: [1–40] (≤4), project? }
result { ok: true, report: { title, summary, changes[], tested[], untested[], checks[], difficulty /* or null */,
                             finishRun: { recordingPath, sessionId, status, frames, outcome? } /* or null */,
                             unfinished?, notVerified?: [] /* when the gate held */, notes[], suggestions[] },
         reportedAt /* Unix time in ms, after image capture */, project /* root or null */, message, warnings?,
         tally?: { passed?: [], failed?: [], "not run"?: [], blocked?: [], "needs review"?: [] /* check IDs */,
                   finishRunSeconds? /* a finish run that passed: its frames at the Game Boy's 59.73 a
                                        second, to the nearest second */ } /* absent when it would be empty */ }
     | { ok: false, code: "INVALID_REPORT", problems[], error }
     | GATE /* the pipeline gate's refusal, when it is the only problem */
```

All or nothing: any invalid field (unknown keys included) refuses the whole report. Strings are trimmed and
their whitespace collapsed. `asset` (absolute, or relative to the project) becomes an absolute path inside
the project; one outside it or missing is left out of that change and listed in `warnings`. Without a
resolvable project the report is still accepted (`project: null`) and no asset is kept (it could be another game's). Each
kept asset's current version is saved like a delivered image, so the card keeps showing it after a rewrite, and after its file is gone (a frame of a recording the prune removed: the `asset` RPC answers with the version kept at the report's time).

A game with a test plan (`docs/game/TEST-PLAN.md`, `backend/library/plan_checks.py`) holds every report to it:
`difficulty` is required, and `checks` names each open check exactly once and nothing else. A check is a row of a
table whose first header cell is `ID`, superseded when its `Status` (or `Result`) cell says so, or a line `T1: ...`
outside the sections whose heading names results, superseded when it starts with or gives `Status: superseded`.
IDs are 1–4 letters, an optional hyphen, 1–3 digits and an optional letter (backticks and bold around them are
ignored) and compare without case, in the plan and in the report. A check-table row with any other ID adds a
warning naming it; a plan with no checks asks only for `difficulty` and adds a warning; one with more than 100 open
checks refuses every report with a problem asking to combine related checks through an approved decision. Without
a plan both are optional. The page keeps `checks` as `{ id, text, result }`: the card lists a passed check as
play-tested, a failed one as failed and any other as not tested (`page/pages/build/chat/report.js`), and the
play-test checklist keys a check by its ID without case, so its result on a later build replaces it.

`finishRun` names the recording of the one run from power-on to the ending (`backend/library/finish_run.py`): a
recording folder's path (absolute or relative to the project; the folder or its `recording.json`) or its 32-hex
session id, looked up in the project's `artifacts/playtests/`. It is refused unless it is a recording inside the
project (`recording.json` of kind `gb-studio-playtest`, written by the engine's emulator worker), of the game's ROM
as it is now (its `rom.sha256` against `build/game.gbc` or `build/game.gb`), already ended (not `status:
"recording"`, since the engine writes branches only when an attempt ends) and with no branch restored from a
checkpoint. In a game with a test plan, a report giving `F1` (`plan_checks.FINISH_CHECK`, the template's finishable
check) `passed` or `failed` needs `finishRun`, and a `passed` one needs a recording that ended `stopped` (not
`failed` or `cancelled`); a report without `finishRun` otherwise adds a warning saying it shows no recorded run.

`chromatic_build_report` also holds `checks` to `chromatic_playtest`'s last run on the game's ROM as it is now (below;
`report_plan.playtest_problems`): a check that run gave `failed` or `error` cannot be reported `passed`, and one it
gave `passed` or `failed` cannot be reported `not run`; each reported check it ran gains `playtest: { result, ranAt }`
in the answer's `report.checks` (the page keeps only `{ id, text, result }`). A bound check reported `passed` with no
run on this ROM adds a warning.

## The pipeline gate

`chromatic_present_game` and `chromatic_build_report` wait until the game's ROM is the last build of its sources as
they stand and its test plan's bound checks and F1 passed on that ROM (`backend/library/pipeline.py`). It reads the
library's `lastBuild` and the game's playtest state. Only digests pass a ROM, never file times: no `lastBuild`, a
failed one, another ROM than its `sha256`, one without `sha256` or `sources`, or sources whose
`freshness.source_digest` is no longer its `sources` hold it. The broker takes `sources` before the build starts and
the library keeps it only when the digest is the same when it ends (a file saved while it compiled leaves none); for a
game written in C it keeps the digest the engine reports of the files it compiled (`_meta["hermretro/build-sources"]`,
which the broker takes off the result) instead.
`freshness.source_files` defines the sources, bounded at 20000 files while listing: a GB Studio project's `.gbsproj`
and every file under `project/`, `assets/` and `plugins/`; a game written in C exactly what its build reads, as the
engine stages it (`c_sources.py`): its project file under the name it has on disk and every file under `src/` and
`assets/` (hidden files and folders, `__pycache__`, `*.bak` and `*.new` aside), each seen with `lstat` and read through
no link, so the two digests agree; where the engine refuses to build (a link or a special file anywhere it reads,
more than 5000 files, a file over 20 MiB, over 50 MiB in all, checked before any file is read) it has no digest, and
its ROM is held as `pipeline.UNBUILDABLE`; any other folder every file but the
`project.NOT_SOURCE` folders (in any spelling on a volume that ignores case, `backend/system/host.py`
`ignores_case`), the game files at the top and `*.md` notes; hidden files never count. A game without a test plan
needs only the current ROM; the report holds a library game with no ROM too (a turn that built nothing gives
`unfinished`), and nothing for a folder the library does not know with no ROM.

```
GATE { ok: false, code: "BUILD_FIRST" | "PLAYTEST_FIRST", error, reasons[] /* what is not verified */, nextStep,
       pipeline: { rom: { path, sha256, problem /* or null */ },
                   checks: { passed[], sampled[], verified[], failed[], error[], notRun[], unbound[], stale[],
                             finish /* F1's id or null */, finishUnbound } /* or null without a plan */,
                   ready } }
```

`BUILD_FIRST` comes first, while the ROM is not current (results on it would be of another game). `PLAYTEST_FIRST`
holds while a bound check has no result on this ROM (`notRun`), `failed` or `error`, or F1 is open but not bound for
its words (`finishUnbound`); `sampled` counts as passed, and an unbound check other than F1 holds nothing. A report's
own evidence of this ROM counts as `verified`: an `error` check with `evidence` (its `playtest.verifiedBy`), and F1
reported `passed` with a `finishRun` that ended `passed`. An accepted report keeps them (`playtest.report`: the game's
`.hermretro/playtest.json` `verified`, by check, with the ROM's hash and the check's words), and the gate counts them
for both tools while the ROM and the words stay (`playtest.verified`), so a check no replay can judge is shown by a
report and then presented. `nextStep` names what to do (no `chromatic_playtest` step for a game without a plan) and
ends with the override: `unfinished` (1–160 characters), given only when the user asked for the game as it is (or, in
a report, a failure the turn could not fix or a turn that built nothing), passes the gate; the game is shown with
`unfinished` (above), the report with `report.unfinished`, `report.notVerified` (the gate's `reasons`) and a warning,
and the Build card shows both. In a report with other problems the gate's error and next step are one more problem
(`INVALID_REPORT`).

After a successful `chromatic_rom_build`, its result carries
`testPlan: { staleResults[], notRun[], unbound[], nextStep }` (`library.after_build`, added by the engine tool handler
after `buildRef`) when bound checks have no result on the new ROM (those whose last result was on an earlier ROM, and
those never replayed) or open checks other than F1 are bound to no recording (`unbound`: its `nextStep` then also says to
play recorded and bind the checks each recording passed in one call). Only a build of the game (`project.game_build`: not a C
`sourcePath` inside a GB Studio project) whose ROM (`rom.sha256`) is the game's ROM now says so. A build that
leaves all three lists empty, or a game without a plan, has none.

## The test plan, replayed (`chromatic_playtest`)

A check of `docs/game/TEST-PLAN.md` can be bound to a recorded attempt; `chromatic_playtest` replays every bound check
whose recording is in the game on the game's ROM as it is now (`backend/library/playtest.py`, `playtest_run.py`, `playtest_tools.py`). It calls the
engine as the chat (`host.engine_call`, so the chat's state follows the replays), never touches a device, and is the
main conversation's: a subagent's call is refused (`PARENT_ONLY`) before anything is read from the engine or written.
Every answer, a refusal included, keeps the note after a compaction first as `hermretroContext` and the broker's
notices (joined) as `notice`.

```
bind   args   { action: "bind", recording (1–4096: a recordingPath or 32-hex session id), project?,
                and either ITEM's fields or bindings: [ITEM] (1–100) /* all bound or none */ }
       ITEM   { check (1–9), branchId? ("branch-NNNN"), toActionIndex? (≥ 0), expect?: { frames?: match|ignore,
                scene? (1–256), variables?: { name: integer -32768–65535 } (1–8) } }
       result { ok: true, binding: BINDING /* recording absolute */ | bindings: [BINDING] /* given bindings */,
                bound[], stale[], unbound[], retired[], nextStep }
            | { ok: false, code: "INVALID_BINDING", problems[] /* with bindings, an item's led by the check it names; the recording's alone */, error,
                nextStep }
            | { ok: false, code: "INVALID_ARGUMENTS", error, nextStep } /* bindings beside an ITEM field */
unbind args   { action: "unbind", check, project? }
       result { ok: true, removed /* bool */, bound[], stale[], unbound[], retired[],
                cleared?: { check, result: failed|error } /* the result on this ROM it took away */, nextStep? }
run    args   { action?: "run", checks?: [id] (≤100), project? }
       result { ok: true, project, rom: { path, sha256 }, ranAt /* ms */,
                counts: { passed, sampled, failed, error, stale, unbound }, checks: [CHECK], stale[], unbound[],
                unrecorded[], retired[], finishRun /* F1's recorded replay when it passed or failed, else null */,
                endedSession?: { romSha256, frame, recording?: { recordingPath, sessionId, branchId, status } },
                nextStep }
            | { ok: false, code: "NOT_RUN", error, nextStep }
CHECK  { id, result: passed|sampled|failed|error, recordingPath /* the bound recording */, sessionId, branchId,
         toActionIndex, expect, revision /* the binding's */,
         replay: { status: matched|diverged, replayedActions, toActionIndex, actionCount, comparedFrames,
                   coverage, deterministic, frame } /* or null when the replay was refused */,
         divergence: { frame, actionIndex, lastMatchedFrame, differingFrames? } /* or null */,
         observed: { scene?, variables? } /* or null */, problems[], notes[],
         evidence: { expected?, actual?, end? /* saved image paths */, recordingPath? /* F1's recorded replay */ } }
BINDING { id, check /* digest of the check's words */, recording, sessionId, branchId, toActionIndex /* or null */,
          expect: { frames, scene?, variables? }, romSha256 /* the ROM the recording played */, boundAt /* ms */,
          revision /* digest of the fields above but romSha256 */ }
```

`bound`, `stale`, `unbound` and `retired` are check IDs: open checks with a binding, with one made before the check's
words changed (bind it again; a run skips it, and `checks` naming it is `NOT_RUN`), and with none, and bindings of
checks no longer open (superseded or removed), which a run skips. A check's words are its row's cells but the
Status/Result cell, or its line's text before any `Status:` (`plan_checks.Plan.definitions`), spaces collapsed; a
retired ID used again for other words is stale. A binding needs a plan that lists the check open, a recording inside
the project (`finish_run.find_recording`: its manifest and journal agree), the branch among the recording's, and
`toActionIndex` while the recording still has `status: "recording"`; such a recording's branches and session come from
the engine (`emulator_recording {action: "status"}`), since its `recording.json` lists only the branches it started
with. F1 (`plan_checks.FINISH_CHECK`) binds only a whole run (no `toActionIndex`) that ended, restored no checkpoint
and was stopped with outcome `passed`. `expect.frames` defaults to `match` without `scene` or `variables`, else
`ignore`; `ignore` alone is refused, and so is a `scene` or `variables` in a game written in C
(`project.written_in_c`), which no replay can read (`playtest.C_EXPECT` says to bind frames and read a variable by
`symbol`). Binding again or unbinding drops the check's result; an unbind that drops a
`failed` or `error` result on the current ROM names it (`cleared`) with a `nextStep` to report its true result.

A check whose recording folder is no longer in the game (a kept game is copied without `artifacts/`) is not replayed
and keeps its result: the run names it in `unrecorded`. A run replays the other bound open checks in plan order, F1
last, each with one `emulator_replay` `{ romPath, recordingPath, sessionId, branchId, toActionIndex?, onDivergence,
expect, recording: false }` (`onDivergence: "stop"` for frames alone, `continue` when a scene or variables decide). The engine refuses a replay whose folder holds another attempt
than `sessionId` (an older build's recording of that attempt is fine), and judges `expect` in the same queued emulator
operation (`verdict { outcome: passed|failed|needs-review, problems[], observed?, unreadable? }`: failed when `frames:
match` and a frame differs, fewer actions than asked were played, or the scene, by name or symbol, or a variable,
signed or unsigned, is another; needs-review when they could not be read, as in ROM debug mode, where `unreadable` says to rebuild, or for a C game
says it has none). A check is `passed`,
or `sampled` when `frames: match` and the replay's `coverage` is not `every-frame` (only the frames the recording kept
were compared); `failed`; or `error` for needs-review, a replay the engine refused, or the engine replaying another
session. F1's replay is recorded in `artifacts/playtest-runs/<id>-<time>/` with `maxBytes` twice what its source used
(16 to 512 MiB) and `finishRecording: true`, so the same operation stops it with the verdict as its outcome. It is
F1's evidence (and the run's `finishRun`) only when `finish_run.read_run` takes it (this ROM, ended, no restore,
journal agrees) with outcome `passed` (all of the run's actions replayed) or `failed`; else F1 is `error`. Before it,
the oldest finished recordings this module named there (`RUN_NAME`) are removed until one more fits by count
(`KEEP_RUNS`, 4) and by reserved bytes (1 GiB, the engine's bound per folder); only ones the prune would remove
(below). `endedSession` is the session the run's first replay ended; a recording with `status: "recording"` there was
an attempt still being made, which the replay stopped (and kept).

Nothing is kept when the broker refused a call before it ran (`denied`, or not dispatched): the run answers `NOT_RUN`
and earlier results stay. Nothing is kept either when a replay's `romSha256` is not the ROM the run hashed, or the ROM
changed by the end of the run. Otherwise each result is kept only when its check's binding still has the revision it
ran for (a check bound again or unbound meanwhile gets the note "Not kept").

State (`.hermretro/playtest.json`, under the game folder's lock, read once per call as `playtest.read`):

```
{ version: 1, bindings: { <CHECK KEY>: BINDING /* recording relative to the project */ },
  results: { <CHECK KEY>: { id, result, ranAt, romSha256, revision, check, problems[] (≤4), notes[] (≤4),
                            coverage?, recordingPath? /* F1's recorded replay */ } } }
```

Check keys are `plan_checks.check_key` (upper case). A result stands (`playtest.current(plan, state, rom)`) only while
its `romSha256` is the game's ROM, its `revision` its check's binding's and its `check` the binding's and the plan's
digest of the check's words. A run of some checks leaves the others' results. `chromatic_build_report` holds each
reported check to the result that stands: `passed` is refused for `failed`, and for `error` unless the check gives
`evidence` (a recording in the project of this ROM, a path or session id; the check's `playtest` then has
`verifiedBy`, its folder relative to the game); `not run` is refused for `passed`, `sampled` or `failed`; `passed` for `sampled` adds a warning, as
does `passed` for a bound check with no result on this ROM. Each reported check with a result gets
`playtest: { result, ranAt, verifiedBy? }`.

## A game's recordings, pruned (`backend/library/recordings.py`)

A recording is made only as a new folder directly inside `artifacts/playtests/` or `artifacts/playtest-runs/` (the
engine refuses any other `outputPath`, and a clip under `artifacts/.recording-access/`). The broker keeps each game's
last call from any chat (`idle_games`, memory only); every call from this release's client carries
`recordingsLock: true`, and a game a call without it touched is never pruned by that broker. Housekeeping prunes a game
idle for `lane_idle` (5 min) that no lane holds (a call in flight or a live worker on it); at the broker's stop, only
games already idle that long. A call on a game being pruned waits for it before its engine call.

The prune (`library.prune_recordings`) takes the game's id lock (no wait) and library path lock, checks the game's
identity against its library entry, holds the engine's lease (`leases.exclusive`) and `.hermretro/recordings.lock`
(no wait), then removes each attempt in the two folders that is not kept. Kept: what `bindings.*.recording`,
`results.*.recordingPath`, `verified.*.evidence`, `reported.finishRun.recordingPath` (the last accepted report's; gone when it named none) and
each archive mapping's `originalPath` name (a report keeps each relative to the game; a path, normalized, that ends in
`artifacts/<folder>/<attempt>` or its `recording.json` is read from there in the game, as after Keep both, and one
outside the game that does not skips the prune; compared by folder identity), an attempt still `recording`, and
anything that is not an attempt the engine made holding only its own entries. A removed attempt is renamed into
`.recording-access/removing/` under a generated name, then deleted there; the next prune deletes what a stop left
there under such a name. A game with no `artifacts/` is done. Not a library game, a game without its source (its chat
cannot archive), a Benchmark game, or unreadable state, mappings or a reference that cannot be resolved: nothing is
removed. `chromatic_playtest` (bind, run) and `chromatic_build_report` hold the recordings lock for their whole call.

## Publishing to GitHub (`chromatic_game_publish`)

The chat's own game, with its source, to a public GitHub repository through the user's signed-in `gh`
(`backend/library/publish/`; the skill `hermretro-game-uploading` gives the steps). Main conversation
only (`PARENT_ONLY`), only from the chat bound to the registered game (`GAME_CHAT_ONLY`). `pre_tool_call` asks Hermes's
approval for every `push`, whatever `hardware_enabled` says: the message names the game, the repository, the version,
the licence, the changelog line and the number of files (`library.publish_preview`), and the rule key is
`hermretro:chromatic_game_publish:<tool call id>`, so no "session" or "always" answer covers another push.

```
check args   { action: "check", repo?, changes?, bump?, license?, copyright? }
      result { ok /* nothing blocks */, github: { installed, signedIn, login, name, id },
               blocking: [FINDING], warnings: [FINDING], files: [path] /* what the commit would hold */,
               card: { ...games[].card, coverPath }, version, licence, copyright,
               licenceKept /* the game's own LICENSE goes out as it is, and must name copyright */,
               repo: { name, state: missing|empty|occupied|unknown, available, url?, fullName?, id?, branch?, old?,
                       status?, retryAfter? },
               published: PUBLISH | null,
               settled: { result: finished|dropped, repo, version, tag, commit, url } | null, nextStep }
           | { ok: false, github, blocking: [], warnings: [], published, settled /* an earlier push this check
               settled: it answers only that, at once, and nextStep reports it; no next release is planned */,
               nextStep }
push  args   { action: "push", repo /* owner/name; required on a first publish */, changes /* one line, ≤300 */,
               bump?: patch|minor|major /* an update's; patch by default */, license?, copyright? /* ≤100, no email */ }
      result { ok: true, repo, url, branch, commit, version, tag /* v<version> */, files /* count */, nextStep }
           | { ok: false, code, error, nextStep /* names the skill's step */, problems?: [FINDING], status?, retryAfter?,
               fullName? /* REPO_RENAMED */, repo?, version? /* PUBLISH_UNCONFIRMED: the push not yet settled */ }
FINDING { code, path, message, line?, status?, retryAfter?, fullName?, repo?, version? }
PUBLISH .hermretro/publish.json { repo, repoId, branch, tag, commit, version, source: true, payload, t }
PENDING .hermretro/publish-pending.json { repo, repoId, branch, old, commit, tag, version,
                                          release: { version, notes, fields: { license, author? }, date }, payload, t }
```

Codes: `GH_MISSING`, `GH_SIGNED_OUT`, `GITHUB_UNAVAILABLE`; `NOT_READY` (several `problems`: readiness on the private
copy, `UNREADABLE`, `FILE_TOO_LARGE`, `HARD_LINK`, `TOO_MANY`, `TOO_LARGE` (counting exactly the files the publish
holds), `SOURCE_UNREADABLE` (a source a build reads that the publish cannot hold or read safely: a linked source
folder or file, a hard link, a leftover too large, so the ROM cannot be held to the sources; for a game written in C,
a link or a special file anywhere in its project file, `src/`, `assets/` or `art/`, the sentence saying which and what
to do), `BAD_NAME`) or a single problem's own code (`NO_README`, `HOME_PATH`, `SECRET`, …); `NOT_YOURS`,
`NO_CHANGES`, `LICENSE_CONFLICT` (the game's own `LICENSE` does not state the licence being published, or its
copyright line, CC0's waiver, names another holder than `copyright`);
`REPO_MISSING`, `REPO_GONE`, `REPO_NOT_EMPTY` (any ref, tags too), `REPO_UNKNOWN`, `NO_ACCESS`, `OTHER_ACCOUNT` (not
a repository of the signed-in account itself: an organization's or another account's), `REPO_PRIVATE`,
`REPO_RENAMED` (GitHub's name for it is `fullName`), `OTHER_REPO`, `BRANCH_CHANGED`, `REMOTE_MOVED`, `TAG_EXISTS`;
`PUBLISH_UNCONFIRMED` (whether an earlier push of `version` to `repo` went out is not known: its record is kept, a 404
included, until a check reads the refs and settles it), `PUBLISHED_MEANWHILE` (a publish finished while this call
waited), `GAME_BUSY`; the git steps' `PUSH_FAILED`, `ATOMIC_UNSUPPORTED`, `TIMEOUT`, `GIT`, `NOT_PARENT`, `TREE`,
`NO_GIT`; `INVALID_ARGUMENTS`. The version is the card's `gameVersion` on a first publish and
`next_version(last publish's version, bump)` after; nothing in the game folder changes until GitHub has the push.

## Build history (snapshots)

After each successful `chromatic_rom_build` (Hermes's `post_tool_call`: result without `error`/`isError`
and `structuredContent.success === true`, not a `sourcePath` build) of a game in the library, the plugin
copies the project to `<plugin data>/snapshots/<game id>/<ms>/files/` with `<ms>/snapshot.json`
`{ at, game, root, files, bytes, reason: "build" | "before-restore", from?, backup?, fingerprint, builds: [ms…], buildRefs? }`.
Never copied, compared, deleted or restored: top-level `build/`, `artifacts/`, `.git/`, `node_modules/`,
`captures/`, `save-states/`, `scratch/` (the agent's helper scripts and working files; on a volume that ignores case,
each of these top-level folders in any spelling, `backend/system/host.py` `ignores_case`), temporary files (`*.part`, `*.tmp`, …), every symlink, and every folder below the
project that holds a project file of its own (a `.gbsproj` or a `gbdk.json`, in any case, a file or a link, as the
engine finds a project: another
game's project, which restoring this one never changes, even
when an older snapshot holds files there from before it was a game). A project over 64 MB
or 20 000 files is skipped. When the files are identical to the newest snapshot (path + size + SHA-256 of
each), the existing copy is verified and reused. The newest 30 are kept, with the selected snapshot and
backup protected during a restore.

- The build's tool result carries `buildRef`, which the snapshot hook records in `buildRefs`.
  `builds { game, stored? }` returns
  `{ ok, builds: [{ id, at, builds, buildRefs?, buildCalls?, files, bytes, reason, from?, backup? }] }`, newest first.
  `buildCalls: [{ id, ref, timestamp }]` gives the call ID and exact result timestamp in Unix seconds
  when a stored result in the bound conversation carries the recorded build reference. The page uses
  these two fields together when the gateway omits a result body. Without a confirmed match or a result
  body that establishes the outcome, the build shows as unknown. Historical times in `builds` use milliseconds.
  An unmatched legacy snapshot or before-restore backup is selectable by its saved date and time.
- Under one per-game lock, `build_restore` verifies the supplied `buildRef` or historical `buildAt`
  against the selected snapshot. An explicitly selected saved snapshot supplies its `id`. Either
  selection checks the saved file count, byte total and fingerprint. The restore then
  rejects redirected project paths and verifies the backup's names and contents before publishing it.
  The `before-restore` snapshot's `from` field is the restored ID. When a restore reuses the newest
  identical snapshot for the backup, its `backup: { at, from }` records the latest such restore's time in milliseconds
  and selected ID. The restore removes project files absent from the saved build and writes back
  files that differ using a temporary sibling. Each
  overwrite or deletion scans opened ancestor folders for nested-game markers before comparing the live
  file's identity and bytes against the backup. When restore removes a hard link, it records the change
  to that inode's stamp for verifying remaining links. A final scan verifies the resulting project
  paths and contents against the selected snapshot. An unexpected file is preserved and reported.
  Incomplete restores include the verified backup ID, operation counts and up to 20 file problems.
  A complete restore requests a rebuild.

## The game card (`game.json` + `cover.png`)

Every game has a card at its project root, next to its project file (the `.gbsproj`, or `gbdk.json` for a game
written in C): `game.json` and `cover.png`. A starter
`game.json` (title, and `license` `MIT` in a game made here) is written when a project is created, and by `chromatic_game_info` or
`chromatic_present_game` when missing. Neither file counts as game source, so writing them never marks a
built game as changed. Unknown keys are kept (later fields need no migration).

```
{ version: 1, title, tagline, description, about, genres: [..], tags: [..], controls: { button: action },
  cover: "cover.png", coverSha256, coverForBuild /* ROM sha when the cover was set */, createdAt, updatedAt,
  id /* the portable game id */, gameVersion /* "0.0.1" for a new game until a release; an existing valid one is kept */, rom /* "build/game.gbc" */,
  genresByUser? /* true: the user chose genres; chromatic_game_info changes them only with genresFromUser */,
  remixOf? /* { id, version } of the game a remix came from */,
  format /* the folder's format: 1 for a GB Studio game, 2 (layout.FORMAT_VERSION) for a game written in C; a higher
            one is kept, and an install refuses one newer than FORMAT_VERSION */,
  kind /* gbstudio or gbdk (written in C), what its project file says; an install holds it to the payload's project
          file */,
  license? /* MIT, CC-BY-4.0, CC-BY-SA-4.0, CC-BY-NC-4.0, CC0-1.0 or All-Rights-Reserved (licence.py) */,
  author? /* the licence's copyright holder, else "the authors of <title>" */,
  romSha256? /* the last successful build's ROM, what an install checks; absent until a build */,
  builtWith? /* { engine (hermretro's version and the engine's identity), verified, gbStudio?, gbStudioCommit?, repeatable? }: what built it; absent until a build.
                The GB Studio parts only when verified: the CLI the build ran is the one the toolchain's setup installed */ }
```

- **Written by hermretro** (`layout.ensure` and, after each successful build of the game's ROM, `build_record.record_build`
  with the build's own `outputPath` and ROM SHA-256): `id`, `gameVersion`, `rom`, `format`, `kind`, `romSha256`,
  `builtWith`,
  and `LICENSE` from `license` (when missing, or one it wrote: their digests are `.hermretro/licence.json`, so one a
  history restore brings back is still its own, and in a game made here the engine template's, GB Studio's own, is
  replaced; an installed game's `LICENSE` is its author's and a `LICENSE` of the user's own is kept, and an update never carries the
  record). `format`, `kind`, `romSha256`, `builtWith` and that `LICENSE` never count as an edit of an installed game.
- **The README** is the agent's: hermretro never writes it. A README that still starts with the marker an older
  hermretro wrote, or is a template project's, counts as none (`layout.replaceable`; an install's fingerprint leaves it
  out).
- **Publishing** (`publish_ready.readiness(root, source=, last_build=)` → `{ ok, problems, warnings }`, `last_build`
  the library's `lastBuild`): the layout's problems (incl. `FORMAT_NEWER`), `CARD`, `NO_LICENSE`, `NO_LICENSE_TEXT`,
  `NO_README` (no `README.md` of its own in the publish),
  `LICENSE_STALE` (the `LICENSE` hermretro wrote, or a made-here game's template one, is another licence), `NO_ROM`, `ROM_OLD` (`pipeline.rom_state`: not
  the last build of the sources by their digest; for a game written in C, the digest its build reported of the
  project file, `src/` and `assets/` it compiled, against those files in the publish's copy), `ROM_UNFIT` (not a ROM a Chromatic cartridge holds, `cartridge.py`),
  `ROM_SHA_STALE` (`romSha256` is not this ROM: build again), `NO_SOURCE`, the scan's blocking findings, and
  `INSTALL_<code>`: what an install of exactly the published files would refuse (`install_git.tree_problems`,
  `install_check.take_payload` and `check`). `publish_ready.scan(root, source=)` (`backend/library/publish/publish_scan.py`) → `{ blocking,
  warnings }` over exactly `release.files` (no GB Studio `.bak`/`.new` leftovers), each read without following links:
  `SECRET` and `HOME_PATH` (with `line`; a ROM's printable strings too), `UNREADABLE`, `FILE_TOO_LARGE` (over 20 MB),
  `TOO_LARGE` (over 50 MB in all), `TOO_MANY` (over 5000 files); the warnings `NOT_TEXT` (a file it could not read as
  text) and `PLUGIN_CODE` (the code under `plugins/`, `files`). Readiness adds two warnings of its own:
  `README_LINK` (a relative link in `README.md` to a file or folder the publish does not hold, such as `docs/`) and,
  for a GB Studio game with the source, `UNUSED_ASSET` (an asset whose `.gbsres` ID no file under `project/`,
  `plugins/` or the `.gbsproj` names).

- **Required to present:** title (1–60), tagline (8–90), description (40–400), 1–3 genres from `Action, Adventure,
  Arcade, Beat 'em up, Board game, Card game, Educational, Endless runner, Exploration, Farming, Fighting, Fishing,
  Horror, Maze, Metroidvania, Mystery, Party, Pinball, Platformer, Puzzle, Quiz, Racing, Rhythm, Roguelike,
  Role-playing, Sandbox, Shoot 'em up, Shooter, Simulation, Sports, Stealth, Story, Strategy, Survival, Tactics, Tower
  defense, Virtual pet, Visual novel, Word game, Other`, and a cover. Placeholder words (TODO, TBD, lorem ipsum, …) do
  not count. A stored card's 1–3 genres count even when this hermretro lacks one (a newer one's);
  `chromatic_game_info` writes only these. Optional: about (≤4000), tags (≤12, ≤24 chars), controls (≤12, button ≤20
  chars, action ≤60 chars). `game.json` is at most 64 KB.
- **Cover:** a PNG of at most 512 KB, exactly 160×144, every pixel opaque, 3–32 colours (pixel art: drawn natively, or a painted
  picture reduced with `chromatic_graphics_reduce`), not a byte-identical copy of a PNG under `assets/` (any case of `.png`). Read by `backend/library/game_cover.py`
  with the standard library (8-bit and palette PNGs, not interlaced).
- `chromatic_game_info` `{ title?, tagline?, description?, about?, genres?, genresFromUser?, tags?, controls?, license?,
  cover?, project? }` (`license` another than MIT only when the user asks): with no fields it reports the card;
  otherwise it checks every field and stores all or nothing (`INVALID_GAME_INFO` with `problems`; `GENRES_FROM_USER`
  when it sets `genres` the user chose without `genresFromUser` true), copying `cover` into the project. Answers `{ ok, card,
  file, complete, missing, problems, nextStep }`.
- `games[].card` = `{ title, tagline, description, about, genres, genresByUser, tags, controls, license, complete, missing,
  hasCover, coverForBuild }`; with a valid cover, `thumb` is the cover (else the captured title screen).

## The game object

`games {summary: true, catalog: true}` supplies the entire shelf in the same order. After the first few cards
per section, a direct build with a plausible native ROM can have state `unchecked`, with null `rom`, `web`
and `flash` and `webExport: false`. Play and Install check the selected game before opening it or preparing a
hardware write. The regular summary and the legacy response check every build as usual.

One entry of the `games` RPC's `games[]` (`describe` in `backend/library/shelf.py`, then `rpc_games` in
`backend/library/rpcs.py`, which reshapes `chat` and `session` and drops `updatedAt`):

| Field | What it holds |
|---|---|
| id, title, displayTitle | The game's id, its project's title, and the card's title when set (else `title`) |
| projectRoot, kind | The project folder; `gbstudio` (it has a `.gbsproj`) or `gbdk` (a game written in C, with its `gbdk.json`, or a folder with neither) |
| state, error | `ready`, `changed` (sources newer than the ROM; for a game written in C, its ROM not the recorded build of its sources as they stand, by digest, `pipeline.rom_state`), `unbuilt`, `failed`, `romChanged` (a game without its source), or `unchecked` (a native build deferred by the Games catalog); `error` only when `failed` |
| rom | `{ path, sha256, size, builtAt }` of the game's ROM (`build/game.gbc` or `build/game.gb`, the newer); for a game last built before it had one, the last recorded build's ROM, else the newest in `build/`, else the web export's; or null. A game the bundled player plays has only `build/game.gb[c]`: null without them |
| section | `downloaded` for a game installed from a link (it has `install`), else `mine` (a remix too) |
| source | Whether it may have a chat (`ownership.chat_allowed`): false for a game without its source, installed so or kept from one, or an installed game whose source files are not there; then `chat` and `session` are null |
| flash | What Install on Chromatic shows: `{ ok: true }` or `{ ok: false, code }` (`flash_rules.advisory`, from the records, never file times: a game of the user's own is `CHANGED` when its ROM is not the one its last recorded build made; the broker checks the ROM and the sources' digest itself). Null on an unchecked catalog row. |
| deviceOp | Its newest page flash (`RECORD`, "Install on Chromatic" above), or null |
| webExport, web | Whether the player is available from a direct build, an installed ROM or a web export; its ROM `{ sha256, builtAt }`, plus `buildId` for direct builds, or null |
| thumb, cover | A data URL for the shelf (the cover, else the captured title screen, else null); whether it is the cover |
| layout | `layout.check()` (`backend/library/layout.py`): `{ ok, problems, warnings }`, each `{ code, path, message }`; a problem blocks presenting; a warning names what stays local (`UNKNOWN_ENTRY`) or what in `art/` is out of place (`ART_*`) |
| duplicateId | `shelf.mark_duplicates()`: an array of the absolute paths of the other library folders whose game has this one's id (`.hermretro/identity.json`; one folder reached two ways counts once), or null; the card shows a Same id tag naming them |
| install | `shelf.installed_from()`: for a game installed from a link, `source` (its canonical repository and folder), `url`, `ref` (its branch), `commit` (installed), `mode` (`game` or `game+source`), `rom` (the ROM the install checked, relative; a game alone's `rom` above is that file), `installedAt` (seconds), `edited` (its files changed since), `update` (`{ available, version, remoteVersion }` from the update check's cache, null when it cannot be read), `previous` (`{ version, commit }` of the version Go back restores, or null) and `repair` (its checked ROM is missing: Reinstall); null for a game made here. On disk, `.hermretro/install.json`: `backend/library/README.md`, "Installing a game from a link" |
| version | The card's `gameVersion` (`1.2.3`), or null |
| job | The game's running change (else its newest) this gateway knows: a `JOB` ("Downloaded games" above), or null |
| card | `game_card.public()` (`backend/library/game_card.py`), or null without `game.json`: `title`, `tagline`, `description`, `about` (text or null), `genres`, `tags` (lists of text), `controls` (`{ button: what it does }`, `{}` when none), `license` (one of `licence.LICENSES`, or null when the card names none or not one of those), `complete`, `missing` (the fields still needed to present), `hasCover`, `coverForBuild` (the ROM sha the cover was set for, or null) |
| chat | `{ sessionId, title, conversationId, profile, thisProfile }` of the chat working on it (the last to select it), or null |
| session | The Build conversation bound to it: `{ storedId, createdAt, thisProfile, profileName, exists }`, or null |
| stages | A Plan first game's planning session (`plan_stages.public`): `{ all, approved, shown, questions, building }`, `all` the seven stage names in order (`brief`, `style`, `art`, `title`, `cover`, `level`, `levels`), `shown` the stage the agent last handed over or null, `questions` the ones the agent asked and the user has not answered, `building` true once every stage is approved; null for a game without a session and once the session has closed |

The Build page's rail gets the same objects (`shell.gameList`, `page/app/studio-page.js`), with `title` replaced by
`displayTitle`, `session` null once the page released it, and `buildSession` (the bound stored session id) added
(`build-page.js`).
