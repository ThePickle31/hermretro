# Games and projects

These tools start a game, select the project a conversation works on, and read the project as a whole: its
settings, health, resources and the relationships between them. Selecting and creating run only in the main
conversation (`PARENT_ONLY` from a delegated subagent); the read tools also work from a subagent.

## `chromatic_session_status`

Reports which project is selected, the authorized workspace, the selection generation and whether an emulator is
active. It grants no access and changes nothing.

- **Inputs:** none for normal use. `includeIndexStats`: only when diagnosing the world index's behaviour.
- **Use it:** first, to see whether a project is selected. A game's own conversation has its game selected for it;
  a new-game conversation has none until you create one.
- **Example:** `chromatic_session_status {}`
- **More:** [project selection](../project-selection.md).

## `chromatic_project_create_blank`

Creates a new project with one empty `Start` scene and minimal resources (no actors, triggers or scripts), set to
the game type and colour mode you choose. Needs no compiler or emulator.

- **Inputs:** `name` (required). `gameType`: `TOPDOWN` (default), `PLATFORM`, `ADVENTURE`, `SHMUP` or
  `POINTNCLICK`. `colorMode`: `color` (default, Game Boy Color only), `mixed` (colour, still runs on the original
  Game Boy) or `mono`. `select: true` to continue in it. Leave `destinationPath` out: the game goes in a new folder
  in the Studio's games folder, and the result's `projectRoot` says where; give an absolute new folder under an
  existing parent only when the user names one.
- **Use it:** to start a new game. Then `chromatic_project_inspect`.
- **Refusals:** `ONE_GAME_PER_CONVERSATION`: this conversation already belongs to a game; tell the user to start a
  new game with New Game on the hermretro Build page. `INSIDE_ANOTHER_GAME`: the destination is inside another game's
  folder; leave `destinationPath` out. `PROJECT_ALREADY_EXISTS`: the `destinationPath` you gave exists; the engine
  creates only a new folder.
- **Example:** `chromatic_project_create_blank {"name": "Tabby Meadow", "gameType": "TOPDOWN", "colorMode": "color", "select": true}`
- **More:** [create a project](../project-selection.md#create-a-project), scene types: [platformer](../platformer.md), [top-down](../top-down.md), [shoot-'em-up](../shoot-em-up.md).

## `chromatic_project_create`

Creates a new project as a copy of the bundled `starter` template, which itself is never changed: a colour game
with one top-down `Start` scene, its background, a player sprite and a font. It keeps the starter's own settings; `chromatic_project_create_blank` sets the game type and colour mode.

- **Inputs:** `name` and `template: "starter"` (the only template) are required; `author`; `select: true` to
  continue in it. `destinationPath`: as for `chromatic_project_create_blank`.
- **Use it:** to start a new game from the starter. Then `chromatic_project_inspect`.
- **Refusals:** the same as `chromatic_project_create_blank`.
- **Example:** `chromatic_project_create {"name": "Tabby Meadow", "template": "starter", "select": true}`
- **More:** [create a project](../project-selection.md#create-a-project).

## `chromatic_project_select`

Selects the project to inspect and edit. Selection authorizes only that project's folder.

- **Inputs:** `projectPath`: the absolute path of the `.gbsproj` file or the project folder.
- **Use it:** rarely in hermretro: a game's conversation already has its game selected, and a project you create
  with `select: true` is selected for you. Close an active emulator first.
- **Refusals:** `GAME_CHAT_ONLY`: that project is a hermretro game with its own conversation; tell the user to open
  it on the hermretro Build page and continue there. `ONE_GAME_PER_CONVERSATION`: this conversation belongs to
  another game. `NEW_GAME_ONLY`: a New Game conversation opens no existing project; create the new one.
  `EMULATOR_ACTIVE`: close the emulator with `chromatic_emulator_close`, then select. `PROJECT_BUSY`: a write or
  build is still running; let it finish. `PROJECT_NOT_FOUND`, `AMBIGUOUS_PROJECT` (several `.gbsproj` files in the
  folder): give the exact `.gbsproj` path.
- **Example:** `chromatic_project_select {"projectPath": "/absolute/path/to/games/Tabby Meadow/project.gbsproj"}`
- **More:** [select an existing project](../project-selection.md#select-an-existing-project),
  [one project per chat](../project-selection.md#one-project-per-chat).

## `chromatic_project_discover`

Reads the selected project's identity (paths, format), or finds a project at a path inside the authorized workspace
without selecting it.

- **Inputs:** none, for the selected project. `projectPath`: a path inside the authorized workspace.
- **Use it:** to confirm which project is selected. It never selects or authorizes anything.
- **Refusals:** `PROJECT_SELECTION_REQUIRED`: nothing is selected or authorized yet.
- **Example:** `chromatic_project_discover {}`
- **More:** [one project per chat](../project-selection.md#one-project-per-chat).

## `chromatic_project_inspect`

Reads the selected project's metadata, settings, format, resource and health totals, its first five diagnostics
and the whole-project `revision`. Reads the project from disk first, so it sees files edited outside the tools.

- **Inputs:** none.
- **Use it:** first after selecting or creating, and before a write guarded by the project revision
  (`chromatic_settings_update`). `health.byCode` counts every diagnostic; list them all with
  `chromatic_project_inventory`.
- **Refusals:** `PROJECT_SELECTION_REQUIRED`: create or select the project first.
- **Example:** `chromatic_project_inspect {}`
- **More:** [revisions](../revisions.md).

## `chromatic_project_inventory`

Finds and lists scenes, actors, triggers, palettes, assets, variables and diagnostics, paged (50 per page by
default). Scenes list their `actorIds` and `triggerIds`; each resource appears once.

- **Inputs:** `resourceTypes` and `assetTypes` to narrow; `query`: a substring of names, IDs or asset filenames;
  `sceneId`: one scene's resources; `detail`: `summary` (IDs and names), `standard` (default) or `full`;
  `includeSettings`; `cursor`: the previous page's `nextCursor`, with the same filters.
- **Use it:** to find the IDs every other tool takes, and to list every diagnostic
  (`resourceTypes: ["diagnostic"]`). Reuse the IDs mutations return rather than re-listing after each edit.
- **Refusals:** `STALE_CURSOR`: the project or the filters changed since the cursor; start again without it.
  `SCENE_NOT_FOUND`: the `sceneId` does not exist. `INVENTORY_PAGE_TOO_LARGE`: use `detail: "summary"` or `fields`.
- **Example:** `chromatic_project_inventory {"resourceTypes": ["scene", "actor"], "detail": "summary"}`
- **More:** [revisions](../revisions.md), [project authoring](../project-authoring.md#semantic-tool-calls).

## `chromatic_world_dependencies`

Traces the project's gameplay relationships from one resource: what refers to it and what it refers to, with how
complete that coverage is. It changes nothing.

- **Inputs:** `node`: `type` (`scene`, `actor`, `trigger`, `asset`, `palette`, `variable`, `script`, `actorPrefab`,
  `triggerPrefab` or `settings`) and `id` (required). `direction`: `incoming`, `outgoing` or `both` (default).
  `depth`: 1 (default) to 3. `sceneId` to stay in one scene; `relations` to keep only those relation names.
  `cursor` pages references; `coverageCursor` (from `coverage.pagination.nextCursor`) pages coverage reasons.
- **Use it:** before changing or deleting a scene, actor, trigger or variable that others may use, and when a
  delete is refused because the resource is still referenced. `coverage.complete: false` means some references
  (such as unknown custom events) could not be followed.
- **Refusals:** `RESOURCE_NOT_FOUND`: no resource of that type has that id. `STALE_CURSOR`: the project or the
  query changed; query again without the cursor. `RESPONSE_TOO_LARGE`: narrow by `relations`, `sceneId` or `depth`.
- **Example:** `chromatic_world_dependencies {"node": {"type": "variable", "id": "0"}, "direction": "incoming", "depth": 2, "limit": 25}`
- **More:** [relationships](../resource-tools.md#relationships), [the world index](../revisions.md#the-world-index).

## `chromatic_project_refresh`

Re-reads the whole project from disk and publishes a fresh revision and index. Expensive; changes no files.

- **Inputs:** `mode: "strong"` (required, the only mode).
- **Use it:** only when an authoritative whole-project check is needed: before a destructive decision that depends on
  nothing else referring to a resource, or when files may have been changed outside the tools (the game editor).
  Ordinary reads already see the tools' own writes.
- **Refusals:** `PROJECT_SELECTION_REQUIRED`: create or select the project first.
- **Example:** `chromatic_project_refresh {"mode": "strong"}`
- **More:** [revisions and freshness](../revisions.md#revisions-and-freshness).
