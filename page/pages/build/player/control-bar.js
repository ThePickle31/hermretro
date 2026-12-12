// Every control the ModRetro player draws around the game lives here instead.
import { Codicon, jsx, jsxs } from '#sdk'
import { AGENT } from '#app/ids.js'
import { BarMenu } from './menu.js'
import { scaleLabel, SCALES } from '#shared/player/scale.js'

export function BarButton({ icon, label, text = null, onClick, pressed, disabled = false, primary = false, local = false }) {
  return jsxs('button', {
    'aria-label': label,
    'aria-pressed': pressed,
    'data-player-local': local || undefined,
    className: `cs-ip-btn${primary ? ' primary' : ''}`,
    disabled,
    onClick,
    title: label,
    type: 'button',
    children: [jsx(Codicon, { name: icon, size: 14 }), text ? jsx('span', { className: 'cs-ip-lbl', children: text }) : null]
  })
}

export function ControlBar({ title, build, prefs, setPrefs, skins, finish, fits, frame, ready, onAsk, onAnnotate, onShot, onMore, onFull, onClose }) {
  const skin = skins.find(entry => entry.id === finish)

  return jsxs('div', {
    className: 'cs-ip-bar',
    children: [
      jsx('span', { className: ready && !frame.paused ? 'cs-b-live on' : 'cs-b-live' }),
      jsx('b', { className: 'cs-ip-title', children: title }),
      build ? jsx('span', { className: 'cs-b-bn', children: `Build #${build}` }) : null,
      jsx('span', { className: 'cs-grow' }),
      prefs.view === 'device'
        ? skin
          ? jsx(BarMenu, {
              icon: 'symbol-color',
              items: skins.map(entry => ({ id: entry.id, label: entry.name, swatch: entry.swatch, checked: entry.id === skin.id })),
              label: 'Chromatic finish',
              onPick: id => setPrefs({ finish: id }),
              text: skin.name
            })
          : null
        : null,
      jsx(BarButton, { icon: 'device-mobile', label: 'Show the Chromatic around the game', onClick: () => setPrefs({ view: prefs.view === 'device' ? 'screen' : 'device' }), pressed: prefs.view === 'device' }),
      jsx('span', { className: 'cs-ip-sep' }),
      jsx(BarButton, { disabled: !ready, icon: 'inspect', label: `Annotate: point at things in the game for ${AGENT}`, onClick: onAnnotate }),
      jsx(BarButton, { disabled: !ready, icon: frame.muted ? 'mute' : 'unmute', label: frame.muted ? 'Turn the sound on' : 'Mute', local: true, onClick: () => frame.press('sound') }),
      jsx(BarButton, { disabled: !ready, icon: frame.paused ? 'play' : 'debug-pause', label: frame.paused ? 'Resume' : 'Pause', local: true, onClick: () => frame.press('play') }),
      jsx(BarButton, { disabled: !ready, icon: 'device-camera', label: "Screenshot into the game's captures", onClick: onShot }),
      jsx(BarMenu, {
        disabled: !ready,
        icon: 'ellipsis',
        items: [
          ...(prefs.view === 'device' ? [] : SCALES.map(scale => ({
            id: scale, checked: prefs.scale === scale, disabled: !fits.includes(scale), label: scaleLabel(scale)
          }))),
          { id: 'ask', icon: 'comment-discussion', label: `Ask ${AGENT}` },
          { id: 'restart', icon: 'debug-restart', label: 'Restart the game' },
          { id: 'record', icon: frame.recording ? 'debug-stop' : 'record', label: frame.recording ? 'Stop recording' : 'Record a video' }
        ],
        label: 'More',
        onPick: id => {
          if (SCALES.includes(id)) setPrefs({ scale: id })
          else if (id === 'ask') onAsk()
          else onMore(id)
        }
      }),
      jsx(BarButton, { disabled: !ready, icon: 'screen-full', label: 'Full screen', local: true, onClick: onFull }),
      jsx(BarButton, { icon: 'close', label: 'Close the game', local: true, onClick: onClose })
    ]
  })
}
