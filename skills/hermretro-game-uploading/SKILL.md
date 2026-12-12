---
name: hermretro-game-uploading
description: "use when the user asks to share, export, publish, upload, make a repo, upload to github or something similar for the game they are making"
version: 0.1.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, github, publish, upload]
    related_skills: [hermretro:game-development]
---

# Share a game

Use `chromatic_game_publish` in the game's own main conversation. The Games and Build pages offer the same
choices under Share. Keep any existing project in place. Never run a repository command, sign in for the user,
ask for credentials or create a repository outside the reviewed operation.

## Steps

1. **Choose the destination and contents.** Export saves a folder or ZIP locally without account access.
   GitHub publishes public files. Default to `mode: "source"`, which includes a verified current ROM when
   available. Use `mode: "game"` only on request, for a playable ROM and public game files without the project.
   An installed game needs a remix first.
2. **Preview.** For local files call `chromatic_game_publish {"action":"preview","format":"folder"}` or choose
   `zip`. Optional `destination` is an absolute folder and `name` is one file name. For GitHub use
   `chromatic_game_publish {"action":"check"}`. If tools or sign-in are missing, direct the user to Share → GitHub.
   Use an existing signed-in account. If GitHub is unavailable, wait for a working connection before retrying.
3. **Check the project.** Keep one project per root. C uses `gbdk.json`, sources and headers in `src/`, data in
   `assets/` and artwork in `art/`. GB Studio uses a single `.gbsproj`, `project/` (or older embedded scenes),
   `assets/`, `plugins/` and `art/`. Check all blocking findings. Show warnings including an omitted ROM.
   An unfinished Source package cannot yet be played from a download. Never rebuild or reorganize files without
   the user's agreement. Keep private records, captures, saves, scratch work and debugging files local.
4. **Prepare a public release.** Skip to step 5 for Export. Check the card, cover, README, licence and copyright.
   Draft a one-line changelog, up to 300 characters. Run check again with `changes`, `mode` and any chosen
   `account`, `repo` (owner/name), `license`, `copyright` or `bump` (patch, minor or major). First releases
   use the card's version. An update stays with the recorded repository. Stop on remote changes.
5. **Review.** Show the destination and exact contents, ROM availability, warnings and removals. For GitHub include
   account, visibility, version, license, copyright, changelog, creation or update and a MEDIA line for coverPath
   if available. Earlier source stays in public Git history after switching to Game only. Ask the user to confirm.
   A changed choice or expired review needs a fresh preview or check.
6. **Creation.** A missing GitHub repository is created by the approved push itself. Do nothing separately.
7. **Confirm once.** After the user agrees, call `chromatic_game_publish` with only `action` (`export` or `push`)
   and the returned `review` key. Never retry blindly. For an uncertain GitHub outcome, check again to reconcile
   the pending publication. A response with `settled` describes the previous push. Report it and stop.
8. **Hand over.** Give the local path or the public link and version when successful. Report any failure accurately.
