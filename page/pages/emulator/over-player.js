// What lies over the foot of the player's stage: the rebuilt banner. It takes no room in the page, so a game being
// played never moves or changes size when it comes or goes, and the player's own header stays in reach.
import { Button, Codicon, jsx, jsxs } from '#sdk'

/** Given to the player's stage as its `over`, by the Emulator page and by the emulator tab beside the chat. */
export function OverPlayer({ game, rebuilt, onReload, onLater }) {
  return jsx('div', {
    className: 'cs-rp-over',
    children: rebuilt
        ? jsxs(
            'div',
            {
              className: 'cs-reload',
              role: 'status',
              children: [
                jsx('span', { className: 'dot' }),
                jsxs('span', { children: [jsx('b', { children: `Hermes rebuilt ${game.title}` }), jsx('span', { className: 'cs-small', children: ' · the player is still running the earlier build' })] }),
                jsx('span', { className: 'cs-grow' }),
                jsxs(Button, { onClick: onReload, size: 'sm', variant: 'default', children: [jsx(Codicon, { name: 'refresh', size: 14 }), 'Load the new build'] }),
                jsx(Button, { onClick: onLater, size: 'sm', variant: 'ghost', children: 'Later' })
              ]
            },
            'reload'
          )
        : null
  })
}
