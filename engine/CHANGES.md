# hermretro's changes to the engine

`engine/` is hermretro's engine. It started from ModRetro's Chromatic engine 1.0.34 (MIT: its
licence and notices stay) and is changed only by hermretro: a fix ModRetro makes in a later release is read in their
release and made again here by hand, as any other change. The tag `engine-upstream-1.0.34` holds that release as it
was published, without the files left out (`THIRD_PARTY_NOTICES.md`):
`git diff -M engine-upstream-1.0.34 HEAD -- engine` shows every change (the release is at `engine/modretro-chromatic/` in
the tag), and `git log -- engine` each one with what it did and why.

The changes are made in the engine's `src/` modules (the server's own is `src/entry.js`), and
`node tools/engine/bundle.mjs` builds `dist/server.js` from them.

The engine has no version of its own: the digest in `contract/manifest.json` names it, and hermretro's version says
which release holds it.
