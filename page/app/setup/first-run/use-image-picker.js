import { useEffect, useRef, useState } from '#sdk'

export const readyImage = row => row.status === 'ready'
export const pricedModel = model => model.price ? `${model.label} · ${model.price}` : model.label
const defaultModel = answer => answer.default ?? answer.models[0]?.id ?? ''

export function useImagePicker({ request, ready = true, fallback = true }) {
  const [rows, setRows] = useState(null)
  const [picked, setPicked] = useState(null)
  const [models, setModels] = useState(null)
  const [model, setModel] = useState('')
  const [adding, setAdding] = useState(null)
  const [keys, setKeys] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [refresh, setRefresh] = useState(0)
  const saved = useRef(null)
  useEffect(() => {
    if (!ready) return undefined
    let current = true
    setRows(null)
    setPicked(null)
    setAdding(null)
    setKeys({})
    setError('')
    request('image_options').then(answer => {
      if (!current) return
      saved.current = answer.selected
      setRows(answer.providers)
      setPicked((answer.providers.find(row => row.id === answer.selected.provider && readyImage(row)) ?? (fallback ? answer.providers.find(readyImage) : null))?.id ?? null)
    }, reason => { if (current) setError(reason.message) })
    return () => { current = false }
  }, [request, refresh, ready])
  useEffect(() => {
    if (!picked) return undefined
    let current = true
    setModels(null)
    setModel('')
    request('image_models', { provider: picked }).then(answer => {
      if (!current) return
      const kept = saved.current.provider === picked && answer.models.some(item => item.id === saved.current.model)
      setModels(answer.models)
      setModel(kept ? saved.current.model : defaultModel(answer))
    }, reason => { if (current) setError(reason.message) })
    return () => { current = false }
  }, [request, picked])
  const run = async work => {
    setBusy(true)
    setError('')
    try { return await work() } catch (reason) { setError(reason.message) } finally { setBusy(false) }
  }
  const select = async (provider, next, send = request) => {
    await send('image_select', { provider, model: next })
    saved.current = { provider, model: next }
  }
  const saveKeys = (row, send = request) => run(async () => {
    let answer
    for (const name of row.keys) if (keys[name]?.trim()) answer = await send('image_key', { provider: row.id, name, value: keys[name] })
    if (!answer) return false
    setRows(answer.providers)
    setKeys({})
    const usable = answer.providers.some(item => item.id === row.id && readyImage(item))
    if (usable) setAdding(null)
    return usable
  })
  const chosen = rows?.find(row => row.id === picked)
  return {
    rows, picked, setPicked, models, model, setModel, adding, setAdding, keys, setKeys, error, busy, run, saveKeys, chosen,
    others: (rows ?? []).filter(row => row !== chosen),
    reload: () => setRefresh(n => n + 1),
    choose: next => run(async () => { await select(picked, next); setModel(next) }),
    use: (provider, send = request) => run(async () => {
      await select(provider, defaultModel(await send('image_models', { provider })), send)
      setPicked(provider)
      return true
    })
  }
}
