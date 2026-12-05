// Classes every page shares.
import PIXEL_FONT from './hermretro-pixel.glyphs'
import { DISPLAY, MONO } from './tokens.js'

// A heading's letters get a one-pixel edge and a two-step drop, each a copy of the glyph moved by whole font pixels
// (.08em): the edge in every direction, then the edged shape moved down and right by one and by two. Each offset is
// drawn once, by the layer nearest the letter.
const STEP = 0.08
const AROUND = [-1, 0, 1].flatMap(x => [-1, 0, 1].map(y => [x, y]))
const LAYERS = [[0, 'var(--cs-word-edge)'], [1, 'var(--cs-word-drop)'], [2, 'var(--cs-word-drop-far)']]
const drawn = new Set(['0,0'])
const wordShadow = LAYERS.flatMap(([depth, colour]) =>
  AROUND.map(([x, y]) => [x + depth, y + depth])
    .filter(([x, y]) => !drawn.has(`${x},${y}`) && drawn.add(`${x},${y}`))
    .map(([x, y]) => `${+(x * STEP).toFixed(2)}em ${+(y * STEP).toFixed(2)}em 0 ${colour}`)
).join(', ')

export const BASE_CSS = `
@font-face { font-display: block; font-family: 'Hermretro Pixel'; font-weight: 100 900; src: url(${PIXEL_FONT}) format('truetype'); }
.cs-page { container-type: inline-size; box-sizing: border-box; color: var(--ui-text-primary); display: flex; flex-direction: column; font-size: 13px; line-height: 1.55; min-height: 100%; overflow-x: clip; position: relative; width: 100%; }
.cs-page *, .cs-page *::before, .cs-page *::after { box-sizing: border-box; }
.cs-eyebrow { align-items: center; color: var(--ui-text-tertiary); display: flex; flex-wrap: wrap; font: 700 10.5px/1.3 ${MONO}; gap: 4px 10px; letter-spacing: .14em; margin: 0; text-transform: uppercase; }
.cs-accent { color: var(--ui-accent); }
.cs-word { --cs-word-edge: var(--ui-bg-editor); --cs-word-drop: color-mix(in srgb, var(--ui-text-primary) 22%, var(--ui-bg-editor)); --cs-word-drop-far: color-mix(in srgb, var(--ui-text-primary) 12%, var(--ui-bg-editor)); color: var(--ui-text-primary); font-family: ${DISPLAY}; font-weight: 700; line-height: 1.04; margin: 0; text-transform: uppercase; text-wrap: balance; }
.cs-word, .cs-word * { text-shadow: ${wordShadow}; }
.cs-word .cs-accent { --cs-word-drop: color-mix(in srgb, var(--ui-accent) 45%, var(--ui-bg-editor)); --cs-word-drop-far: color-mix(in srgb, var(--ui-accent) 28%, var(--ui-bg-editor)); }
.cs-title { font-size: clamp(28px, 3.4cqi, 60px); }
.cs-lede { color: var(--ui-text-secondary); font-size: 14px; line-height: 1.6; margin: 0; max-width: 62ch; text-wrap: pretty; }
.cs-small { color: var(--ui-text-tertiary); font-size: 12px; line-height: 1.55; margin: 0; }
.cs-faint { color: var(--ui-text-quaternary); font-size: 11.5px; line-height: 1.5; margin: 0; overflow-wrap: anywhere; }
.cs-mono { font-family: ${MONO}; }
.cs-row { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-col { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.cs-grow { flex: 1; }
.cs-error { color: var(--ui-red); font: 12px/1.5 ${MONO}; margin: 0; overflow-wrap: anywhere; white-space: pre-wrap; }
.cs-warn { color: var(--ui-yellow); }
.cs-bad { color: var(--ui-red); }
.cs-good { color: var(--ui-green); }
.cs-facts { display: grid; gap: 9px 22px; grid-template-columns: max-content 1fr; margin: 0; }
.cs-facts dt { color: var(--ui-text-tertiary); font: 700 10px/2 ${MONO}; letter-spacing: .12em; text-transform: uppercase; }
.cs-facts dd { color: var(--ui-text-secondary); margin: 0; }
.cs-foot { border-top: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 10px; padding-top: 16px; }
.cs-screen { aspect-ratio: 10 / 9; background: var(--ui-bg-tertiary); display: block; image-rendering: pixelated; object-fit: cover; width: 100%; }
.cs-screen.ph { align-content: center; color: var(--ui-text-quaternary); display: grid; font: 700 10px/1.4 ${MONO}; letter-spacing: .1em; padding: 10px; text-align: center; text-transform: uppercase; }
.cs-link { all: unset; color: var(--ui-accent); cursor: pointer; font: 700 10px ${MONO}; letter-spacing: .12em; text-transform: uppercase; }
.cs-link:hover { text-decoration: underline; text-underline-offset: 3px; }
.cs-link:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
`
