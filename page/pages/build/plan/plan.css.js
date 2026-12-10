import { DISPLAY, MONO } from '#shared/styles/tokens.js'

export const PLAN_CSS = `
.cs-b-plan { display: flex; flex: 1; justify-content: center; min-height: 0; }
.cs-b-plan-main { display: flex; flex: 1; flex-direction: column; max-width: calc(var(--cs-b-width) + 120px); min-height: 0; min-width: 0; }
.cs-b-pm-head { align-items: center; container-type: inline-size; display: flex; flex: 1; gap: 12px; min-width: 0; }
.cs-b-pm-tag { color: var(--ui-accent); font: 700 10px/1 ${MONO}; letter-spacing: .14em; text-transform: uppercase; }
.cs-b-pm-track { display: flex; flex: 1; gap: 2px; list-style: none; margin: 0; min-width: 0; overflow: hidden; padding: 0; }
.cs-b-pm-track li { align-items: center; color: var(--ui-text-quaternary, var(--ui-text-tertiary)); display: flex; flex: none; font: 600 10px/1 ${MONO}; gap: 6px; letter-spacing: .08em; padding: 6px 8px; text-transform: uppercase; }
.cs-b-pm-track li i { background: currentColor; display: block; height: 6px; opacity: .5; width: 6px; }
.cs-b-pm-track li.done { color: var(--ui-green); }
.cs-b-pm-track li.now { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: inset 0 0 0 1px var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-pm-track li.now i { background: var(--ui-accent); opacity: 1; }
.cs-b-pm-quiet { appearance: none; background: transparent; border: 0; color: var(--ui-text-tertiary); cursor: pointer; flex: none; font: inherit; font-size: 12.5px; padding: 6px 4px; }
.cs-b-pm-quiet:hover { color: var(--ui-text-primary); }
.cs-b-pm-eyebrow { color: var(--ui-text-tertiary); font: 700 10px/1 ${MONO}; letter-spacing: .14em; text-transform: uppercase; }
.cs-b-pm-tail { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; position: relative; }
.cs-b-pm-card { background: var(--ui-bg-secondary); box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; flex-direction: column; font-size: 13.5px; gap: 12px; padding: 14px 16px; position: relative; }
.cs-b-pm-card h3 { font: 400 20px/1.1 ${DISPLAY}; letter-spacing: .02em; margin: 0; text-transform: uppercase; }
.cs-b-pm-card kbd { background: var(--ui-bg-editor); border-radius: 4px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); font: 600 11px/1 ${MONO}; margin-right: 4px; padding: 4px 6px; }
.cs-b-pm-brief > p { color: var(--ui-text-secondary); line-height: 1.55; margin: 0; }
.cs-b-pm-part { display: flex; flex-direction: column; gap: 8px; }
.cs-b-pm-part ul { display: flex; flex-direction: column; gap: 3px; line-height: 1.45; list-style: square; margin: 0; padding-left: 16px; }
.cs-b-pm-ctl { border-collapse: collapse; width: 100%; }
.cs-b-pm-ctl th { color: var(--ui-text-tertiary); font-size: 12px; font-weight: 400; padding: 0 0 6px; text-align: left; }
.cs-b-pm-ctl td { border-top: 1px solid var(--ui-stroke-tertiary); padding: 5px 0; }
.cs-b-pm-ctl td:first-child { width: 30%; }
.cs-b-pm-ctl td:nth-child(2) { width: 40%; }
.cs-b-pm-ctl td.wide { color: var(--ui-text-secondary); }
.cs-b-pm-rows { display: grid; gap: 7px 16px; grid-template-columns: max-content 1fr; margin: 0; }
.cs-b-pm-rows dt { color: var(--ui-text-tertiary); font-size: 12.5px; }
.cs-b-pm-rows dd { line-height: 1.45; margin: 0; }
.cs-b-pm-shots { display: grid; gap: 12px; grid-template-columns: repeat(3, 1fr); }
.cs-b-pm-shots.n1 { grid-template-columns: minmax(0, 320px); }
.cs-b-pm-shots.n2 { grid-template-columns: repeat(2, 1fr); }
.cs-b-pm-shot { appearance: none; background: transparent; border: 0; color: inherit; display: flex; flex-direction: column; font: inherit; gap: 7px; min-width: 0; padding: 0; text-align: left; }
button.cs-b-pm-shot { cursor: pointer; }
.cs-b-pm-shot > img { background: var(--ui-bg-editor); display: block; image-rendering: pixelated; width: 100%; }
.cs-b-pm-shot b { font-weight: 600; }
.cs-b-pm-shot > span { color: var(--ui-text-tertiary); font-size: 12.5px; line-height: 1.4; }
.cs-b-pm-shot.pick > img, .cs-b-pm-shot.pick > .cs-cart { outline: 2px solid var(--ui-accent); outline-offset: 3px; }
.cs-b-pm-shot .cs-cart { pointer-events: none; }
.cs-b-pm-letter { color: var(--ui-accent); font: 400 16px/1 ${DISPLAY}; margin-right: 8px; }
.cs-b-pm-tabs { display: flex; flex-wrap: wrap; gap: 6px; }
.cs-b-pm-tabs button { appearance: none; background: transparent; border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); cursor: pointer; font: 600 11px/1 ${MONO}; padding: 7px 9px; }
.cs-b-pm-tabs button b { color: var(--ui-text-tertiary); font-weight: 400; margin-left: 6px; }
.cs-b-pm-tabs button b.note { color: var(--ui-yellow); }
.cs-b-pm-tabs button.on { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: inset 0 0 0 1px var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-pm-assets { display: grid; gap: 10px; grid-template-columns: repeat(4, 1fr); max-height: 330px; overflow-y: auto; }
.cs-b-pm-asset { align-items: center; background: var(--ui-bg-editor); box-shadow: inset 0 0 0 1px var(--ui-stroke-tertiary); cursor: pointer; display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 10px 8px 9px; }
.cs-b-pm-asset .cs-b-th { height: 64px; pointer-events: none; width: 100%; }
.cs-b-pm-asset > span { color: var(--ui-text-secondary); font-size: 12px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-pm-asset:hover, .cs-b-pm-asset.open { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-b-pm-asset.noted { box-shadow: inset 0 0 0 1px var(--ui-yellow); }
.cs-b-pm-note { animation: cs-b-pm-in .12s ease-out; background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 10px; box-shadow: 0 0 0 1px var(--ui-accent), 0 16px 40px color-mix(in srgb, var(--ui-bg-editor) 80%, transparent); box-sizing: border-box; display: flex; flex-direction: column; gap: 9px; padding: 11px 12px; position: fixed; transform-origin: top left; width: 264px; z-index: 40; }
.cs-b-pm-note.up { transform-origin: bottom left; }
.cs-b-pm-note.up::before { bottom: -5px; top: auto; }
.cs-b-pm-note textarea { flex: 1; min-height: 0; }
.cs-b-pm-note::before { background: var(--ui-accent); border-radius: 50%; content: ""; height: 9px; left: -5px; position: absolute; top: -5px; width: 9px; }
.cs-b-pm-note textarea, .cs-b-pm-one textarea { background: var(--ui-bg-editor); border: 0; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); font: inherit; font-size: 13.5px; line-height: 1.45; outline: none; padding: 9px 11px; resize: none; }
.cs-b-pm-note textarea:focus, .cs-b-pm-one textarea:focus { box-shadow: inset 0 0 0 1px var(--ui-accent); }
@keyframes cs-b-pm-in { from { opacity: 0; transform: scale(.94); } }
.cs-b-pm-row { align-items: center; display: flex; gap: 8px; }
.cs-b-pm-btn { appearance: none; background: transparent; border: 0; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); cursor: pointer; font: inherit; font-size: 12.5px; font-weight: 600; line-height: 1; padding: 8px 13px; }
.cs-b-pm-btn.go { background: var(--ui-accent); box-shadow: none; color: var(--ui-bg-editor); }
.cs-b-pm-btn.quiet { box-shadow: none; color: var(--ui-text-tertiary); }
.cs-b-pm-btn.quiet:hover { color: var(--ui-text-primary); }
.cs-b-pm-btn:disabled { cursor: default; opacity: .45; }
.cs-b-pm-review { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; gap: 10px; margin: -2px -4px 0; padding: 0 0 9px 4px; }
.cs-b-pm-review > b { font: 400 15px/1 ${DISPLAY}; letter-spacing: .03em; text-transform: uppercase; }
.cs-b-pm-veil { align-items: center; background: color-mix(in srgb, var(--ui-bg-editor) 84%, transparent); display: flex; inset: 0; justify-content: center; position: fixed; z-index: 40; }
.cs-b-pm-pop { animation: cs-b-pm-in .12s ease-out; background: linear-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-editor); border-radius: 14px; box-shadow: 0 0 0 1px var(--ui-stroke-secondary), 0 30px 80px color-mix(in srgb, var(--ui-bg-editor) 80%, transparent); display: flex; flex-direction: column; gap: 16px; padding: 22px 24px; width: 380px; }
.cs-b-pm-pop h3 { font: 400 20px/1.15 ${DISPLAY}; letter-spacing: .02em; margin: 0; text-transform: uppercase; }
.cs-b-pm-pop ul { color: var(--ui-text-secondary); display: flex; flex-direction: column; gap: 7px; list-style: none; margin: 0; padding: 0; }
.cs-b-pm-pop li { align-items: center; display: flex; gap: 9px; }
.cs-b-pm-pop li i { box-shadow: inset 0 0 0 1px var(--ui-text-tertiary); display: block; height: 6px; width: 6px; }
.cs-b-pm-form { display: flex; flex-direction: column; margin: -10px -10px -8px -12px; }
.cs-b-pm-one { border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 14px; padding: 20px 20px 16px; }
.cs-b-pm-one label { font-size: 17px; line-height: 1.4; }
.cs-b-pm-one textarea { min-height: 84px; }
.cs-b-pm-foot { align-items: center; display: flex; gap: 8px; padding: 10px 12px 10px 16px; }
.cs-b-pm-dots { display: flex; gap: 5px; }
.cs-b-pm-dots i { background: var(--ui-stroke-secondary); display: block; height: 6px; width: 18px; }
.cs-b-pm-dots i.done { background: var(--ui-green); }
.cs-b-pm-dots i.now { background: var(--ui-accent); }
.cs-b-pm-sheet { background: var(--ui-bg-secondary); box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); box-sizing: border-box; display: flex; flex: none; flex-direction: column; font-size: 13.5px; gap: 16px; margin: 16px clamp(14px, 3cqi, 28px) 16px 0; overflow-y: auto; padding: 0 20px 16px; width: 340px; }
.cs-b-pm-sheet h3 { background: var(--ui-bg-secondary); border-bottom: 1px solid var(--ui-stroke-secondary); font: 400 17px/1 ${DISPLAY}; letter-spacing: .03em; margin: 0 -20px; padding: 16px 20px 14px; position: sticky; text-transform: uppercase; top: 0; }
.cs-b-pm-sec { display: flex; flex-direction: column; gap: 6px; }
.cs-b-pm-sec p { align-items: baseline; display: flex; gap: 8px; line-height: 1.45; margin: 0; }
.cs-b-pm-sec p::before { background: var(--ui-accent); content: ""; flex: none; height: 5px; transform: translateY(-2px); width: 5px; }
.cs-b-pm-sec p.agent::before { background: var(--ui-text-quaternary, var(--ui-text-tertiary)); }
.cs-b-pm-sec p.open { color: var(--ui-text-quaternary, var(--ui-text-tertiary)); }
.cs-b-pm-sec p.open::before { background: transparent; box-shadow: inset 0 0 0 1px var(--ui-text-quaternary, var(--ui-text-tertiary)); }
.cs-b-pm-sec img { align-self: flex-start; height: 72px; image-rendering: pixelated; }
.cs-b-pm-key { border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-tertiary); display: flex; font-size: 11.5px; gap: 14px; margin-top: auto; padding-top: 12px; }
.cs-b-pm-key span::before { background: var(--ui-accent); content: ""; display: inline-block; height: 5px; margin-right: 6px; transform: translateY(-1px); width: 5px; }
.cs-b-pm-key span + span::before { background: var(--ui-text-quaternary, var(--ui-text-tertiary)); }
.cs-b-pm-spin { animation: cs-b-pm-spin .9s linear infinite; border: 2px solid color-mix(in srgb, var(--ui-accent) 30%, transparent); border-radius: 50%; border-top-color: var(--ui-accent); display: block; flex: none; height: 9px; width: 9px; }
@keyframes cs-b-pm-spin { to { transform: rotate(360deg); } }
.cs-b-pm-bar { background: var(--ui-stroke-tertiary); height: 6px; }
.cs-b-pm-bar i { background: var(--ui-accent); display: block; height: 100%; transition: width .3s ease; }
.cs-b-pm-bar i.on { animation: cs-b-pm-slide .8s linear infinite; background: repeating-linear-gradient(115deg, var(--ui-accent) 0 8px, color-mix(in srgb, var(--ui-accent) 62%, transparent) 8px 14px); background-size: 28px 100%; }
@keyframes cs-b-pm-slide { to { background-position: 28px 0; } }
.cs-b-pm-jobs { display: flex; flex-direction: column; list-style: none; margin: 0; padding: 0; }
.cs-b-pm-jobs li { align-items: center; border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-tertiary); display: flex; gap: 12px; padding: 9px 0; }
.cs-b-pm-jobs li > div { display: flex; flex: 1; flex-direction: column; gap: 3px; min-width: 0; }
.cs-b-pm-jobs li small { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-b-pm-jobs li.done, .cs-b-pm-jobs li.now { color: var(--ui-text-primary); }
.cs-b-pm-jobs li em { font: 600 10px/1 ${MONO}; font-style: normal; letter-spacing: .1em; text-transform: uppercase; }
.cs-b-pm-jobs li.done em, .cs-b-pm-jobs li.done .codicon { color: var(--ui-green); }
.cs-b-pm-jobs li.now em { color: var(--ui-accent); }
.cs-b-pm-ready { display: grid; gap: 18px; grid-template-columns: 170px 1fr; }
.cs-b-pm-ready > div { display: flex; flex-direction: column; gap: 14px; }
.cs-b-pm-ready .cs-cart { pointer-events: none; }
@media (max-width: 1100px) { .cs-b-pm-sheet { display: none; } }
@container (max-width: 900px) { .cs-b-pm-track li:not(.now) { display: none; } }
@media (prefers-reduced-motion: reduce) { .cs-b-pm-spin, .cs-b-pm-bar i.on, .cs-b-pm-note, .cs-b-pm-pop { animation: none; } }
`
