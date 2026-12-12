import { jsx, jsxs } from '#sdk'
import { ProviderConnections } from '#app/setup/first-run/provider-connections.jsx'
import { FIRST_RUN_CSS } from '#app/setup/first-run/first-run.css.js'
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

  return choiceRow({ id: 'model', label: 'Default model', gap: true, choices, current: picker.choice ? picker.model : '', choose: picker.setModel, locked: picker.busy })
}

function actionRows(picker) {
  const { rows, selected, busy, login, error } = picker
  const run = action => (busy || !picker.opened ? null : () => void picker.perform(action))
  const gap = !picker.opts.length

  return [
    login?.browser && actionRow({ id: 'sign-in', label: 'Sign in', gap, run: run('provider_sign_in') }),
    actionRow({ id: 'import', label: importLabel(rows, selected), gap: gap && !login?.browser, run: rows.length > 0 && !selected.length ? null : run('import_providers') }),
    error && actionRow({ id: 'refresh', label: 'Refresh', run: busy ? null : picker.reload })
  ]
}

function useProvidersRows({ ctx, back }) {
  const setup = useStudioSetup({ ctx, checks: false })
  const first = setup.state?.first
  const live = Boolean(first?.completed && first.studio_route)
  const picker = useProviderPicker({ ctx, request: setup.request, restartNeeded: setup.restartNeeded, ready: live, skipOnLeave: true, onDone: back })

  useNotifyError(setup.error || picker.error)

  if (picker.inventory) return {
    rows: [],
    below: jsxs('div', { children: [jsx('style', { children: FIRST_RUN_CSS }),
      jsx(ProviderConnections, { ctx, picker, settings: true, read: setup.read })] })
  }
  if (!picker.rows) {
    return {
      rows: [
        setup.error || picker.error
          ? actionRow({ id: 'refresh', label: 'Refresh', run: setup.busy ? null : live ? picker.reload : setup.refresh })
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
