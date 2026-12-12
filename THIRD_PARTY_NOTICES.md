# Third-party notices

The MIT licence in `LICENSE` covers the hermretro backend, desktop page, skills and tooling in this
repository. It does not cover the bundled engine under `engine/` or the components inside
it, which keep their own licences, listed below.

hermretro's engine under `engine/` started from one third-party package, ModRetro's Chromatic
engine 1.0.34, and is maintained by hermretro since. Every file in it but its own record (`engine/contract/` and `engine/CHANGES.md`) is
recorded with size, mode and SHA-256 in `engine/contract/manifest.json`, and the plugin refuses to start an engine
that does not match that record.

**Changes made by hermretro** (allowed by the engine's MIT licence): `git log -- engine` lists them (`engine/CHANGES.md`), and
`git diff -M engine-upstream-1.0.34 HEAD -- engine` shows them against ModRetro's 1.0.34 (the tag
holds that release as it was published, without the files left out below).

**Left out by hermretro:** the engine's two FFmpeg builds for Linux hardware capture
(`native/capture/linux/x64/ffmpeg` and `native/capture/linux/arm64/ffmpeg`). They are LGPL-2.1-or-later and
built from a patched FFmpeg source that is not public, so hermretro cannot meet the LGPL's source obligation
and does not distribute them. Their manifest, provenance record and licence texts stay in place; without the
binaries, capturing a real Chromatic's video on Linux reports itself unavailable. Nothing else uses FFmpeg.

## ModRetro Chromatic Plugin engine 1.0.34

- Engine code (`src/`, `dist/`, `scripts/`, documentation, examples, skills): MIT, Copyright (c) 2026 Eric Provencher.
  Licence text: `engine/LICENSE`.
- Its own third-party notices: `engine/THIRD_PARTY_NOTICES.md` and
  `engine/licenses/`. These cover the GBVM runtime (MIT), GBDK (GPL-2.0 with linking
  exception), bundled JavaScript dependencies, and the Linux capture components (FFmpeg LGPL-2.1-or-later,
  libvpx BSD-3-Clause, musl, zlib, GCC runtime; the binaries themselves are left out, see above).
- hermretro's skills (`skills/`) are adapted from the engine's skills and documentation (MIT, Copyright (c)
  2026 Eric Provencher), edited for Hermes.

Its Node dependencies are installed from the engine's pinned lock file. Known advisories in them, and why each is
accepted for now, are listed in `.github/SECURITY.md`.

## ModRetro Chromatic CLI 1.2.1 (proprietary, not bundled)

hermretro does not contain ModRetro's closed-source Chromatic CLI executables, its streaming FPGA image or its
embedded Gowin USB driver installer. They are **not** MIT-licensed. Only when the user sets up hardware support,
and after they accept ModRetro's terms (https://modretro.com/eula), hermretro downloads the package for their
platform from ModRetro's official npm releases (`@modretro/chromatic-cli-*`), checks it against the SHA-256
pinned in `engine/third-party/chromatic-cli/PROVENANCE.json`, and unpacks it unchanged
in hermretro's folder in the Hermes home on that machine (`~/.hermes/hermretro/.cache/`).

`engine/third-party/chromatic-cli/` holds only the engine's notice, provenance record and
SBOM for that package (`NOTICE.md`, `PROVENANCE.json`, `SBOM.json`); the packed copies of the executables and their
notices that ModRetro's release carries there (`executables-v2.br`, `notices.br`) are left out, as they are from the
tag `engine-upstream-1.0.34`. The redistribution permission described in
`NOTICE.md` was granted to the official ModRetro Chromatic Plugin for Codex, not to hermretro, which is why
hermretro downloads the binaries instead of shipping them.

## GB Studio compiler

`engine/third-party/gb-studio/gb-studio-4.3.2.tar.gz` contains the command-line build of
[GB Studio](https://github.com/chrismaltby/gb-studio/tree/ccb891b2670134ba8237416772eea4ed09d34e1e)
and [GBVM](https://github.com/chrismaltby/gbvm/tree/bd6f41cc5e05cbe6601dcc7f8e2db89bed527fe3).
Their MIT licences are in `LICENSE` and `appData/engine/gbvm/LICENSE` inside the archive.
`BUILD.json` records source hashes and changes to build metadata and save signatures.
`NOTICES.txt` carries the bundled libraries' notices. The Electron entry module retains
its licence in `node_modules/electron/LICENSE`. No Electron executable is included.

## Installed separately, not bundled

The engine's setup downloads these from their official sources when the user asks for it:
GBDK 4.5.0, PyBoy 2.7.0 (LGPL-3.0-only), Pillow, a managed Python and, optionally, the GB Studio desktop editor.

## Trademarks

ModRetro and Chromatic are trademarks of their owner. hermretro is an independent plugin and is not made
or endorsed by ModRetro, OpenAI or Nous Research.

The provider logos in `art/providers/` belong to their companies and are used only to name each provider in the
studio; the MIT licence does not cover them. Each one's source is beside its name in
`page/shared/art/providers/index.js`.
