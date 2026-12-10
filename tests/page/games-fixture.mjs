// The shared starting state of the Games and Emulator scenarios. The RPC order, the most recently built order and
// A-Z all differ, so a test finds a game's card by its title, not its position.

export function libraryGames(now2) {
  return [
    { id: 'aaa111aaa111', title: 'Comet Drift', source: true, projectRoot: '/home/u/ChromaticGames/CometDrift', kind: 'gbstudio', state: 'ready',
      rom: { path: '/home/u/ChromaticGames/CometDrift/build/web/rom/game.gbc', sha256: 'sha-one', size: 262144, builtAt: now2 - 120 },
      webExport: true, imageVersion: 'comet-art', chat: { sessionId: 'stored-comet', title: 'Comet Drift — first level' }, error: null,
      card: { title: 'Comet Drift', tagline: 'Dodge, boost, survive.', description: 'Steer a comet through an asteroid field.', about: null,
        genres: ['Arcade', 'Shooter'], tags: ['space'], controls: { A: 'Boost', 'D-Pad': 'Steer' },
        complete: true, missing: [], hasCover: true, coverForBuild: 'sha-one' }, layout: { ok: true, problems: [], warnings: [] } },
    { id: 'bbb222bbb222', title: 'Robo Run', source: true, projectRoot: '/home/u/ChromaticGames/RoboRun', kind: 'gbdk', state: 'failed', rom: null,
      webExport: false, thumb: null, chat: null, error: 'background uses 212 tiles (limit 192)' },
    { id: 'ddd444ddd444', title: 'Ace Arena', source: true, projectRoot: '/home/u/ChromaticGames/AceArena', kind: 'gbstudio', state: 'unbuilt', rom: null,
      webExport: false, thumb: null, chat: null, error: null },
    { id: 'ccc333ccc333', title: 'Old Orbit', source: true, projectRoot: '/home/u/ChromaticGames/OldOrbit', kind: 'gbstudio', state: 'ready', // built first:
      rom: { path: '/o.gbc', sha256: 'sha-old', size: 1, builtAt: now2 - 900 }, webExport: true, thumb: null, chat: null, error: null,
      card: { title: 'Old Orbit', tagline: null, description: null, about: null, genres: ['Puzzle'], tags: [], controls: {},
        complete: false, missing: ['tagline', 'description', 'cover'], hasCover: false, coverForBuild: null },
      layout: { ok: true, problems: [], warnings: [{ code: 'UNKNOWN_ENTRY', path: 'notes.txt', message: 'notes.txt is not part of the game layout; it stays local.' }] },
      duplicateId: ['/home/u/ChromaticGames/OldOrbitCopy'] }
  ]
}

export async function gamesStudio({ scenario, page, mount, click, tab, answered, doctor, installAnswer, complete }) {
  // Where the studio-profile scenarios leave the app: the active profile has the plugin but is not the studio,
  // a hermretro route is known, and the profile RPCs still answer (checking everything again below forgets the route).
  scenario.ambient = { ...complete, profile: { name: 'default', is_studio: false,
    create: { name: 'hermretro', description: 'hermretro', no_skills: true, share_auth: true, no_alias: true },
    studio: { name: 'hermretro', exists: true, installed: false, ours: false } } }
  scenario.routes = [{ profile: 'default', connectionId: 'local' }, { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }]
  scenario.byProfile = {}
  scenario.byMethod['plugin.hermretro.studio_profile'] = { ok: false, code: 'NAME_TAKEN', error: 'A profile named hermretro already exists and was not made by hermretro.' }
  scenario.install = installAnswer({ state: 'idle' })

  scenario.status = answered({ ...complete, hardware_enabled: false }); scenario.doctor = answered(doctor([]))
  scenario.storage = {}
  const now2 = Math.round(Date.now() / 1000)
  const games = libraryGames(now2)
  scenario.games = answered({ games, gamesDir: '/home/u/.hermes/hermretro/games', device: { hardwareEnabled: true, skipped: false } })
  scenario.gameImage = key => key[3] === 'aaa111aaa111' ? answered({ ok: true, thumb: 'data:image/png;base64,AAAA', cover: false }) : undefined
  scenario.player = { isPending: true }
  const studio = await mount(page)
  await tab('Games')
  await click('Check studio connection') // forget the profile route left over from the cases above
  return { games, now2, studio }
}
