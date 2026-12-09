// The Emulator page: the bar above the player.
import { Button, Codicon, jsx, jsxs, Tip } from '#sdk'
import { chatless } from '#app/chat-insert.js'
import { DEMO_ID } from '#app/ids.js'
import { Slot } from '#app/slots.js'
import { AsyncButton } from '#shared/ui/page.js'

/** The bar above the player: only the player's controls. Below a narrow width its buttons drop their labels
 *  (`.cs-lbl`) and keep their icons and tooltips. Drawn by the Emulator page and by the emulator tab beside the chat. */
export function EmulatorBar({ ctx, game, player, focused, hardwareOn, capturesOpen, onAsk, onToggleCaptures, onFull, backendReady = true }) {
  const onDemo = game?.id === DEMO_ID

  return jsxs('div', {
    className: 'cs-rp-bar',
    children: [
      jsx('span', { className: 'cs-grow' }),
      jsx(Tip, {
        label: 'Lit while the player has keyboard focus. Keys typed on this page also reach the game.',
        children: jsxs('span', { className: focused ? 'cs-rp-focus on' : 'cs-rp-focus', children: [jsx('i', {}), jsx('span', { className: 'cs-lbl', children: 'Keyboard' })] })
      }),
      backendReady && game && !onDemo ? jsx(Slot, { name: 'emulator.barActions', props: { ctx, game, hardwareOn } }) : null,
      chatless(game) ? null : jsx(AsyncButton, { disabled: !backendReady || !player?.data?.url, icon: 'comment-discussion', run: onAsk, title: "Puts this frame and a note into the game's chat, not sent", variant: 'ghost', children: 'Ask Hermes' }),
      jsx(Tip, {
        label: 'Screenshots and videos of this game',
        children: jsx('span', {
          style: { display: 'inline-flex' },
          children: jsxs(Button, {
            'aria-label': 'Captures',
            disabled: !backendReady || !game,
            onClick: onToggleCaptures,
            size: 'sm',
            variant: capturesOpen ? 'secondary' : 'ghost',
            children: [jsx(Codicon, { name: 'device-camera', size: 14 }), jsx('span', { className: 'cs-lbl', children: 'Captures' })]
          })
        })
      }),
      jsx(Tip, {
        label: 'Full screen',
        children: jsx('span', {
          style: { display: 'inline-flex' },
          children: jsx(Button, { 'aria-label': 'Full screen', disabled: !player?.data?.url, onClick: onFull, size: 'sm', variant: 'ghost', children: jsx(Codicon, { name: 'screen-full', size: 14 }) })
        })
      })
    ]
  })
}
