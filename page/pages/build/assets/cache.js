// Project files (art) loaded through the `asset` RPC, cached per game and version.
import { atom, createContext, useCallback, useContext, useLayoutEffect, useRef, useSyncExternalStore, useValue } from '#sdk'
import { callStudioOnly } from '#app/backend.js'
import { RPC_ASSET } from '#app/rpc.js'

/** The project folder of the game the Build page shows. Every image is asked for as that game's: the backend
 *  answers only its files and the saved frames, so a reply in one game's chat never shows another game's. */
export const AssetGame = createContext(null)

/** True around a part of the page that is far from view: its pictures are not asked for until it is false (what is
 *  already loaded still shows). */
export const AssetHold = createContext(false)

// Mounted consumers share an entry even after its reusable copy has been evicted.
const activeAssets = new Map()
const assetCache = new Map()
const unusedCachedAssets = new Set()
const assetQueue = new Set()
const PUT_BACK = atom(0)
const ASSET_CACHE_LIMIT = 200
const ASSET_CACHE_BYTES = 32 * 1024 * 1024
const ASSET_RETRY_MS = 15_000
const LOADING_ASSET = { state: 'loading' }
const NO_ASSET = { state: 'none' }
let cachedBytes = 0, assetsLoading = 0, pumpScheduled = false

const assetKey = (path, version, root) => JSON.stringify([root, path, version])
const findAsset = key => activeAssets.get(key) ?? assetCache.get(key)
const expired = entry => Boolean(entry?.failedAt) && Date.now() - entry.failedAt > ASSET_RETRY_MS

function dropCachedAsset(key) {
  const entry = assetCache.get(key)

  if (entry) {
    cachedBytes -= entry.bytes
    assetCache.delete(key)
    unusedCachedAssets.delete(key)
  }
}

function keepCachedAsset(entry) {
  // Budget the retained data URL and metadata as two bytes per character. Decoded images belong to their views.
  const { dataUrl = '', ...metadata } = entry.result.asset ?? {}
  const bytes = 2 * (entry.key.length + dataUrl.length + JSON.stringify(metadata).length)

  // A completed request with no view may use spare room, but should not evict art from the current game.
  const spare = assetCache.size < ASSET_CACHE_LIMIT && cachedBytes + bytes <= ASSET_CACHE_BYTES
  if (bytes > ASSET_CACHE_BYTES || (!entry.listeners.size && !spare)) {
    return
  }

  entry.bytes = bytes
  assetCache.set(entry.key, entry)
  if (!entry.listeners.size) unusedCachedAssets.add(entry.key)
  cachedBytes += bytes
  while (assetCache.size > ASSET_CACHE_LIMIT || cachedBytes > ASSET_CACHE_BYTES) {
    dropCachedAsset(unusedCachedAssets.values().next().value ?? assetCache.keys().next().value)
  }
}

async function loadAsset(entry) {
  const { path, version, root } = entry
  let result = NO_ASSET

  try {
    // Replies and reports ask for the version of an image at a particular time.
    const at = typeof version === 'string' && version.startsWith('reply:') ? Number(version.slice(6)) || null : null
    // The viewer's version strip asks for one kept version by id.
    const kept = typeof version === 'string' && version.startsWith('kept:') ? version.slice(5) : null
    const answer = await callStudioOnly(RPC_ASSET, { path, root, ...(kept ? { version: kept } : at ? { at } : {}) }, 20_000)

    result = answer?.ok && typeof answer.dataUrl === 'string'
      ? { state: 'ok', asset: answer }
      : { state: 'none', code: answer?.code ?? null }
  } catch {
    // A later subscription can retry, as it can for a missing file.
  }

  if (activeAssets.get(entry.key) !== entry) {
    return // invalidated while the call was in flight
  }

  if (!entry.listeners.size) {
    activeAssets.delete(entry.key)
    if (result.state !== 'ok') return
  }

  entry.result = result
  entry.failedAt = result.state === 'ok' ? 0 : Date.now()
  keepCachedAsset(entry)
  for (const listener of entry.listeners) listener(result)
}

function pumpAssets() {
  pumpScheduled = false
  while (assetsLoading < 4 && assetQueue.size) {
    const entry = assetQueue.values().next().value

    assetQueue.delete(entry)
    if (!entry.listeners.size) {
      activeAssets.delete(entry.key)

      continue
    }

    assetsLoading += 1
    void loadAsset(entry).finally(() => {
      assetsLoading -= 1
      scheduleAssetPump()
    })
  }
}

// Let effect cleanups and subscriptions from the same render settle before dispatching queued work.
function scheduleAssetPump() {
  if (!pumpScheduled && assetQueue.size) {
    pumpScheduled = true
    queueMicrotask(pumpAssets)
  }
}

/** Share a request among the mounted views of one game, path and version. */
export function subscribeAsset(path, version, root, listener) {
  const key = assetKey(path, version, root)
  let entry = findAsset(key)
  const retry = expired(entry)

  if (!entry) {
    entry = { key, path, version, root, listeners: new Set(), result: LOADING_ASSET, failedAt: 0 }
    assetQueue.add(entry)
  } else if (retry) {
    dropCachedAsset(key)
    entry.result = LOADING_ASSET
    entry.failedAt = 0
    assetQueue.add(entry)
  } else if (assetCache.delete(key)) {
    assetCache.set(key, entry)
    unusedCachedAssets.delete(key)
  }

  activeAssets.set(key, entry)
  entry.listeners.add(listener)
  scheduleAssetPump()
  if (retry) {
    for (const notify of entry.listeners) notify(entry.result)
  } else if (entry.result !== LOADING_ASSET) {
    listener(entry.result)
  }

  return () => {
    entry.listeners.delete(listener)
    if (!entry.listeners.size) {
      queueMicrotask(() => {
        if (entry.listeners.size || activeAssets.get(key) !== entry) return
        // A call already sent can still be shared by a view that comes back before it answers.
        if (assetQueue.delete(entry) || entry.result !== LOADING_ASSET) activeAssets.delete(key)
      })
    }
  }
}

/** Forget both the requested and resolved names of a restored file, and wake its mounted views. */
export function forgetAsset(...paths) {
  const forgotten = new Set(paths.filter(Boolean))
  const matches = entry => forgotten.has(entry.path) || forgotten.has(entry.result.asset?.path)

  for (const [key, entry] of assetCache) {
    if (matches(entry)) dropCachedAsset(key)
  }

  for (const [key, entry] of activeAssets) {
    if (matches(entry)) {
      activeAssets.delete(key)
      assetQueue.delete(entry)
    }
  }

  PUT_BACK.set(PUT_BACK.get() + 1)
}

/** Changes whenever a file is put back, so what shows it renders again and fetches the forgotten entry afresh. */
export function usePutBack() {
  return useValue(PUT_BACK)
}

export function useAsset(path, version) {
  const putBack = usePutBack()
  const root = useContext(AssetGame)
  const held = useContext(AssetHold)
  const key = path ? assetKey(path, version, root) : null
  const retry = key && !held ? expired(findAsset(key)) : false
  const subscribe = useCallback(
    listener => path && !held ? subscribeAsset(path, version, root, listener) : () => {},
    [path, version, root, putBack, retry, held]
  )

  return useSyncExternalStore(subscribe, () => key ? (findAsset(key)?.result ?? LOADING_ASSET) : NO_ASSET)
}

/** Keep a loaded viewer opener mounted while its image refreshes for the same game and version. */
export function useAssetPreview(path, version) {
  const root = useContext(AssetGame)
  const result = useAsset(path, version)
  const { state, asset } = result
  const previous = useRef(null)

  useLayoutEffect(() => {
    if (state !== 'loading') {
      previous.current = state === 'ok' ? { path, version, root, asset } : null
    }
  }, [path, version, root, state, asset])

  const kept = previous.current

  return state === 'loading' && kept?.path === path && kept.version === version && kept.root === root
    ? { state: 'ok', asset: kept.asset }
    : result
}
