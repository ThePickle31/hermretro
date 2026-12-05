// The models a benchmark can run on: the connected providers and their models as Hermes lists them
// (`model.options`), read from the backend the page is bound to (target.js) and kept under its key, never the
// Build page's own reading (which is per profile, whatever the connection).
import { useMemo, useQuery } from '#sdk'
import { ID } from '#app/ids.js'

// The catalog's unnamed endpoint (whatever the profile's config points at today): its slug does not say which
// endpoint a later run would reach, so it is not offered (backend/benchmark/store.py refuses it too).
const UNNAMED_PROVIDER = 'custom'

/** `{ providers, known, available(pair) }`: the signed-in providers with models; `known` once the catalog was read
 *  (until then nothing is said to be missing); `available` whether a chosen pair can still be found. A provider
 *  that lists only some of its models never rules one out. */
export function useCatalog(target) {
  const options = useQuery({
    queryKey: [ID, 'benchmarkModels', target.key],
    queryFn: () => target.call('model.options', {}),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: 1
  })
  const listed = options.data?.providers

  return useMemo(() => {
    const providers = Array.isArray(listed)
      ? listed.filter(item => item?.authenticated && item.slug !== UNNAMED_PROVIDER && Array.isArray(item.models) && item.models.length)
      : []
    const known = Array.isArray(listed)

    return {
      providers,
      known,
      failed: options.isError,
      available: pair => {
        const provider = providers.find(item => item.slug === pair.provider)

        return !known || Boolean(provider && (provider.models.includes(pair.model) || (provider.total_models ?? 0) > provider.models.length))
      }
    }
  }, [listed, options.isError])
}
