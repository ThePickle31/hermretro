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
/* running: the Run bar, then the batches run before */
.cs-bm-run { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; max-width: 860px; }
.cs-bm-state { color: var(--ui-text-tertiary); font: 700 11px/1 ${MONO}; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
.cs-bm-state[data-state='running'] { color: var(--ui-accent); }
.cs-bm-state[data-state='finished'] { color: var(--ui-green); }
.cs-bm-state[data-state='incomplete'] { color: var(--ui-yellow); }
.cs-bm-state[data-state='failed'], .cs-bm-state[data-state='interrupted'] { color: var(--ui-red); }
.cs-bm-state[data-state='stopped'] { color: var(--ui-yellow); }
.cs-bm-history { margin-top: 30px; max-width: 860px; }
.cs-bm-history ol { display: flex; flex-direction: column; gap: 2px; list-style: none; margin: 10px 0 0; padding: 0; }
.cs-bm-history ol button { align-items: baseline; appearance: none; background: transparent; border: 0; border-radius: 6px; color: var(--ui-text-secondary); cursor: pointer; display: flex; font: inherit; font-size: 13px; gap: 10px; padding: 7px 10px; text-align: left; width: 100%; }
.cs-bm-history ol button:hover, .cs-bm-history li:nth-child(odd) button { background: var(--ui-bg-secondary); }
.cs-bm-history ol button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-history b { color: var(--ui-text-primary); font-weight: 600; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-bm-history li { align-items: center; display: flex; gap: 8px; }
.cs-bm-history input { accent-color: var(--ui-accent); flex: none; margin: 0; }
/* batches side by side: which they are, a row per model */
.cs-bm-compared { display: flex; flex-direction: column; gap: 4px; list-style: none; margin: 0; padding: 0; }
.cs-bm-compared li { align-items: baseline; display: flex; gap: 10px; }
.cs-bm-compared b { color: var(--ui-text-primary); font-size: 14px; }
.cs-bm-models tbody th { font: inherit; white-space: normal; }
.cs-bm-models .cs-bm-run-col { padding: 2px 0; }
.cs-bm-models td.best { color: var(--ui-accent); font-weight: 700; }
/* one batch: its head, the verdicts, a column per model, the tools */
.cs-bm-batch, .cs-bm-one, .cs-bm-watch-main { display: flex; flex-direction: column; gap: 22px; }
.cs-bm-run-col > button:not(.cs-cart) { margin-top: 6px; }
.cs-bm-top { align-items: center; display: flex; flex-wrap: wrap; gap: 12px; }
.cs-bm-top .cs-title { font-size: clamp(22px, 2.6cqi, 40px); }
.cs-bm-wins { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); max-width: 860px; }
.cs-bm-wins > div { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 10px; display: flex; flex-direction: column; gap: 5px; padding: 12px 14px; }
.cs-bm-wins small, .cs-bm-facts small { color: var(--ui-text-tertiary); font: 700 10.5px/1 ${MONO}; letter-spacing: .08em; text-transform: uppercase; }
.cs-bm-wins b { color: var(--ui-text-primary); font-size: 15px; }
.cs-bm-wins span { color: var(--ui-accent); font: 700 13px/1 ${MONO}; }
.cs-bm-scroll { max-width: 100%; overflow-x: auto; padding-bottom: 6px; }
.cs-bm-grid { border-collapse: separate; border-spacing: 18px 12px; margin: -12px -18px; }
.cs-bm-grid th, .cs-bm-grid td { font-weight: 400; padding: 0; text-align: left; vertical-align: middle; }
.cs-bm-grid thead th { max-width: 200px; min-width: 140px; vertical-align: top; width: 200px; }
.cs-bm-grid tbody th { white-space: nowrap; }
.cs-bm-run-col { align-items: flex-start; display: flex; flex-direction: column; gap: 6px; min-width: 0; padding-bottom: 8px; }
.cs-bm-model { color: var(--ui-text-primary); font-size: 14px; font-weight: 700; margin-top: 6px; overflow-wrap: anywhere; }
.cs-bm-by { align-items: center; color: var(--ui-text-tertiary); display: inline-flex; font-size: 12px; gap: 6px; }
.cs-bm-cell { display: flex; flex-direction: column; gap: 5px; }
.cs-bm-cell b { color: var(--ui-text-primary); font: 600 13px/1 ${MONO}; }
.cs-bm-cell i { background: var(--ui-stroke-secondary); border-radius: 2px; display: block; height: 3px; min-width: 2px; }
.cs-bm-cell.best b { color: var(--ui-accent); }
.cs-bm-cell.best i { background: var(--ui-accent); }
.cs-bm-tools, .cs-bm-kv { border-collapse: collapse; font-size: 12.5px; }
.cs-bm-tools caption, .cs-bm-kv caption { padding-bottom: 8px; text-align: left; }
.cs-bm-tools th, .cs-bm-tools td, .cs-bm-kv th, .cs-bm-kv td { border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-secondary); font-weight: 400; padding: 5px 18px 5px 0; text-align: left; white-space: nowrap; }
.cs-bm-tools thead th { border-top: 0; color: var(--ui-text-primary); font-weight: 600; }
.cs-bm-tools thead td { border-top: 0; }
.cs-bm-tools tbody th, .cs-bm-kv th { font: 12px ${MONO}; }
.cs-bm-tools td, .cs-bm-kv td { color: var(--ui-text-primary); font: 12px ${MONO}; text-align: right; }
/* a run's game in the player */
.cs-bm-play { display: flex; flex-direction: column; gap: 14px; }
/* one run */
.cs-bm-two { align-items: flex-start; display: grid; gap: 28px; grid-template-columns: minmax(140px, 220px) minmax(0, 1fr); max-width: 860px; }
.cs-bm-about { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.cs-bm-facts { display: grid; gap: 14px 22px; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); }
.cs-bm-facts > div { display: flex; flex-direction: column; gap: 6px; }
.cs-bm-facts b { color: var(--ui-text-primary); font: 600 20px/1 ${MONO}; }
.cs-bm-cols { align-items: flex-start; display: flex; flex-wrap: wrap; gap: 28px 48px; }
.cs-bm-bar { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px; }
.cs-bm-stars { display: flex; flex-direction: column; gap: 6px; }
.cs-bm-stars [role=radiogroup] { display: inline-flex; gap: 1px; }
.cs-bm-stars button { appearance: none; background: transparent; border: 0; border-radius: 4px; color: var(--ui-stroke-secondary); cursor: pointer; font-size: 17px; line-height: 1; padding: 2px; }
.cs-bm-stars button.on { color: var(--ui-accent); }
.cs-bm-stars button:hover:not(:disabled) { color: var(--ui-text-primary); }
.cs-bm-stars button:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-steps { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.cs-bm-steps ol { display: flex; flex-direction: column; list-style: none; margin: 0; padding: 0; }
.cs-bm-steps li { align-items: baseline; border-top: 1px solid var(--ui-stroke-tertiary); color: var(--ui-text-primary); display: flex; font-size: 12.5px; gap: 12px; padding: 5px 0; }
.cs-bm-steps time { color: var(--ui-text-tertiary); flex: none; font: 12px ${MONO}; min-width: 52px; text-align: right; }
.cs-bm-steps small { color: var(--ui-text-tertiary); font: 12px ${MONO}; }
.cs-bm-steps small.bad { color: var(--ui-red); }
.cs-bm-watch { align-items: flex-start; display: grid; gap: 28px; grid-template-columns: minmax(0, 860px) minmax(300px, 420px); }
.cs-bm-chat { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; display: flex; flex-direction: column; height: 600px; min-width: 0; overflow: hidden; position: sticky; top: 16px; }
.cs-bm-chat-head { align-items: center; border-bottom: 1px solid var(--ui-stroke-tertiary); display: flex; flex: none; gap: 8px; justify-content: space-between; padding: 12px 16px; }
@container (max-width: 1000px) {
  .cs-bm-watch { grid-template-columns: minmax(0, 1fr); }
  .cs-bm-chat { height: 480px; position: static; }
}
`
