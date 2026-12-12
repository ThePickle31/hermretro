# Contributing to hermretro

Thanks for helping. hermretro is a Hermes Agent plugin for making Game Boy and Game Boy Color games for the
ModRetro Chromatic.

1. Fork the repository and branch from `dev` (your fork has only `main`, the last release):
   `git fetch https://github.com/ThePickle31/hermretro.git dev`, then `git switch -c fix/my-change FETCH_HEAD`.
2. Change the source files. You never need to rebuild a generated file, the engine's manifest or the formatting:
   CI does it to test your change, and the maintainer commits it before the merge.
3. Open a pull request into `dev` and fill in Summary, Why and Testing. CI is green when the change works; a
   failure ends with a `FIX:` line. Your first pull request's run waits for the maintainer's approval.
4. A new feature needs the maintainer's yes first: open an issue with the idea. Bug fixes, skins, backgrounds,
   game-making skills, docs and tests need none.

The agent guide ([Contributing from a fork](../AGENTS.md#contributing-from-a-fork)) has the same steps in full, the commands for running
the checks yourself, the map of the repository and the rules that protect users. The development skills in
`.agents/skills/` hold how each kind of work is done. Linux and macOS are supported; Windows is not.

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
   `backend/setup/profile/studio_profile.py`). A changed `SOUL.md` adds its hash at the end of `SHIPPED_SOULS` there. Try a template change with a fresh studio profile in a throwaway Hermes
   home (`HERMES_HOME=<temp folder>`).
4. The plugin's tools, skills and prompt exist only in the profile named `hermretro` (the page's first setup step
   makes it). To try them from another profile, start the gateway with `HERMRETRO_EVERY_PROFILE=1` in its
   environment.

Security problems: see `.github/SECURITY.md`, never a public issue. Everyone here follows
`.github/CODE_OF_CONDUCT.md`.
