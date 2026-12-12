import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const PLAYTEST_CSS = `
.cs-ip-bar .cs-b-bn { color: var(--ui-text-tertiary); margin-left: 5px; }
.cs-ip-aside { width: 220px; }
.cs-ip.narrow .cs-ip-aside { border: 0; width: 100%; }
.cs-pc { align-items: center; background: var(--ui-bg-secondary); border-left: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; justify-content: center; padding: 14px; width: 176px; }
.cs-pc-inner { width: 100%; }
.cs-ip-aside .cs-pc { border: 0; padding: 0; width: 100%; }
.cs-pc-heading { align-items: center; border-bottom: 1px solid var(--ui-stroke-secondary); display: flex; font: 400 16px/1 ${DISPLAY}; gap: 8px; letter-spacing: .025em; padding-bottom: 14px; text-transform: uppercase; }
.cs-pc-heading .codicon { color: var(--ui-accent); }
.cs-pc-row { align-items: center; display: flex; font-size: 12.5px; gap: 6px; justify-content: space-between; padding: 10px 0; }
.cs-pc-row + .cs-pc-row { border-top: 1px solid var(--ui-stroke-tertiary); }
.cs-pc-row:last-child { padding-bottom: 0; }
.cs-pc-name { font-weight: 600; line-height: 1.4; min-width: 0; overflow-wrap: anywhere; }
.cs-pc-name span { color: var(--ui-text-tertiary); display: block; font-size: 11.5px; font-weight: 400; }
.cs-pc-caps { display: grid; flex: none; gap: 4px; max-width: 100%; }
.cs-pc-caps > div { display: flex; flex-wrap: wrap; gap: 3px; }
.cs-pc-caps kbd { background: var(--ui-bg-tertiary); border: 1px solid var(--ui-stroke-secondary); border-bottom-width: 2px; border-radius: 5px; color: var(--ui-text-primary); display: inline-grid; font: 600 11px/1 ${MONO}; height: 23px; min-width: 21px; padding: 0 4px; place-items: center; }
.cs-pc-caps kbd.held { background: var(--ui-accent); border-color: var(--ui-accent); color: white; transform: translateY(1px); }
.cs-ip:not(.narrow) .cs-pc-row:has(.cs-pc-pad) { flex-direction: column; text-align: center; }
.cs-ip:not(.narrow) .cs-pc-caps:has(.cs-pc-pad) { display: flex; gap: 12px; }
.cs-ip:not(.narrow) .cs-pc-caps .cs-pc-pad { display: grid; gap: 2px; grid-template-columns: repeat(3,21px); }
.cs-ip:not(.narrow) .cs-pc-pad kbd:nth-child(2) { grid-area: 1 / 2; }
.cs-ip:not(.narrow) .cs-pc-pad kbd:first-child { grid-area: 2 / 1; }
.cs-ip:not(.narrow) .cs-pc-pad kbd:nth-child(3) { grid-area: 2 / 2; }
.cs-ip:not(.narrow) .cs-pc-pad kbd:last-child { grid-area: 2 / 3; }
/* The game sets the height even with long action descriptions or remapped keys. */
.cs-ip-stage + .cs-pc.stacked { align-items: safe center; contain: size; overflow-y: auto; }
.cs-pc.stacked .cs-pc-heading { border: 0; padding-bottom: 8px; }
.cs-pc.stacked .cs-pc-row { flex-wrap: wrap; font-size: 13px; gap: 6px; padding-top: 12px; }
.cs-pc.stacked .cs-pc-row:has(.cs-pc-pad) { align-items: stretch; text-align: left; }
.cs-pc.stacked .cs-pc-caps:has(.cs-pc-pad) { flex-wrap: wrap; gap: 8px; justify-content: space-between; }
.cs-pc.stacked kbd { height: auto; min-height: 23px; overflow-wrap: anywhere; }
.cs-pc-action { color: var(--ui-text-secondary); flex-basis: 100%; line-height: 1.4; overflow-wrap: anywhere; text-wrap: pretty; }
.cs-ip.narrow .cs-pc { border: 0; border-top: 1px solid var(--ui-stroke-tertiary); padding: 10px; width: 100%; }
.cs-ip.narrow .cs-pc-heading { display: none; }
.cs-ip.narrow .cs-pc-inner { display: flex; flex-wrap: wrap; gap: 8px 14px; justify-content: space-evenly; }
.cs-ip.narrow .cs-pc-row { border: 0; flex-direction: column-reverse; font-size: 11.5px; gap: 4px; padding: 0; text-align: center; }
.cs-ip.narrow .cs-pc-caps { display: flex; gap: 7px; }
.cs-ip.narrow .cs-pc-caps .cs-pc-pad:last-child kbd:nth-child(2) { order: -1; }
.cs-ip.narrow .cs-pc-caps kbd { height: 21px; min-width: 18px; padding: 0 3px; }
.cs-pt-footer, .cs-pt-row, .cs-pt-entry { align-items: center; display: flex; gap: 8px; }
.cs-pt-footer, .cs-pt-row { flex-wrap: wrap; }
.cs-pt-footer, .cs-pt-panel { background: var(--ui-bg-secondary); border: 0; border-top: 1px solid var(--ui-stroke-tertiary); margin: 0; min-width: 0; padding: 10px 14px; }
.cs-pt-footer .cs-b-pm-btn, .cs-pt-panel .cs-b-pm-btn, .cs-pt-editor .cs-b-pm-btn, .cs-pt-panel .cs-b-link, .cs-pt-footer .cs-b-link { align-items: center; display: inline-flex; gap: 6px; }
.cs-pt-note { color: var(--ui-text-secondary); flex: 1 1 110px; font-size: 12px; overflow-wrap: anywhere; }
.cs-pt-note + .cs-grow { display: none; }
.cs-pt-badge { background: color-mix(in srgb, var(--ui-accent) 18%, transparent); border-radius: 5px; font: 600 11px ${MONO}; padding: 2px 5px; }
.cs-pt-panel { display: flex; flex-direction: column; gap: 12px; padding: 14px 16px; scroll-margin-block: 12px; }
.cs-pt-panel .cs-b-pm-review { flex-wrap: wrap; }
.cs-pt-panel .cs-b-pm-review > b { font-size: 17px; }
.cs-pt-progress { color: var(--ui-text-tertiary); font: 11px ${MONO}; }
.cs-pt-question { font-size: 14.5px; font-weight: 600; line-height: 1.4; overflow-wrap: anywhere; }
.cs-pt-panel .cs-b-sugg-chip { font-size: 12.5px; overflow-wrap: anywhere; padding: 6px 12px; }
.cs-pt-panel .cs-b-sugg-chip[aria-pressed=true] { background: color-mix(in srgb, var(--ui-accent) 15%, transparent); border: 1px solid var(--ui-accent); color: var(--ui-text-primary); }
.cs-pt-entry { background: var(--ui-bg-editor); border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); padding: 8px 10px; }
.cs-pt-entry:focus-within { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-pt-entry textarea { background: none; border: 0; color: inherit; flex: 1; font: inherit; min-width: 0; outline: none; padding: 0; resize: vertical; }
.cs-pt-thumb { flex: none; position: relative; width: 50px; }
.cs-pt-thumb img, .cs-pt-image img { border-radius: 5px; display: block; image-rendering: pixelated; width: 100%; }
.cs-pt-answer { border-bottom: 1px solid var(--ui-stroke-tertiary); padding: 10px 0; }
.cs-pt-answer .cs-grow { min-width: 80px; overflow-wrap: anywhere; white-space: pre-wrap; }
.cs-pt-list { max-height: 260px; overflow-y: auto; }
.cs-pt-list .cs-b-pm-eyebrow { display: block; margin: 10px 0 5px; }
.cs-pt-check { align-items: center; background: none; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; gap: 8px; justify-content: space-between; overflow-wrap: anywhere; padding: 7px; text-align: left; width: 100%; }
.cs-pt-check:hover { background: var(--ui-bg-tertiary); color: var(--ui-text-primary); }
.cs-ip-stage.marking { position: relative; }
.cs-ip-stage.marking .cs-ip-screen { visibility: hidden; }
.cs-pt-editor { align-items: center; container-type: size; background: var(--ui-bg-editor); display: flex; flex-direction: column; gap: 12px; inset: 0; justify-content: center; padding: 12px; position: absolute; }
.cs-pt-image { aspect-ratio: 10 / 9; background: transparent; border: 0; cursor: crosshair; display: block; padding: 0; position: relative; width: min(100cqw, calc((100cqh - 48px) * 10 / 9)); }
.cs-pt-pin { background: color-mix(in srgb, var(--ui-accent) 15%, transparent); border: 2px solid white; border-radius: 4px; box-shadow: 0 0 0 2px var(--ui-accent); height: 8%; left: 50%; pointer-events: none; position: absolute; top: 50%; transform: translate(-50%,-50%); width: 7.2%; }
.cs-pt-pin .cs-ip-n { box-shadow: 0 0 0 1px white; position: absolute; right: -10px; top: -10px; }
.cs-pt-thumb .cs-pt-pin { background: var(--ui-accent); border-radius: 50%; height: 8px; width: 8px; }
.cs-pt-thumb .cs-ip-n { display: none; }
@container (max-width: 460px) {
  .cs-ip-bar .cs-b-bn, .cs-ip-bar .cs-ip-sep { display: none; }
  .cs-ip-bar { gap: 1px; padding-left: 8px; }
  .cs-ip-bar .cs-ip-btn { padding: 0 5px; }
  .cs-pt-panel, .cs-pt-footer { padding: 10px; }
  .cs-pt-row, .cs-pt-footer, .cs-pt-panel .cs-b-pm-review { gap: 5px; }
  .cs-pt-panel .cs-b-sugg-chip { font-size: 11.5px; padding: 5px 8px; }
  .cs-pt-panel .cs-b-pm-btn { padding: 8px; }
}
`
