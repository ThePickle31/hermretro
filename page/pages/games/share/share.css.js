import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const SHARE_CSS = `
.cs-game-actions, .cs-share-actions, .cs-share-game, .cs-share-setup, .cs-share-review { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.cs-game-actions { align-self: end; }
:root [data-slot=dialog-overlay].cs-share-overlay { backdrop-filter: blur(2px); background: color-mix(in srgb, black 58%, transparent); }
/* Match the SDK portal's specificity without affecting other Hermes dialogs. */
:root [data-slot=dialog-content].cs-share[role=dialog] {
  --share-pad: 30px;
  width: min(648px, calc(100% - 32px)); max-width: none; max-height: calc(100% - 32px);
  inset: 50% auto auto 50%; translate: -50% -50%; height: auto;
  border: 3px solid var(--ui-accent); border-radius: 0; padding: 0;
  background: var(--ui-bg-editor); color: var(--ui-text-primary); font-size: 13px;
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--ui-bg-editor) 70%, transparent), 0 18px 58px color-mix(in srgb, black 50%, transparent);
}
.cs-share .cs-share-inner { display: flex; flex-direction: column; gap: 0; min-height: 0; overflow: hidden; padding: 0; }
.cs-share [data-slot=dialog-header] { align-items: center; text-align: center; gap: 11px; padding: 24px 20px 17px; color: var(--ui-text-secondary); border-bottom: 1px solid var(--ui-stroke-secondary); }
.cs-share [data-slot=dialog-header] h2[data-slot=dialog-title], .cs-share h3 { letter-spacing: normal; font: 700 var(--share-heading, 34px)/1 ${DISPLAY}; margin: 0; text-transform: uppercase; color: var(--ui-text-primary); }
.cs-share h3 { font-size: 22px; margin-bottom: 5px; }
.cs-share-body { min-height: 0; overflow: auto; overscroll-behavior: contain; overflow-wrap: anywhere; padding: 0 var(--share-pad); }
.cs-share-options { display: flex; border: 1px solid var(--ui-stroke-secondary); }
.cs-share-options button, .cs-share-review button, .cs-share-path button, .cs-share-actions button, .cs-share-setup button {
  display: inline-flex; justify-content: center; align-items: center; gap: 7px; font: 700 11px/1.3 ${MONO};
  letter-spacing: .08em; text-transform: uppercase; cursor: pointer; border-radius: 0;
}
.cs-share-options button { background: transparent; color: var(--ui-text-secondary); padding: 7px 12px; }
.cs-share-options button:not([aria-pressed=true]):hover, .cs-share-review button:hover { color: var(--ui-text-primary); }
.cs-share-options [aria-pressed=true] { background: var(--ui-accent); color: var(--ui-bg-editor); }
.cs-share [data-slot=dialog-header] .cs-share-options { gap: 31px; border: 0; }
.cs-share [data-slot=dialog-header] .cs-share-options button { font: 700 17px/1 ${DISPLAY}; letter-spacing: normal; padding: 5px 0; border-bottom: 2px solid transparent; }
.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true] { background: transparent; color: var(--ui-accent); border-color: currentColor; }
.cs-share-game { gap: 14px; padding: 16px 0; }
.cs-share-game .cs-cart { width: 64px; pointer-events: none; }
.cs-share-title { flex: 1; min-width: min(175px, 60%); }
.cs-share-game strong { display: inline-flex; align-items: center; gap: 6px; font: 700 11px/1.4 ${MONO}; color: var(--ui-accent); }
.cs-share-game .cs-share-ok { color: var(--ui-green); }
.cs-share code { font: 12px/1.6 ${MONO}; color: var(--ui-text-secondary); overflow-wrap: anywhere; }
.cs-share-game code { font-size: 11px; }
.cs-share-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; justify-content: space-between; border-top: 1px solid var(--ui-stroke-secondary); padding: 7px 0; min-height: 46px; }
.cs-share-row > span { color: var(--ui-text-secondary); }
.cs-share-body > .cs-share-row > span { font: 700 17px/1.2 ${DISPLAY}; text-transform: uppercase; }
.cs-share-path { display: flex; justify-content: flex-end; gap: 6px; }
.cs-share-row input, .cs-share-path { width: 58%; }
.cs-share-row .cs-share-path input { flex: 1; min-width: 0; }
.cs-share-row input, .cs-share-row select { padding: 6px 9px; height: 32px; background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 0; font: 12px/1.4 ${MONO}; color: var(--ui-text-primary); }
.cs-share-row select { max-width: 100%; }
.cs-share summary { cursor: pointer; color: var(--ui-accent); padding: 12px 0; }
.cs-share-review { position: sticky; top: 0; background: var(--ui-bg-editor); border-top: 1px solid var(--ui-stroke-secondary); justify-content: space-between; padding: 10px 0; }
.cs-share-review button { padding: 8px 0; background: transparent; color: var(--ui-accent); }
.cs-share-review button[aria-expanded=true] { text-decoration: underline; text-underline-offset: 4px; }
.cs-share details .cs-share-row, .cs-share-details .cs-share-row { min-height: 32px; font: 12px/1.4 ${MONO}; }
.cs-share-actions { justify-content: space-between; padding: 14px var(--share-pad); border-top: 1px solid var(--ui-stroke-secondary); }
.cs-share-actions button, .cs-share-path button { color: var(--ui-text-secondary); border: 1px solid var(--ui-stroke-secondary); background: transparent; height: 36px; padding: 0 15px; }
.cs-share-path button { height: 32px; padding: 0 8px; }
.cs-share-actions button:hover, .cs-share-path button:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-share-actions .cs-share-primary { font: 700 16px/1 ${DISPLAY}; letter-spacing: .015em; padding: 0 19px; background: var(--ui-accent); color: var(--ui-bg-editor); border: 0; }
.cs-share-actions .cs-share-primary:hover { background: color-mix(in srgb, var(--ui-accent) 85%, var(--ui-text-primary)); color: var(--ui-bg-editor); }
.cs-share-actions button:disabled { opacity: .5; cursor: default; pointer-events: none; }
.cs-share :is(button, select, input, summary):focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 2px; }
.cs-share-setup, .cs-share-warn, .cs-share [role=alert] { padding: 7px 0; }
.cs-share .cs-share-warn { color: var(--ui-yellow); }
.cs-share [role=alert] { color: var(--ui-red); }
.cs-share-result { display: grid; gap: 16px; padding: 20px var(--share-pad); overflow: auto; overflow-wrap: anywhere; }
.cs-share-result .cs-share-actions { padding: 14px 0 0; }
@media (max-width: 566px), (max-height: 580px) {
  :root [data-slot=dialog-content].cs-share[role=dialog] { --share-pad: 14px; --share-heading: 26px; }
  .cs-share [data-slot=dialog-header] { padding: 14px 16px 12px; gap: 6px; font-size: 12px; }
  .cs-share-game { padding: 10px 0; gap: 10px; }
  .cs-share-game .cs-cart { width: 45px; }
  .cs-share-actions { padding-block: 10px; }
  .cs-share-actions button, .cs-share-actions .cs-share-primary, .cs-share-options button { padding-inline: 8px; }
}
@media (max-width: 480px) {
  .cs-share-row input, .cs-share-path { width: 100%; }
}
`
