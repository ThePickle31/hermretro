import { host, jsx, PALETTE_AREA, ROUTES_AREA, SIDEBAR_NAV_AREA } from './sdk.js'
import { startBackend } from './app/backend.js'
import { ID, ROUTE } from './app/ids.js'
import { startPages } from './app/registry.js'
import { SettingsPage } from './app/reset/settings-page.js'
import { StudioPage } from './app/studio-page.js'

export default {
  id: ID,
  name: 'hermretro',
  register(ctx) {
    startBackend(ctx)
    startPages(ctx)
    // A Hermes without settings pages has no registerSettingsPage.
    ctx.registerSettingsPage?.({ id: 'settings', title: 'hermretro', icon: 'game', render: () => jsx(SettingsPage, { ctx }) })
    ctx.registerMany([
      {
        id: 'page',
        area: ROUTES_AREA,
        data: { path: ROUTE },
        render: () => jsx(StudioPage, { ctx })
      },
      {
        id: 'nav',
        area: SIDEBAR_NAV_AREA,
        order: 60,
        data: { codicon: 'game', label: 'HermRetro', path: ROUTE }
      },
      {
        id: 'open',
        area: PALETTE_AREA,
        data: {
          id: `${ID}.open`,
          label: 'hermretro: Open',
          keywords: ['chromatic', 'modretro', 'game boy', 'gbc', 'gb studio', 'rom', 'cartridge'],
          run: () => host.navigate(ROUTE)
        }
      }
    ])
  }
}
