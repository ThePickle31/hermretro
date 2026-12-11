# app: the shell and page-wide plumbing

**Shows:** the frame around every page: the header with one segmented control (`nav.js`), the body of the
page shown (`page-view.js`, with a tab bar for a page that has tabs), the shared player that stays loaded
across pages (`player/`), the not-running and repair notices, the footer (`studio-page.js`). The shell builds
the nav, the routing (the remembered page) and the stylesheet from the registry: `page/pages/index.js` lists
the pages, `registry.js` checks each page's descriptor, declares their events and slots and starts them.

**Hubs other pages use:** `events.js` (`on`, `emit`), `slots.js` (`Slot`), `style.js` (`PageStyle`), `background.js`
(`Background`: a background behind the page, drawn by the shell's `background-layer.js`).
**Plumbing:** `backend.js` (RPC queries), `rpc.js` (RPC names, re-exported from the generated `rpc-names.js`; never edit that one), `routing.js`
(the hermretro profile), `chat-insert.js` and `prompt-block.js` (prompts into chats),
`ids.js`, `tools.js` (agent tool names), `game-prompts.js`, `format.js`, `paths.js`. `update/`: updating hermretro
from the page (the header chip, the corner card, the update dialog and its steps, the release notes, the state pages
read as `shell.pluginUpdate`). `options/`: the OPTIONS menu the header's Settings button opens over the page area
(`options-menu.js`: its tabs, rows and keys, ↑↓ rows, ←→ values, or tabs from the tab bar above the first row, ↵ opens,
Esc closes; a row with a `screen` (`{ title, useOptions }`) opens it in the box on ↵ or a click, titled `Options › <title>`, its rows' `pick` chosen with ↵ or a click, Esc back a screen; `tabs.js` lists the tabs, one entry each: Game, the defaults for new games (Start with, the model, effort and Fast new chats start on, the Model screen listing every signed-in model, and Playable copy), Player, the inline player's choices with the skin's device art around the newest game's picture, Look, and Labs, the Benchmark page's switch; `plugin-setting.js`: `usePluginSetting`, a row for one of hermretro's own settings in Hermes, read from the status answer and written with `plugin_setting`, which then reads the status again; read-only while the status has no value for it, and On, read-only, when the environment forces it: Labs reads the status's `env_flags`). `look.js`: the
background choice (plugin storage `background`: `platformer`, or `blank` for none), which `background-layer.js`
follows for every page. `reset/`: hermretro's page under Settings → Plugins (`settings-page.js`, registered by `page/index.js`): the
factory reset, its dialog and its steps (`reset-steps.js`: the backend's `reset_plan` and `reset`, then the studio chats
or profile through Hermes, then the update). The stop names the parts to come, so the backend refuses a Benchmark whose batch runs before anything stops (the only part checked ahead). Games and Benchmark are kept unless chosen; Benchmark is offered only
where the plan says it holds something (`offeredParts`), and a part not offered is never deleted, by Delete
everything either.

**Feature flags:** `flags.js` lists every flag; the shell shows only the pages and tabs the flags that are on
show (`visiblePages` in `registry.js`, read from the status answer's `flags`).

**Tabs:** none of its own; `page-view.js` draws any page's tabs.

**Events:** declares none (pages own events); `registry.js` wires every page's `listens` in `startPages(ctx)`.

**Slots:** declares none; `Slot` renders any page's slot.

**Boundaries** (`tools/bundle/lint-rules.mjs`): app/ imports `#sdk`, `#shared/`, its own files and, of the
pages, only `#pages/index.js`. Pages may use the plumbing and hubs, never the shell modules (`studio-page.js`,
`nav.js`, `not-running.js`, `registry.js`, `page-view.js`, `shell.css.js`, `background-layer.js`).

**Tests:** `tests/page/registry.test.mjs` (registry, events, slots, tabs, feature flags, stylesheet order); `tests/page/page-options.test.mjs` (the OPTIONS menu: keys, tabs, values, saving); `tests/page/page-options-labs.test.mjs` (a plugin setting's row: its value, the write, a refusal); `tests/page/page-options-game.test.mjs` (the Game tab, the Model screen, and New Game following them); `tests/page/page-options-model-late.test.mjs` (the Model screen's cursor when the models load after it opens); `tests/page/page-options-model-screen.test.mjs` (an effort the next model does not allow, a refreshed list, clicks and focus, whole rows); `tests/page/page-update.test.mjs`
(the update chip and its steps), `tests/page/page-update-busy.test.mjs` (no update while a game is being built),
`tests/page/page-update-retry.test.mjs` (approvals kept, a half-done update finished); `tests/page/page-reset.test.mjs` (the factory reset: choices, confirm, its steps in order, the restart), `tests/page/page-reset-benchmark.test.mjs` (its Benchmark part); every
`tests/page/page-*.test.mjs` drives the shell through the built bundle.

## Adding a tab

Tabs belong to a page, not to the shell: see "Adding a tab here" in that page's README.md, and
`.agents/skills/hermretro-dev-page/references/adding.md`, "Adding to the page".

## Studio setup

Under `setup/`, the studio shell opens the full-screen installer on a new installation. The first-run RPC owns consent, installation progress and verification across Desktop restarts.

- `first-run/route.js` finds the current installation through passive reads. `first-run/use-first-run.js` attaches to its installation, waits for its studio route and performs verification.
- `first-run/screen.js` shows the install manifest, live progress, provider decisions and the ready scene. The platformer continues behind the New Game composer.
- `first-run/providers.js` imports connections selected from the local Hermes inventory.
- `first-run/image.js` chooses the studio's one image provider and model from those Hermes offers: the choice as a card, the others under it grouped by what they still need (a key saved here, a sign-in made in Hermes's own Accounts settings). `first-run/logo.js` draws a provider's logo for both.
- `first-run/settings.js` provides profile, tool, provider and image generation maintenance and the optional Chromatic setup in plugin settings.
- `install/install-status.js` reconciles the install's admission for callers checking whether update or repair can run. `hardware-steps.js` contains the four optional device steps.
