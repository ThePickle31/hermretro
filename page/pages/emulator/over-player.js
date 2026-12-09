// What lies over the top of the player: the captures strip and the rebuilt banner. Neither takes room in the page,
// so a game being played never moves or changes size when one comes or goes.
import { Button, Codicon, jsx, jsxs, useQuery } from '#sdk'
import { callStudio, studioError } from '#app/backend.js'
import { ID } from '#app/ids.js'
import { RPC_CAPTURES } from '#app/rpc.js'
import { Small } from '#shared/ui/text.js'

function Captures({ game, open }) {
  const captures = useQuery({
    queryKey: [ID, 'captures', game?.id ?? null],
    queryFn: () => callStudio(RPC_CAPTURES, { id: game.id }),
    enabled: Boolean(open && game),
    refetchInterval: open ? 5_000 : false,
    retry: false
  })

  if (!open) {
    return null
  }

  const list = captures.data?.captures ?? []

  return jsx('div', {
    className: 'cs-rp-caps',
    children: captures.isError
      ? jsx(Small, { children: studioError(captures.error, 'list captures') })
      : list.length
        ? list.map(capture =>
            jsxs(
              'figure',
              {
                children: [
                  capture.kind === 'screenshot' || /\.png$/i.test(capture.path ?? '')
                    ? jsx('img', { alt: '', src: capture.url })
                    : jsx('video', { controls: true, src: capture.url }),
                  jsx('figcaption', { title: capture.path, children: String(capture.path ?? '').split('/').pop() })
                ]
              },
              capture.path ?? capture.url
            )
          )
        : jsx(Small, {
            children: "Screenshots and videos you take with the camera and video buttons beside the device land here and in the game's captures folder."
          })
  })
}

/** Rendered right before the player's stage, by the Emulator page and by the emulator tab beside the chat. */
export function OverPlayer({ game, rebuilt, capturesOpen, onReload, onLater }) {
  return jsx('div', {
    className: 'cs-rp-over',
    children: jsxs('div', {
      children: [
        jsx(Captures, { game, open: capturesOpen }, 'caps'),
        rebuilt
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
      ]
    })
  })
}
