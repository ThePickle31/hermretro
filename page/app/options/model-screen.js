import { modelTitle, useNewChatModel } from '#pages/index.js'

export function useModelScreen({ ctx, back }) {
  const { pick, providers, slug, chooseModel } = useNewChatModel(ctx)
  const rows = providers.flatMap(provider =>
    provider.models.map(model => ({
      id: `${provider.slug}:${model}`,
      label: modelTitle(model),
      title: model,
      value: provider.name,
      picked: provider.slug === slug && model === pick.model,
      pick: () => {
        chooseModel(provider, model)
        back()
      }
    }))
  )

  return { rows, start: Math.max(0, rows.findIndex(row => row.picked)) }
}
