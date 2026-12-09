# Contributing to hermretro

Thanks for helping. hermretro is a Hermes Agent plugin for making Game Boy and Game Boy Color games for the
ModRetro Chromatic. Whatever reaches `main` is installed by users exactly as it is, so changes go through a pull
request into `dev` and CI.

## Getting set up

1. Linux or macOS (Apple Silicon or Intel), Python 3.11 or newer, Node.js 22 or newer, Git.
2. Fork the repository, clone your fork and branch from `dev`: `feat/…`, `fix/…`, `docs/…` or `chore/…`.
3. `python tools/dev setup` (ruff, the Python linter and formatter, the page tools and the engine's build tools;
   development only).
4. `python tools/check.py` must pass before you push. For backend or engine changes also run
   `python tools/ci/prepare_toolchain.py` once (the toolchain, about 700 MB, into `~/.cache/hermretro-dev`, shared
   by every checkout), then `python tools/check.py full`. A change to the engine is recorded with
   `python tools/engine/bump.py "<files>: what changed and why"`.


## Trying a change in Hermes Desktop

1. Link your checkout as the plugin instead of installing it (the README, "Contributing": "For development, link a
   checkout instead of installing the plugin"), and enable it. The studio profile loads the plugin through its own
   link, `${HERMES_HOME:-$HOME/.hermes}/profiles/hermretro/plugins/hermretro`: check with `ls -l` that it points at
   your checkout. Setup leaves an installed copy there alone, so with one, remove that install or try your checkout
   in a throwaway Hermes home (`HERMES_HOME=<temp folder>`).
2. Page changes (`page/`): `node tools/bundle/bundle.mjs`, then reload the app.
3. Changes to `backend/`, `__init__.py`, `plugin.yaml` or `skills/`: restart the studio profile's gateway
   (`hermes -p hermretro gateway restart`);
   tools and the prompt apply from the next chat.
   `profile/` is different: it holds templates that the page's setup copies into the `hermretro` profile when it
   makes it. A restart does not change a profile that already exists, and finishing setup again keeps its
   `SOUL.md` unless that file is an unedited older template (its hash is in `OLDER_SOULS` in
   `backend/setup/studio_profile.py`). A changed `SOUL.md` adds its hash at the end of `SHIPPED_SOULS` there. Try a template change with a fresh studio profile in a throwaway Hermes
   home (`HERMES_HOME=<temp folder>`).
4. The plugin's tools, skills and prompt exist only in the profile named `hermretro` (the page's first setup step
   makes it). To try them from another profile, start the gateway with `HERMRETRO_EVERY_PROFILE=1` in its
   environment.

## The rules that protect users

The agent guide (`AGENTS.md`) lists them; in short:

- Never hand-edit a generated file (the agent guide lists them): change its source (`page/`, or the backend for an
  RPC or the Build workflow), run `node tools/bundle/bundle.mjs` and commit the files it rebuilt with your sources.
- The engine (`engine/`): the server is changed in its `src/` modules, never in
  `dist/server.js` (rebuild it with `node tools/engine/bundle.mjs`); its other files (`scripts/`, `skills/`, `docs/`)
  are edited in place. Then `python tools/engine/bump.py "<files>: what changed and why"` records the change: it raises
  the engine's version (`version` in `engine/package.json`), adds the line under its heading in `engine/CHANGES.md`,
  rebuilds the bundle and writes a fresh manifest.
- `python tools/check.py scan` must say `safe` (`.agents/skills/hermretro-dev-testing/references/install-scanner.md` lists what trips it).
- Everything works the same on Linux and macOS; differences go in `backend/system/host.py`. Windows is not supported.
- Tests never touch the real Hermes home and never run hardware tools.

## Pull requests

- One concern per pull request, against `dev`. The title is `type(scope): what it does` (`feat`, `fix`, `docs`,
  `chore`, `test`, `ci`; the scope optional): it becomes the squash commit and the release-note line.
- Fill in the template: what changed and why, and how you verified it (on which systems).
- CI must be green (**All checks pass**). The maintainer reviews and merges; first-time contributors' workflow
  runs wait for approval. A review holds the change to `tools/review/rules.md` (`tools/review/README.md` says
  how a review runs).
- If your pull request conflicts in `desktop/plugin.js`, merge `origin/dev`, run `node tools/bundle/bundle.mjs` and commit
  the files it rebuilt.

## More

The development skills in `.agents/skills/` (AGENTS.md lists them) hold how each kind of work is done, with their
reference pages: architecture, the page, testing, debugging, backgrounds, skins. Security problems: see `.github/SECURITY.md`,
never a public issue. Everyone here follows `.github/CODE_OF_CONDUCT.md`.
