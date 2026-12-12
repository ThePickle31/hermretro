import { useNewChatModel } from '#app/models/default.js'
import { modelTitle } from '#app/models/names.js'
import { itemRow } from '#app/options/rows.js'

function useModelRows({ ctx, back }) {
  const { pick, providers, slug, chooseModel } = useNewChatModel(ctx)
  const rows = providers.flatMap(provider =>
    provider.models.map(model => itemRow({
      id: `${provider.slug}:${model}`,
      label: modelTitle(model),
      title: model,
      value: provider.name,
      picked: provider.slug === slug && model === pick.model,
      choose: () => {
        chooseModel(provider, model)
        back()
      }
    }))
  )

  return { rows, start: Math.max(0, rows.findIndex(row => row.picked)) }
}

export const MODEL_SCREEN = { title: 'Model', useRows: useModelRows }
