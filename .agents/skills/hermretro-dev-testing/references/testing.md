# Testing

`python tools/check.py` runs the fast checks (unit, bundle, engine, lint, page, scan) at the same time; CI runs the same ones. Every failure ends with a `FIX:` line. This page gives no times: they depend on the machine.

On a Linux desktop with a systemd 254+ user manager and cgroup v2, run local checks from a shared agent session
with `python tools/check.py --bounded`. Pass named checks, `full` or `--strict` as usual. The test run and its
children share a temporary scope with at most 6 GiB of RAM or one quarter of physical memory, whichever is
smaller, 512 MiB of swap, up to six available CPUs and a 45-minute backstop. Limits apply per run. Available
memory in capped parent groups is checked at startup, and concurrent runs can consume the same headroom.
A failed launch reports how to inspect the scope. On macOS and in CI, use the regular commands below.

One test module: `python -m unittest tests.backend.<feature>.test_<name>` (unittest; pytest is not used), or `-k <pattern>` for some of its tests. One page test file: `node tests/page/<file>.test.mjs`; a scenario on `harness.mjs` (`page-*.test.mjs`) also takes an optional node_modules folder, relative or absolute (`node tests/page/page-games.test.mjs tools/npm/node_modules`; without one it looks where `tools/bundle/node-modules.mjs` says). A scenario tests the built bundle, so after editing `page/` run `node tools/bundle/bundle.mjs` first: otherwise it stops with `desktop/plugin.js is stale (...)` and `Run: node tools/bundle/bundle.mjs`.

| Check | Command | What it proves |
|---|---|---|
| unit | `python tools/check.py unit` | The Python tests, run with an empty home folder, an empty `TMPDIR` and no Hermes; fails if a test writes into the home or leaves anything in `TMPDIR`. Several processes at once (`tools/check/unit_shards.py`): the modules dealt into up to four by their times from the last run (`.dev/unit-times.json`; in the CI jobs that run `.github/actions/unit`, the times a passing run of that system on `dev` recorded, from a cache that each week's first such run renews. Only `dev` and pull requests into it read that cache: a run started by hand on another branch or a tag, and the night's Linux job, which runs `check.py` itself, deal by file size), each with its own home and `TMPDIR`. `--unit-part K/N` runs machine K's part where N machines share the tests (the parts are dealt by file size alone, so every machine deals the same). When five tests or fewer failed, each runs once more alone, 30 seconds at most: one that then passes (and is not skipped) is named `flaky:` above the `FIX:` line, and the check still fails |
| bundle | `python tools/check.py bundle` | `desktop/plugin.js` and `player/frame-shim.js` match `page/` (each banner's `sources: sha256` covers whole folders: all of `page/` for the bundle, `page/frame/` and `page/shared/player/` for the shim, so an edit in `page/shared/player/` changes the shim's `sources` line even when the shim bundles none of it; commit that line with the edit) |
| engine | `python tools/check.py engine` | The engine's `dist/server.js` is byte for byte what `node tools/engine/bundle.mjs` builds from its `src/` modules (`src/entry.js` is the server's own), with the esbuild and packages pinned in `tools/npm/`; then the engine's own tests (below) |
| lint | `python tools/check.py lint` | ESLint over `page/` (`tools/bundle/lint-page.mjs`): the boundaries between pages, the shell, `shared/` and the frame (`tools/bundle/lint-rules.mjs`), and a few correctness rules (undefined names, hooks order, duplicate keys…; unused names warn). ESLint over the engine's `src/` and `.mjs` scripts (`tools/engine/lint.mjs`): ESLint's recommended correctness rules but `no-control-regex` (the engine matches control characters on purpose), unused names failing, browser globals for the scripts the player's and capture pages run, and Prettier's format for layout (`tools/engine/prettier.json`: its defaults at 120 columns; `node tools/engine/lint.mjs --fix` applies it); fixing a report is an engine change (its bundle and manifest again). Both use `tools/bundle/eslint-run.mjs`, so both take `// hermretro: allow <rule> — <reason>`; `node tools/bundle/lint-page.mjs` and `node tools/engine/lint.mjs` list every exception in use with its reason (the lint row counts them), and exit 3 when ESLint is not installed. At the same time ruff over the Python (`tools/py/ruff.toml`): `ruff check` (syntax errors, unused or undefined names, likely bugs, older syntax) and `ruff format --check` (one formatting for everyone). `python tools/check.py fix` applies ruff's and the page lint's automatic fixes and the formatting, and the engine's format |
| page | `python tools/check.py page` | Every `tests/page/**/*test*.mjs` with `node --test --test-reporter=spec`; it reports `N files, M checks passed, K failed` (each scenario file's checks, from its last line, plus each `node:test` test; TAP output is read too, and output it cannot count says `N files passed (check count unavailable)`). The built page in jsdom (`tests/page/page-*.test.mjs`, the files run in parallel), the inline player, and the page registry, events, slots and tabs from the sources (`tests/page/registry.test.mjs`) |
| scan | `python tools/check.py scan` | Hermes's install scanner on exactly what a commit ships says `safe` |
| acceptance | `[HERMRETRO_DEPS_ROOT=<folder>] python tools/check.py acceptance` | The real engine, compiler and emulator through the broker |
| clean install | `python tools/ci/clean_install_check.py` | A throwaway Hermes home installs the commit; tools register only in `hermretro` |
| update | `python tools/ci/clean_install_check.py --update-from [REF]` | A throwaway Hermes home installs a release (default: the newest `v*` tag on `origin/main`, what users have), uses it (studio profile, a library game, a New Game chat, a running broker), then `hermes plugins update`s it to the commit: no prompt, the agent side only in `hermretro`, the library read back, the studio profile's `SOUL.md` as the release shipped it replaced by the commit's, the old broker (held open until then, so it cannot idle out) replaced when its code changed and kept otherwise, each ignored leftover file judged on its own. Needs the tags (`git fetch --tags`) |

Run the fast checks before opening a pull request; CI runs the slow ones its changes select
(`tools/ci/changes.py`) on the exact head. Commit before `python tools/ci/clean_install_check.py`: the install checks
install the committed tree. `python tools/check.py acceptance` (part of `full`) needs the toolchain: with no folder named, the development one
(`~/.cache/hermretro-dev/deps/toolchain`, or under `$XDG_CACHE_HOME`; `tools/check/dev_toolchain.py`) when there is one,
otherwise the one the hermretro page installed (`<hermretro home>/.cache/toolchain`); without either the check is skipped and said as not
proven here (PR CI runs it on Linux when the change touches what it covers, the night on macOS too). The brokers and games live in a temporary folder. Workers create manifest-verified copies of the bundled
engine in the selected cache and choose the device CLI separately. Cleanup prunes obsolete worker copies only when
unused and preserves legacy engine and CLI pairs for rollback. The run writes `notes/evidence/broker-acceptance.json`.
To make the development toolchain, run `python tools/ci/prepare_toolchain.py` once: every checkout and worktree on the
machine uses it, and a restart keeps it. To use one somewhere else, name the same folder for both:
`HERMRETRO_DEPS_ROOT=<folder> python tools/ci/prepare_toolchain.py`, then
`HERMRETRO_DEPS_ROOT=<folder> python tools/check.py full` (a relative `<folder>` is resolved from where each command
runs, and handed on absolute). Outside GitHub Actions `prepare_toolchain.py` never writes the installed plugin's cache
(in GitHub Actions, with no folder named, it installs into the runner's hermretro home), and it refuses to run with
`GB_STUDIO_SETUP_ROOT` set. It
installs through a broker of its own, started in a new folder under `/tmp`; it keeps that broker's process and, at the
end, on a failure or on Ctrl-C, SIGTERM or SIGHUP, sends it SIGTERM (it closes its workers, an unfinished installer
included) and SIGKILL if it has not exited 30 s later. Only a run that succeeded and saw the broker exit removes that
folder; any other names it. So a broker already running is never reused, replaced or stopped. What it still reads from
the real Hermes home: Node discovery looks in the Hermes tools folder (`<Hermes home>/tools/node-*`, `node_discovery.find_node`),
and its broker is handed `HERMRETRO_HOME` (`spawn_broker`), which the install only reads (where games live).

A change that has to hold on another system (this machine is Linux and the change touches macOS, or the other way):
commit, then `python tools/dev remote <ssh host>` runs `tools/check.py unit` on that commit on the host, in a checkout
of its own (`~/.cache/hermretro-dev/checkout` there, with `checkout.lock` beside it), from the user's login shell, after
`tools/dev setup` there. Only the unit tests: they run in empty temporary homes, so the host's own hermretro is never
used.

Setup: `python tools/dev setup` (the Python lint and the npm tools for the page and engine checks; Node 22 or newer),
once per checkout and again whenever a lockfile under `tools/` changes (it installs only what changed). The checks
never install anything themselves.

## Rebuilding the GB Studio compiler

The same archive serves Linux and macOS on x64 and arm64. GBDK is installed separately.
To reproduce the archive on Linux with Node 22 or newer, use a fresh root outside the checkout
and allow several GB for the source build.

```sh
scratch=$(mktemp -d)
node engine/scripts/setup.mjs apply --yes --components build --root "$scratch/source" --build-from-source
python tools/engine/package_compiler.py "$scratch/source" "$scratch/gb-studio-4.3.2.tar.gz"
cmp "$scratch/gb-studio-4.3.2.tar.gz" engine/third-party/gb-studio/gb-studio-4.3.2.tar.gz
```

The standalone `--build-from-source` flag on plan and apply requests a rebuild even for a working owned CLI.
A preparation failure leaves that CLI in place. After promotion the previous copy is in quarantine.
Default setup reuses a working CLI. If the plugin archive fails verification, restore the plugin.

For an intentional update, review the source pins and patches, both Webpack output hashes,
the direct player profile and third-party notices. Check the extracted files if gzip versions differ.
Replace the archive, update its size and digest in `engine/scripts/dependency-catalog.mjs`, then run
`python tools/check.py finish`. Run the engine tests and acceptance with a fresh toolchain to exercise
the packaged CLI, catalog inputs, web export and ROM builds.

## The engine's tests

`tests/engine/` tests the engine's `src/` modules directly, one `<module>.test.mjs` per module (`entry.test.mjs` drives
the whole server in-process over an in-memory MCP connection), with Node's own runner:
`node --import ./tests/engine/register.mjs --test 'tests/engine/**/*.test.mjs'` (what `python tools/check.py engine` runs
after its bundle check, with the spec reporter and two minutes for each test), or one file in place of the pattern. `register.mjs` makes every package an engine module (or
a test) imports by name come from `tools/npm/`, the very ones the bundle holds, so `python tools/dev setup` is all
they need. A test that edits a project works on its own copy of an example (`copyStarter` in `support.mjs`, removed
after it) and compares files with `projectFiles`. A test that compares what a module returns with an expected copy does
it through `expected.mjs` and keeps the copies in a folder named after it (`world-script-graph/`,
`project-world-index-views/`); `HERMRETRO_WRITE_EXPECTED=1` before the command writes them anew, after a change the
output is meant to show and only then. `crafted-project.mjs` makes the project those tests read: the starter with
variables, reusable scripts, an actor prefab, scenes, actors and a trigger whose scripts use the events the script graph
reads, well formed and not, and a reviewed plugin event. The capture page's client runs in jsdom
(`native-client-browser.mjs`: jsdom comes from `tools/npm/` too, with stand-ins for what it leaves out) against
a capture service whose native helper is a stand-in (`native-capture-fixture.mjs`). A C game's build runs a stand-in
for GBDK's `lcc` (`lcc-stand-in.mjs`, through `c-game-fixture.mjs`): it records each call and does what the real one
would, steered by words in the sources; its picture tool runs a stand-in for `png2asset` (`png2asset-stand-in.mjs`),
steered by the output's name; the stand-in's link writes the map lines a source names, so a test overfills a bank
without real data. `c-game-real.test.mjs`, `c-art-real.test.mjs`, `c-memory-real.test.mjs` (banks, work RAM, link
failures and warnings, at their edges), `c-picture-real.test.mjs` (`graphics_to_c`'s `use`, banked, wide and tall,
from fixed-bank and banked code, and a sheet's frames in their OAM slots) and `c-symbols-real.test.mjs` (variables
read by name) use the real GBDK, `png2asset` and PyBoy of the toolchain `GB_STUDIO_TOOLCHAIN_ROOT` names and are
skipped, saying so, without one, as in the fast checks; so are `c-pieces-real.test.mjs`, `c-pieces-sprites-real.test.mjs`
(the sprites piece and a sheet's `load_<name>` and `show_<name>`), `c-pieces-clip-real.test.mjs` (`sprites_clip` after
a sheet's `show_<name>`), `c-pieces-map-real.test.mjs` (pictures by their `use`, and the scroll piece),
`c-pieces-data-real.test.mjs` and `c-sample-game-real.test.mjs`, which
build each piece of the `c-game-development` skill and its sample game from the skill's own files and play them
(`c-skill-support.mjs`; `pyboy-save-sessions.py` powers a ROM off and on to show a save survives, which the engine's
emulator cannot), while `tests/backend/hermes/test_c_game_skill.py` checks the skill's text against them without a toolchain;
the acceptance run's stage CG1 (`tests/acceptance/c_games.py`, in its `author` part) runs them with the suite's
toolchain and the engine's packages from `tools/npm` (without them its fix line is `python tools/dev setup`).
These tests are not engine files: adding one changes no manifest.

## Linting and formatting the Python

ruff is pinned to one version with the SHA-256 of every published file (`tools/py/requirements.txt`);
`python tools/py/setup.py` makes a venv of the Python running it in `.dev/py` (git-ignored) and installs it with
`pip --require-hashes --only-binary=:all:`, so nothing else can land and nothing is built. Run again, it returns
at once unless `requirements.txt` changed (then `lint` says so and names the command). Settings, in
`tools/py/ruff.toml`: lines up to 120 characters, Python 3.11 syntax, the rule groups E9 F B PLE UP SIM and RUF100
(with the few ignores it lists and why), quotes kept as written. The vendored player, `skills/`, `tools/npm/` and `.dev/`
are not linted; the engine's Python (`engine/scripts/emulator_worker.py`) is linted but never reformatted (`[format]
exclude`), so the engine keeps its own layout.

- `python tools/check.py lint` checks; `python tools/check.py fix` applies ruff's safe fixes, `ruff format`, the
  page lint's fixes and the engine's format (`tools/engine/lint.mjs --fix`), lists the files it changed, then lints again. `.dev/py/bin/ruff rule <CODE>` explains a rule.
- A deliberate exception is ruff's own `# noqa: <CODE>` on the line, followed by its reason after ` - ` or ` — `:
  `lock = open(path, "a+")  # noqa: SIM115 - a lock held until the process exits`. Prefer changing the code. A
  `noqa` that suppresses nothing, or names a rule not selected, fails the lint (`RUF100`). (The page's escape is
  `// hermretro: allow <rule> — <reason>`.)
- Updating ruff: change the version in `requirements.txt`, replace the hash lines with the digests listed at
  `https://pypi.org/pypi/ruff/<version>/json`, run the setup and `python tools/check.py fix`, and commit any
  reformatting as its own commit.
- Editors: the root `pyrightconfig.json` puts `tools/` and `tools/dev/` on pyright's (and Pylance's) import path,
  as the tools put them at run time, and leaves out the vendored and installed folders.

## CI tiers

Pull requests and merges are tested on Linux; macOS and the newest Hermes are tested each night and on a release's
commit, and the unit and engine tests on Apple Silicon after each merge. macOS runners are few (five jobs at once
for the whole account), and waiting for one was most of a run's time.

- **Every pull request into `dev`, and every push to `dev`** (`.github/workflows/ci.yml`), on Linux, each in a job of its own
  (checks that share a runner share its four cores, and the unit tests took three times as long beside the page
  tests): the unit and engine tests on Python 3.14 and again on Python 3.11, the bundle, lint and page checks, the
  install scan (apart, so no test of the change can reach the scanner), and with the oldest supported Hermes
  `plugins validate`, the clean install and the update from the newest release.
  A pull request also updates from its `dev` base (`HEAD^1`). Job `gate` decides whether the
  run needs the real engine (for a fork, job `finish` decides: below). A change that breaks only on macOS shows it after the merge (below): for a
  change to `backend/system/`, `backend/setup/`, or to processes, locks, sockets or paths anywhere in the backend,
  run `python tools/dev remote <ssh host>` on a Mac first.
- **A pull request into `main`** has no checks: `ci.yml` runs for pull requests into `dev` alone. `retarget.yml`
  moves one opened into `main` (GitHub's choice for a fork) to `dev` and comments with the commands that bring the
  branch up to date and push, which starts the checks: the move itself starts none (a base
  change made with a workflow's own token starts no run), so they wait for the contributor's next push. It runs with a token that can write to pull requests, and
  so never checks out or runs the pull request's code. Dependabot's pull requests (by its login) are left where they are.
- **A pull request from a fork** is tested as a maintainer would finish it. A contributor changes source files
  only, so job `finish` (forks only) runs `python tools/check.py finish` (the automatic fixes and formats, both
  bundles, the engine's manifest) and hands what that changed to every other job as a patch.
  `.github/actions/finished` applies it and puts it in the checkout's commit, which keeps its parents; it refuses a
  patch that touches anything but the generated files and the files the pull request itself changes, so the
  checks a job runs are the checkout's. A change that works is green with or without its generated files
  committed, and `finish`, not `gate`, says whether a fork needs the real engine (a generated file it rebuilt can
  be what does). A maintainer runs the same command on the branch and commits the result before the merge. This
  repository's own branches, and `dev`, are tested as committed: there a stale generated file still fails. A
  fork's patch comes from the change's own tools, so a fork's green run is the contributor's to read and never
  proof for the maintainer; `dev`'s run after the merge is. The patch is kept 30 days, as long as a failed job can
  be run again.
- **Integration** (`integration.yml`): toolchain install (cached), the engine's pinned packages (`tools/npm`,
  for the engine test CG1 runs) and acceptance on Linux, for pull requests that
  touch the backend, engine, player or toolchain (`ENGINE` in `tools/ci/changes.py`), though not for one that
  changes only `plugin.yaml`'s `version:` line, and for every push to `dev`, whatever it changed. `ci.yml` runs
  the suite's three parts (`PARTS` in `tests/acceptance/broker_acceptance.py`: `author`, `repeat`, `play`) as three
  jobs side by side, each from its own broker and its own two games; the night runs the suite whole on each
  system, as `python tools/check.py acceptance` does (`--part <name>` runs one part). The toolchain cache is keyed by what installs it, then by
  the engine's contract: a changed engine alone starts from the newest toolchain the same installer made and the
  install brings it up to date, while a new pin or setup change installs afresh. Each run's summary page, and the
  step's log, lists the suite's longest stretches (`tools/ci/acceptance_times.py`: the evidence records for each
  check the seconds since the one before it, so work two checks share lands on the first).
- **Changed tests under load** (`tools/ci/flake_gate.py`, a step of the Python 3.14 unit job, pull requests only):
  each test file the pull request adds or edits (a unit module, an engine test, a page test) runs up to 20 rounds
  beside two busy processes per core. No file starts after two minutes or after a failure, and a file still
  running two minutes after it started is stopped, with its process group, and fails. A test that passes by
  timing fails a round here, in the pull request that wrote it. `python tools/ci/flake_gate.py $(git merge-base origin/dev HEAD) HEAD` runs it locally (it keeps every
  core busy while it runs).
- **A new push cancels the old run**, on a pull request and on `dev`: after two merges close together the older
  commit shows a cancelled run and the newer one's run covers both (which is why a push always has the real-engine
  run). After a
  flaky failure, `gh run rerun <run> --failed` runs the failed jobs again, never the whole run.
- **macOS after each merge** (`macos.yml`): the unit and engine tests on Apple Silicon for `dev`'s newest commit,
  minutes after the merge instead of that night. Nothing waits on it: it is not a required check, a newer push
  cancels it, so the pushes hold one macOS runner at a time. A failed run opens the issue "macOS failed on dev"
  (labelled `ci`), or comments on the open one, each with its own run's commands and the commits since the last run
  that passed; the next run that passes closes it. A run GitHub left incomplete (it cancelled the job, most often
  because no macOS runner came) reports there too, with the command that runs it again. A `dev` run started again
  is in a group of its own: it cancels nothing and can hold a second runner beside the newest push's. A run reports
  only while its commit is still `dev`'s newest. Handle it as a failed night (below). Intel macOS, the real engine
  and the newest Hermes stay the night's. A pull request that changes `macos.yml` or `.github/actions/unit/` runs
  the tests too (the check named macOS, not a required one) and reports nothing; its runs share one group, so the
  newest started cancels the others.
- **Caches** (`caches.yml`): GitHub keeps 10 GB for the repository and evicts the least recently used past it,
  which can be the toolchain a run needs. Every push to `dev` deletes the toolchain caches newer ones replaced
  (the newest two of each system stay) and closed pull requests' caches (`tools/ci/caches.py prune`; `--dry-run`
  lists them).
- **Nightly** (`nightly.yml`), the full run: the newest Hermes (validate, scan, clean install, update) on Linux and
  macOS, integration on Linux, Apple Silicon and Intel macOS, the unit, bundle, engine, lint and page checks on
  Linux, the unit and engine tests on Apple Silicon and Intel macOS (two Intel machines share the unit tests, `--unit-part 1/2` and `2/2`,
  and the engine tests run beside the first: one Intel machine took ten minutes), and a live npm advisory audit of `dev`'s engine
  runtime, engine build tools and repository tools plus `main`'s released engine runtime. The advisory job runs for a
  `workflow_dispatch` on `dev` with `nightly=true`: the schedule normally sets that input, and a maintainer can set it
  in a manual `dev` dispatch. Pull requests and manual runs on another ref use its local policy fixtures without
  querying the registry. About 40 minutes, most of it the Intel Mac's suite. GitHub runs the
  schedule from `main`'s copy of the workflow, so the schedule only dispatches the night on `dev` (`nightly=true`),
  which then runs `dev`'s copy on `dev`'s code: a check added on `dev` runs that night. The
  Sunday night (`cold=true`) checks all three toolchains without the cache, while other nights can reuse it. An Intel
  Mac's suite gets 45 minutes, the others 30 (`ACCEPTANCE_MINUTES` in `tools/check/acceptance.py`). A pull request that changes
  `nightly.yml`, `integration.yml` or `.github/actions/hermes/` runs this workflow too (the check named Nightly, not
  a required one), without the macOS unit tests: the one test of those workflows before they land.
- **A release** (`tools/release.py`) needs two green runs on its commit: CI's push run, and the full run, which it
  starts by hand on that commit when there is none (`gh workflow run nightly.yml --ref dev`) and waits for. So no
  release ships untested on macOS. To test a published release separately, dispatch `nightly.yml` on its version tag
  once that tag contains this workflow. A run started by hand tests the dispatched SHA and upgrades it from the
  preceding published stable release, not from itself or from a moving `dev`. Read back the run ID and verify
  `headSha` against the tag.

The single required check is **All checks pass**. Its summary page lists each job's result and whether job `gate`
(for a fork, job `finish`) said the change needs the real engine.

### When the night fails

A night that passes needs nothing: no open issue "Nightly failed" means the last night passed. A failed night opens
that issue (or comments on the open one) with the run and the merges since the last full run that passed on `dev`;
the next night that passes closes it. A night GitHub left incomplete (it cancelled a job, most often because no
macOS runner came) reports there too, with the jobs and the command that finishes it; a night cancelled as a whole
(a newer one replaced it) says nothing either way. The one night no issue tells of is one whose report itself
failed (it could not read the run's jobs, or write the issue): its run shows failed, and the report job's log ends
with the `FIX:` line that reruns it.

1. Read it: `gh run view <run> --log-failed`; each failure ends with a `FIX:` line.
2. A flake (a timing test, a runner that went away) or an incomplete night: `gh run rerun <run> --failed`. It runs
   the jobs that failed or were cancelled and those that need them, the report among them, which closes the issue
   if they pass. The
   same test failing so twice in a week is a bug in the test: fix it.
3. A real break of hermretro's own is one of the listed merges. The night also tests Hermes `main` and downloads
   the toolchain, so the job that failed first can point there instead, with no merge to blame: the same commit
   then fails where it passed the night before. Either way, fix it in a pull request into `dev`; a pull request
   does not run macOS unless it changes those workflows, so check the fix there first: `python tools/dev remote <ssh host>` for the unit tests, or the full run on the
   fix's branch (`gh workflow run nightly.yml --ref <branch>`).

## The Hermes names check

`tools/ci/hermes_api_check.py` checks that a Hermes still has every name in `backend/hermes/api.py` `USED`, and one
whole group of each entry in `USED_ONE_OF` (a name Hermes moved: its old home and its new one). CI runs
it with Hermes's own Python (`$HERMES_RUNTIME_PY`, built from a hermes-agent checkout by `tools/ci/hermes_runtime.py`
in `.github/actions/hermes`): on every pull request into `dev` at `HERMES_REF` (`ci.yml`, the oldest supported Hermes) and
nightly on Hermes `main`. Locally it needs the Python of your Hermes install, which has Hermes's dependencies:

```sh
hermes --run-module site | grep site-packages   # the .../venv/lib/python3.X/site-packages line: <venv>/bin/python
<venv>/bin/python -c 'import hermes_cli.config'  # no output: this Python imports Hermes
<venv>/bin/python tools/ci/hermes_api_check.py
```

Another Python fails first with each module's import error and a `FIX:` saying to use this Python, never with a
rename `FIX:`.

The unit tests have no Hermes, so they skip `tests/backend/setup/test_disabled_toolsets.py` `WhatHermesLeaves` (the tools
Hermes leaves the studio profile, read from Hermes's own toolsets). Hermes's own Python (above) imports them and runs
it: the scan job at `HERMES_REF`, the nightly on Hermes `main`. Another Python skips it. It gives Hermes an empty
home of its own. `tests/backend/hermes/test_image_api.py` runs the same way, beside it: Hermes's own image providers,
readiness, models and writers on a throwaway profile (`backend/hermes/api_images.py`). The unit row says how many tests a run skipped (`Ran 1969 tests in
41.400s (4 processes), 3 skipped`).

CI and nightly also run `tools/ci/build_session_check.py` with that Python. The check starts
Hermes in a throwaway home, creates untitled Build sessions on the gateway Desktop dials, and checks that the
sessions are distinct, empty, and on the requested model/provider. One pick is created twice with identical
parameters, so a gateway that reuses an untitled session for the same route fails on its runtime or stored ID. It
needs no API key and submits no prompts.

## The clean install and update checks

`tools/ci/clean_install_check.py` installs the committed checkout into a throwaway Hermes home (the `hermretro`
profile and the default one; the install scanner must not ask) and checks the tools register only in `hermretro`.
Hermes installs its own default plugins (its live catalog's) in a new home and a new profile, detached, and rewrites
each home's `config.yaml` while it does: both checks wait for that to end before a plugin command
(`settle_default_plugins` in `update_inside.py`, through Hermes's `install_and_record`), since one beside it is refused
or loses what it enabled.
With `--update-from [REF]` it runs the update check (`tools/ci/update_check.py`, and `update_inside.py` for its half that runs in Hermes's own Python): it installs REF (default: the newest
stable `v*` tag on `origin/main`, else local `main`; v0.0.8 or newer, the first with `backend/`) from a local bare copy of the repository, uses it as the page
does (studio profile, a library game, a New Game chat, a running broker), moves the copy's `main` to HEAD and runs
`hermes plugins update hermretro`: no prompt, the folder at HEAD, no leftover files that are not bytecode, the agent
side only in `hermretro`, `hermes plugins validate` still matching `plugin.yaml`, the library read back, the old
broker replaced when its code changed, and a gateway of a published release that keeps running (Hermes not restarted)
keeping the broker the new version started. Both need `hermes` on PATH (or `--hermes-python <a Python that imports
hermes_cli>`) and no model; the update check also needs the history and tags (`git fetch --tags`) and a
REF that HEAD contains. Run it locally after moving, renaming or deleting files a running process loads:

```sh
python tools/ci/clean_install_check.py --update-from          # from the newest release
python tools/ci/clean_install_check.py --update-from v0.0.N   # from that tag
```

The throwaway folder goes in `HERMRETRO_CLEAN_INSTALL_TMP`, else `TMPDIR`, else `/tmp`, and is removed afterwards. It
must be outside the real Hermes home and short enough for the broker's socket path (27 bytes at most:
`$XDG_RUNTIME_DIR` or `/tmp`); a `TMPDIR` that is not is passed over for `/tmp`, such a `HERMRETRO_CLEAN_INSTALL_TMP`
is refused.

## The benchmark

`python tools/dev bench run` measures what making a game costs. Every prompt in `tools/dev/bench_games/` (one game
each, naming no kind) goes at the same time to its own one-shot chat in the `hermretro` profile (`hermes -p hermretro
chat --query-file <prompt> --oneshot -Q --reasoning high`), on the checkout that profile loads (`python tools/dev
live`). Each prompt goes as written, and each chat makes its game in the kind the Labs switch Custom games names, as
any studio chat with no game of its own does: its first turn keeps that kind for it, both kinds receive their creation and authoring rules, and the
broker refuses it the other kind (`make_chat_context`, `backend/library/hooks.py`). `run` asks the gateway's `status`
for the switch as it starts and `run.json` records that `kind`; to measure the other kind, turn the switch over first.
Each chat starts in the profile's own working folder (its `terminal.cwd`), as a studio chat does: started in a
checkout, Hermes would read the checkout's contributor guide and git state into its system prompt. When that is not
set, not a folder or in a checkout of hermretro (any worktree of it), the chats start in `<profile home>/workspace` and `run` says why.
It spends real model calls, so run it on purpose and in the background: it waits for every chat, keeps each one's
output and `run.json` (process, start, exit, session, profile home, checkout, commit, working folder and kind) in `notes/bench/<time>/`, then prints
the report (if that fails, the run stays there for `report`). `run bolt tide` runs only the games whose names contain
those words. The chats and the report use the same Hermes root: `HERMES_HOME`'s, by Hermes's own rule.

`run` runs this checkout: it refuses when the studio profile loads another (`python tools/dev live` first) or when
`HERMES_TUI_GATEWAY_URL` would send the chats to another gateway. The running gateway serves the chats with the
plugin code it loaded, not what is on disk, so `run` then asks hermretro's `status` there (with Node, `sync: false`
so it writes nothing) where its code came from (`plugin.root`) and whether it changed since (`restart_needed`, what
the page's update banner shows). When the gateway runs other code it reloads every profile that loads hermretro, as
`python tools/dev reload` does, and asks again; it starts no game when no gateway answers, the reload fails or the
code is still old (restart Hermes then). It also starts none while the running broker is another checkout's and
holds game workers (`python tools/debug/broker_stats.py` lists them): one copy of hermretro runs games at a time, so
every game tool of the run would answer `UNAVAILABLE`. It reads the broker of the shell's own run folder: it is
meant for a shell and a gateway that share one, and judges the wrong broker when `HERMRETRO_RUNTIME_DIR` moves the
gateway's elsewhere.

`python tools/dev bench report` prints the newest run's report again; `--run <folder>` reports another run,
`--sessions <id> ...` any sessions. It reads a copy of the profile's `state.db` and its `-wal`, taken while neither
changed (SQLite writes a `-shm`, and makes a `-wal`, beside a WAL database it opens even read-only, so nothing in the
profile is opened), and `logs/errors.log*`, and gives
each game (`tools/dev/bench_sessions.py` finds its sessions by Hermes's own rules: a session under another by
`parent_session_id` is a delegation when its `_delegate_from` names that parent, a continuation when that parent ended
in `compression` and it is no tool's and names no fork from it; the chat is its chain of continuations, from the first
to the last, and a subagent is a delegation and every continuation or delegation under it; a branch or reset is
neither): wall time from the chain's start to its last end, estimated cost and model calls (auxiliary ones such as compaction summaries included, and
counted apart), tool calls (counted from the stored results: the session's own count leaves out what a compaction
removed), `chromatic_emulator_step` calls, builds and failed builds (`success: false` from the compiler counts),
compactions, the subagents it delegated to and their cost (their cost and model calls are in the game's, their
tool calls in its counts), the identical tool calls Hermes dropped (`Removed duplicate tool call`, one log line each; `unknown` when
the retained logs begin after the session started, as its first lines may have rotated out), terminal
commands and file reads into GB Studio's or the engine's source (apart), checkpoint restores, the skill pages and
tool schemas returned (a refused or unchanged page, or an unknown or repeated name, returns none), the mean and peak context per
model call, what the game could do at the end (the last build, the last `chromatic_playtest` run's checks, whether
its final ROM was checked, whether it was presented), the game's kind (`gbdk` or `gbstudio`, by the project file
its last successful `chromatic_project_create` or `chromatic_project_create_blank` answered; `none` when it made
none), whether the chat ended with a final answer, and the tool errors
by code. The final ROM was checked when the playtests on the last good build's ROM (its SHA-256), each check by its latest
result there (a run may replay only some), have none that failed or erred and its finish check `F1` (in any case) passed. Then where it went (`tools/dev/bench_usage.py`), an
estimate: from each model call's usage in the profile's `logs/agent.log*` (`API call #n: ... in= out= cache= write=`),
the sources that cost most, each with the calls made to it, the tokens it put into the context and its share of the
main chat's cost. A call's growth in context is split across what entered since the call before by size (an attached
image as 1,200 characters; when the input shrank, what entered takes its size at 3.5 characters a token), each message stands at its place in every later call's prompt until a compaction starts
a new context (a kept copy known by its identity), and its tokens are charged by the band they fall in: the call's cached read, its cache write, the rest
uncached, weighed by Anthropic's prices with the 1-hour cache (read 1, write 40, uncached 20, output 100). It is
`unknown`, with why, when the logs do not hold every call of the session from its first, when a call logged no usage
(`in=?`), or when Hermes continued the chat in another session. When a call's input shrank (Hermes leaves old
frames out of the request), what was left out comes off the oldest images first, and only a rest nothing explains
off every source alike. Every compaction stores copies of the messages before it (the same
`message_uid`, `compacted` 1, a tool result's copy often Hermes's `[tool] ...` summary of it) and a prune leaves such a
stub where the full message was (the full one moves to a later row), so the report takes each message once, as its
full copy: a tool result's first copy that does not start with `[`, a call's longest arguments. A tool result counts
once per call (`tool_call_uid`, else `tool_call_id`), anything else once per `message_uid` (Bolt's 3,107 rows are
1,425 messages). A chat stopped before it printed its session id is found by its prompt: the one session with it that started
while that chat ran, else none; a session the stopped chat left open ends when the chat exited. Its tests use a
fixture database (`tests/tools/dev/test_bench.py`) and, for `run`, a stand-in gateway and `hermes`
(`tests/tools/dev/test_bench_run.py`): no test reloads or reaches the real gateway.

`python tools/dev bench compare` sets a run (`--run <folder>`, default the newest) beside an earlier one
(`--against <folder>`, default the newest finished run that started before it in the same folder, by `run.json`'s
start, and made exactly its games), each named with the kind its games were asked in (`C` or `GB Studio`; a run
from before `run.json` recorded `kind` is `GB Studio`): for each game both made, every measure of the report in each run and its
change, both sessions and the error codes whose count changed, then the games that got clearly worse. With no such
run it says so; name one with `--against`. A named run of other games is compared too, with `workload differs`: the
games of a run share the machine and the subscription, so another set changes every chat's time and errors. It exits
1 when a game got clearly worse: when it no longer ended normally or, when both chats ended normally, when it lost
what it could do at the end (presented, the last build ok, the final ROM checked: `CAPABILITIES`) or
a measure rose by at least its floor and by more than its share of the earlier value:

| Measure | Floor | Share |
|---|---|---|
| wall time | 5 minutes | 25% |
| estimated cost (in whole cents) | $2 | 25% |
| model calls | 20 | 25% |
| tool calls | 40 | 25% |
| failed builds, compactions | 2 | 50% |
| duplicate drops (when known in both) | 5 | 50% |
| source commands, source file reads, tool errors | 3 | 50% |

Step calls, builds, checkpoint restores, subagents, skill pages, schemas described and the mean and peak context move with how a game was
made more than with how well, so they are shown, not judged. The thresholds are `MEASURES` in `tools/dev/bench_compare.py`; the floors leave room for one chat running
differently from the next, so a game called worse is a session to read, not proof. A game either run cannot speak for
is `not judged`, and with no game worse the exit is 2: the run was made in another profile home than the one read
(`run.json`'s `home`, else its profile's name), its chat had not exited when the run was last recorded (the run is
still going, or was stopped), its session is not in the profile's `state.db`, or the two runs made it as games of
different kinds (one in C, the other in GB Studio: two ways of making it, not the model's difference; each game's
table shows its kind in both, `C`, `GB Studio` or `none`). It reads what `report` reads, the
same way. Its tests use fixture runs and a fixture database (`tests/tools/dev/test_bench_compare.py`).

Run Bolt and Starling on each release candidate: `python tools/dev bench run bolt starling` (in the background) on
the candidate, then `python tools/dev bench compare --against <folder>`, naming the last release's Bolt and Starling
run (without `--against`, the newest earlier run of exactly those two), and read the session of any game it calls
clearly worse, and of any it could not judge, before releasing. While `bench run` goes, no studio chat generates a
picture: a picture's cost would differ from one run to the next. Each run holds a lock on
`<hermretro home>/bench-run.lock` (`paths.bench_lock`), in the home the gateway's `status` names, which
`backend/hermes/image_generation.py` finds held.

## Where tests live

Tests mirror the code: `tests/backend/<feature>/test_*.py` for each backend feature, `tests/page/` for the page
(`page-*.test.mjs`, the shared `harness.mjs` and the browser preview), `tests/engine/` for the engine (its modules
with `node --test`, and in Python what it ships: its scripts, served files and tool contracts), `tests/tools/` for
`tools/` (one folder per tool folder: `check/`, `ci/`, `dev/`, `engine/`, `py/`), `tests/repo/` for repository-wide checks
(names in lock step, the version, the folder map and file sizes, only listed documents, no personal paths) and
`tests/acceptance/` for the real-engine run. Each folder is a package, so discovery runs from the root:
`python -m unittest discover -s tests -t .`; one file: `python -m unittest tests/backend/broker/test_leases.py`;
one feature's tests: `python -m unittest discover -s tests/backend/<feature> -t .`. These run with your own home
folder; only `python tools/check.py unit` gives the suite an empty one (and fails on anything written there), so
run that before committing.

The real-engine run starts in `tests/acceptance/broker_acceptance.py`. Under `tests/acceptance/`,
`projects.py` covers builds and emulation, `replay.py` replaying a recorded attempt onto a rebuild, `art.py` art
import, sprite palettes and previews, `debugging.py` source-mode live state, `audio.py` music and sound import,
`music_compose` and a song the sound hardware plays, `ownership.py` leases and the Desktop view, `recovery.py`
worker and broker restarts and watched project folders that are replaced, and `update.py` the broker's replacement
after an update (and that a broker from before it gets nothing dispatched); these stages use the same two
games, in the `play` part. A stage belongs to one of the three parts (`author`, `repeat`, `play`). Run alone, a
part has only what `start` makes, so each must pass from there; the whole run carries the games on from one part
to the next (`author` rebuilds both), so each must pass after the parts before it too. A new stage goes where its
state is, and into `play` when it uses what `play`'s stages leave in game B. `authoring.py` covers the engine's authoring rules
(project-unique symbols, scene transactions, script event ids and typed arguments) on a third game of its own, and
`events.py` the event catalog (against the toolchain's GB Studio), `event_describe`, the game-development skill's cookbook
recipes and `rom_build`'s authoring warnings on a fourth, with `unknown_events.py` (events GB Studio does not have,
refused on write and failing a build). `golden_path.py` makes one game of its own from a blank project to a presented
build with its report, in the order of the studio's workflow, as a studio chat with no model (`studio.py`: the
plugin registered into a plugin ctx as Hermes does, in an isolated home with Hermes's scratch folder in the run; each
call through the `pre_tool_call` directives, the registered schema, Hermes's result contract and the
`post_tool_call` outcome):
create, art, audio, scenes from an operations file, build, a recorded run played as one `inputs` list, the test plan's
checks bound to it and replayed with `chromatic_playtest`, a rebuild that names their stale results and the run is
replayed onto, the sound hardware, the game card, the pipeline gate holding `chromatic_present_game` and
`chromatic_build_report` until the checks pass on the rebuild (and `unfinished` passing it), and
`chromatic_build_report` naming the replay as its `finishRun`. A tool or gate that joins the pipeline joins it there, as a named step of its
own (one `@step` function and its `GP` check) or in the step that uses it. A call that never reaches its tool (a
broker denial, an adapter error, a block, an approval request, arguments the schema refuses) fails its step's check
with the tool, code and error, and stops the steps after it. `benchmark_run.py` (in `author`) makes a benchmark
run's game in C with no model, in a home and a broker of its own (the suite's broker reads the user's hermretro
home): the run's chat creates it in the run's folder, the broker selects it for that chat by its `gbdk.json` and
builds it, a new broker selects it again, and the run's result names its ROM and kind `gbdk`, so the page plays it
and keeps it as a C game.

Shared helpers are `tests/support.py`, imported as `from tests.support import ...`; a test reaches another test's
helpers as `from tests.backend.<feature>.<module> import ...`. The unit tests run as `python -m unittest` from the
repository root, which puts the root on `sys.path`: a test module does not add it again and has no `unittest.main()`
block. The acceptance suite is started as a script by its file name (`tests/acceptance/broker_acceptance.py`), so
that script adds the root itself and reads its own arguments. Never put `tests/` itself on `sys.path`:
`tests/backend` would then shadow the real `backend` package, and two test modules run together
(`python -B -m unittest tests.backend.setup.test_remove_tools tests.backend.library.test_games`) fail with an
ImportError that neither shows alone (`tests/repo/test_test_imports.py` refuses it).
A test that needs a library game calls `make_library_game(home, name="Game") -> (game id, project root)` from
`tests/support.py` (`home` is what `isolated_home(self)` returns): a real project, registered as the gateway does,
ready to present. `web=False`, `card=False` or `built=False` (`make_project`'s switches, all on by default) leave out
the playable copy, the game card or the native ROM; the id comes back either way. `add_images(root, count,
folder="sprites")` puts real PNGs where the `assets` RPC lists them (`tests/backend/assets/test_asset_list_limit.py`).
A test that needs a running broker patches in a `FakeBrokerClient(answer)` from there (it records `asked` and `calls`).

`python tools/check.py page` runs every `tests/page/**/*test*.mjs` with `node --test`. A scenario over the built
page is a `page-<name>.test.mjs` on `harness.mjs`, with exactly one `runScenario(...)` call: it ends the process when
its body finishes (the page's polling would keep it alive), so a second call in the same file never reports, and
nothing says so; put another scenario in its own file. Run one with `node tests/page/<file>`; a harness scenario also accepts a node_modules folder as its last argument. Check the page's text with its
`shows(expected, message)` and
`hides(...)` (a string or a RegExp), which fail with about 300 characters around the closest match instead of the
whole page. `tab(name)` clicks the studio nav; `pageTab(label)` clicks a page's own tab bar (`.cs-tabs`, drawn by
`app/page-view.js` for a page with `tabs`), so a nav entry and a tab with the same label cannot be mixed up.
`currentTab()` names the studio nav's open page; `currentPageTab()` the selected tab of the mounted page's own tab
bar (null when it has none; [A tab](../../hermretro-dev-page/references/adding.md#a-tab) includes a runnable example). A Build
page scenario starts with `buildScenario({ selected })` (setup finished, the Build page open, `selected` as
`storage.buildSelected`), then sets its own `scenario.games`. A unit
test of one page module goes in `tests/page/<page>-<module>.test.mjs` with `node:test`, imports
the module with `import()` after `registerAliases()` from `./aliases.mjs` (the page's `#app/`… aliases, React and
the SDK stand-in; it uses `module.registerHooks`, or `register('./aliases.mjs', import.meta.url)` on a Node without
it), like `tests/page/build-player.test.mjs`.

**Test a plain page helper** (a page test of a pure function, e.g. in `page/shared/`): add
`tests/page/<name>.test.mjs` (`node:test`), call `registerAliases()` from `./aliases.mjs`, then
`await import('#shared/...')`, as `tests/page/time.test.mjs` does; `check.py page` runs every
`tests/page/**/*test*.mjs`, so the name must contain `test`.
The SDK stand-in's react-query (`tests/page/sdk-stub.mjs`, listed in its header): `useQuery` (answers
`scenario[queryKey[1]]`, or, when that is a function, what it returns for the whole `queryKey`: a per-game query
such as `[ID, 'captures', gameId]` then answers each game differently) and `useQueryClient()` with `invalidateQueries` (a no-op), `setQueryData` and `getQueryData`
(one cache, `scenario.queryData`); add what else a page starts to use.
For a query scheduling test, pass `{ liveQueries: ['player'] }` as the second argument to `runScenario`. The
named queries use the pinned `@tanstack/query-core` cache and observers alongside the usual fixture answers.

## Adding a test

Put it beside the tests of the code it covers, in the same folder. When the file you would add to is already over
the size limit (`tools/layout.toml` `[exceptions]` lists those, each with its reason, and they may not grow), make
a new file beside it named for what it tests (`test_<topic>.py`, `page-<page>-<topic>.test.mjs`).

**Proving a regression test.** Run it against the old code and see it fail, then against the fix: `git stash` the
fix (or check out the old file), run `PYTHONPYCACHEPREFIX=$(mktemp -d) python -B -m unittest
tests/<area>/<feature>/test_<name>.py`, restore, run again. An edit of the same size in the same second as a cached
`.pyc` makes Python reuse the old bytecode, so the "before" run would test the fixed code; `-B` alone does not stop
that (it only stops writing `.pyc` files), the fresh, empty `PYTHONPYCACHEPREFIX` does (or delete the
`__pycache__` folders first). `python tools/check.py unit` already gives its run a fresh, empty one.

## Moving or splitting tests

A move or split must not lose a test. From the repository root, list every Python test id before and after, then
compare the two lists (their counts too: `s.countTestCases()` on the same `discover(...)`):

```sh
python -c "import unittest; ids=lambda s: [i for t in s for i in (ids(t) if isinstance(t, unittest.BaseTestSuite) else [t.id()])]; print(*sorted(ids(unittest.defaultTestLoader.discover('tests', top_level_dir='.'))), sep='\n')" > notes/ids-before.txt
# move or split, then the same command > notes/ids-after.txt
diff notes/ids-before.txt notes/ids-after.txt   # only the moved module paths may differ
```

The total alone:
`python -c "import unittest; s=unittest.defaultTestLoader.discover('tests', top_level_dir='.'); print(s.countTestCases())"`.
For a page scenario, compare its check names instead ("Splitting a page scenario", below).

## Splitting a page scenario

A `page-<name>.test.mjs` near the size limit splits by section, without losing a check:

1. Move the shared starting state (the scenario values, the registered page, the first render, helpers more than one
   file uses) into `tests/page/<topic>-fixture.mjs`, exporting a function that returns it. Do not put `test` in its
   name: `check.py page` runs every `tests/page/**/*test*.mjs`, and the fixture is not a test.
2. Each new `page-<topic>-<section>.test.mjs` starts from that fixture, then does the navigation that reaches its
   section itself (each file runs in its own process, so nothing carries over from the file it came from).
3. Prove no check was lost: a passing scenario prints `{ passed, checks, names }` (JSON), then one summary line
   (`<file>: N passed, M failed`, last so the tail of a long run shows it). Before the split, save the names:
   `node tests/page/page-<name>.test.mjs | sed '$d' > notes/before.json` (`sed '$d'` drops the summary line); after
   it, run each new file the same way and compare the sorted `names` of `notes/before.json` with the sorted union of the new files' `names`: the two
   lists must be equal (a check renamed on purpose is listed in the pull request).

Docs and READMEs name test files by path (`tests/...`); `tests/repo/test_doc_pointers.py` fails on one that does not
exist, so a moved or split test updates the docs that name
it.

## Rules for tests

- Compare DOM node or window identity and presence as booleans with a short message, for example
  `assert.ok(frame() === original, 'playback keeps the open iframe')`. Assert on primitive properties for content
  checks. The page linter checks page and engine tests for DOM comparisons that could make Node format the
  entire jsdom and React object graph on failure.

- Never the real Hermes home. In `setUp`, `isolated_home(self)` from `tests/support.py` points both
  `HERMRETRO_HOME` (games, library, broker) and Hermes's plugin data folder (`backend.hermes.host.data_dir()`:
  history snapshots, asset versions, frames; `HERMRETRO_HOME` does not move it) at one new temp folder, undone
  by the test's cleanups; use it rather than patching `_data_dir` by hand. `throwaway_profile` moves only the
  plugin data folder, `throwaway_deps` the downloads; `HERMRETRO_*_DIR` move single folders. `check.py unit` gives
  the run an empty `HOME` with `HERMES_HOME` inside it, so a write to either lands there and fails the check; it
  then reruns each test module alone in a fresh empty home and names the ones that write there. A test that calls a
  real emitter (a tool or RPC that calls `emit(...)`, such as `chromatic_build_report` or `chromatic_present_game`)
  reaches every feature's `listeners.py`, including ones added later: give it `isolated_home(self)` even when
  today's listeners write nothing. A clean-install or Hermes-CLI test must use a folder outside
  `~/.hermes` (Hermes treats a home inside its real root as the real root).
- Clean up every temp file and folder: `tempfile.TemporaryDirectory()` with its cleanup, or
  `self.addCleanup(shutil.rmtree, folder, ignore_errors=True)` right after `tempfile.mkdtemp()`. `check.py unit` gives
  the run an empty `TMPDIR`, fails on anything left in it, and names the leaking module.
- Never the hardware tools (`flash`, `play`, `setup`, capture); `device` with `command: "status"` is the only
  hardware call allowed, and only in acceptance.
- Unix sockets: keep `TMPDIR` short (`$XDG_RUNTIME_DIR` on Linux, `/tmp` on macOS); macOS caps socket paths at
  104 bytes. `check.py` does this for you.
- macOS temp folders live under `/var`, a link to `/private/var`: `.resolve()` a temp base before comparing paths.
- Names that must change together are checked by `tests/repo/test_lockstep.py`; the version by `tests/repo/test_version.py`.
  After adding or renaming a tool or an RPC, run just that check with `python -m unittest tests.repo.test_lockstep`
  (its opening comment lists every place to edit). For an RPC, `python tools/bundle/rpc_names.py` rewrites only
  `page/app/rpc-names.js` and `page/app/tool-words.js` from backend RPCs and tool declarations (and only when it changes; `--check`
  writes nothing and exits 1 when it is stale); `node tools/bundle/bundle.mjs` runs it too, before rebuilding the
  page. Commit the generated file with the backend change.
- `tests/engine/test_tool_shapes.py` checks that fields of one name and meaning in the pinned engine tools have one
  shape (types, enums, number, length and item ranges, patterns, object and required keys) across them. After pinning
  a changed tool contract, a mismatch it names is fixed in the engine or its path is listed in
  `tests/engine/tool_shape_differences.py` with why it differs (`OWN`, `GROUPS`, `NARROWER` or `WIDER`); an entry no
  longer needed, or a schema form it does not compare, fails it.

## Looking at the page

`node tests/page/preview/build.mjs <out> [<Hermes checkout>/apps/desktop]` builds a browser preview with a stand-in
SDK, drawn with Hermes Desktop's own stylesheet. It needs that Desktop folder with its npm dependencies installed and
its `dist/assets` built (default: `~/.hermes/hermes-agent/apps/desktop`); open `<out>/index.html?s=<scenario>&mode=dark&p=<page>`. Scenario links are
listed on the page. Screenshot with Playwright and a short `TMPDIR`.
