// The Games page: its head, then two sections, My games (the user's own, a remix included) and Downloaded (games
// installed from a link, with the link field), each a plain heading over a shelf.
import { Button, Codicon, jsx, jsxs } from '#sdk'
import { emit } from '#app/events.js'
import { Art } from '#shared/ui/art.js'
import { AsyncButton, PageHead } from '#shared/ui/page.js'
import { GamesFolder } from './games-folder.js'
import { Lede } from '#shared/ui/text.js'
import { Working } from '#shared/ui/working.js'
import { COVER_PROMPT, GameCard } from './game-card.js'
import { askDelete, DeleteDialog } from './delete/delete-dialog.js'
import { FlashDialog } from './device/flash-dialog.js'
import { installBlocked, startFlash } from './device/flash.js'
import { flashLabel, useDeviceOps, writing } from './device/use-device-ops.js'
import { Downloaded, gameChanges } from './install/downloaded.js'
import { jobFor, running, useJobs } from './install/use-jobs.js'
import { useUpdateCheck } from './install/use-updates.js'

function DeviceStrip({ hardwareOn, onSetUpDevice }) {
  return hardwareOn
    ? jsxs('div', { className: 'cs-dev on', children: [jsx('span', { className: 'dot' }), jsx('span', { className: 'nm', children: 'Chromatic hardware tools are on' })] })
    : jsxs('div', {
        className: 'cs-dev',
        children: [
          jsx('span', { className: 'dot' }),
          jsx('span', { className: 'nm', children: 'Playing in the emulator.' }),
          jsx('span', { className: 'cs-grow' }),
          jsx(Button, { onClick: onSetUpDevice, size: 'sm', variant: 'outline', children: 'Set up my Chromatic' })
        ]
      })
}

/** Install on Chromatic in the Emulator bar (on the Emulator page and in the tab beside the chat): the same
 *  `startFlash` as the shelf's, with the dialog shown where it was pressed. */
export function InstallButton({ ctx, game, hardwareOn, label = 'Install' }) {
  const { ops } = useDeviceOps([game])
  const blocked = installBlocked(game, { hardwareOn, busy: running(game.job) || writing(ops[game.id] ?? game.deviceOp) })

  return [
    jsx(AsyncButton, { disabled: Boolean(blocked), icon: 'desktop-download', run: () => startFlash(game, 'bar'), title: blocked ?? undefined, variant: 'outline', children: label }, 'install'),
    jsx(FlashDialog, { surface: 'bar' }, 'dialog')
  ]
}

/** The hardware state as one chip beside New game (A1); the empty library keeps the full strip. */
function DeviceChip({ hardwareOn, onSetUpDevice }) {
  return hardwareOn
    ? jsxs('span', { className: 'cs-hwchip on', children: [jsx('i', {}), 'Chromatic tools on'] })
    : jsxs('button', { className: 'cs-hwchip', onClick: onSetUpDevice, type: 'button', children: [jsx('i', {}), 'Emulator only · Set up my Chromatic'] })
}

/** What each game's write to a Chromatic is doing, for a screen reader (visually hidden). */
function FlashAnnouncer({ games, ops }) {
  const said = games.map(game => [game, flashLabel(ops[game.id] ?? game.deviceOp)]).filter(([, label]) => label)

  return jsx('div', { 'aria-live': 'polite', className: 'cs-sr', children: said.map(([game, label]) => `${game.displayTitle || game.title}: ${label}`).join('. ') })
}

/** The ghost cartridge that starts a new game, last on My games. */
function NewGameCard({ onNewGame }) {
  return jsxs('article', {
    className: 'cs-gcard',
    children: [
      jsx('button', {
        'aria-label': 'New game',
        className: 'cs-cart ghost',
        onClick: onNewGame,
        type: 'button',
        children: jsx('span', {
          className: 'slot',
          children: jsxs('span', {
            className: 'cs-col',
            style: { alignItems: 'center', gap: 8 },
            children: [jsx(Codicon, { name: 'add', size: 26 }), jsx('span', { className: 'cs-eyebrow', children: 'New game' })]
          })
        })
      }),
      jsxs('div', {
        className: 'info',
        children: [
          jsx('h3', { style: { color: 'var(--ui-text-tertiary)' }, children: 'Blank cartridge' }),
          jsx('p', { className: 'cs-gtag none', children: 'Make a new game with Hermes' })
        ]
      })
    ]
  })
}

export function GamesPage({ ctx, games, jobs = {}, device = { ops: {}, check: null }, libraryError, hardwareOn, onPlay, onNewGame, onSetUpDevice, onMakeCover }) {
  const list = games.data?.games
  const folder = jsx(GamesFolder, { ctx, path: games.data?.gamesDir }, 'folder')
  const changes = gameChanges(ctx)
  const newGame = jsxs(Button, { onClick: onNewGame, size: 'sm', variant: 'default', children: [jsx(Codicon, { name: 'add', size: 14 }), 'New game'] })
  const dialogs = [
    jsx(FlashDialog, { surface: 'shelf' }, 'flash'),
    jsx(DeleteDialog, { ctx }, 'delete'),
    jsx(FlashAnnouncer, { games: list ?? [], ops: device.ops }, 'announce')
  ]
  const card = game =>
    jsx(GameCard, {
      ctx,
      game,
      job: jobFor(jobs, game),
      changes,
      deviceOp: device.ops[game.id] ?? game.deviceOp ?? null,
      hardwareOn,
      onCheck: device.check,
      onDelete: askDelete,
      onInstall: game => startFlash(game, 'shelf'),
      onMakeCover,
      onPlay
    }, game.id)
  const downloaded = jsx(Downloaded, { ctx, cards: (list ?? []).filter(game => game.section === 'downloaded').map(card), games: list ?? [], jobs, partial: games.data?.partial === true }, 'downloaded')

  const notice = libraryError ? jsx(Lede, { children: libraryError }) : null

  if (libraryError && !list?.length) {
    return [
      jsx(PageHead, { title: 'Your games' }, 'head'),
      jsxs('div', {
        className: 'cs-col',
        style: { gap: 12, maxWidth: '72ch' },
        children: [
          jsx('div', { role: 'alert', children: notice }),
          jsx('div', { children: newGame })
        ]
      }, 'err')
    ]
  }

  if (!list) {
    return [jsx(PageHead, { title: 'Your games' }, 'head'), jsx(Working, { quiet: true, children: 'Reading your games…' }, 'wait')]
  }

  if (!list.length) {
    return [
      jsx(DeviceStrip, { hardwareOn, onSetUpDevice }, 'dev'),
      jsxs(
        'div',
        {
          className: 'cs-empty',
          children: [
            jsxs('div', {
              className: 'cs-col',
              children: [
                jsx('h2', { className: 'cs-word cs-title', children: 'No games yet' }),
                jsx(Lede, {
                  children: 'Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic.'
                }),
                jsx('div', {
                  className: 'cs-actions',
                  children: jsx(Button, { onClick: onNewGame, size: 'sm', variant: 'default', children: 'Create a new game' })
                }),
                jsx('p', { className: 'cs-faint', children: 'Already have a GB Studio project? Ask Hermes to select it and it shows up here.' }),
                folder
              ]
            }),
            jsx(Art, {})
          ]
        },
        'empty'
      ),
      downloaded,
      ...dialogs
    ]
  }

  return [
    jsx(PageHead, { title: 'Your games', children: [jsx(DeviceChip, { hardwareOn, onSetUpDevice }, 'hw'), jsx('span', { style: { display: 'contents' }, children: newGame }, 'new')] }, 'head'),
    notice ? jsx('div', { role: 'alert', children: notice }, 'err') : null,
    jsxs('section', {
      'aria-label': 'My games',
      className: 'cs-mine',
      children: [
        jsx('h3', { className: 'cs-dl-title', children: 'My games' }),
        jsxs('div', { className: 'cs-shelf', children: [...list.filter(game => game.section !== 'downloaded').map(card), jsx(NewGameCard, { onNewGame }, 'new')] })
      ]
    }, 'mine'),
    downloaded,
    folder,
    ...dialogs
  ]
}

/** The page's own Page: the shelf, fed from the shell. */
export function Games({ shell }) {
  const unavailable = shell.games.data?.unavailable
  const partialError = Array.isArray(unavailable) && unavailable.length ? 'Some games could not be read.' : null
  const jobs = useJobs(shell.ctx, shell.viaProfile, shell.games.data?.games)
  const device = useDeviceOps(shell.games.data?.games)

  useUpdateCheck(shell.viaProfile)

  return jsx(GamesPage, {
    ctx: shell.ctx,
    games: shell.games,
    jobs,
    device,
    libraryError: shell.libraryError || partialError,
    hardwareOn: shell.hardwareOn,
    // Make cover art: the request goes into that game's Build conversation (Build listens), not sent.
    onMakeCover: game => {
      emit('games.coverRequested', { game, prompt: COVER_PROMPT })
      shell.go('build', game.id)
    },
    onNewGame: () => shell.go('build', 'new'),
    onPlay: shell.play,
    onSetUpDevice: shell.setUpDevice
  })
}
