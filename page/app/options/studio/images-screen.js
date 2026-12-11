import { host, jsx } from '#sdk'
import { ACCOUNTS_HREF } from '#app/ids.js'
import { OptionsDialog } from '#app/options/menu/options-dialog.js'
import { actionRow, choiceRow, infoRow } from '#app/options/rows.js'
import { ImageKeyForm } from '#app/setup/first-run/image-key-form.js'
import { pricedModel, readyImage, useImagePicker } from '#app/setup/first-run/use-image-picker.js'
import { useStudioSetup } from '#app/setup/first-run/use-studio-setup.js'
import { useNotifyError } from './notify-error.js'

function otherAction(image, row) {
  const idle = action => (image.busy ? null : action)

  if (readyImage(row)) return { value: 'Use', run: idle(() => void image.use(row.id)) }
  if (row.keys.length) return { value: 'Add key', run: idle(() => { image.setKeys({}); image.setAdding(row.id) }) }
  if (row.status === 'needs_sign_in') return { value: 'Sign in', run: () => host.navigate(ACCOUNTS_HREF) }

  return {}
}

function chosenRows({ chosen, models, model, busy, choose }) {
  if (!chosen) {
    return []
  }

  const choices = (models ?? []).map(item => ({ id: item.id, label: pricedModel(item) }))

  return [
    infoRow({ id: chosen.id, label: chosen.label, value: '✓ Ready', tone: 'good' }),
    choiceRow({ id: 'model', label: 'Model', choices, current: model, choose: next => void choose(next), locked: busy })
  ]
}

function KeyDialog({ image, row }) {
  const close = () => image.setAdding(null)
  const save = async () => {
    if (await image.saveKeys(row)) await image.use(row.id)
  }

  return jsx(OptionsDialog, {
    title: row.label,
    onCancel: close,
    actions: [{ label: 'Cancel', run: close }],
    children: jsx(ImageKeyForm, { row, keys: image.keys, setKeys: image.setKeys, busy: image.busy, onSave: save })
  })
}

function useImagesRows() {
  const setup = useStudioSetup()
  const first = setup.state?.first
  const ready = Boolean(first?.completed && first.studio_route && first.image_decision !== undefined)
  const image = useImagePicker({ request: setup.request, ready })
  const adding = image.rows?.find(row => row.id === image.adding)

  useNotifyError(setup.error || image.error)

  if (!image.rows) {
    return { rows: [infoRow({ id: 'finding', label: 'Finding image providers…' })] }
  }

  return {
    rows: [
      ...chosenRows(image),
      ...image.others.map((row, index) => actionRow({ id: row.id, label: row.label, gap: index === 0 && Boolean(image.chosen), ...otherAction(image, row) }))
    ],
    dialog: adding && jsx(KeyDialog, { image, row: adding })
  }
}

export const IMAGES_SCREEN = { title: 'Images', useRows: useImagesRows }
