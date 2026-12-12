import { jsx, useContext, useEffect, useMemo, useState } from '#sdk'
import { useAsset } from '#pages/build/assets/cache.js'
import { useImage } from '#pages/build/assets/images.js'
import { spriteAnimations, spriteFrameMs } from '#pages/build/assets/sprite.js'
import { useAssetInfo } from '#pages/build/viewer/info.js'
import { OpenAsset } from '#pages/build/viewer/open-asset.js'
import { projectPiece, spriteStates } from '#pages/build/viewer/pieces.js'
import { ArtTile } from './art-tile.js'
import { StateTile } from './state-tile.js'

export function SpriteSet({ asset, awake }) {
  const open = useContext(OpenAsset)
  const piece = projectPiece(asset)
  const [asked, setAsked] = useState(awake)

  if (awake && !asked) {
    setAsked(true)
  }

  const info = useAssetInfo(asked ? asset.path : null, asset.modifiedAt)
  const { asset: loaded } = useAsset(awake ? piece.path : null, piece.version)
  const image = useImage(loaded?.dataUrl, loaded)
  const sprite = info?.sprite ?? null
  const states = useMemo(() => spriteStates(spriteAnimations(sprite)), [sprite])
  const moving = awake && states.some(state => Object.values(state.byDirection).some(animation => animation.frames.length > 1))
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (!moving) {
      return undefined
    }

    const id = setInterval(() => setTick(value => value + 1), spriteFrameMs(sprite?.animSpeed))

    return () => clearInterval(id)
  }, [moving, sprite?.animSpeed])

  return jsx('div', {
    className: 'cs-b-pm-states',
    children: states.length
      ? states.map((state, position) =>
          jsx(StateTile, {
            colors: info?.palette?.colors ?? null,
            image,
            onOpen: opener => open({ assets: [piece], index: 0, opener, state: state.name }),
            sprite,
            state,
            tick
          }, position)
        )
      : jsx(ArtTile, { asset, awake })
  })
}
