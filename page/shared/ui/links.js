import { Button, Codicon, CopyButton, host, jsx, jsxs } from '#sdk'
import { S } from '#shared/styles/tokens.js'

export const LINKS = {
  firmware: 'https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx',
  quickstart: 'https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg',
  releases: 'https://github.com/ThePickle31/hermretro/releases'
}

export function ExternalLink({ ctx, href, children, variant = 'link' }) {
  return jsxs(Button, {
    onClick: () => void ctx.os.openExternal(href),
    size: variant === 'link' ? 'inline' : 'sm',
    variant,
    children: [children, jsx(Codicon, { name: 'link-external', size: 12 })]
  })
}

export function CommandLine({ command }) {
  return jsxs('div', {
    style: { ...S.row, gap: 4 },
    children: [
      jsx('code', { className: 'font-mono', style: S.code, children: command }),
      jsx(CopyButton, { appearance: 'icon', label: 'Copy command', text: command })
    ]
  })
}

export async function revealOrCopy(ctx, path, copiedMessage) {
  const shown = await ctx.os?.revealPath?.(path).catch(() => false)

  if (!shown) {
    const copied = await ctx.os?.writeClipboard?.(path).catch(() => false)

    host.notify({ kind: 'info', message: copied ? copiedMessage : path })
  }
}
