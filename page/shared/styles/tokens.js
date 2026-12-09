export const S = {
  row: { alignItems: 'center', display: 'flex', flexWrap: 'wrap', gap: 8 },
  code: {
    background: 'var(--ui-bg-quaternary)',
    borderRadius: 4,
    color: 'var(--ui-text-primary)',
    fontSize: 12,
    overflowWrap: 'anywhere',
    padding: '4px 8px',
    userSelect: 'text'
  }
}

// Runtime plugins are not seen by the app's Tailwind build, so the page carries plain CSS, scoped under `.cs-page`.
export const MONO = "var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)"
export const DISPLAY = "'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif"
