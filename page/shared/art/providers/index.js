// Each provider's official logo for the model picker. Every file is in art/providers/, the company's own artwork,
// from the source beside its name here (its site, brand or press kit, or official GitHub organisation), never redrawn
// or recoloured: an SVG is the published file byte for byte; a PNG is the published image (or SVG) scaled to 36 px,
// twice the size the picker draws it, where that is smaller than the SVG. OpenAI's files carry a wide empty margin,
// trimmed so its mark is the size of the others (the tile gives it room). The files are not in the bundle: the page
// asks the backend for them (`page_art`, app/art.js). `dark` is the brand's own version for dark backgrounds (else
// the same file);
// `plate: 'dark'` puts a mark that has no version for dark backgrounds on a light plate in the dark theme (Novita,
// Qwen's dark blue);
// `plate: 'light'` puts one with none for light backgrounds on a dark plate in the light theme (StepFun's white disc).
// A provider missing from PROVIDER_BRANDS (custom endpoints, Mixture of Agents, ones Hermes adds later) keeps its
// letter mark, as every provider does until the files arrive.
// Each mark belongs to its company and is used only to name its provider; hermretro's MIT licence does not cover
// this artwork (see each source for its owner's terms).

export const LOGOS = {
  nous: { name: 'Nous Research', light: 'nous.png', dark: 'nous-dark.png', source: 'https://nousresearch.com/ (its header badge, the girl\u2019s head only, as the owner asked: black, white on dark)' },
  fireworks: { name: 'Fireworks AI', light: 'fireworks.svg', dark: 'fireworks.svg', source: 'https://fireworks.ai/icon.svg' },
  openrouter: { name: 'OpenRouter', light: 'openrouter.svg', dark: 'openrouter-dark.svg', source: 'https://openrouter.ai/brand' },
  novita: { name: 'Novita AI', light: 'novita.svg', dark: 'novita.svg', plate: 'dark', source: 'https://novita.ai/logo/logo_small.svg' },
  lmstudio: { name: 'LM Studio', light: 'lmstudio.png', dark: 'lmstudio.png', source: 'https://lmstudio.ai/brand' },
  anthropic: { name: 'Anthropic', light: 'anthropic.svg', dark: 'anthropic-dark.svg', source: 'https://www.anthropic.com/press-kit' },
  claude: { name: 'Claude', light: 'claude.png', dark: 'claude.png', source: 'https://www.anthropic.com/press-kit' },
  openai: { name: 'OpenAI', light: 'openai.png', dark: 'openai-dark.png', source: 'https://openai.com/brand/' },
  xai: { name: 'xAI (Grok)', light: 'xai.svg', dark: 'xai-dark.svg', source: 'https://x.ai/legal/brand-guidelines' },
  qwen: { name: 'Qwen', light: 'qwen.svg', dark: 'qwen.svg', plate: 'dark', source: 'https://github.com/QwenLM/qwen-code' },
  alibabacloud: { name: 'Alibaba Cloud', light: 'alibabacloud.png', dark: 'alibabacloud.png', source: 'https://www.alibabacloud.com/' },
  xiaomimimo: { name: 'Xiaomi MiMo', light: 'xiaomimimo.png', dark: 'xiaomimimo.png', source: 'https://platform.xiaomimimo.com/' },
  tencentcloud: { name: 'Tencent Cloud', light: 'tencentcloud.png', dark: 'tencentcloud.png', source: 'https://cloud.tencent.com/' },
  nvidia: { name: 'NVIDIA', light: 'nvidia.png', dark: 'nvidia.png', source: 'https://www.nvidia.com/' },
  huggingface: { name: 'Hugging Face', light: 'huggingface.png', dark: 'huggingface.png', source: 'https://huggingface.co/brand' },
  gemini: { name: 'Google AI Studio', light: 'gemini.png', dark: 'gemini.png', source: 'https://aistudio.google.com/' },
  vertexai: { name: 'Google Cloud Vertex AI', light: 'vertexai.png', dark: 'vertexai.png', source: 'https://cloud.google.com/icons' },
  deepseek: { name: 'DeepSeek', light: 'deepseek.png', dark: 'deepseek.png', source: 'https://github.com/deepseek-ai/awesome-deepseek-integration/tree/main/docs/_logo%20svg' },
  zai: { name: 'Z.AI', light: 'zai.png', dark: 'zai.png', source: 'https://z.ai/' },
  kimi: { name: 'Kimi (Moonshot AI)', light: 'kimi.png', dark: 'kimi-dark.png', source: 'https://moonshotai.github.io/Branding-Guide/scenarios/04-k-only/' },
  stepfun: { name: 'StepFun', light: 'stepfun.svg', dark: 'stepfun.svg', plate: 'light', source: 'https://www.stepfun.com/' },
  minimax: { name: 'MiniMax', light: 'minimax.png', dark: 'minimax.png', source: 'https://agent.minimax.io/' },
  ollama: { name: 'Ollama', light: 'ollama.png', dark: 'ollama.png', source: 'https://ollama.com/' },
  arcee: { name: 'Arcee AI', light: 'arcee.svg', dark: 'arcee.svg', source: 'https://www.arcee.ai/' },
  gmi: { name: 'GMI Cloud', light: 'gmi.png', dark: 'gmi.png', source: 'https://www.gmicloud.ai/' },
  kilocode: { name: 'Kilo Code', light: 'kilocode.svg', dark: 'kilocode.svg', source: 'https://kilo.ai/' },
  opencode: { name: 'OpenCode', light: 'opencode.png', dark: 'opencode-dark.png', source: 'https://opencode.ai/brand' },
  bedrock: { name: 'Amazon Bedrock', light: 'bedrock.png', dark: 'bedrock.png', source: 'https://aws.amazon.com/architecture/icons/' },
  azurefoundry: { name: 'Microsoft Foundry', light: 'azurefoundry.png', dark: 'azurefoundry.png', source: 'https://learn.microsoft.com/en-us/azure/architecture/icons/' },
  vercel: { name: 'Vercel', light: 'vercel.svg', dark: 'vercel-dark.svg', source: 'https://vercel.com/geist/brands' },
  actual: { name: 'Actual', light: 'actual.png', dark: 'actual-dark.png', source: 'https://actual.inc/favicon.svg' },
  commandcode: { name: 'Command Code', light: 'commandcode.png', dark: 'commandcode.png', source: 'https://commandcode.ai/brand' },
  deepinfra: { name: 'DeepInfra', light: 'deepinfra.png', dark: 'deepinfra.png', source: 'https://deepinfra.com/media-center' },
  meta: { name: 'Meta', light: 'meta.png', dark: 'meta.png', source: 'https://dev.meta.ai/' },
  nebius: { name: 'Nebius', light: 'nebius.png', dark: 'nebius.png', source: 'https://nebius.com/' },
  ramp: { name: 'Ramp', light: 'ramp.png', dark: 'ramp.png', source: 'https://router.com/' },
  upstage: { name: 'Upstage', light: 'upstage.png', dark: 'upstage.png', source: 'https://www.upstage.ai/resources/brand-resource-center' }
}

// Hermes provider slugs (hermes_cli.provider_catalog and the registry's aliases) by brand.
const PROVIDER_BRANDS = {
  nous: ['nous'],
  fireworks: ['fireworks', 'fireworks-ai', 'fw'],
  openrouter: ['openrouter'],
  novita: ['novita', 'novita-ai', 'novitaai'],
  lmstudio: ['lmstudio'],
  anthropic: ['anthropic'],
  claude: ['claude-subscription-directsdk-experimental'],
  openai: ['openai', 'openai-api', 'openai-codex'],
  qwen: ['alibaba', 'qwen-oauth'],
  xai: ['xai', 'xai-oauth'],
  xiaomimimo: ['xiaomi'],
  tencentcloud: ['tencent-tokenhub', 'tencent-tokenplan'],
  nvidia: ['nvidia'],
  huggingface: ['huggingface'],
  gemini: ['gemini'],
  vertexai: ['vertex'],
  deepseek: ['deepseek'],
  zai: ['zai'],
  kimi: ['kimi-coding', 'kimi-coding-cn'],
  stepfun: ['stepfun'],
  minimax: ['minimax', 'minimax-cn', 'minimax-oauth'],
  ollama: ['ollama-cloud'],
  arcee: ['arcee'],
  gmi: ['gmi'],
  kilocode: ['kilocode'],
  opencode: ['opencode-go', 'opencode-zen'],
  bedrock: ['bedrock'],
  azurefoundry: ['azure-foundry'],
  vercel: ['ai-gateway'],
  actual: ['actual'],
  alibabacloud: ['alibaba-cloud-cn', 'alibaba-cn', 'alibaba-coding-cn', 'alibaba-coding-plan', 'alibaba-coding-plan-cn', 'alibaba-token-plan', 'alibaba-token-plan-cn', 'dashscope-cn', 'dashscope-coding-cn', 'dashscope-token-plan', 'dashscope-token-plan-cn'],
  commandcode: ['commandcode', 'commandcode-anthropic', 'commandcode-chat', 'commandcode-claude'],
  deepinfra: ['deep-infra', 'deepinfra', 'deepinfra-ai'],
  meta: ['meta', 'meta-ai', 'model-api', 'msl', 'muse', 'muse-spark'],
  nebius: ['nebius', 'nebius-tf', 'nebius-token-factory', 'nebius-tokenfactory', 'token-factory', 'tokenfactory'],
  ramp: ['ramp', 'ramp-router', 'router', 'router.com'],
  upstage: ['solar', 'upstage']
}

const BRAND_OF = new Map(Object.entries(PROVIDER_BRANDS).flatMap(([brand, slugs]) => slugs.map(slug => [slug, brand])))

export const providerBrand = slug => LOGOS[BRAND_OF.get(String(slug ?? '').toLowerCase())] ?? null
