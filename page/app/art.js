import { useQuery } from '#sdk'
import { providerBrand } from '#shared/art/providers/index.js'
import { callStudio } from './backend.js'
import { ID } from './ids.js'
import { RPC_PAGE_ART } from './rpc.js'

const PAGE_ART_QUERY = [`${ID}-session`, 'page-art']

export function usePageArt(ask = false) {
  const { data } = useQuery({
    queryKey: PAGE_ART_QUERY,
    queryFn: () => callStudio(RPC_PAGE_ART, {}, 30_000).catch(() => null),
    enabled: ask,
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false
  })

  return data?.ok ? data : null
}

export function useProviderLogo(slug) {
  const logos = usePageArt()?.logos
  const brand = providerBrand(slug)
  const light = logos?.[brand?.light]
  const dark = logos?.[brand?.dark]

  return light && dark ? { ...brand, light, dark } : null
}
