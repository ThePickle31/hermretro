import { useState } from '#sdk'
import { confirmedProvider } from '#app/models/selection.js'
import { effortLevels, fixedEffort, modelTitle } from '#app/models/names.js'

export function ProviderDefaults({ connections, models, save, refresh, back, localOnly }) {
  const [pick, setPick] = useState(null)
  const options = connections.map(row => ({ ...row, studio: confirmedProvider(models, row.provider) }))
    .filter(row => row.studio?.authenticated && row.studio.models?.length)
  // Only suggest the first option until the user makes a choice. A refresh cannot choose on their behalf.
  const row = pick ? options.find(item => item.provider === pick.provider) : options[0]
  const studio = row?.studio
  const model = pick ? (studio?.models.includes(pick.model) ? pick.model : '') : studio?.models[0]
  const caps = studio?.capabilities?.[model]
  const levels = !model || fixedEffort(caps) ? [] : effortLevels(caps)
  const effort = pick?.effort ?? ''
  const valid = model && (!effort || levels.some(([id]) => id === effort))
  const submit = () => {
    if (!valid) return
    const choice = { provider: row.provider, model, ...(effort ? { effort } : {}) }
    setPick(choice)
    save(choice)
  }
  const chooseProvider = provider => {
    const option = options.find(item => item.provider === provider)
    setPick({ provider, model: option.studio.models[0] })
  }

  return <>
    <h2>Model defaults</h2>
    {options.length ? <>
      <label className="cs-fr-field">Provider
        <select value={row?.provider ?? ''} onChange={e => chooseProvider(e.target.value)}>
          {!row && <option disabled value="">Choose a provider</option>}
          {options.map(option => <option key={option.provider} value={option.provider}>{option.label} · {option.profile}</option>)}
        </select>
      </label>
      {studio && <label className="cs-fr-field">Default model
        <select value={model} onChange={e => setPick({ provider: row.provider, model: e.target.value })}>
          {!model && <option disabled value="">Choose a model</option>}
          {studio.models.map(id => <option key={id} value={id}>{modelTitle(id)}</option>)}
        </select>
      </label>}
      {!!model && (!!levels.length || !valid) && <div className="cs-fr-field">Reasoning level
        <div role="group" aria-label="Reasoning level" className="cs-fr-efforts">
          {[['', 'Default'], ...levels].map(([id, label]) => <button key={id} aria-pressed={id === effort}
            onClick={() => setPick({ provider: row.provider, model, effort: id })}>{label}</button>)}
        </div>
      </div>}
    </> : <p role="status">No studio models available</p>}
    <div className="cs-fr-actions">
      <button onClick={back}>Back</button>
      <button onClick={refresh}>Refresh models</button>
      <button onClick={() => save(null)}>Skip for now</button>
      {!!options.length && <button className="cs-fr-primary" disabled={!valid}
        onClick={submit}>{localOnly ? 'Use for new games' : 'Save defaults'}</button>}
    </div>
  </>
}
