// Hermes names a helper's model but not its provider, so it is worked out: a helper on the chat's own model runs on
// the chat's provider (a helper inherits it); else the one connected provider that offers its model; else its
// model's maker, by name.
import { createContext, useContext, useMemo } from '#sdk'
import { useModelOptions } from '#pages/build/composer/model-options.js'

const MAKERS = [
  [/^(gpt|o\d|codex|chatgpt)/, 'openai-api'],
  [/^claude/, 'anthropic'],
  [/^gemini/, 'gemini'],
  [/^grok/, 'xai'],
  [/^qwen/, 'qwen-oauth'],
  [/^deepseek/, 'deepseek'],
  [/^kimi/, 'kimi-coding'],
  [/^glm/, 'zai'],
  [/^minimax/, 'minimax'],
  [/^llama/, 'meta']
]

export function helperProvider(model, info, providers) {
  const id = String(model ?? '').trim()

  if (!id) {
    return null
  }

  if (info?.provider && id === info.model) {
    return info.provider
  }

  const offering = (providers ?? []).filter(item => item?.authenticated !== false && Array.isArray(item?.models) && item.models.includes(id))

  if (offering.length === 1) {
    return offering[0].slug ?? null
  }

  const name = id.split('/').pop().toLowerCase()

  return MAKERS.find(([pattern]) => pattern.test(name))?.[1] ?? null
}

const NONE = () => null

/** model => provider slug, for the helpers drawn inside it. */
export const HelperProviders = createContext(NONE)

export function useHelperProviders(chat) {
  const options = useModelOptions(chat?.runtime ?? null)
  const providers = options?.data?.providers
  const model = chat?.info?.model ?? null
  const provider = chat?.info?.provider ?? null

  return useMemo(() => {
    const info = { model, provider }

    return helperModel => helperProvider(helperModel, info, Array.isArray(providers) ? providers : [])
  }, [model, provider, providers])
}

export const useHelperProvider = model => useContext(HelperProviders)(model)
