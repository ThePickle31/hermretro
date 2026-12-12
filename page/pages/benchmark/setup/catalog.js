// Kept under the bound backend's key, never the Build page's own reading (which follows the studio's route as it is
// at each read).
import { useMemo, useQuery, useQueryClient } from '#sdk'
import { ID } from '#app/ids.js'
import { catalogRead } from '#app/models/catalog.js'

// The catalog's unnamed endpoint (whatever the profile's config points at today): its slug does not say which
// endpoint a later run would reach, so it is not offered (backend/benchmark/store.py refuses it too).
const UNNAMED_PROVIDER = 'custom'

/** Until the catalog was read nothing is said to be missing. A provider that lists only some of its models, or none
 *  of them, never rules one out. */
export function useCatalog(target) {
  const options = useQuery({
    ...catalogRead(useQueryClient(), [ID, 'benchmarkModels', target.key], () => target.connection, () => target.call('model.options', {})),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: 1
  })
  const listed = options.data?.providers

  return useMemo(() => {
    const known = Array.isArray(listed)
    const signedIn = known ? listed.filter(item => item?.authenticated && item.slug !== UNNAMED_PROVIDER && Array.isArray(item.models)) : []

    return {
      providers: signedIn.filter(item => item.models.length),
      known,
      failed: options.isError,
      available: pair => {
        const provider = signedIn.find(item => item.slug === pair.provider)

        return !known || Boolean(provider && (provider.models.includes(pair.model) || provider.partial || (provider.total_models ?? 0) > provider.models.length))
      }
    }
  }, [listed, options.isError])
}
