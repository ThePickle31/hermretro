---
name: hermretro-game-uploading
description: "use when the user asks to publish, upload, make a repo, upload to github or something similar for the game they are making"
version: 0.1.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, github, publish, upload]
    related_skills: [hermretro:game-development]
---

# Publish the game to GitHub

A game goes to GitHub as a public repository holding the game and its source (its card, cover, README, changelog,
licence, ROM and project), so anyone can play it and others can install it in hermretro. `chromatic_game_publish`
does the exact parts: what goes out, the account it goes out as (with GitHub's private noreply address, never the
user's email), the version, the changelog entry and the push. Its card is in the
[game-development skill](../game-development/references/tools/handing-over.md).

Go through every step in order, every time, and skip none: each later step relies on the one before. Every refusal's
`nextStep` names the step to go back to.

## Steps

1. **The game's own chat.** Publish only from the chat the game is built in. Anywhere else the tool refuses
   (`GAME_CHAT_ONLY`): tell the user to open the game on the hermretro Build page and ask there.
2. **GitHub, signed in.** Run `chromatic_game_publish {"action": "check"}`. `GH_MISSING` (`github.installed` is
   false): help the user install the GitHub CLI (`gh`, from https://cli.github.com). `GH_SIGNED_OUT`: ask the user
   to run `gh auth login` themselves in a terminal (GitHub.com, HTTPS, signing in with the browser) and to tell you
   when they are done; never ask for a token or a password. `GITHUB_UNAVAILABLE`: GitHub did not answer, which no
   sign-in fixes; wait `retryAfter` seconds when given (else a minute) and check again, and tell the user if it keeps
   failing. Then check again. The game goes out as `github.login`, the account `gh` is signed in as: when the user
   named another account, tell them which one is signed in and ask them to sign in as theirs (`gh auth switch`, or
   `gh auth login`) before going on.
3. **Fix what blocks it.** Every finding in `blocking` must go before anything is uploaded: rebuild the game with
   `chromatic_rom_build` (`ROM_OLD`, `ROM_SHA_STALE`), complete the card with `chromatic_game_info` (`CARD`), write
   the game's own `README.md` (`NO_README`), take out what the scan names (`SECRET`, `HOME_PATH`, `HARD_LINK`; for
   `SOURCE_UNREADABLE`, what its message says, then rebuild), and check again until `ok` is true. `NOT_YOURS`: the
   game came from someone else's repository; it is published only as a remix of the user's own. `NO_CHANGES`: nothing changed since the last publish, so there is nothing new to
   upload. `PUBLISH_UNCONFIRMED`: an earlier push's outcome is not known yet; tell the user nothing about it, wait a
   minute and check again (when its `error` says GitHub does not show the repository, tell the user what it says).
   When check answers `settled`, it settled that earlier push: report it as step 7 says and start no new publish.
   Read `warnings` too, and tell the user about any that matter. `README_LINK`: the README links to a file the
   upload leaves out (`docs/`, `scratch/` and the playtest recordings stay on this machine); rewrite or drop that
   link. `UNUSED_ASSET`: no scene, script or setting uses that asset (an earlier version of a picture, say); list
   them for the user and remove one, with its source in `art/`, only when the user says to.
4. **Draft the changelog line.** One line, in plain words, saying what this version brings (for a first publish,
   what the game is). Write it from what changed, never a file path.
5. **Show the summary and ask.** Run check again with exactly the options the push will get:
   `chromatic_game_publish {"action": "check", "repo": "<repo.name>", "changes": "<the line>"}`, adding `bump`
   (`minor`, `major`) when the user asked for a bigger version than the next patch, and `license` or `copyright` when
   the user chose them. That check scans the line and answers the version, licence and copyright name the push will
   use; fix what it blocks (step 3). The repository is always one of the signed-in account's own,
   `<github.login>/<name>` (`OTHER_ACCOUNT`: never an organization's or anyone else's), public (`REPO_PRIVATE`) and
   named as GitHub names it (`REPO_RENAMED`). Show the user, from that check:
   - the game's name, tagline and description, its categories (`genres`), tags and controls;
   - the cover, on a line of its own: `MEDIA:<card.coverPath>`;
   - the repository (`repo.name`), the version (`version`), the licence (`licence`, MIT unless the user chose
     another) and the copyright name (`copyright`, their GitHub name unless they chose another, or the card's author
     for a remix). When `licenceKept` is true, the game's own `LICENSE` goes out as it is (a remix keeps the one it
     came with, and its original author's notice) and must name that copyright name: say so;
   - the changelog line.

   Then ask: "ready to upload, or change something?" and end your turn. Change what the user asks (the card with
   `chromatic_game_info`, a repository name, the licence, the copyright name, the changelog line, the bump), check
   again with the new options and show the summary again. `LICENSE_CONFLICT`: the game's own `LICENSE` states
   another licence or name than the one chosen; show the user both and ask which to publish with. Never delete or
   rewrite that `LICENSE`. Go on only once the user says it is ready.
6. **Make the repository (a first publish only).** Only when that check was `ok` and said `repo.state` is
   `missing`, create it: `gh repo create <repo.name> --public`, with no other options (no README, licence or
   .gitignore: the repository must stay empty). A repository that is `empty` is used as it is. Never create one for
   an update, and never under another account or organization.
7. **Push.** Run `chromatic_game_publish {"action": "push", ...}` with exactly the options of step 5's check (`repo`,
   `changes`, and `bump`, `license`, `copyright` when given there). The user approves the push in Hermes's prompt.
   Never upload any other way: never `git push` by hand, never commit in the game's folder, and never force anything.
   `PUBLISH_UNCONFIRMED`: the connection failed and whether GitHub took the push is not known; tell the user nothing
   about it yet, run check (it settles the push), and only then say what went out: its `settled.result` is
   `finished` (the push went out: give the link `settled.url` and the version `settled.version`, step 8) or
   `dropped` (nothing went out and the game is unchanged: tell the user, and publish again only if they still want
   to, from step 4 with a new summary). Never start a new publish to settle an earlier one.
8. **Give the link.** Tell the user the repository's `url` and the `version` that went out.

When the push is refused with `REMOTE_MOVED`, `BRANCH_CHANGED` or `TAG_EXISTS`, someone else changed the repository:
nothing was overwritten. Stop and tell the user; never try to get around it.
