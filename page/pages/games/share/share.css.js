import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const SHARE_CSS = `
.cs-game-actions, .cs-share-actions, .cs-share-game, .cs-share-setup { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.cs-game-actions { align-self: end; }
.cs-share[role=dialog] { position: fixed; inset: 0 0 0 auto; width: min(76vw, 920px); max-width: 100vw; height: 100%; max-height: 100%; display: flex; flex-direction: column; gap: 15px; transform: none; translate: none; border-radius: 0; background: var(--ui-bg-editor); color: var(--ui-text-primary); padding: 20px 22px 0; font-size: 13px; overflow: hidden; }
.cs-share .cs-share-inner { display: flex; flex: 1; flex-direction: column; gap: 14px; min-height: 0; overflow: hidden; padding: 0; }
.cs-share [data-slot=dialog-header] { display: flex; flex-flow: row wrap; align-items: center; gap: 12px; padding-right: 28px; color: var(--ui-text-secondary); }
.cs-share h2, .cs-share h3 { font: 700 22px/1.25 ${DISPLAY}; margin: 0; text-transform: uppercase; color: var(--ui-text-primary); }
.cs-share-body { flex: 1; min-height: 0; overflow: auto; overflow-wrap: anywhere; }
.cs-share-options { display: flex; gap: 3px; padding: 3px; border: 1px solid var(--ui-stroke-secondary); background: var(--ui-bg-secondary); border-radius: 7px; }
.cs-share-options button { color: var(--ui-text-secondary); display: flex; justify-content: center; align-items: center; gap: 8px; border: 1px solid transparent; padding: 6px 10px; cursor: pointer; background: transparent; border-radius: 5px; flex: 1; white-space: nowrap; }
.cs-share-options button:hover { color: var(--ui-text-primary); background: var(--ui-bg-quaternary); }
.cs-share-options [aria-pressed=true] { background: color-mix(in srgb, var(--ui-accent) 21%, transparent); color: var(--ui-text-primary); border-color: color-mix(in srgb, var(--ui-accent) 40%, transparent); }
.cs-share-game { gap: 14px; margin: 4px 0 16px; }
.cs-share-game img { width: 76px; height: 68px; border-radius: 6px; image-rendering: pixelated; }
.cs-share code { font: 12px/1.6 ${MONO}; color: var(--ui-text-secondary); overflow-wrap: anywhere; }
.cs-share-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; justify-content: space-between; border-top: 1px solid var(--ui-stroke-secondary); padding: 7px 0; min-height: 46px; }
.cs-share-row > span { color: var(--ui-text-secondary); }
.cs-share-path { display: flex; justify-content: flex-end; gap: 6px; width: min(62%, 480px); }
.cs-share-row .cs-share-path input { flex: 1; min-width: 0; }
.cs-share-row input, .cs-share-row select { width: min(62%, 480px); padding: 6px 9px; background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 5px; font-size: 13px; color: var(--ui-text-primary); }
.cs-share-row select { width: auto; max-width: 100%; }
.cs-share summary { cursor: pointer; color: var(--ui-accent); padding: 12px 0; }
.cs-share details .cs-share-row { min-height: 32px; font: 12px/1.4 ${MONO}; }
.cs-share-actions { justify-content: space-between; padding: 12px 0; border-top: 1px solid var(--ui-stroke-secondary); }
.cs-share-ok { color: var(--ui-green); display: flex; align-items: center; gap: 6px; }
.cs-share-setup, .cs-share-warn, .cs-share [role=alert] { padding: 7px 0; }
.cs-share-warn { color: var(--ui-yellow, var(--ui-text-secondary)); }
.cs-share [role=alert] { color: var(--ui-red); }
.cs-share-result { display: grid; gap: 16px; margin: auto 0; overflow: auto; }
@media (max-width: 760px) {
  .cs-share[role=dialog] { width: 100vw; padding: 14px 14px 0; }
  .cs-share-row input, .cs-share-path { width: 100%; }
}
`
