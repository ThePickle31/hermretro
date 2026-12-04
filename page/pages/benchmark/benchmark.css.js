import { MONO } from '#shared/styles/tokens.js'

export const BENCHMARK_CSS = `
/* benchmark: the prompt box */
.cs-bm-prompt { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; display: flex; flex-direction: column; gap: 10px; max-width: 860px; padding: 14px 16px 12px; }
.cs-bm-prompt:focus-within { border-color: var(--ui-accent); }
.cs-bm-prompt textarea { background: none; border: 0; color: var(--ui-text-primary); font: inherit; font-size: 14px; line-height: 1.55; min-height: 120px; outline: none; padding: 0; resize: vertical; width: 100%; }
.cs-bm-prompt textarea::placeholder, .cs-bm-bar input::placeholder { color: var(--ui-text-quaternary); }
.cs-bm-bar { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.cs-bm-bar select, .cs-bm-bar input { background: var(--ui-bg-quaternary); border: 1px solid transparent; border-radius: 6px; color: var(--ui-text-primary); font: inherit; font-size: 13px; height: 30px; max-width: 260px; min-width: 0; padding: 0 10px; }
.cs-bm-bar input { flex: 1 1 160px; font: 12.5px ${MONO}; }
.cs-bm-bar select:focus-visible, .cs-bm-bar input:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: 1px; }
.cs-bm-grow { flex: 1; }
.cs-bm-note { color: var(--ui-text-secondary); font-size: 13px; margin: 0; }
`
