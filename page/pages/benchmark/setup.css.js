import { MONO } from '#shared/styles/tokens.js'

const GROUND_FALLBACK = '96px'
const GLASS = '-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);'
const SOLID = 'background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);'

export const SETUP_CSS = `
.cs-bm-setup { align-items: center; display: flex; flex: 1; flex-direction: column; gap: 28px; }
.cs-bm-setup > * { max-width: 780px; width: 100%; }
.cs-bm-title { margin-top: 18px; text-align: center; text-shadow: 0 2px 0 color-mix(in srgb, var(--cs-bm-page) 70%, black), 0 0 18px var(--cs-bm-page), 0 0 6px var(--cs-bm-page); }
.cs-bm-box { ${GLASS} border-radius: 20px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; gap: 10px; padding: 14px; position: relative; z-index: 1; }
.cs-bm-box:focus-within { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 70%, transparent); }
.cs-bm-prompt { align-items: flex-start; display: flex; flex-direction: column; gap: 6px; }
.cs-bm-prompt textarea { background: none; border: 0; box-sizing: border-box; color: var(--ui-text-primary); display: block; field-sizing: content; font: inherit; font-size: 16px; line-height: 1.65; max-height: min(420px, 38svh); min-height: 120px; outline: none; padding: 4px 12px 10px; resize: none; width: 100%; }
.cs-bm-prompt textarea::placeholder, .cs-bm-naming input::placeholder { color: var(--ui-text-quaternary); }
.cs-bm-foot { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-bm-pop { display: inline-flex; max-width: 100%; position: relative; }
.cs-bm-name, .cs-bm-pill { align-items: center; appearance: none; border: 0; color: var(--ui-text-primary); cursor: pointer; display: inline-flex; font: inherit; max-width: 100%; min-width: 0; }
.cs-bm-name { background: transparent; border-radius: 8px; color: var(--ui-text-secondary); font-size: 13px; font-weight: 600; gap: 6px; padding: 5px 9px; }
.cs-bm-name:hover:not(:disabled), .cs-bm-name[aria-expanded='true'] { background: var(--cs-bm-soft); color: var(--ui-text-primary); }
.cs-bm-name:disabled { cursor: default; opacity: .5; }
.cs-bm-name > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-pill { background: var(--ui-bg-quaternary); border-radius: 999px; font-size: 13.5px; font-weight: 500; gap: 9px; height: 38px; padding: 0 14px; }
.cs-bm-pill:hover, .cs-bm-pill[aria-expanded='true'] { box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); }
.cs-bm-pill > .codicon:last-child { color: var(--ui-text-tertiary); }
.cs-bm-name:focus-visible, .cs-bm-pill:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-marks { display: inline-flex; margin-left: -6px; }
.cs-bm-marks i { align-items: center; background: var(--ui-bg-elevated); border-radius: 50%; box-shadow: 0 0 0 2px var(--ui-bg-quaternary); display: inline-flex; height: 26px; justify-content: center; width: 26px; }
.cs-bm-marks i + i { margin-left: -7px; }
.cs-bm-marks .cs-bm-chip-mark { height: 15px; min-width: 15px; }
.cs-bm-menu { ${SOLID} border: 1px solid var(--ui-stroke-secondary); border-radius: 14px; box-shadow: 0 18px 50px color-mix(in srgb, black 45%, transparent); display: flex; flex-direction: column; left: 0; max-width: min(380px, calc(100cqi - 64px)); min-width: 230px; padding: 6px; position: absolute; top: calc(100% + 6px); z-index: 5; }
.cs-bm-choices { display: flex; flex-direction: column; max-height: 204px; overflow-y: auto; }
.cs-bm-menu.up { bottom: calc(100% + 6px); min-width: 170px; top: auto; }
.cs-bm-menu button[role^='menuitem'] { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 9px; color: var(--ui-text-primary); cursor: pointer; display: flex; flex: none; font: inherit; font-size: 13.5px; gap: 8px; min-height: 34px; overflow-wrap: anywhere; padding: 6px 12px 6px 8px; text-align: left; }
.cs-bm-menu button[role^='menuitem']:hover:not(:disabled), .cs-bm-menu button[role^='menuitem']:focus-visible { background: var(--cs-bm-soft); outline: none; }
.cs-bm-menu button[role^='menuitem']:disabled { color: var(--ui-text-quaternary); cursor: default; }
.cs-bm-menu hr { border: 0; border-top: 1px solid var(--ui-stroke-tertiary); margin: 6px 4px; width: auto; }
.cs-bm-tick { color: var(--ui-accent); display: inline-flex; flex: none; width: 16px; }
.cs-bm-naming { align-items: center; display: flex; gap: 6px; padding: 2px; }
.cs-bm-naming input { background: var(--ui-bg-quaternary); border: 1px solid transparent; border-radius: 8px; color: var(--ui-text-primary); flex: 1; font: inherit; font-size: 13px; height: 32px; min-width: 0; padding: 0 10px; }
.cs-bm-menu .cs-bm-note { color: var(--ui-text-primary); overflow-wrap: anywhere; padding: 6px 8px 4px; }
.cs-bm-naming input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-sheet { max-width: none; width: min(720px, calc(100vw - 32px)); }
.cs-bm-sheet .cs-bm-panel { height: min(340px, 44svh); }
.cs-bm-shelf { --cs-bm-cap: 40px; align-items: flex-end; display: flex; gap: 40px; margin-bottom: calc(var(--cs-at-ground, ${GROUND_FALLBACK}) - var(--cs-bm-cap) - var(--cs-bm-foot)); margin-top: auto; max-width: 100%; padding-top: 12px; width: auto; }
.cs-bm-stack, .cs-bm-all-open { align-items: center; display: flex; flex: none; flex-direction: column; position: relative; text-align: center; }
.cs-bm-stack .cs-bm-strip { display: flex; transition: transform .16s ease; }
.cs-bm-stack .cs-cart { filter: drop-shadow(0 6px 6px color-mix(in srgb, black 45%, transparent)); width: 84px; }
.cs-bm-stack .cs-cart + .cs-cart { margin-left: -62px; }
.cs-bm-stack:has(.cs-bm-open:hover) .cs-bm-strip, .cs-bm-stack:has(.cs-bm-open:focus-visible) .cs-bm-strip { transform: translateY(-8px); }
@media (prefers-reduced-motion: reduce) { .cs-bm-stack .cs-bm-strip { transition: none; } }
.cs-bm-open, .cs-bm-all-open { appearance: none; background: transparent; border: 0; color: var(--ui-text-primary); cursor: pointer; font: inherit; padding: 0; }
.cs-bm-open::after { content: ''; inset: 0; position: absolute; z-index: 1; }
.cs-bm-open:focus-visible::after, .cs-bm-all-open:focus-visible { border-radius: 8px; outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-bm-open:focus-visible { outline: none; }
.cs-bm-stack .cs-bm-open, .cs-bm-all-open > b { align-items: center; box-sizing: border-box; display: flex; flex-direction: column; gap: 2px; height: var(--cs-bm-cap); padding-top: 4px; }
.cs-bm-stack b, .cs-bm-stack .cs-bm-state, .cs-bm-all-open > b { font-size: 12.5px; font-weight: 600; line-height: 17px; }
.cs-bm-stack b, .cs-bm-stack .cs-bm-state { background: color-mix(in srgb, var(--cs-bm-page) 80%, transparent); max-width: 160px; overflow: hidden; padding: 0 6px; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-stack .cs-bm-state, .cs-bm-listed .cs-bm-state { font-family: inherit; font-size: 11.5px; letter-spacing: normal; line-height: 15px; text-transform: none; }
.cs-bm-all-tile { align-items: center; aspect-ratio: 299 / 340; background: color-mix(in srgb, var(--cs-bm-page) 55%, transparent); border: 2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary)); border-radius: 6px; box-sizing: border-box; color: var(--ui-text-secondary); display: grid; font: 700 18px ${MONO}; justify-content: center; width: 84px; }
.cs-bm-all-open:hover .cs-bm-all-tile { border-color: var(--ui-accent); color: var(--ui-accent); }
.cs-bm-all-batches { align-self: center; display: flex; flex-direction: column; gap: 14px; max-width: 900px; min-width: 0; width: 100%; }
.cs-bm-rows { display: flex; flex-direction: column; list-style: none; margin: 0; padding: 0; }
.cs-bm-listed { align-items: center; border-radius: 10px; display: grid; gap: 20px; grid-template-columns: minmax(0, 1fr) fit-content(45%) 130px; padding: 13px 10px; position: relative; }
.cs-bm-listed.picking { grid-template-columns: auto minmax(0, 1fr) fit-content(45%) 130px; }
.cs-bm-listed + .cs-bm-listed { border-top: 1px solid var(--ui-stroke-tertiary); }
.cs-bm-listed:hover { background: var(--cs-bm-soft); }
.cs-bm-listed input { accent-color: var(--ui-accent); margin: 0; position: relative; z-index: 2; }
.cs-bm-listed .cs-bm-open { display: flex; flex-direction: column; min-width: 0; text-align: left; }
.cs-bm-listed .cs-bm-open b { font-size: 14.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-listed .cs-bm-open span { color: var(--ui-text-tertiary); font-size: 12.5px; }
.cs-bm-listed .cs-bm-strip { display: flex; flex-wrap: wrap; gap: 5px; justify-content: flex-end; }
.cs-bm-listed .cs-cart { width: 30px; }
.cs-bm-listed .cs-bm-state { font-weight: 600; text-align: right; }
`
