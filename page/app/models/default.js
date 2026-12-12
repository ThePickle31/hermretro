import { atom, useMemo, useValue } from '#sdk'
import { remember, stored } from '#shared/storage.js'
import { hasFastMode, modelChoice } from './choice.js'
import { effortLevels, fixedEffort } from './names.js'
import { useModelOptions } from './options.js'

const KEY = 'buildModel'
const PICKED = atom({ saves: 0, unsaved: null })

function saved(ctx) {
  const value = stored(ctx, KEY)

  return value && typeof value === 'object' ? value : {}
}

export function saveDraftModel(ctx, next) {
  PICKED.set({ saves: PICKED.get().saves + 1, unsaved: remember(ctx, KEY, next) ? null : next })
}

const effortAllowed = (caps, effort) => !caps || (!fixedEffort(caps) && effortLevels(caps).some(([key]) => key === effort))

function withEffort({ effort, ...pick }, caps) {
  return effort && effortAllowed(caps, effort) ? { ...pick, effort } : pick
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

const modelCaps = (providers, provider, model) => sessionProvider(providers, provider)?.capabilities?.[model] ?? null

export const effortReady = (pick, options) => Boolean(pick.model && pick.provider) && !options.isPending

export function useDraftPick(ctx, needed) {
  const { unsaved } = useValue(PICKED)
  const options = useModelOptions(null, needed)
  const pick = unsaved ?? saved(ctx)
  const route = [pick, options.data].find(value => value?.model && value?.provider && value.provider !== 'auto' &&
    (!options.data?.selectedIds || options.data.selectedIds.includes(value.provider) || sessionProvider(options.data.providers, value.provider)))
  const providers = signedInProviders(options.data)
  const caps = modelCaps(providers, route?.provider, route?.model)
  const shown = withEffort({ ...pick, model: route?.model, provider: route?.provider }, caps)
  const update = next => {
    if ((next.effort ?? '') !== (shown.effort ?? '') && !effortReady(next, options)) {
      return
    }

    saveDraftModel(ctx, withEffort(next, modelCaps(providers, next.provider, next.model)))
  }

  return [shown, update, options]
}

export function useNewChatModel(ctx) {
  const [pick, update, options] = useDraftPick(ctx, true)
  const providers = useMemo(() => signedInProviders(options.data), [options.data])
  const slug = sessionProvider(providers, pick.provider)?.slug ?? pick.provider
  const caps = modelCaps(providers, pick.provider, pick.model)

  return {
    pick,
    providers,
    slug,
    caps,
    fastOffered: hasFastMode(slug, caps),
    effortOpen: effortReady(pick, options),
    change: partial => update({ ...pick, ...partial }),
    chooseModel: (provider, model) => update({ ...pick, ...modelChoice(pick.fast, { model, provider: provider.slug, caps: provider.capabilities?.[model] ?? null }) })
  }
}
