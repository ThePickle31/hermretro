import { jsx, jsxs, useState } from '#sdk'
import { AssetThumb } from '#pages/build/assets/images.js'
import { useProjectAssets } from '#pages/build/composer/mentions.js'

const GROUPS = [
  ['sprite', 'Sprites'],
  ['background', 'Backgrounds'],
  ['ui', 'Interface']
]
const NOTE = { height: 176, width: 264 }

export const notesMessage = notes =>
  ['Notes on the art:', ...Object.entries(notes).map(([path, note]) => `- ${note.name} (${path}): ${note.text}`)].join('\n')

function NotePopover({ at, asset, text, onSave, onCancel }) {
  const [value, setValue] = useState(text)

  return jsxs('form', {
    className: `cs-b-pm-note${at.up ? ' up' : ''}`,
    onSubmit: event => {
      event.preventDefault()
      onSave(value.trim())
    },
    style: { height: NOTE.height, left: at.x, top: at.y },
    children: [
      jsx('span', { className: 'cs-b-pm-eyebrow', children: `Note on ${asset.name}` }),
      jsx('textarea', {
        'aria-label': `Note on ${asset.name}`,
        autoFocus: true,
        onChange: event => setValue(event.target.value),
        onKeyDown: event => {
          if (event.key === 'Escape') {
            onCancel()
          }
        },
        rows: 3,
        value
      }),
      jsxs('div', {
        className: 'cs-b-pm-row',
        children: [
          jsx('span', { className: 'cs-grow' }),
          jsx('button', { className: 'cs-b-pm-btn quiet', onClick: onCancel, type: 'button', children: 'Cancel' }),
          jsx('button', { className: 'cs-b-pm-btn go', type: 'submit', children: text ? 'Save note' : 'Add note' })
        ]
      })
    ]
  })
}

export function ArtCard({ game, notes, onNotes }) {
  const assets = useProjectAssets(game?.id, game?.sourceDigest)
  const [tab, setTab] = useState(null)
  const [open, setOpen] = useState(null)
  const groups = GROUPS.map(([kind, name]) => [kind, name, (assets || []).filter(asset => asset.kind === kind)]).filter(([, , list]) => list.length)
  const shown = groups.find(([kind]) => kind === tab) ?? groups[0]
  const noted = list => list.filter(asset => notes[asset.path]).length

  const openNote = (event, asset) => {
    const room = event.currentTarget.closest('.cs-b-tx')?.getBoundingClientRect() ?? { bottom: window.innerHeight, right: window.innerWidth }
    const up = event.clientY + NOTE.height > room.bottom

    setOpen({ asset, at: { up, x: Math.max(8, Math.min(event.clientX, room.right - NOTE.width - 8)), y: up ? event.clientY - NOTE.height : event.clientY } })
  }

  const save = text => {
    const { [open.asset.path]: _gone, ...rest } = notes

    onNotes(text ? { ...rest, [open.asset.path]: { name: open.asset.name, text } } : rest)
    setOpen(null)
  }

  return jsxs('div', {
    className: 'cs-b-pm-card',
    children: [
      jsx('span', { className: 'cs-b-pm-eyebrow', children: assets ? `Art · ${groups.reduce((sum, [, , list]) => sum + list.length, 0)} pieces` : 'Art' }),
      groups.length > 1
        ? jsx('div', {
            className: 'cs-b-pm-tabs',
            role: 'tablist',
            children: groups.map(([kind, name, list]) =>
              jsxs('button', {
                'aria-selected': kind === shown[0],
                className: kind === shown[0] ? 'on' : '',
                onClick: () => setTab(kind),
                role: 'tab',
                type: 'button',
                children: [name, jsx('b', { className: noted(list) ? 'note' : '', children: noted(list) ? `${list.length} · ${noted(list)} noted` : list.length })]
              }, kind)
            )
          })
        : null,
      shown
        ? jsx('div', {
            className: 'cs-b-pm-assets',
            children: shown[2].map(asset =>
              jsxs('div', {
                className: `cs-b-pm-asset${notes[asset.path] ? ' noted' : ''}${open?.asset.path === asset.path ? ' open' : ''}`,
                onClickCapture: event => {
                  event.stopPropagation()
                  openNote(event, asset)
                },
                children: [jsx(AssetThumb, { asset: { path: asset.path, version: `list:${asset.modifiedAt}` }, size: 'lg' }), jsx('span', { children: asset.name })]
              }, asset.path)
            )
          })
        : null,
      open ? jsx(NotePopover, { asset: open.asset, at: open.at, onCancel: () => setOpen(null), onSave: save, text: notes[open.asset.path]?.text ?? '' }, open.asset.path) : null
    ]
  })
}
