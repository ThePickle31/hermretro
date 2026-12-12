/** Fast mode (OpenAI's priority tier) is offered only for ChatGPT or Codex Subscription and OpenAI API models that
 *  list it (`model.options` `capabilities[model].fast`); Hermes also lists it for other providers' own fast modes. */
export const FAST_PROVIDERS = new Set(['openai-codex', 'openai-api'])
export const hasFastMode = (provider, caps) => FAST_PROVIDERS.has(provider) && caps?.fast === true
export const modelChoice = (fast, row) => ({ model: row.model, provider: row.provider, ...(fast && !hasFastMode(row.provider, row.caps) ? { fast: false } : {}) })
