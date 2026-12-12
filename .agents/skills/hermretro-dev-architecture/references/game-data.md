# Publishing, build history and game records

[Shared contract and reference index](contract.md)

## Publishing to GitHub (`chromatic_game_publish`)

The main conversation of a registered game can preview and export offline, or check and publish to a public
repository through GitHub CLI. The studio uses the same package builder. Default mode `source` includes a current
ROM when available. Mode `game` requires a current ROM and excludes source. Each review is valid for 15 minutes,
bound to the originating chat or studio and game. The private runtime folder holds options, the approval summary
and a fingerprint so a new chat turn can confirm the same bytes. Confirmation consumes the review once.
`pre_tool_call` asks for approval on every push and export using a distinct rule key for each tool call.

```
preview args { action: "preview", mode?, format?: folder|zip, destination?, name? }
      result { ok, review?, name, destination, path, format, mode, version, rom, manifest, files, blocking, warnings }
export args  { action: "export", review }
      result { ok, name, destination, path, format, mode, version, rom, files }
check args   { action: "check", mode?, account?, repo?, changes?, bump?, license?, copyright? }
      result { ok, review?, mode, rom, manifest: [{path, size, sha256}], changed: [path], removed: [path], changes,
               github: { installed, signedIn, login, name, id },
               blocking: [FINDING], warnings: [FINDING], files: [path] /* what the commit would hold */,
               card: { ...games[].card, coverPath }, version, licence, copyright,
               licenceKept /* the game's own LICENSE goes out as it is, and must name copyright */,
               repo: { name, state: missing|empty|occupied|unknown, available, url?, fullName?, id?, branch?, old?,
                       status?, retryAfter? },
               published: PUBLISH | null,
               settled: { result: finished|dropped, repo, version, tag, commit, url } | null, nextStep }
           | { ok: false, github, blocking: [], warnings: [], published, settled /* an earlier push this check
               settled: it answers only that, at once, and nextStep reports it; no next release is planned */,
               nextStep }
push  args   { action: "push", review }
      result { ok: true, repo, url, branch, commit, version, tag /* v<version> */, files /* count */, mode, rom, nextStep }
           | { ok: false, code, error, nextStep /* names the skill's step */, problems?: [FINDING], status?, retryAfter?,
               fullName? /* REPO_RENAMED */, repo?, version? /* PUBLISH_UNCONFIRMED: the push not yet settled */ }
FINDING { code, path, message, line?, status?, retryAfter?, fullName?, repo?, version? }
PUBLISH .hermretro/publish.json { repo, repoId, branch, tag, commit, version, source, everSource, history, files, baseline, payload, t }
PENDING .hermretro/publish-pending.json { repo, repoId, branch, old, commit, tag, version, source, original, baseline, files,
                                          release: { version, notes, fields: { license, author? }, date }, payload, t }
```

Codes: `REVIEW_CHANGED`, `REVIEW_REQUIRED`, `NO_GIT`, `GH_MISSING`, `GH_SIGNED_OUT`, `GITHUB_UNAVAILABLE`; `NOT_READY` (several `problems`: readiness on the private
copy, `UNREADABLE`, `FILE_TOO_LARGE`, `HARD_LINK`, `TOO_MANY`, `TOO_LARGE` (counting exactly the files the publish
holds), `SOURCE_UNREADABLE` (a source a build reads that the publish cannot hold or read safely: a linked source
folder or file, a hard link, a leftover too large, so the ROM cannot be held to the sources; for a game written in C,
a link or a special file anywhere in its project file, `src/`, `assets/` or `art/`, the sentence saying which and what
to do), `BAD_NAME`) or a single problem's own code (`NO_README`, `HOME_PATH`, `SECRET`, …); `NOT_YOURS`,
`NO_CHANGES`, `LICENSE_CONFLICT` (the game's own `LICENSE` does not state the licence being published, or its
copyright line, CC0's waiver, names another holder than `copyright`);
`CREATE_UNKNOWN`, `REPO_GONE`, `REPO_NOT_EMPTY` (any ref, tags too), `REPO_UNKNOWN`, `NO_ACCESS`, `OTHER_ACCOUNT` (not
a repository of the signed-in account itself: an organization's or another account's), `REPO_PRIVATE`,
`REPO_RENAMED` (GitHub's name for it is `fullName`), `OTHER_REPO`, `BRANCH_CHANGED`, `REMOTE_MOVED`, `TAG_EXISTS`;
`PUBLISH_UNCONFIRMED` (whether an earlier push of `version` to `repo` went out is not known: its record is kept, a 404
included, until a check reads the refs and settles it), `PUBLISHED_MEANWHILE` (a publish finished while this call
waited), `GAME_BUSY`; the git steps' `PUSH_FAILED`, `ATOMIC_UNSUPPORTED`, `TIMEOUT`, `GIT`, `NOT_PARENT`, `TREE`,
`NO_GIT`; `INVALID_ARGUMENTS`. The version is the card's `gameVersion` on a first publish and
`next_version(last publish's version, bump)` after; nothing in the game folder changes until GitHub has the push.

## Build history (snapshots)

After each successful `chromatic_rom_build` (Hermes's `post_tool_call`: result without `error`/`isError`
and `structuredContent.success === true`, not a `sourcePath` build) of a game in the library, the plugin
copies the project to `<plugin data>/snapshots/<game id>/<ms>/files/` with `<ms>/snapshot.json`
`{ at, game, root, files, bytes, reason: "build" | "before-restore", from?, backup?, fingerprint, builds: [ms…], buildRefs? }`.
Never copied, compared, deleted or restored: top-level `build/`, `artifacts/`, `.git/`, `node_modules/`,
`captures/`, `save-states/`, `scratch/` (the agent's helper scripts and working files; on a volume that ignores case,
each of these top-level folders in any spelling, `backend/system/host.py` `ignores_case`), temporary files (`*.part`, `*.tmp`, …), every symlink, and every folder below the
project that holds a project file of its own (a `.gbsproj` or a `gbdk.json`, in any case, a file or a link, as the
engine finds a project: another
game's project, which restoring this one never changes, even
when an older snapshot holds files there from before it was a game). A project over 64 MB
or 20 000 files is skipped. When the files are identical to the newest snapshot (path + size + SHA-256 of
each), the existing copy is verified and reused. The newest 30 are kept, with the selected snapshot and
backup protected during a restore.

- The build's tool result carries `buildRef`, which the snapshot hook records in `buildRefs`.
  `builds { game, stored? }` returns
  `{ ok, builds: [{ id, at, builds, buildRefs?, buildCalls?, files, bytes, reason, from?, backup? }] }`, newest first.
  `buildCalls: [{ id, ref, timestamp }]` gives the call ID and exact result timestamp in Unix seconds
  when a stored result in the bound conversation carries the recorded build reference. The page uses
  these two fields together when the gateway omits a result body. Without a confirmed match or a result
  body that establishes the outcome, the build shows as unknown. Historical times in `builds` use milliseconds.
  An unmatched legacy snapshot or before-restore backup is selectable by its saved date and time.
- Under one per-game lock, `build_restore` verifies the supplied `buildRef` or historical `buildAt`
  against the selected snapshot. An explicitly selected saved snapshot supplies its `id`. Either
  selection checks the saved file count, byte total and fingerprint. The restore then
  rejects redirected project paths and verifies the backup's names and contents before publishing it.
  The `before-restore` snapshot's `from` field is the restored ID. When a restore reuses the newest
  identical snapshot for the backup, its `backup: { at, from }` records the latest such restore's time in milliseconds
  and selected ID. The restore removes project files absent from the saved build and writes back
  files that differ using a temporary sibling. Each
  overwrite or deletion scans opened ancestor folders for nested-game markers before comparing the live
  file's identity and bytes against the backup. When restore removes a hard link, it records the change
  to that inode's stamp for verifying remaining links. A final scan verifies the resulting project
  paths and contents against the selected snapshot. An unexpected file is preserved and reported.
  Incomplete restores include the verified backup ID, operation counts and up to 20 file problems.
  A complete restore requests a rebuild.

## The game card (`game.json` + `cover.png`)

Every game has a card at its project root, next to its project file (the `.gbsproj`, or `gbdk.json` for a game
written in C): `game.json` and `cover.png`. A starter
`game.json` (title, and `license` `MIT` in a game made here) is written when a project is created, and by `chromatic_game_info` or
`chromatic_present_game` when missing. Neither file counts as game source, so writing them never marks a
built game as changed. Unknown keys are kept (later fields need no migration).

```
{ version: 1, title, tagline, description, about, genres: [..], tags: [..], controls: { button: action },
  cover: "cover.png", coverSha256, coverForBuild /* ROM sha when the cover was set */, createdAt, updatedAt,
  id /* the portable game id */, gameVersion /* "0.0.1" for a new game until a release; an existing valid one is kept */, rom /* "build/game.gbc" */,
  genresByUser? /* true: the user chose genres; chromatic_game_info changes them only with genresFromUser */,
  remixOf? /* { id, version } of the game a remix came from */,
  format /* the folder's format: 1 for a GB Studio game, 2 (layout.FORMAT_VERSION) for a game written in C; a higher
            one is kept, and an install refuses one newer than FORMAT_VERSION */,
  kind /* gbstudio or gbdk (written in C), what its project file says; an install holds it to the payload's project
          file */,
  license? /* MIT, CC-BY-4.0, CC-BY-SA-4.0, CC-BY-NC-4.0, CC0-1.0 or All-Rights-Reserved (licence.py) */,
  author? /* the licence's copyright holder, else "the authors of <title>" */,
  romSha256? /* the last successful build's ROM, what an install checks; absent until a build */,
  builtWith? /* { engine (hermretro's version and the engine's identity), verified, gbStudio?, gbStudioCommit?, repeatable? }: what built it; absent until a build.
                The GB Studio parts only when verified: the CLI the build ran is the one the toolchain's setup installed */ }
```

- **Written by hermretro** (`layout.ensure` and, after each successful build of the game's ROM, `build_record.record_build`
  with the build's own `outputPath` and ROM SHA-256): `id`, `gameVersion`, `rom`, `format`, `kind`, `romSha256`,
  `builtWith`,
  and `LICENSE` from `license` (when missing, or one it wrote: their digests are `.hermretro/licence.json`, so one a
  history restore brings back is still its own, and in a game made here the engine template's, GB Studio's own, is
  replaced; an installed game's `LICENSE` is its author's and a `LICENSE` of the user's own is kept, and an update never carries the
  record). `format`, `kind`, `romSha256`, `builtWith` and that `LICENSE` never count as an edit of an installed game.
- **The README** is the agent's: hermretro never writes it. A README that still starts with the marker an older
  hermretro wrote, or is a template project's, counts as none (`layout.replaceable`; an install's fingerprint leaves it
  out).
- **Publishing** (`package.prepare(root, copy, entry, source, written)` → a manifest, problems, warnings and
  the included ROM path when available). Source checks the project layout. Game only checks the current build
  against the full inputs before excluding them. A missing, invalid or stale ROM blocks Game only and gives
  Source a `ROM_OMITTED` warning. The final manifest alone counts against the file and size limits.
  GitHub also requires a complete card, matching licence and README of the author's own. The checks include
  the layout's problems (incl. `FORMAT_NEWER`), `CARD`, `NO_LICENSE`, `NO_LICENSE_TEXT`,
  `NO_README` (no `README.md` of its own in the publish),
  `LICENSE_STALE` (the `LICENSE` hermretro wrote, or a made-here game's template one, is another licence), `NO_ROM`, `ROM_OLD` (`pipeline.rom_state`: not
  the last build of the sources by their digest; for a game written in C, the digest its build reported of the
  project file, `src/` and `assets/` it compiled, against those files in the publish's copy), `ROM_UNFIT` (not a ROM a Chromatic cartridge holds, `cartridge.py`),
  `ROM_SHA_STALE` (`romSha256` is not this ROM: build again), `NO_SOURCE`, the scan's blocking findings, and
  `INSTALL_<code>`: what an install of the published files with a ROM would refuse (`install_git.tree_problems`,
  `install_check.take_payload` and `check`). `publish_scan.scan(copy, names)` (`backend/library/publish/publish_scan.py`) → `{ blocking,
  warnings }` over exactly `release.files` (no GB Studio `.bak`/`.new` leftovers), each read without following links:
  `SECRET` and `HOME_PATH` (with `line`; a ROM's printable strings too), `UNREADABLE`, `FILE_TOO_LARGE` (over 20 MB),
  `TOO_LARGE` (over 50 MB in all), `TOO_MANY` (over 5000 files); the warnings `NOT_TEXT` (a file it could not read as
  text) and `PLUGIN_CODE` (the code under `plugins/`, `files`). Readiness adds two warnings of its own:
  `README_LINK` (a relative link in `README.md` to a file or folder the publish does not hold, such as `docs/`) and,
  for a GB Studio game with the source, `UNUSED_ASSET` (an asset whose `.gbsres` ID no file under `project/`,
  `plugins/` or the `.gbsproj` names).

- **Required to present:** title (1–60), tagline (8–90), description (40–400), 1–3 genres from `Action, Adventure,
  Arcade, Beat 'em up, Board game, Card game, Educational, Endless runner, Exploration, Farming, Fighting, Fishing,
  Horror, Maze, Metroidvania, Mystery, Party, Pinball, Platformer, Puzzle, Quiz, Racing, Rhythm, Roguelike,
  Role-playing, Sandbox, Shoot 'em up, Shooter, Simulation, Sports, Stealth, Story, Strategy, Survival, Tactics, Tower
  defense, Virtual pet, Visual novel, Word game, Other`, and a cover. Placeholder words (TODO, TBD, lorem ipsum, …) do
  not count. A stored card's 1–3 genres count even when this hermretro lacks one (a newer one's);
  `chromatic_game_info` writes only these. Optional: about (≤4000), tags (≤12, ≤24 chars), controls (≤12, button ≤20
  chars, action ≤60 chars). `game.json` is at most 64 KB.
- **Cover:** a PNG of at most 512 KB, exactly 160×144, every pixel opaque, 3–32 colours (pixel art: drawn natively, or a painted
  picture reduced with `chromatic_graphics_reduce`), not a byte-identical copy of a PNG under `assets/` (any case of `.png`). Read by `backend/catalog/game_cover.py`
  with the standard library (8-bit and palette PNGs, not interlaced).
- `chromatic_game_info` `{ title?, tagline?, description?, about?, genres?, genresFromUser?, tags?, controls?, license?,
  cover?, project? }` (`license` another than MIT only when the user asks): with no fields it reports the card;
  otherwise it checks every field and stores all or nothing (`INVALID_GAME_INFO` with `problems`; `GENRES_FROM_USER`
  when it sets `genres` the user chose without `genresFromUser` true), copying `cover` into the project. Answers `{ ok, card,
  file, complete, missing, problems, nextStep }`.
- `games[].card` = `{ title, tagline, description, about, genres, genresByUser, tags, controls, license, complete, missing,
  hasCover, coverForBuild }`; with a valid cover, `thumb` is the cover (else the captured title screen).

## The game object

`games {summary: true, catalog: true}` supplies the entire shelf in the same order. After the first few cards
per section, a direct build with a plausible native ROM can have state `unchecked`, with null `rom`, `web`
and `flash` and `webExport: false`. Play and Install check the selected game before opening it or preparing a
hardware write. The regular summary and the legacy response check every build as usual.

One entry of the `games` RPC's `games[]` (`describe` in `backend/catalog/shelf.py`, then `rpc_games` in
`backend/library/rpcs.py`, which reshapes `chat` and `session` and drops `updatedAt`):

| Field | What it holds |
|---|---|
| id, title, displayTitle | The game's id, its project's title, and the card's title when set (else `title`) |
| projectRoot, kind | The project folder; `gbstudio` (it has a `.gbsproj`) or `gbdk` (a game written in C, with its `gbdk.json`, or a folder with neither) |
| state, error | `ready`, `changed` (sources newer than the ROM; for a game written in C, its ROM not the recorded build of its sources as they stand, by digest, `pipeline.rom_state`), `unbuilt`, `failed`, `romChanged` (a game without its source), or `unchecked` (a native build deferred by the Games catalog); `error` only when `failed` |
| rom | `{ path, sha256, size, builtAt }` of the game's ROM (`build/game.gbc` or `build/game.gb`, the newer); for a game last built before it had one, the last recorded build's ROM, else the newest in `build/`, else the web export's; or null. A game the bundled player plays has only `build/game.gb[c]`: null without them |
| section | `downloaded` for a game installed from a link (it has `install`), else `mine` (a remix too) |
| source | Whether it may have a chat (`ownership.chat_allowed`): false for a game without its source, installed so or kept from one, or an installed game whose source files are not there; then `chat` and `session` are null |
| flash | What Install on Chromatic shows: `{ ok: true }` or `{ ok: false, code }` (`flash_rules.advisory`, from the records, never file times: a game of the user's own is `CHANGED` when its ROM is not the one its last recorded build made; the broker checks the ROM and the sources' digest itself). Null on an unchecked catalog row. |
| deviceOp | Its newest page flash (`RECORD`, [Install on Chromatic](installed-games.md#install-on-chromatic)), or null |
| webExport, web | Whether the player is available from a direct build, an installed ROM or a web export; its ROM `{ sha256, builtAt }`, plus `buildId` for direct builds, or null |
| thumb, cover | A data URL for the shelf (the cover, else the captured title screen, else null); whether it is the cover |
| layout | `layout.check()` (`backend/catalog/layout.py`): `{ ok, problems, warnings }`, each `{ code, path, message }`; a problem blocks presenting; a warning names what stays local (`UNKNOWN_ENTRY`) or what in `art/` is out of place (`ART_*`) |
| duplicateId | `shelf.mark_duplicates()`: an array of the absolute paths of the other library folders whose game has this one's id (`.hermretro/identity.json`; one folder reached two ways counts once), or null; the card shows a Same id tag naming them |
| install | `shelf.installed_from()`: for a game installed from a link, `source` (its canonical repository and folder), `url`, `ref` (its branch), `commit` (installed), `mode` (`game` or `game+source`), `rom` (the ROM the install checked, relative; a game alone's `rom` above is that file), `installedAt` (seconds), `edited` (its files changed since), `update` (`{ available, version, remoteVersion }` from the update check's cache, null when it cannot be read), `previous` (`{ version, commit }` of the version Go back restores, or null) and `repair` (its checked ROM is missing: Reinstall); null for a game made here. On disk, `.hermretro/install.json`: [Installing a game from a link](../../../../backend/library/README.md#installing-a-game-from-a-link) |
| version | The card's `gameVersion` (`1.2.3`), or null |
| job | The game's running change (else its newest) this gateway knows: a `JOB` ([Downloaded games](installed-games.md#downloaded-games)), or null |
| card | `game_card.public()` (`backend/catalog/game_card.py`), or null without `game.json`: `title`, `tagline`, `description`, `about` (text or null), `genres`, `tags` (lists of text), `controls` (`{ button: what it does }`, `{}` when none), `license` (one of `licence.LICENSES`, or null when the card names none or not one of those), `complete`, `missing` (the fields still needed to present), `hasCover`, `coverForBuild` (the ROM sha the cover was set for, or null) |
| chat | `{ sessionId, title, conversationId, profile, thisProfile }` of the chat working on it (the last to select it), or null |
| session | The Build conversation bound to it: `{ storedId, createdAt, thisProfile, profileName, exists }`, or null |
| stages | A Plan first game's planning session (`plan_stages.public`): `{ all, approved, shown, questions, building }`, `all` the seven stage names in order (`brief`, `style`, `art`, `title`, `cover`, `level`, `levels`), `shown` the stage the agent last handed over or null, `questions` the ones the agent asked and the user has not answered, `building` true once every stage is approved; null for a game without a session and once the session has closed |

The Build page's rail gets the same objects (`shell.gameList`, `page/app/studio-page.js`), with `title` replaced by
`displayTitle`, `session` null once the page released it, and `buildSession` (the bound stored session id) added
(`build-page.js`).
