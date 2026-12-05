import { MONO } from '#shared/styles/tokens.js'

export const BENCHMARK_CSS = `
/* benchmark: the prompt box and the models box */
.cs-bm-box { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; display: flex; flex-direction: column; gap: 10px; max-width: 860px; padding: 14px 16px 12px; }
.cs-bm-box + .cs-bm-box { margin-top: 14px; }
.cs-bm-prompt:focus-within { border-color: var(--ui-accent); }
.cs-bm-prompt textarea { background: none; border: 0; color: var(--ui-text-primary); font: inherit; font-size: 14px; line-height: 1.55; min-height: 120px; outline: none; padding: 0; resize: vertical; width: 100%; }
.cs-bm-prompt textarea::placeholder, .cs-bm-bar input::placeholder { color: var(--ui-text-quaternary); }
.cs-bm-bar { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-bm-bar select, .cs-bm-bar input { background: var(--ui-bg-quaternary); border: 1px solid transparent; border-radius: 6px; color: var(--ui-text-primary); font: inherit; font-size: 13px; height: 30px; max-width: 260px; min-width: 0; padding: 0 10px; }
.cs-bm-bar input { flex: 1 1 160px; font: 12.5px ${MONO}; }
.cs-bm-bar select:focus-visible, .cs-bm-bar input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-grow { flex: 1; }
.cs-bm-note { color: var(--ui-text-secondary); font-size: 13px; margin: 0; }
/* the models box: its heading with the effort, the lineup's chips, the panel that adds models */
.cs-bm-head { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-bm-head h3, .cs-bm-label { color: var(--ui-text-tertiary); font: 700 11px/1 ${MONO}; letter-spacing: .1em; margin: 0; text-transform: uppercase; }
.cs-bm-count { color: var(--ui-text-quaternary); font: 700 11px/1 ${MONO}; }
.cs-bm-effort { background: var(--ui-bg-quaternary); border-radius: 7px; display: flex; flex-wrap: wrap; padding: 2px; }
.cs-bm-effort button { appearance: none; background: transparent; border: 0; border-radius: 5px; color: var(--ui-text-tertiary); cursor: pointer; font: inherit; font-size: 12px; padding: 3px 9px; }
.cs-bm-effort button:hover { color: var(--ui-text-primary); }
.cs-bm-effort button[aria-checked='true'] { background: var(--ui-bg-secondary); box-shadow: 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); }
.cs-bm-chips { align-items: center; display: flex; flex-wrap: wrap; gap: 6px; }
.cs-bm-chip { align-items: center; background: var(--ui-bg-quaternary); border-radius: 7px; color: var(--ui-text-primary); display: inline-flex; font-size: 13px; gap: 7px; max-width: 100%; min-width: 0; padding: 4px 4px 4px 8px; }
.cs-bm-chip-mark { align-items: center; color: var(--ui-text-tertiary); display: inline-flex; flex: none; font: 800 10px/1 var(--dt-font-sans, inherit); height: 14px; justify-content: center; min-width: 14px; }
.cs-bm-chip-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-chip.missing { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-yellow) 55%, transparent); }
.cs-bm-chip.missing .cs-bm-chip-mark { color: var(--ui-yellow); }
.cs-bm-chip button { align-items: center; appearance: none; background: transparent; border: 0; border-radius: 5px; color: var(--ui-text-quaternary); cursor: pointer; display: inline-flex; height: 20px; justify-content: center; width: 20px; }
.cs-bm-chip button:hover { background: var(--ui-bg-secondary); color: var(--ui-text-primary); }
.cs-bm-panel { border: 1px solid var(--ui-stroke-tertiary); border-radius: 10px; display: flex; height: 320px; min-height: 0; overflow: hidden; }
/* running: the Run bar and the newest batch's models with where each one is */
.cs-bm-run { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; max-width: 860px; }
.cs-bm-runs { display: flex; flex-direction: column; gap: 2px; list-style: none; margin: 0; padding: 0; }
.cs-bm-runs li { align-items: center; border-radius: 6px; color: var(--ui-text-primary); display: flex; font-size: 13px; gap: 12px; justify-content: space-between; padding: 5px 10px; }
.cs-bm-runs li:nth-child(odd) { background: var(--ui-bg-secondary); }
.cs-bm-state { color: var(--ui-text-tertiary); font: 700 11px/1 ${MONO}; letter-spacing: .06em; text-transform: uppercase; }
.cs-bm-runs li[data-state='running'] .cs-bm-state { color: var(--ui-accent); }
`
