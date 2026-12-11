# The settings menu

The header's Settings button opens OPTIONS over the page area: tabs along the top, rows under them, ↑↓ rows, ←→
values (or tabs, from the tab bar above the first row), ↵ opens, Esc goes back. A tab or a screen only says which
rows it shows; the menu draws them, moves the cursor, takes the keys and writes the hints in the foot. The studio page
keys the menu by the routing visit (`activeVisit` in `#app/routing.js`), so a connection or profile switch, even away and
back at once, drops every open screen, dialog and draft.

## Layout

```
page/app/options/
  menu/               the menu itself: options-menu.js (tabs, screens, keys, hints), option-rows.js (drawing rows, footHints),
                      options-dialog.js (OptionsDialog, for `dialog`), options.css.js, settings-button.js
  rows.js             every row kind
  hermes-setting.js   useHermesSetting: a toggle row for one of hermretro's plugin settings in Hermes
  tabs.js             the tab list, one line per tab
  game/               game.js (GAME_TAB), model-screen.js (MODEL_SCREEN)
  chromatic/          chromatic.js (CHROMATIC_TAB), setup-screen.js (SETUP_SCREEN)
  studio/             studio.js (STUDIO_TAB), providers-screen.js, images-screen.js, reset-screen.js, notify-error.js
  player/ look/ labs/ one file each: player.js, look.js, labs.js
```

A tab is `{ id, label, useRows }`, a screen `{ title, useRows }`, each exported from its own file. `useRows({ ctx,
studio, back })` is a hook and returns `{ rows, start?, beside?, below?, dialog? }`:

| Key | What it is |
|---|---|
| `rows` | the rows, top to bottom; a falsy entry is dropped, so write `cond && screenRow(...)` |
| `start` | the row the cursor starts on (a screen; default the first); it places the cursor until the first move, or until a row is run or opened |
| `beside` | an element shown to the right of the rows (Player's device art) |
| `below` | an element shown under them (Look's background preview) |
| `dialog` | an element shown over the box: a confirm or a form; the keys pressed inside it never reach the menu, so it handles its own Esc; the tabs, rows and foot behind it are inert; `OptionsDialog({ title, onCancel, onSubmit?, actions, children })` from `menu/options-dialog.js` draws one, keeps Tab and Shift+Tab inside it, and its Esc cancels |

The foot's hints come from the rows: ↑↓ Move when there is somewhere to move (two places among the rows and a tab's
tab bar) or, while the cursor is hidden, a row to show, ←→ Change when a row changes, ↵ Open when a row runs or opens a screen, ↵ Choose when the rows are list
items (or the first item's `verb`), and Esc Back always. Running or opening a row, by key, by a click on the row or by a click on its ▶, puts the
cursor on it first. Moving the mouse over a row points the cursor at it; a row the keys scroll under a still mouse is not pointed.
The cursor is remembered apart from whether it shows: it shows while the mouse is over its row or after a key the menu takes,
goes the moment the mouse leaves that row, and the menu, a tab clicked and a screen a click opens start with nothing shown. While
nothing shows, ↑ or ↓ shows the remembered row without moving, and ← and → are left alone. On a row that is not the highlighted
one, a focused button's Enter keydown and Space keyup are cancelled, so the keys never act on it; a click of any kind acts.
A touch leaving a row keeps it. A button the mouse focused gives its focus back to the box when the mouse
leaves its row, whatever key was pressed since; a button the keys focused keeps it.
A screen opened by a mouse click (`detail > 0`) starts hidden, one opened by a key shown.

The tabs: Game (the defaults for new games: Start with, the Model screen listing every signed-in model, effort,
Fast, Playable copy), Player (the inline player's choices beside the skin's device art around the newest game's
picture), Look (the background, previewed below), Chromatic (the hardware tools switch and Set up my Chromatic, whose
Set up screen lists the hardware steps from `#app/setup/steps.js` with their states, each running the action the
set-up steps run), Studio (Auto update, the version, the Providers and Images screens over the first-run pickers' hooks in `#app/setup/first-run/` (a provider picker opens its own visit with `manage_providers`, sends its token on every call, and outside a first run skips that visit when it closes), the game tools' check and repair, the studio profile's repair when it needs one, Remove downloaded tools, and the Reset screen over `studio.reset`, the studio page's own `#app/reset/use-reset.js`, with a typed confirmation; the page draws the reset's progress and result, so they stay up when the menu closes) and Labs (the Benchmark page's switch and Custom games, which the backend alone reads when a New Game starts or another studio chat has its first turn).

## Add a setting

One line in a tab's `rows`, from `#app/options/rows.js`. Every kind takes `gap: true` (a space above it) and
`tone` (`good`, `warn` or `danger`), which colours its value; a list entry that is picked or not keeps ✓ and its own colours.
Every kind also takes `note`, a short quiet line under its label that wraps when the menu is narrow (the Reset screen's reason a part is locked or goes anyway).

| Helper | Shows | Notes |
|---|---|---|
| `choiceRow({ id, label, choices, current, choose, locked })` | ◀ value ▶ | `choices` are `{ id, label }`; `choose(id)`; `locked` shows the value with no arrows |
| `toggleRow({ id, label, on, set, locked })` | ◀ On/Off ▶ | `set(boolean)` |
| `actionRow({ id, label, value, run })` | value ▶ | ↵ or a click on its ▶ runs `run`; a null `run` shows no ▶ |
| `screenRow({ id, label, value, screen })` | value ▶ | ↵ or a click opens `screen` |
| `infoRow({ id, label, value })` | value | read-only |
| `itemRow({ id, label, value, picked, choose, verb, choices, current, switchTo })` | ✓ value | an entry of a list screen, chosen with ↵ or a click; `verb` names ↵ in the hints (default Choose); `choices`, `current` and `switchTo` give it ←→ as `choiceRow`; a `picked` that is not a boolean shows the value plain, in its `tone` |

## Add a tab

1. A folder `page/app/options/<name>/` with `<name>.js` exporting `<NAME>_TAB = { id, label, useRows }`.
2. One line in `tabs.js`: its place in `OPTION_TABS`.
3. A test, `tests/page/page-options-<name>.test.mjs`: open the menu, click the tab, read its rows and press its keys.

## Add a sub-screen

A file in the tab's folder exporting `<NAME>_SCREEN = { title, useRows }`, and a `screenRow` pointing at it. The
menu titles it `Options › <title>`, Esc comes back to the row that opened it, and `useRows` gets `back` to return
by itself (as the Model screen does after a choice); `back` closes only that screen, and only while it is on top.

## Save a setting

- **Per browser:** a prefs atom in plugin storage, as `#app/look.js` (`useLook`) or the player's `usePlayerPrefs`;
  the row's `choose` writes it.
- **In Hermes:** `useHermesSetting({ studio, setting, label, forcedOn, gap })` with the setting's key from
  `plugin.yaml`. It reads the status answer and writes with `plugin_setting`, then reads the status again; it shows
  no value and cannot change while the status has none, and `forcedOn` shows On, locked (as Labs does for a flag the
  environment turns on).

## Tests

`tests/page/page-options-rows.test.mjs` reads the sources: the row kinds, the hints, the tones drawn and a dialog's keys;
`page-options-hover.test.mjs` too: the mouse pointing a row, the hidden cursor, the keys that show it and the focus a row's
button keeps or gives back. The others drive the built
bundle (`node tools/bundle/bundle.mjs` first): `page-options.test.mjs` (the menu: keys, tabs, values, saving, the
Player and Look tabs), `page-options-labs.test.mjs` (a Hermes setting's row: its value, the write, a refusal),
`page-options-game.test.mjs` (the Game tab, the Model screen, New Game following them),
`page-options-chromatic.test.mjs` (the Chromatic tab, its progress, the Set up screen's states and actions), `page-options-studio.test.mjs` (the Studio tab, its repairs and removal, the Providers, Images and Reset screens and the typed reset), `page-options-studio-guards.test.mjs` (an inert menu behind a dialog, a changed reset plan, a reset outliving the menu, a connection switch), `page-options-studio-load.test.mjs` (a failed image provider search, the image provider in use), `page-options-providers.test.mjs` (the Providers screen: its visit, import, leaving, a sign-in left behind, another window's picker, a refusal and a failed search offering Refresh, a gateway switch mid-visit),
`page-options-model-late.test.mjs` and `page-options-model-screen.test.mjs` (the Model screen's cursor, an effort the
next model does not allow, clicks and focus). A new tab or screen gets its own `page-options-<name>.test.mjs`.
