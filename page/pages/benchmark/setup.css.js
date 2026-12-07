import { MONO } from '#shared/styles/tokens.js'

export const SETUP_CSS = `
.cs-bm-title { margin-top: 10px; text-align: center; }
.cs-bm-box, .cs-bm-history { align-self: center; max-width: 900px; min-width: 0; width: 100%; }
.cs-bm-box { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 14px; display: flex; flex-direction: column; }
.cs-bm-box:focus-within { border-color: color-mix(in srgb, var(--ui-accent) 70%, transparent); }
.cs-bm-box .cs-bm-bar { margin-top: 0; padding: 10px 12px; }
.cs-bm-bar > .cs-bm-note { flex-basis: 100%; order: 1; }
.cs-bm-prompt > .cs-bm-bar, .cs-bm-lineup { border-bottom: 1px solid var(--ui-stroke-tertiary); }
.cs-bm-prompt textarea { background: none; border: 0; box-sizing: border-box; color: var(--ui-text-primary); display: block; field-sizing: content; font: inherit; font-size: 14.5px; line-height: 1.6; max-height: 420px; min-height: 150px; outline: none; padding: 16px 18px; resize: none; width: 100%; }
.cs-bm-box > .cs-bm-models { border-top: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; }
.cs-bm-lineup { align-items: flex-start; display: flex; flex-wrap: wrap; gap: 12px 14px; padding: 12px 14px; }
.cs-bm-lineup h3, .cs-bm-history h3 { color: var(--ui-text-tertiary); font-size: 11.5px; font-weight: 600; margin: 0; }
.cs-bm-lineup h3 { line-height: 28px; white-space: nowrap; }
.cs-bm-lineup .cs-bm-chips { flex: 1; min-width: 200px; }
.cs-bm-lineup .cs-bm-panel { flex-basis: 100%; }
.cs-bm-lineup h3 b { color: var(--ui-text-quaternary); font: 600 11px ${MONO}; margin-left: 6px; }
.cs-bm-history { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
.cs-bm-cards { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); list-style: none; margin: 0; padding: 0; }
.cs-bm-card { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; display: grid; gap: 10px 12px; grid-template-areas: 'strip tick' 'open open'; grid-template-columns: minmax(0, 1fr) auto; padding: 14px; position: relative; }
.cs-bm-card:hover { border-color: color-mix(in srgb, var(--ui-accent) 55%, transparent); }
.cs-bm-card input { accent-color: var(--ui-accent); grid-area: tick; margin: 0; position: relative; z-index: 2; }
.cs-bm-strip { display: flex; flex-wrap: wrap; gap: 4px; grid-area: strip; min-width: 0; }
.cs-bm-strip .cs-cart { width: 40px; }
.cs-bm-open { all: unset; cursor: pointer; display: grid; gap: 8px 10px; grid-area: open; grid-template-columns: minmax(0, 1fr) auto; min-width: 0; }
.cs-bm-open::after { border-radius: 12px; content: ''; inset: -1px; position: absolute; z-index: 1; }
.cs-bm-open:focus-visible::after { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-open b { color: var(--ui-text-primary); font-size: 13.5px; font-weight: 600; grid-column: 1 / -1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-open span { color: var(--ui-text-tertiary); font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-open .cs-bm-state { font-family: inherit; font-size: 11.5px; font-weight: 600; letter-spacing: normal; text-transform: none; }
`
