import { useState } from '#sdk'
import { confirmedProvider } from '#app/models/selection.js'
import { effortLevels, fixedEffort, modelTitle } from '#app/models/names.js'

export function ProviderDefaults({ connections, models, save, refresh, back, localOnly }) {
  const [pick, setPick] = useState({})
  const options = connections.map(row => ({ ...row, studio: confirmedProvider(models, row.provider) }))
    .filter(row => row.studio?.authenticated && row.studio.models?.length)
  const row = options.find(item => item.provider === pick.provider) ?? options[0]
  const studio = row?.studio
  const model = studio?.models.includes(pick.model) ? pick.model : studio?.models[0]
  const caps = studio?.capabilities?.[model]
  const levels = fixedEffort(caps) ? [] : effortLevels(caps)
  const effort = levels.some(([key]) => key === pick.effort) ? pick.effort : ''
  return <>
    <h2>Model defaults</h2>
    {studio ? <>
      <label className="cs-fr-field">Provider
        <select value={row.provider} onChange={e => setPick({ provider: e.target.value })}>
          {options.map(option => <option key={option.provider} value={option.provider}>{option.label} · {option.profile}</option>)}
        </select>
      </label>
      <label className="cs-fr-field">Default model
        <select value={model} onChange={e => setPick({ provider: row.provider, model: e.target.value })}>
          {studio.models.map(id => <option key={id} value={id}>{modelTitle(id)}</option>)}
        </select>
      </label>
      {!!levels.length && <div className="cs-fr-field">Reasoning level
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
      {studio && <button className="cs-fr-primary" onClick={() => save({ provider: row.provider, model, ...(effort ? { effort } : {}) })}>{localOnly ? 'Use for new games' : 'Save defaults'}</button>}
    </div>
  </>
}
