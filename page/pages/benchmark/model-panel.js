import { jsx, useMemo, useRef } from '#sdk'
import { providerMarks } from '#app/models/names.js'
import { connectProvider, starKey } from '#app/models/list.js'
import { ModelBrowser, useModelBrowse, useModelStars } from '#app/models/browser.js'

export function ModelPanel({ ctx, catalog, models, full, settingsHere, onToggle }) {
  const [stars, toggleStar] = useModelStars(ctx)
  const search = useRef(null)
  const { providers } = catalog
  const marks = useMemo(() => providerMarks(providers), [providers])
  const chosen = useMemo(() => new Set(models.map(pair => starKey(pair.provider, pair.model))), [models])
  const browse = useModelBrowse(providers, stars)

  return jsx('div', {
    'aria-label': 'Add models',
    className: 'cs-bm-panel',
    role: 'group',
    children: jsx(ModelBrowser, {
      browse,
      failed: catalog.failed,
      full,
      known: catalog.known,
      many: true,
      marks,
      onChoose: row => onToggle({ provider: row.provider, model: row.model }),
      onConnect: settingsHere ? connectProvider(() => {}) : null,
      onStar: toggleStar,
      picked: row => chosen.has(starKey(row.provider, row.model)),
      providers,
      search,
      stars,
      starredEmpty: 'No starred models.'
    })
  })
}
