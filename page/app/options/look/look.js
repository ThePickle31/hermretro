import { jsx } from '#sdk'
import { BackgroundPreview } from '#app/background-layer.js'
import { LOOKS, useLook } from '#app/look.js'
import { choiceRow } from '#app/options/rows.js'

function useLookRows({ ctx }) {
  const [look, choose] = useLook(ctx)

  return {
    rows: [choiceRow({ id: 'background', label: 'Background', choices: LOOKS, current: look, choose })],
    below: look === 'blank'
      ? jsx('div', { className: 'cs-opt-preview blank' })
      : jsx('div', { className: 'cs-opt-preview', children: jsx(BackgroundPreview, { id: look }, look) })
  }
}

export const LOOK_TAB = { id: 'look', label: 'Look', useRows: useLookRows }
