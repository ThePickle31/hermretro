import { host, jsx, jsxs, useQuery } from '#sdk'
import { scaleLabel, SCALES, usePlayerPrefs } from '#pages/index.js'
import { callStudio } from '#app/backend.js'
import { useGameImage } from '#app/game-image.js'
import { ID } from '#app/ids.js'
import { RPC_PLAYER, RPC_SKINS_FOLDER } from '#app/rpc.js'
import { actionRow, choiceRow } from '#app/options/rows.js'

const VIEWS = [{ id: 'screen', label: 'Screen' }, { id: 'device', label: 'Chromatic' }]
const PANEL = [{ id: true, label: 'Open' }, { id: false, label: 'Closed' }]
const SIZES = SCALES.map(scale => ({ id: scale, label: scaleLabel(scale) }))

async function openSkinsFolder(ctx) {
  const answer = await callStudio(RPC_SKINS_FOLDER).catch(error => ({ ok: false, error: error?.message }))

  if (!answer?.ok) {
    host.notify({ kind: 'error', message: answer?.error || 'The skins folder could not be made.' })
    return
  }

  const shown = await ctx.os?.revealPath?.(answer.path).catch(() => false)

  if (!shown) {
    const copied = await ctx.os?.writeClipboard?.(answer.path).catch(() => false)

    host.notify({ kind: 'info', message: copied ? 'The skins folder is on the computer running Hermes. Its path is copied.' : answer.path })
  }
}

function SkinArt({ url, skin, screen }) {
  if (!url || !skin) {
    return null
  }

  return jsxs('div', {
    className: 'cs-opt-device',
    'data-skin': skin,
    children: [
      jsx('img', { alt: '', className: 'cs-opt-shell', src: new URL(`codex-annotations/chromatic-${skin}.webp`, url).href }),
      screen ? jsx('img', { alt: '', className: 'cs-opt-screen', src: screen }) : null
    ]
  })
}

function usePlayerRows({ ctx, studio }) {
  const [prefs, setPrefs] = usePlayerPrefs(ctx)
  const player = useQuery({
    queryKey: [ID, 'optionSkins', studio.scope],
    queryFn: query => studio.read(query, request => request(RPC_PLAYER, {})),
    enabled: studio.ready,
    staleTime: 0,
    retry: false
  })
  const image = useGameImage(studio.games.find(game => game.imageVersion) ?? null, studio.ready)
  const skins = (player.data?.skins ?? []).map(skin => ({ id: skin.id, label: skin.name }))
  const skin = skins.some(item => item.id === prefs.finish) ? prefs.finish : (player.data?.skin ?? '')

  return {
    rows: [
      choiceRow({ id: 'view', label: 'View', choices: VIEWS, current: prefs.view, choose: view => setPrefs({ view }) }),
      choiceRow({ id: 'skin', label: 'Skin', choices: skins, current: skin, choose: finish => setPrefs({ finish }) }),
      choiceRow({ id: 'scale', label: 'Scale', choices: SIZES, current: prefs.scale, choose: scale => setPrefs({ scale }) }),
      choiceRow({ id: 'panel', label: 'Playtest panel', choices: PANEL, current: prefs.panel, choose: panel => setPrefs({ panel }) }),
      actionRow({ id: 'skins', label: 'Your skins', value: 'Open folder', gap: true, run: () => void openSkinsFolder(ctx) })
    ],
    beside: jsx(SkinArt, { screen: image?.thumb ?? null, skin, url: player.data?.ok ? player.data.url : null })
  }
}

export const PLAYER_TAB = { id: 'player', label: 'Player', useRows: usePlayerRows }
