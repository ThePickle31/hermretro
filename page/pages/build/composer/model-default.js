import { atom, useMemo, useValue } from '#sdk'
import { hasFastMode, modelChoice } from '#pages/build/chat/model-pick.js'
import { useModelOptions } from './model-options.js'

const KEY = 'buildModel'
const SAVES = atom(0)

function saved(ctx) {
  try {
    const value = ctx.storage.get(KEY, null)

    return value && typeof value === 'object' ? value : {}
  } catch {
    return {}
  }
}

function save(ctx, next) {
  try {
    ctx.storage.set(KEY, next)
  } catch {
    // this visit only
  }

  SAVES.set(SAVES.get() + 1)
}

export const signedInProviders = data =>
  Array.isArray(data?.providers) ? data.providers.filter(item => item?.authenticated && Array.isArray(item.models) && item.models.length) : []

/** The row of a session's provider: its slug, else for a named endpoint's custom:<name> that row, else one of its
 *  display-name aliases, which two rows can share. */
export const sessionProvider = (providers, provider) =>
  providers.find(item => item.slug === provider) ??
  (provider?.startsWith('custom:')
    ? (providers.find(item => item.is_user_defined && `custom:${item.slug}` === provider) ?? providers.find(item => item.aliases?.includes(provider)))
    : null) ??
  null

export function useDraftPick(ctx, needed) {
  useValue(SAVES)

  const options = useModelOptions(null, needed)
  const pick = saved(ctx)
  const route = [pick, options.data].find(value => value?.model && value?.provider && value.provider !== 'auto')

  return [{ ...pick, model: route?.model, provider: route?.provider }, next => save(ctx, next), options]
}

export function useNewChatModel(ctx) {
  const [pick, update, options] = useDraftPick(ctx, true)
  const providers = useMemo(() => signedInProviders(options.data), [options.data])
  const current = sessionProvider(providers, pick.provider)
  const slug = current?.slug ?? pick.provider
  const caps = current?.capabilities?.[pick.model] ?? null

  return {
    pick,
    providers,
    slug,
    caps,
    fastOffered: hasFastMode(slug, caps),
    change: partial => update({ ...pick, ...partial }),
    chooseModel: (provider, model) => update({ ...pick, ...modelChoice(pick.fast, { model, provider: provider.slug, caps: provider.capabilities?.[model] ?? null }) })
  }
}
