// The Install on Chromatic dialog (flash.js holds its state): finding the device, none found, several to choose
// from, and the confirmation naming the game, its version, the device, the ROM's size and full SHA-256, what was
// last flashed from this computer, and that the cartridge's game data is erased. The scan's diagnostics (another
// device with the same player number, a USB function not matched to a device) show at every step after it, the only
// device chosen by itself too. Shown on the surface that opened it.
import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, jsx, jsxs } from '#sdk'
import { formatBytes } from '#app/format.js'
import { Working } from '#shared/ui/working.js'
import { chooseDevice, closeFlash, confirmFlash, startFlash, useFlash } from './flash.js'

const deviceName = device => [`Player ${device?.player ?? '?'}`, device?.location].filter(Boolean).join(' · ')

/** `Last flashed from this computer: 0.0.2 (Player 1)`, or the hash's start when no version is known. */
export function lastFlashedLine(last) {
  if (!last) {
    return null
  }

  const what = last.gameVersion ?? String(last.romSha256 ?? '').slice(0, 12)
  const where = last.device?.player ? ` (Player ${last.device.player})` : ''

  return `Last flashed from this computer: ${what}${where}`
}

function Fact({ label, value, mono = false }) {
  return jsxs('div', { className: 'cs-flash-fact', children: [jsx('dt', { children: label }), jsx('dd', { className: mono ? 'mono' : undefined, children: value })] })
}

/** The scan's diagnostics, or nothing. */
function Notes({ diagnostics }) {
  return diagnostics?.length ? jsx('ul', { className: 'cs-flash-notes', children: diagnostics.map((note, index) => jsx('li', { children: note?.message ?? String(note) }, index)) }) : null
}

function body(state) {
  if (state.step === 'finding') {
    return jsx(Working, { children: 'Looking for your Chromatic…' })
  }

  if (state.step === 'none') {
    return jsxs('div', { className: 'cs-col', children: [jsx('p', { children: 'No Chromatic found' }), jsx(Notes, { diagnostics: state.diagnostics })] })
  }

  if (state.step === 'choose') {
    return jsxs('div', {
      className: 'cs-col',
      children: [
        jsx('div', {
          className: 'cs-flash-devices',
          role: 'list',
          children: state.devices.map(device =>
            jsx(Button, { onClick: () => void chooseDevice(state, device.choice), role: 'listitem', size: 'sm', variant: 'outline', children: deviceName(device) }, device.choice)
          )
        }),
        jsx(Notes, { diagnostics: state.diagnostics })
      ]
    })
  }

  if (state.step === 'confirm' || state.step === 'sending') {
    const facts = state.facts

    return jsxs('div', {
      className: 'cs-col',
      children: [
        jsxs('dl', {
          className: 'cs-flash-facts',
          children: [
            jsx(Fact, { label: 'Version', value: facts.version ?? '—' }),
            jsx(Fact, { label: 'Device', value: deviceName(facts.device) }),
            jsx(Fact, { label: 'ROM size', value: formatBytes(facts.sizeBytes, { unit: 'KB' }) }),
            jsx(Fact, { label: 'SHA-256', mono: true, value: facts.sha256 })
          ]
        }),
        facts.lastFlashed ? jsx('p', { className: 'cs-faint', children: lastFlashedLine(facts.lastFlashed) }) : null,
        jsx('p', { className: 'cs-flash-warn', role: 'note', children: 'This erases the game data on the cartridge, saves included.' }),
        jsx(Notes, { diagnostics: state.diagnostics })
      ]
    })
  }

  return jsxs('div', { className: 'cs-col', children: [jsx(Working, { children: 'Reading the game…' }), jsx(Notes, { diagnostics: state.diagnostics })] })
}

function actions(state) {
  const cancel = jsx(Button, { disabled: state.step === 'sending', onClick: closeFlash, size: 'sm', variant: 'outline', children: 'Cancel' }, 'cancel')

  if (state.step === 'none') {
    return [jsx(Button, { onClick: () => void startFlash(state.game, state.surface), size: 'sm', variant: 'default', children: 'Try again' }, 'again'), cancel]
  }

  if (state.step === 'confirm' || state.step === 'sending') {
    return [jsx(Button, { disabled: state.step === 'sending', onClick: () => void confirmFlash(state), size: 'sm', variant: 'default', children: 'Install' }, 'install'), cancel]
  }

  return [cancel]
}

export function FlashDialog({ surface }) {
  const state = useFlash()
  const open = Boolean(state && state.surface === surface)

  return jsx(Dialog, {
    open,
    onOpenChange: next => {
      if (!next) {
        closeFlash()
      }
    },
    children: open
      ? jsxs(DialogContent, {
          className: 'cs-flash',
          children: [
            jsx(DialogHeader, { children: jsx(DialogTitle, { children: state.facts?.title || state.game.displayTitle || state.game.title }) }),
            body(state),
            jsx(DialogFooter, { children: actions(state) })
          ]
        })
      : null
  })
}
