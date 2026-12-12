export const ID = 'hermretro'
export const ROUTE = '/hermretro'

// The Emulator page plays the demo whenever the library has nothing playable, so the real player is always on screen.
export const DEMO_ID = 'demo'
export const DEMO_GAME = { id: DEMO_ID, title: 'Hello Color', kind: 'gbdk', note: 'ModRetro example' }

export const STUDIO_PROFILE = 'hermretro'
export const ENABLE_COMMAND = `hermes plugins enable ${ID}`

// The agent half's `config_schema` form is keyed by `?agent=`; `pluginSettingsHref()`'s `?plugin=` addresses the
// pages a desktop half registers. `&profile=` makes the form edit the hermretro profile, where the hardware tools
// are, even while the app is on another; a Hermes without it ignores it and edits the profile the app is on.
export const AGENT_SETTINGS_HREF = `/settings?tab=plugins&agent=${ID}&profile=${STUDIO_PROFILE}`
// Hermes's own sign-ins (Nous, ChatGPT, xAI): a login made there is one every profile can use.
export const ACCOUNTS_HREF = '/settings?tab=providers'
export const PLUGINS_HREF = `/capabilities?tab=plugins&plugin=${ID}`

export const AGENT = 'HermRetro'

export function providerSettings(view = 'accounts', profile = STUDIO_PROFILE, connection) {
  const params = new URLSearchParams({ panel: 'settings', full: '1', tab: 'agent:providers', agentProfile: profile, pview: view })
  if (connection && connection !== 'local') params.set('connection', connection)
  return '/settings?' + params
}
