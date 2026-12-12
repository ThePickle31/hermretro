import { jsx, jsxs, useContext, useState } from '#sdk'
import { AssetThumb } from '#pages/build/assets/images.js'
import { useProjectAssets } from '#pages/build/composer/mentions.js'
import { OpenAsset } from '#pages/build/viewer/open-asset.js'
import { projectPiece } from '#pages/build/viewer/pieces.js'

const GROUPS = [
  ['sprite', 'Sprites'],
  ['background', 'Backgrounds'],
  ['ui', 'Interface']
]

export const notesMessage = notes =>
  ['Notes on the art:', ...Object.entries(notes).map(([path, note]) => `- ${note.name} (${path}): ${note.text}`)].join('\n')

export function ArtCard({ game, notes }) {
  const assets = useProjectAssets(game?.id, game?.sourceDigest)
  const [tab, setTab] = useState(null)
  const open = useContext(OpenAsset)
  const groups = GROUPS.map(([kind, name]) => [kind, name, (assets || []).filter(asset => asset.kind === kind)]).filter(([, , list]) => list.length)
  const shown = groups.find(([kind]) => kind === tab) ?? groups[0]
  const noted = list => list.filter(asset => notes[asset.path]).length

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
                className: `cs-b-pm-asset${notes[asset.path] ? ' noted' : ''}`,
                onClickCapture: event => {
                  event.stopPropagation()
                  open({ assets: [projectPiece(asset)], index: 0, opener: event.currentTarget.querySelector('button') })
                },
                children: [jsx(AssetThumb, { asset: { path: asset.path, version: `list:${asset.modifiedAt}` }, size: 'lg' }), jsx('span', { children: asset.name })]
              }, asset.path)
            )
          })
        : null
    ]
  })
}
