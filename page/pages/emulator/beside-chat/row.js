import { Button, Codicon, host, jsx, jsxs } from '#sdk'
import { leaveLive } from '#shared/player/live.js'
import { openSideEmulator } from './tab.js'

export function SideEmulatorRow({ ctx, game, canMovePlayer }) {
  const canOpen = typeof host.openWorkspace === 'function'

  return jsxs('div', {
    className: 'cs-rp-foot',
    children: [
      jsx('span', { className: 'cs-rp-hint', children: 'Hermes shows your game beside the chat when it is ready for you to try.' }),
      jsx('span', { className: 'cs-grow' }),
      canOpen && game
        ? jsxs(Button, {
            onClick: () => {
              // Hermes's new layout shows the tab only beside a chat; leaving the page takes its player away.
              if (canMovePlayer() && openSideEmulator(ctx, game) && document.documentElement.dataset.shell === 'portal') {
                leaveLive('page', () => host.navigate('/'))
              }
            },
            size: 'sm',
            variant: 'ghost',
            children: [jsx(Codicon, { name: 'split-horizontal', size: 14 }), 'Open beside the chat']
          })
        : null
    ]
  })
}
