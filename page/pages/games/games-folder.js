import { Button, Codicon, jsx, jsxs } from '#sdk'
import { revealOrCopy } from '#shared/ui/links.js'

export function GamesFolder({ ctx, path }) {
  if (typeof path !== 'string' || !path) {
    return null
  }

  return jsxs('div', {
    className: 'cs-gfolder',
    children: [
      jsx('span', { className: 'cs-faint', children: 'Games folder' }),
      jsx('span', { className: 'cs-mono', title: path, children: path }),
      jsxs(Button, {
        onClick: () => void revealOrCopy(ctx, path, 'The games folder is on the computer running Hermes. Its path is copied.'),
        size: 'sm',
        variant: 'ghost',
        children: [jsx(Codicon, { name: 'folder-opened', size: 14 }), 'Open games folder']
      })
    ]
  })
}
