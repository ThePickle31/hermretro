import { host, jsx, useRef, useState } from '#sdk'
import { ACCOUNTS_HREF } from '#app/ids.js'
import { OptionsDialog } from '#app/options/menu/options-dialog.js'
import { actionRow, choiceRow, infoRow, itemRow } from '#app/options/rows.js'
import { ImageKeyForm } from '#app/setup/first-run/image-key-form.js'
import { pricedModel, readyImage, useImagePicker } from '#app/setup/first-run/use-image-picker.js'
import { useStudioSetup } from '#app/setup/first-run/use-studio-setup.js'
import { useNotifyError } from './notify-error.js'

const ROUTES = [{ id: 'key', label: 'Add key' }, { id: 'sign-in', label: 'Sign in' }]

function otherRow(image, row, ways) {
  const idle = action => (image.busy ? null : action)
  const addKey = idle(() => {
    ways.hold()
    image.setKeys({})
    image.setAdding(row.id)
  })
  const signIn = () => host.navigate(ACCOUNTS_HREF)
  const shown = { id: row.id, label: row.label, gap: ways.gap }

  if (readyImage(row)) return actionRow({ ...shown, value: 'Use', run: idle(() => void image.use(row.id)) })
  if (row.keys.length && row.status === 'needs_sign_in') {
    const route = ROUTES.find(item => item.id === ways.routes[row.id]) ?? ROUTES[0]

    return itemRow({
      ...shown,
      value: route.label,
      verb: route.label,
      choose: route === ROUTES[0] ? addKey : signIn,
      choices: ROUTES,
      current: route.id,
      switchTo: next => ways.route(row.id, next)
    })
  }
  if (row.keys.length) return actionRow({ ...shown, value: 'Add key', run: addKey })
  if (row.status === 'needs_sign_in') return actionRow({ ...shown, value: 'Sign in', run: signIn })

  return actionRow(shown)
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

function KeyDialog({ image, row, held }) {
  const close = () => image.setAdding(null)
  const save = async () => {
    if (await image.saveKeys(row, held.request)) await image.use(row.id, held.request)
  }

  return jsx(OptionsDialog, {
    title: row.label,
    onCancel: close,
    actions: [{ label: 'Cancel', run: close }],
    children: jsx(ImageKeyForm, { row, keys: image.keys, setKeys: image.setKeys, busy: image.busy, onSave: save })
  })
}

function useImagesRows() {
  const setup = useStudioSetup({ checks: false })
  const [routes, setRoutes] = useState({})
  const held = useRef(null)
  const first = setup.state?.first
  const ready = Boolean(first?.completed && first.studio_route && first.image_decision !== undefined)
  const image = useImagePicker({ request: setup.request, ready, fallback: false })
  const adding = image.rows?.find(row => row.id === image.adding)
  const ways = {
    routes,
    route: (id, next) => setRoutes(current => ({ ...current, [id]: next })),
    hold: () => (held.current = setup.hold())
  }

  useNotifyError(setup.error || image.error)

  if (!image.rows) {
    return {
      rows: [
        setup.error || image.error
          ? actionRow({ id: 'refresh', label: 'Refresh', run: image.busy ? null : ready ? image.reload : setup.refresh })
          : infoRow({ id: 'finding', label: 'Finding image providers…' })
      ]
    }
  }

  return {
    rows: [...chosenRows(image), ...image.others.map((row, index) => otherRow(image, row, { ...ways, gap: index === 0 && Boolean(image.chosen) }))],
    dialog: adding && held.current && jsx(KeyDialog, { image, held: held.current, row: adding })
  }
}

export const IMAGES_SCREEN = { title: 'Images', useRows: useImagesRows }
