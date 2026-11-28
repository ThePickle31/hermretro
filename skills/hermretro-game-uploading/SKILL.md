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
2. **GitHub, signed in.** Run `chromatic_game_publish {"action": "check"}`. When `github.installed` is false
   (`GH_MISSING`), help the user install the GitHub CLI (`gh`, from https://cli.github.com). When `github.signedIn`
   is false (`GH_SIGNED_OUT`), ask the user to run `gh auth login` themselves in a terminal (GitHub.com, HTTPS,
   signing in with the browser) and to tell you when they are done; never ask for a token or a password. Then check
   again.
3. **Fix what blocks it.** Every finding in `blocking` must go before anything is uploaded: rebuild the game with
   `chromatic_rom_build` (`ROM_OLD`, `ROM_SHA_STALE`), complete the card with `chromatic_game_info` (`CARD`), write
   the game's own `README.md` (`NO_README`), take out what the scan names (`SECRET`, `HOME_PATH`), and check again
   until `ok` is true. `NOT_YOURS`: the game came from someone else's repository; it is published only as a remix of
   the user's own. `NO_CHANGES`: nothing changed since the last publish, so there is nothing new to upload. Read
   `warnings` too, and tell the user about any that matter.
4. **Draft the changelog line.** One line, in plain words, saying what this version brings (for a first publish,
   what the game is). Write it from what changed, never a file path.
5. **Show the summary and ask.** Show the user, from the check:
   - the game's name, tagline and description, its categories (`genres`), tags and controls;
   - the cover, on a line of its own: `MEDIA:<card.coverPath>`;
   - the repository (`repo.name`), the version (`version`), the licence (`licence`, MIT unless the user chose
     another) and the copyright name (`copyright`, their GitHub name unless they chose another);
   - the changelog line.

   Then ask: "ready to upload, or change something?" and end your turn. Change what the user asks (the card with
   `chromatic_game_info`, a repository name, the licence, the copyright name, the changelog line), check again and
   show the summary again. Go on only once the user says it is ready.
6. **Make the repository (a first publish only).** Only when the check said `repo.state` is `missing`, create it:
   `gh repo create <repo.name> --public`, with no other options (no README, licence or .gitignore: the repository
   must stay empty). A repository that is `empty` is used as it is. Never create one for an update.
7. **Push.** Run `chromatic_game_publish {"action": "push", "repo": "<repo.name>", "changes": "<the line>"}`, adding
   `license` or `copyright` only when the user chose them, and `bump` (`minor`, `major`) only when the user asked
   for a bigger version than the next patch. The user approves the push in Hermes's prompt. Never upload any other
   way: never `git push` by hand, never commit in the game's folder, and never force anything.
8. **Give the link.** Tell the user the repository's `url` and the `version` that went out.

When the push is refused with `REMOTE_MOVED`, `BRANCH_CHANGED` or `TAG_EXISTS`, someone else changed the repository:
nothing was overwritten. Stop and tell the user; never try to get around it.
