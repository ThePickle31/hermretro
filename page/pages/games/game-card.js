// One cartridge on the Games shelf, with its actions.
import { Codicon, host, jsx, jsxs, Tip, useEffect, useRef, useState } from '#sdk'
import { chatless, openGameChat } from '#app/chat-insert.js'
import { useVisibleGameImage } from '#app/game-image.js'
import { buildPrompt } from '#app/game-prompts.js'
import { AGENT } from '#app/ids.js'
import { Slot } from '#app/slots.js'
import { CartridgeButton } from './cartridge.js'
import { installBlocked } from './device/flash.js'
import { flashLabel, writing } from './device/use-device-ops.js'
import { jobLabel, running } from './install/use-jobs.js'
import { updateLabel } from './install/use-updates.js'
import { fixPrompt, gameMeta } from './model.js'

export const COVER_PROMPT =
  'Make this game\u2019s card: draw a 160x144 pixel-art cover in the game\u2019s own palette and write its tagline, description and genres, with chromatic_game_info.'

const GAME_STATUS = {
  ready: ['good', 'Ready'],
  changed: ['warn', 'Changed'],
  failed: ['bad', 'Build failed'],
  unbuilt: ['quiet', 'Not built'],
  romChanged: ['bad', 'ROM changed']
}

/** The one action a game needs next: Play, or Build & play / Fix in chat / Build in chat (a game without its source
 *  has no chat: Play, disabled while it has no ROM to play). */
function primaryAction(ctx, game, onPlay) {
  if (game.state === 'romChanged') {
    return { icon: 'play', label: 'Play', tone: 'outline', disabled: true, title: 'ROM changed since it was installed', run: () => null }
  }

  if (chatless(game) && !['ready', 'unchecked'].includes(game.state)) {
    return { icon: 'play', label: 'Play', tone: 'outline', disabled: true, title: 'No ROM to play', run: () => null }
  }

  if (game.state === 'failed') {
    return { icon: 'tools', label: 'Fix in chat', tone: 'outline', title: 'Puts the build error in its chat, not sent', run: () => openGameChat(ctx, game, fixPrompt(game)) }
  }

  if (game.state === 'unbuilt') {
    return { icon: 'play', label: 'Build in chat', title: 'Puts a build prompt in its chat, not sent', run: () => openGameChat(ctx, game, buildPrompt(game)) }
  }

  if (game.state === 'changed') {
    return { icon: 'play', label: 'Build & play', title: `Edited since its last build: puts a build prompt in its chat, not sent. ${AGENT} shows it beside the chat when it is built.`, run: () => openGameChat(ctx, game, buildPrompt(game)) }
  }

  return { icon: 'play', label: 'Play', title: `Play ${game.displayTitle || game.title} on the Emulator page`, run: () => onPlay(game.id) }
}

async function revealGame(ctx, game) {
  const path = game.projectRoot
  const shown = await ctx.os?.revealPath?.(path).catch(() => false)

  if (!shown) {
    const copied = await ctx.os?.writeClipboard?.(path).catch(() => false)

    host.notify({ kind: 'info', message: copied ? 'The game is on the computer running Hermes. Its folder path is copied.' : path })
  }
}

/** The menu rows of a downloaded game's changes: Update when the check saw one, Go back when a previous version is
 *  kept, Reinstall when its ROM was deleted. */
function changeRows(game, changes, item) {
  const install = game.install

  if (!install || !changes) {
    return []
  }

  const back = install.previous
  return [
    install.update?.available ? item('cloud-download', 'Update', () => changes.update(game)) : null,
    back ? item('history', back.version ? `Go back to ${back.version}` : 'Go back', () => changes.goBack(game)) : null,
    install.repair ? item('refresh', 'Reinstall', () => changes.reinstall(game)) : null
  ]
}

/** A1 "split Play": the game's next action and, behind the arrow, everything else it can do. While a change of the
 *  game runs (`busy`), none of it can be used. */
function GameActions({ ctx, game, image, busy, changes, deviceOp, hardwareOn, onInstall, onCheck, onDelete, onPlay, onMakeCover }) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const wrap = useRef(null)
  const title = game.displayTitle || game.title
  const action = primaryAction(ctx, game, onPlay)
  const built = !['failed', 'unbuilt', 'romChanged'].includes(game.state)
  const card = game.card ?? null
  const cover = image?.cover ?? game.cover
  const complete = card?.complete && (game.imageVersion ? cover : true)
  const chat = !chatless(game)
  const blocked = installBlocked(game, { hardwareOn, busy })

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const items = () => [...(wrap.current?.querySelectorAll?.('.cs-gmenu button:not(:disabled)') ?? [])]
    const onDown = event => {
      if (wrap.current && !wrap.current.contains(event.target)) {
        setOpen(false)
      }
    }
    const onKey = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        wrap.current?.querySelector('.cs-split .caret')?.focus?.()
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        const list = items()
        const at = list.indexOf(document.activeElement)

        event.preventDefault()
        list[(at + (event.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length]?.focus?.()
      }
    }

    items()[0]?.focus?.()
    window.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const run = async fn => {
    setOpen(false)
    setPending(true)

    try {
      await fn()
    } finally {
      setPending(false)
    }
  }

  const item = (icon, label, fn, { disabled = false, why } = {}) =>
    jsxs(
      'button',
      {
        disabled,
        onClick: () => void run(fn),
        role: 'menuitem',
        title: why,
        type: 'button',
        children: [jsx(Codicon, { name: icon, size: 13 }), jsx('span', { children: label }), why && disabled ? jsx('em', { children: why }) : null]
      },
      label
    )

  const rows = [
    ...changeRows(game, changes, item),
    game.state === 'changed' && game.webExport ? item('play', 'Play last build', () => onPlay(game.id)) : null,
    built ? item('desktop-download', 'Install on Chromatic', () => onInstall(game), { disabled: Boolean(blocked), why: blocked ?? undefined }) : null,
    deviceOp?.outcome === 'unknown' && onCheck ? item('question', 'Check', () => onCheck(game)) : null,
    chat ? item('comment-discussion', 'Open its chat', () => openGameChat(ctx, game)) : null,
    chat && !complete && onMakeCover ? item('sparkle', cover ? 'Finish card' : 'Make cover art', () => onMakeCover(game)) : null,
    game.projectRoot ? item('folder-opened', 'Show in folder', () => revealGame(ctx, game)) : null,
    onDelete ? item('trash', 'Delete', () => onDelete(game), { disabled: busy, why: busy ? 'Busy' : undefined }) : null,
    // What other pages add to this menu (games/index.js declares the slot).
    jsx(Slot, { name: 'games.cardMenu', props: { ctx, game, hardwareOn, item } }, 'more')
  ].filter(Boolean)

  return jsxs('div', {
    className: 'cs-split',
    ref: wrap,
    children: [
      jsx(Tip, {
        label: action.title,
        children: jsxs('button', {
          className: `main ${action.tone ?? 'solid'}`,
          disabled: busy || pending || action.disabled === true,
          onClick: () => void run(action.run),
          type: 'button',
          children: [jsx(Codicon, { name: action.icon, size: 13 }), action.label]
        })
      }),
      jsx('button', {
        'aria-expanded': open,
        'aria-haspopup': 'menu',
        'aria-label': `More for ${title}`,
        className: `caret ${action.tone ?? 'solid'}`,
        disabled: busy,
        onClick: () => setOpen(!open),
        type: 'button',
        children: jsx(Codicon, { name: 'chevron-down', size: 12 })
      }),
      open && !busy ? jsx('div', { 'aria-label': `${title} actions`, className: 'cs-gmenu', role: 'menu', children: rows }) : null
    ]
  })
}

/** What is wrong with the game folder's layout (`layout` in the games RPC), when anything is. */
function LayoutTag({ layout }) {
  const findings = [...(layout?.problems ?? []), ...(layout?.warnings ?? [])]

  if (!findings.length) {
    return null
  }

  return jsxs('span', { className: `cs-gst ${layout.problems?.length ? 'bad' : 'warn'}`, title: findings.map(item => item.message || item.path || item.code).join('\n'), children: [jsx('i', {}), 'Layout'] })
}

/** Another library folder holds a game with this one's id (`duplicateId` in the games RPC). */
function DuplicateTag({ folders }) {
  if (!folders?.length) {
    return null
  }

  return jsxs('span', { className: 'cs-gst warn', title: folders.join('\n'), children: [jsx('i', {}), 'Same id'] })
}

const FLASH_TONE = { succeeded: 'good', failed: 'bad', refused: 'bad', unknown: 'bad' }

/** What a change of the game is doing (a job, or its write to a Chromatic), else how its last write ended when
 *  that is unknown, else the update its check saw, else how its last write ended. */
function ChangeTag({ game, job, deviceOp }) {
  if (running(job)) {
    return jsxs('span', { className: 'cs-gst change warn', children: [jsx('i', {}), jobLabel(job)] })
  }

  const flashed = flashLabel(deviceOp)
  const tag = (tone, label) => jsxs('span', { className: `cs-gst change ${tone}`, children: [jsx('i', {}), label] })

  if (writing(deviceOp)) {
    return tag('warn', flashed)
  }

  if (deviceOp?.outcome === 'unknown') {
    return tag('bad', flashed)
  }

  if (game.install?.update?.available) {
    return tag('good', updateLabel(game.install.update))
  }

  return flashed ? tag(FLASH_TONE[deviceOp.outcome] ?? 'bad', flashed) : null
}

export function GameCard({ ctx, game, job = null, changes = null, deviceOp = null, hardwareOn, onInstall, onCheck, onDelete, onPlay, onMakeCover }) {
  const [imageRef, image, pending] = useVisibleGameImage(game)
  const title = game.displayTitle || game.title
  const card = game.card ?? null
  const busy = running(job) || writing(deviceOp)
  const hasBuild = !['unbuilt', 'failed', 'romChanged'].includes(game.state)
  const playable = hasBuild && !busy
  const [tone, status] = GAME_STATUS[game.state] ?? (game.state === 'unchecked' ? [] : GAME_STATUS.unbuilt)
  const meta = status ? gameMeta(game, { kind: false }) : []
  const built = meta[meta.length - 1]

  return jsxs('article', {
    className: 'cs-gcard',
    children: [
      jsx(CartridgeButton, {
        disabled: !playable,
        image,
        imageRef,
        pending,
        label: playable ? `Play ${title}` : title,
        note: hasBuild ? 'Title screen after first play' : 'No build yet',
        onClick: () => onPlay(game.id),
        play: playable,
        title
      }),
      jsxs('div', {
        className: 'info',
        children: [
          jsx('h3', { title, children: title }),
          game.state === 'failed' && game.error
            ? jsx('p', { className: 'cs-gtag bad', title: game.error, children: game.error })
            : card?.tagline
              ? jsx('p', { className: 'cs-gtag', title: [card.description || card.tagline, card.genres?.length ? card.genres.join(' · ') : null].filter(Boolean).join('\n'), children: card.tagline })
              : jsx('p', { className: 'cs-gtag none', children: 'No description yet' }),
          jsxs('div', {
            className: 'cs-gline',
            title: meta.join(' · '),
            children: [
              status ? jsxs('span', { className: `cs-gst ${tone}`, children: [jsx('i', {}), status] }) : null,
              jsx('span', { children: built }),
              jsx(ChangeTag, { deviceOp, game, job }),
              jsx(LayoutTag, { layout: game.layout }),
              jsx(DuplicateTag, { folders: game.duplicateId })
            ]
          })
        ]
      }),
      jsx(GameActions, { ctx, game, image, busy, changes, deviceOp, hardwareOn, onCheck, onDelete, onInstall, onMakeCover, onPlay })
    ]
  })
}
