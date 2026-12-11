import { host, useCallback, useEffect, useRef, useState } from '#sdk'
import { actionRow, choiceRow, infoRow, itemRow } from '#app/options/rows.js'
import { importLabel, sourceLabel, useProviderPicker } from '#app/setup/first-run/use-provider-picker.js'
import { useStudioSetup } from '#app/setup/first-run/use-studio-setup.js'
import { useNotifyError } from './notify-error.js'

function providerRow(picker, row) {
  const source = picker.sourceFor(row)
  const added = picker.selected.includes(source)

  return itemRow({
    id: row.provider,
    label: row.label,
    value: added ? `Added · ${sourceLabel(source)}` : sourceLabel(source),
    tone: added ? 'good' : undefined,
    verb: 'Add or remove',
    choose: picker.busy || source.kind === 'unavailable' ? null : () => picker.toggle(row.provider),
    choices: picker.busy ? [] : row.sources,
    current: source.id,
    switchTo: id => picker.pickSource(row.provider, id)
  })
}

function modelRow(picker) {
  const choices = [{ id: '', label: 'Choose a model' }, ...picker.opts.map(opt => ({ id: JSON.stringify(opt), label: opt.model }))]

  return choiceRow({ id: 'model', label: 'Default model', gap: true, choices, current: picker.choice ? picker.model : '', choose: picker.setModel })
}

function actionRows(picker) {
  const { rows, selected, busy, login, error } = picker
  const run = action => (busy ? null : () => void picker.perform(action))
  const gap = !picker.opts.length

  return [
    login?.browser && actionRow({ id: 'sign-in', label: 'Sign in', gap, run: run('provider_sign_in') }),
    actionRow({ id: 'import', label: importLabel(rows, selected), gap: gap && !login?.browser, run: rows.length > 0 && !selected.length ? null : run('import_providers') }),
    error && actionRow({ id: 'refresh', label: 'Refresh', run: busy ? null : picker.reload })
  ]
}

function useProvidersRows({ back }) {
  const setup = useStudioSetup({ checks: false })
  const [managed, setManaged] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const pending = useRef(false)
  const left = useRef(false)
  const flight = useRef(null)
  const send = useCallback((...args) => (flight.current = setup.request(...args)), [setup.request])
  const first = setup.state?.first
  const live = Boolean(first?.completed && first.studio_route)
  const picker = useProviderPicker({
    request: send,
    ready: managed,
    onDone: () => {
      pending.current = false
      if (!left.current) back()
    }
  })

  useEffect(() => {
    if (!live || managed) return
    void setup.act(async () => {
      await send('manage_providers')
      pending.current = true
      setManaged(true)
    })
  }, [live, attempt])

  useEffect(() => () => {
    left.current = true
    const settle = () => pending.current && setup.request('skip_providers').catch(error => host.notify({ kind: 'error', message: error.message }))
    Promise.resolve(flight.current).then(settle, settle)
  }, [])

  useNotifyError(setup.error || picker.error)

  if (!picker.rows) {
    const retry = !live ? setup.refresh : managed ? picker.reload : () => setAttempt(count => count + 1)

    return {
      rows: [
        setup.error || picker.error
          ? actionRow({ id: 'refresh', label: 'Refresh', run: setup.busy ? null : retry })
          : infoRow({ id: 'finding', label: 'Finding providers…' })
      ]
    }
  }

  return {
    rows: [
      ...picker.rows.map(row => providerRow(picker, row)),
      picker.opts.length > 0 && modelRow(picker),
      ...actionRows(picker)
    ]
  }
}

export const PROVIDERS_SCREEN = { title: 'Providers', useRows: useProvidersRows }
