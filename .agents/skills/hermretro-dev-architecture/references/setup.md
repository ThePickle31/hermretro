# Setup and the studio profile

[Shared contract and reference index](contract.md)

## `first_run` — params `{ action?, snapshot?, session?, operation?, adoptable?, visit? }`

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

The current page sends `connections: true` with discovery to get saved connections, account and plugin labels,
and `skipped_profiles`. It confirms one source at a time with `stage: true` and its source `profile`. Each success
commits its own journal and connection together. The visit remains open and skipping preserves these successes.
`enable_provider_plugin` takes one confirmed source and requires rediscovery after enabling. Match the opaque
`plugin_source` across scans. When only the account label still matches, ask again. For native sign-ins,
the page checks the studio's own model catalog and sends `studio_provider` to acknowledge the connection. Hermes
retains the login. `finish_providers` accepts an optional `default_model: {provider, model, revision}` from the studio
catalog and closes the visit. Its acknowledgement can be replayed. First-run selections appear as `provider_ids` in
status for New Game. Existing studios and sessions keep their catalogs. The page stages the model and reasoning
choice locally with a `preference_id` before finishing. Status and `manage_providers` return the committed visit and
ID as `provider_finish` across rescans until the next finish. The page can recover from a lost reply without
overwriting a newer choice.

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

## `status` — params `{ sync?: boolean }`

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

## `plugin_setting` — params `{ key, value }`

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
gate, as in Hermes; each hardware action still asks ([Hardware](installed-games.md#hardware)).

## `doctor` — params `{ probe?: boolean }`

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

## `studio_profile` — params `{ create? }`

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
`{ changed[], kept[], claude_login }` (`backend/setup/providers/provider_sync.py`): the units copied from the installing profile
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

## `studio_claude_sign_in` — no params

Gives the studio profile a Claude login of its own: Claude Code's browser sign-in (`claude auth login --claudeai`)
into `<studio profile>/claude`, then selects that folder as its `claude_config_dir`. Needed on macOS when the
installing profile uses Claude Code's default login, whose Keychain entry a second profile cannot reach
(`backend/setup/providers/claude_login.py`). Waits up to ten minutes for the browser. Returns `{ ok, claude_login }` or
`{ ok: false, code?, error }` with `code` one of `NOT_CREATED`, `CLAUDE_NOT_FOUND`, `SIGN_IN_TIMEOUT`, `SIGN_IN_FAILED`,
`HERMES_COMMAND_FAILED`, and none for a failure it did not expect.
