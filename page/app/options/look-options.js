import { jsx } from '#sdk'
import { BackgroundPreview } from '#app/background-layer.js'
import { LOOKS, useLook } from '#app/look.js'
import { pickRow } from './pick.js'

export function useLookOptions({ ctx }) {
  const [look, choose] = useLook(ctx)

  return {
    rows: [pickRow({ id: 'background', label: 'Background', choices: LOOKS, current: look, choose })],
    preview: look === 'blank'
      ? jsx('div', { className: 'cs-opt-preview blank' })
      : jsx('div', { className: 'cs-opt-preview', children: jsx(BackgroundPreview, { id: look }, look) })
  }
}
