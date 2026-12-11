import { host, useQuery, useValue } from '#sdk'
import { providerBrand } from '#shared/art/providers/index.js'
import { callBackend } from './backend.js'
import { ID } from './ids.js'
import { RPC_PAGE_ART } from './rpc.js'

export function usePageArt() {
  const open = useValue(host.state.gateway) === 'open'
  const { data } = useQuery({
    queryKey: [ID, 'page-art'],
    queryFn: async () => (await callBackend(RPC_PAGE_ART, {}, 30_000)).data,
    enabled: open,
    staleTime: Infinity,
    gcTime: Infinity,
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
