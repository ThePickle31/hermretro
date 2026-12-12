# shared: what every page and the shell use

**Holds:** `storage.js` (the page's storage read and written without throwing), `ui/` (small components: page head, buttons, text and chips in `text.jsx`, links and revealing a path, time and elapsed timers in `time.js`, the app background behind an element, watching an element's size, moving focus with the arrow keys),
`styles/` (the design tokens, the base and narrow-pane rules, and `hermretro-pixel.glyphs`, the headings' pixel font, drawn as text and made into a font by the bundle; `app/style.js` composes the stylesheet), `art/`
(the PNGs, embedded as data URLs; `art/providers/index.js` the brand table of the official provider logos the model picker shows, whose files the backend sends: `art/` at the repository root) and `player/` (the frame layer every player surface uses: the bridge, the
protocol with the frame, values from the frame checked before use, the live-player lock).

**Tabs, events, slots:** none. shared/ is the bottom layer: it imports only `#sdk` and `#shared/`, never
`#app/` or `#pages/` (`tools/bundle/lint-rules.mjs`). Code that needs the backend or a chat belongs in
`app/` (page-wide) or in the page that uses it.

**Tests:** `tests/page/build-player.test.mjs` (frame values, protocol, targets), `tests/page/watch-size.test.mjs`; the page tests cover the rest
through the bundle.

## Adding a tab

Tabs belong to a page: see "Adding a tab here" in that page's README.md.
