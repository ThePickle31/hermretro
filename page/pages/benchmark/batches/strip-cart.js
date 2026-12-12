import { jsx } from '#sdk'
import { modelName } from '#app/models/names.js'
import { CartridgeButton } from '#app/games/cartridge.js'
import { useCover } from '#pages/benchmark/run-cart.js'

export function StripCart({ target, store, batch, run, onScreen }) {
  const ended = !['waiting', 'running', 'not_run'].includes(run.state)
  const cover = useCover({ target, store, batch, folder: run.folder, enabled: onScreen && ended })
  const { name } = modelName(run.model)

  return jsx(CartridgeButton, { className: cover ? '' : 'ghost', disabled: true, image: cover ? { thumb: cover, cover: true } : null, label: name, title: name })
}
