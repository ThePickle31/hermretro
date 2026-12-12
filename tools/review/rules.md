# Review rules

What a review of a hermretro change holds it to, by the paths each rule covers. Skip the generated files
(`desktop/plugin.js`, `player/frame-shim.js`, `page/app/rpc-names.js`, `page/app/tool-words.js`,
`engine/dist/server.js`), `engine/contract/manifest.json` and lockfiles: CI checks that they match their
sources.

## Findings

- **Important**: the change gives a wrong result or fails in normal use, breaks a contract that another part
  or a released version relies on, loses or damages a user's games, library or setup, or adds needless
  complexity, such as a workaround on a workaround or a copy of something that exists. Normal use is
  installing hermretro, updating it from the newest release (Hermes may run the old code until it restarts),
  making, building and playing games, setting up, repairing and removing the tools, the factory reset, and the
  development steps the skills document. Name the class of bug, and look for every other instance of it in the
  change.
- **Nit**: anything smaller worth saying. At most three; the author may decline one.
- **Pre-existing**: a real bug in code the change didn't write. It isn't the change's to fix.
- **Question**: a choice to justify, with what you'd do instead.
- **Out of scope**: what would change what was approved.

A claim about behavior cites the `path:line` that shows it, not an inference from a name. A failure that
needs a file edited by hand, a process killed, an old checkout, or two processes timed within milliseconds of
each other is a Nit or a Question, not Important. A finding that a rule here was broken quotes the rule and
applies only where its paths cover the file. Don't report:

- what CI already enforces: formatting, lint, the page and engine bundles, the engine's manifest, the
  file size limit, the committed-documents list, the install scan;
- code that looks wrong but is correct;
- nitpicks a senior engineer wouldn't raise;
- general concerns, such as more tests or another design, that no rule here names.

## Every change

- A finding is about what the changed lines introduce. Older code is Pre-existing at most; don't ask for
  cleanup outside the change.
- Linux and macOS, Apple Silicon and Intel, behave the same. A call that exists on one system only has its
  branch for the other in the same place, and locations come from `backend/system/paths.py`. Tests too: no
  file name that isn't UTF-8 (APFS refuses one), no path that exists on one system only.
- Flag a change that leaves `AGENTS.md`, a skill, a README, a reference page or this folder saying something
  untrue.
- Never accept a change that weakens a test or a check to get a pass: a deleted or loosened assertion, a
  skipped or removed test, a raised limit, a `tools/layout.toml` exception for a file that could be split, or a
  new `# noqa` or lint exception without its reason. Flag each and ask why it is needed.
- A test fails without the change it covers, and checks what its name says.
- A test that expects a request the page sends on a timer, such as a poll, waits for that request before it
  checks it, not only for the step before it.
- A test that touches state uses `isolated_home(self)` from `tests/support.py`: never the real Hermes home.
  Tests never run the hardware tools.
- No real people, accounts, email addresses or home folders in fixtures.
- Every failure `python tools/check.py`, a CI check or a tool that promises it diagnoses ends with a `FIX:`
  line (`All checks pass` only gathers their results).
- A plugin tool's own error is JSON with `error` and `code`, and `nextStep` where the contract asks for it
  (`tool_error` in `backend/hermes/tool_args.py` makes the common ones; `ADAPTER_ERROR` always has it), plus the
  structured details its callers rely on.

## `__init__.py`, `plugin.yaml`, `backend/**`

- A gateway may run the previous release's code until Hermes restarts, against the new files on disk, and
  start brokers from them. The broker handshake's `loaded_fingerprint` follows the published releases' rule
  (`fingerprint.release_fingerprint`) and never changes; a new rule gets a new field. `LOADED_FILES` lists exactly the
  files outside `backend/` that the backend reads as it loads, and `engine/package.json`, which released gateways hash.
- A file a running process loads is moved, renamed or deleted only with the update check passing
  (`python tools/ci/clean_install_check.py --update-from`).
- Features reach each other only through their front doors and events, and Hermes only through
  `backend/hermes/api.py` (with `api_chats.py`, a profile's chats, and `api_images.py`, a profile's image generation,
  whose names it answers).
- The plugin's tools, skills, hooks and prompt register only in the `hermretro` profile, unless
  `HERMRETRO_EVERY_PROFILE=1` is in the gateway's environment (development).
- The hardware actions stay behind the user's `hardware_enabled` setting and go through Hermes's approval prompt
  (`pre_tool_call` in `backend/hermes/hooks.py`) or, for the Games page's Install on Chromatic, hermretro's own
  confirm dialog every time (`backend/library/device_rpcs.py`, `backend/broker/page_flash.py`): a single-use
  confirmation bound to the profile, the game as reviewed, its ROM's SHA-256 and size and the device, which no agent
  tool, skill, chat, player frame or capture route reaches. Neither guards against a process running as the user.

## `backend/broker/**`

- While the socket's umask is set, the broker makes its socket and token alone; work started beside its start
  begins after the umask is restored.
- A broker's handshake names the code it loaded, read once at its start, never the files on disk now.
- A broker of other code is replaced: at once when idle, after its running work otherwise. Never two brokers
  for one run folder.

## `backend/setup/**`, `backend/toolchain/**`, `backend/broker/lane.py`

- Each worker runs from a manifest-verified `.cache/engine-runtime-<identity>/`, including its Python modules.
  The standalone device CLI and receipt are published together under `.cache/engine-cli-<target>-<archive_sha256>/`.
  Older paired installations remain available for rollback. Workers lease both locations through server exit.
- No copy is removed or replaced while a worker holds its lease (`copy_lease.py`). A copy without a lease file
  was made before leases and counts as in use, except for Setup's removal with the broker stopped.
- Making, replacing or removing a prepared copy, installing the device CLI, and moving the download folder's
  contents away for removal hold the provision lock (`provision.lock()`, the file `.provision.lock`).
- The device CLI is downloaded only after the user accepts ModRetro's terms, and checked against its pinned
  SHA-256 before anything uses it.

## `backend/player/**`

- A route that serves data or acts on a game answers only `127.0.0.1` or `localhost` with the token in its path
  (a browser's preflight gets its empty answer), and serves only what it names: the game's web export, its
  verified ROM and captures, the engine's player files, the skins and the demo cartridge. No path escapes its
  folder. A tokenized URL goes only where its route is meant to be opened: the player frame and a capture's
  URL to the page, and `chromatic_present_game`'s `studio.playerUrl` to the chat (for the desktop preview, or for
  the user when they can't see the emulator). Never into logs, another profile or anything outside this
  computer.

## `engine/**`

- The server is changed in its `src/` modules; `engine/dist/server.js` is rebuilt from them, never edited.
- Every engine change comes with a fresh `engine/contract/manifest.json`.
- A changed tool contract is pinned in `engine/contract/tools.json`, with its passing `schema-reconcile.json`.
- Names that games, setup folders or browsers hold stay as they are ([Names kept](../../engine/README.md#names-kept)).
- Text a person or the agent reads names Hermes and hermretro's engine, never Codex. The device stays "ModRetro
  Chromatic", and the Chromatic CLI stays ModRetro's.

## `page/**`

- No supporting UI copy the owner didn't ask for: taglines, subtitles, helper or instructional text, process
  explanations, footers or repeated branding. Headings, labels, placeholders and action text stay concise.
- An RPC the page calls exists in the backend with the shape the page reads (`page/app/rpc-names.js` is
  generated from them).

## `skills/**`, `profile/**`, `.agents/**`, `AGENTS.md`, `tools/review/**`

- What these say is what the code does, by its current names and paths.
- Nothing in them trips the install scanner: instruction verbs aimed at agent configuration file names (write
  "this guide" instead).
- A command or rule they describe changes in the same pull request as its code.

## `.github/**`, `tools/ci/**`

- A pull request's checks run with its own copy of the workflows: a change here is read for what it lets a
  pull request do, as well as what it checks.
- Third-party actions are pinned by commit SHA.
