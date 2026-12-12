import { jsx, jsxs, useContext } from '#sdk'
import { AssetImage } from '#pages/build/assets/images.js'
import { OpenAsset } from '#pages/build/viewer/open-asset.js'
import { useInList } from '#pages/build/viewer/piece-list.js'
import { projectPiece } from '#pages/build/viewer/pieces.js'

export function artMarks({ fresh, noted }) {
  return [fresh ? jsx('i', { children: 'New' }, 'new') : null, noted ? jsx('em', { 'aria-label': 'Noted' }, 'noted') : null]
}

export function ArtTile({ asset, awake = true, fresh, noted }) {
  const [ref, near] = useInList()
  const open = useContext(OpenAsset)
  const piece = projectPiece(asset)

  return jsxs('button', {
    className: `cs-b-pm-tile ${asset.kind}`,
    onClick: event => open({ assets: [piece], index: 0, opener: event.currentTarget }),
    ref,
    type: 'button',
    children: [
      jsxs('span', { className: 'cs-b-pm-pic', children: [near && awake ? jsx(AssetImage, { asset: piece }) : null, ...artMarks({ fresh, noted })] }),
      jsx('span', { className: 'cs-b-pm-name', children: asset.name })
    ]
  })
}
