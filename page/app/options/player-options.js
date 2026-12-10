import { host, jsx, jsxs, useContext, useQuery } from '#sdk'
import { scaleLabel, SCALES, usePlayerPrefs } from '#pages/index.js'
import { callStudio, readGamesShelf } from '#app/backend.js'
import { useGameImage } from '#app/game-image.js'
import { ID } from '#app/ids.js'
import { RPC_PLAYER, RPC_SKINS_FOLDER } from '#app/rpc.js'
import { PlayerRequestsAllowed } from '#app/player/query.js'
import { pickRow } from './pick.js'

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
  return jsx('div', {
    className: 'cs-opt-aside',
    children: url && skin
      ? jsxs('div', {
          className: 'cs-opt-device',
          'data-skin': skin,
          children: [
            jsx('img', { alt: '', className: 'cs-opt-shell', src: new URL(`codex-annotations/chromatic-${skin}.webp`, url).href }),
            screen ? jsx('img', { alt: '', className: 'cs-opt-screen', src: screen }) : null
          ]
        })
      : null
  })
}

function latestGame(games) {
  return (games ?? []).filter(game => game.imageVersion).sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))[0] ?? null
}

export function usePlayerOptions({ ctx }) {
  const [prefs, setPrefs] = usePlayerPrefs(ctx)
  const allowed = useContext(PlayerRequestsAllowed)
  const player = useQuery({
    queryKey: [ID, 'optionSkins'],
    queryFn: () => callStudio(RPC_PLAYER, {}, 30_000),
    enabled: allowed,
    staleTime: 60_000
  })
  const shelf = useQuery({
    queryKey: [ID, 'optionGames'],
    queryFn: () => readGamesShelf(),
    enabled: allowed,
    staleTime: 60_000
  })
  const image = useGameImage(latestGame(shelf.data?.games), allowed)
  const skins = (player.data?.skins ?? []).map(skin => ({ id: skin.id, label: skin.name }))
  const skin = skins.some(item => item.id === prefs.finish) ? prefs.finish : (player.data?.skin ?? '')

  return {
    aside: true,
    rows: [
      pickRow({ id: 'view', label: 'View', choices: VIEWS, current: prefs.view, choose: view => setPrefs({ view }) }),
      pickRow({ id: 'skin', label: 'Skin', choices: skins, current: skin, choose: finish => setPrefs({ finish }) }),
      pickRow({ id: 'scale', label: 'Scale', choices: SIZES, current: prefs.scale, choose: scale => setPrefs({ scale }) }),
      pickRow({ id: 'panel', label: 'Playtest panel', choices: PANEL, current: prefs.panel, choose: panel => setPrefs({ panel }) }),
      { id: 'skins', label: 'Your skins', value: 'Open folder', gap: true, open: () => void openSkinsFolder(ctx) }
    ],
    preview: jsx(SkinArt, { screen: image?.thumb ?? null, skin, url: player.data?.ok ? player.data.url : null })
  }
}
