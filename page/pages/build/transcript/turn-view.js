// One turn of the conversation.
import { Button, Codicon, jsx, jsxs, memo, useCallback, useRef } from '#sdk'
import { attachmentKey } from '#pages/build/chat/attachments.js'
import { AttachmentChip } from '#pages/build/composer/attachment-chip.js'
import { effortLabel, modelName } from '#pages/build/composer/model-names.js'
import { InlinePlayer } from '#pages/build/player/inline-player.js'
import { canPlayInBuild, PlayCard, playsBuild } from '#pages/build/player/play-card.js'
import { AGENT } from '#app/ids.js'
import { BuildCard, buildCardArt, NextSteps } from './build-card.js'
import { FrameReplay } from './frame-replay.js'
import { HelperGroup } from './helpers/helper-group.js'
import { withoutHelperSteps } from './helpers/helper-groups.js'
import { HelperNotice } from './helpers/helper-notice.js'
import { HelperWaiting } from './helpers/helper-waiting.js'
import { AgentText, replyAssets } from './reply.js'
import { turnParts } from './turns.js'
import { Worked } from './worked.js'

function UserMessage({ user, notice = null, stored }) {
  // Helpers finished: the gateway's message, not the user's.
  if (user.notice) {
    return jsx(HelperNotice, { at: user.at, notice: notice ?? user.notice, stored })
  }

  return jsxs('div', {
    className: 'cs-b-user',
    children: [
      user.attachments?.length
        ? jsx('div', { className: 'cs-b-chips', children: user.attachments.map(item => jsx(AttachmentChip, { item }, attachmentKey(item))) })
        : null,
      jsx('span', { children: user.text })
    ]
  })
}

function TurnBody({ turn, live, turnStartedAt = null, previousModel = null, chatBusy, latestBuild, build = null, game, root, ctx, stored, playerOpen, onPlay, onClosePlayer, onFrame, onOpenAsset, onSend, isLast, helpers = null, pickedHelper = null }) {
  // A spawn whose helpers show in the turn's group is not a step as well.
  const group = helpers?.helpers ?? []
  const parts = withoutHelperSteps(turnParts(turn, root), helpers?.stepIds ?? [])
  // The agent waits on its helpers (their spawn still runs, or its turn is over): say so, with Stop.
  const waitingOn = group.filter(helper => helper.status === 'working' && (helper.waited || !live))
  const user = turn.user
  const end = parts.end
  const agentAt = end?.at ?? null
  const hasAgent = live || turn.items.length > 0
  const startedAt = user?.at ?? end?.startedAt ?? null
  const showWorked = parts.entries.length > 0 || live
  // A turn that ended with its build not finished: its steps line says so.
  const workStatus = end?.status === 'complete' && build?.state === 'failed' ? 'error' : (end?.status ?? null)
  const report = parts.report
  const carded = !live && (build || report)
  const art = !live ? buildCardArt(parts, root) : null
  const primary = build?.state === 'failed' ? null : art?.primary
  const frames = parts.frames
  const frame = frames.at(-1) ?? null
  const viewerAssets = [...parts.assets]

  for (const asset of [...frames, ...replyAssets(parts.replies, root), ...(art?.changes.map(change => change.image) ?? [])]) {
    if (asset && !viewerAssets.some(entry => entry.path === asset.path && entry.version === asset.version)) {
      viewerAssets.push(asset)
    }
  }

  // The viewer quotes the message that asked for each picture.
  if (user?.text) {
    viewerAssets.forEach((asset, position) => {
      viewerAssets[position] = { ...asset, ask: user.text }
    })
  }

  const viewerRef = useRef(null)

  viewerRef.current = { assets: viewerAssets, ask: user?.text }

  // Stable, so the memoised replies do not re-render their markdown on every turn update.
  const openAsset = useCallback((asset, opener) => {
    const { assets, ask } = viewerRef.current
    const index = assets.findIndex(entry => entry.path === asset.path && entry.version === asset.version)

    // Before/After can open a specific version that has no other thumbnail in the turn.
    if (index === -1) {
      onOpenAsset([...assets, { ...asset, ask }], assets.length, opener)
    } else {
      onOpenAsset(assets, index, opener)
    }
  }, [onOpenAsset])
  const inlinePlaying = playerOpen && !chatBusy
  const replay = !live && build?.state !== 'failed' && !primary && frame ? jsx(FrameReplay, { frames, onOpen: openAsset }) : null
  // A reply leaves out the pictures its result shows: what a turn without a build drew, or its playtest frames.
  const featuredPaths = primary ? (build ? [] : [primary]) : replay ? frames.map(asset => asset.path) : []

  // The newest build's game rests beside its result; while the agent works, only its line says so.
  let play = null
  let playLabel = null
  // The turn's last frame stands for the game only when Play opens the copy this build made.
  const picture = playsBuild(game, build) ? frame : null

  if (latestBuild && game) {
    if (chatBusy) {
      playLabel = carded ? jsx('span', { children: `Playable again when ${AGENT} finishes` }) : null
    } else if (inlinePlaying) {
      play = jsx(InlinePlayer, { build, ctx, game, note: parts.note, onClose: onClosePlayer, onFrame, report, stored }, `player:${game.id}`)
    } else if (canPlayInBuild(game)) {
      play = jsx(PlayCard, { frame: picture, game, onPlay, state: 'ready' })
    } else {
      play = jsx(PlayCard, { frame: picture, game, state: 'unplayable' })
    }
  } else if (build?.state === 'built' && !live) {
    playLabel = jsx('span', { children: 'Earlier build' })
  }

  const resting = inlinePlaying || carded || primary ? null : play
  const card = carded || primary
    ? jsx(BuildCard, {
        art,
        primary,
        replay,
        play: inlinePlaying ? null : play,
        at: agentAt,
        build,
        chatBusy,
        isLast,
        onOpenAsset: openAsset,
        onSend,
        parts: { ...parts, startedAt: startedAt ?? null, endedAt: end?.at ?? null },
        playLabel,
        report
      })
    : replay
  const outro = parts.outro.map((item, index) => jsx(AgentText, { item, featuredPaths, onOpenAsset: openAsset, root }, `o${index}`))

  return jsxs('div', {
    className: 'cs-b-turn-body',
    children: [
      user ? jsx(UserMessage, { notice: helpers?.notice, stored, user }) : null,
      ...turn.items.filter(item => item.kind === 'user' && item.followup).map((item, index) =>
        jsx(UserMessage, { user: item }, item.submission ?? `followup${index}`)
      ),
      hasAgent
        ? jsxs('div', {
            className: 'cs-b-her',
            children: [
              // No name over the reply (it is the agent's thread); a line only where the model changed.
              user?.model && previousModel && (user.model !== previousModel.model || (user.effort ?? '') !== (previousModel.effort ?? ''))
                ? jsx('div', { className: 'cs-b-who', children: `${modelName(user.model).name}${user.effort ? ` · ${effortLabel(user.effort)}` : ''}` })
                : null,
              ...parts.intro.map((item, index) => jsx(AgentText, { item, featuredPaths, onOpenAsset: openAsset, root }, `i${index}`)),
              showWorked
                ? jsx(Worked, { endedAt: end?.at ?? null, live, onOpenAsset: openAsset, parts, root, startedAt: startedAt ?? turnStartedAt ?? (live ? Date.now() : null), status: workStatus }, 'worked')
                : null,
              group.length ? jsx(HelperGroup, { helpers: group, picked: pickedHelper, stored }, 'helpers') : null,
              waitingOn.length ? jsx(HelperWaiting, { helpers: waitingOn, stored }, 'waiting') : null,
              // The words that close the reply come after the work that led to them.
              ...outro,
              card,
              inlinePlaying ? play : null,
              // A turn that only showed the game: what the agent said to try sits beside its picture.
              resting && parts.note
                ? jsxs('div', {
                    className: 'cs-b-bc',
                    children: [resting, jsx('div', { className: 'cs-b-bc-info', children: jsx('p', { className: 'cs-b-bc-note', children: parts.note }) })]
                  })
                : resting,
              ...parts.errors.map((item, index) =>
                jsxs(
                  'div',
                  {
                    className: 'cs-b-card bad',
                    children: [
                      jsxs('div', { className: 'cs-row', children: [jsx(Codicon, { name: 'error', size: 14 }), jsx('b', { children: 'Something went wrong' })] }),
                      jsx('p', { className: 'cs-small', children: item.text }),
                      isLast && !chatBusy && item.resend
                        ? jsx('div', { className: 'cs-row', children: jsx(Button, { onClick: () => onSend(item.resend.text, item.resend.shown, item.resend.attachments ?? []), size: 'sm', variant: 'outline', children: 'Try again' }) })
                        : null
                    ]
                  },
                  `e${index}`
                )
              ),
              parts.buildFailed && !live && !carded
                ? jsxs('div', {
                    className: 'cs-b-card bad',
                    children: [
                      jsxs('div', { className: 'cs-row', children: [jsx(Codicon, { name: 'error', size: 14 }), jsx('b', { children: 'The build failed' })] }),
                      jsx('p', { className: 'cs-small', children: parts.buildFailed }),
                      isLast && !chatBusy
                        ? jsx('div', { className: 'cs-row', children: jsx(Button, { onClick: () => onSend('The build failed. Please fix it and build again.'), size: 'sm', variant: 'outline', children: `Ask ${AGENT} to fix it` }) })
                        : null
                    ]
                  })
                : null,
              end?.status === 'interrupted' && isLast && !chatBusy
                ? jsxs('div', {
                    className: 'cs-b-stopped',
                    children: [
                      jsx('span', { children: 'You stopped it here. Nothing is lost, and the last build still plays.' }),
                      jsx(Button, { onClick: () => onSend('Please carry on where you left off.'), size: 'sm', variant: 'outline', children: 'Carry on' })
                    ]
                  })
                : null,
              isLast && !chatBusy && !live ? jsx(NextSteps, { stored, suggestions: report?.suggestions }) : null
            ]
          })
        : null
    ]
  })
}

// Only mount a past build's transcript and media when someone opens it.
function TurnView(props) {
  const { turn, build, isLast, live, expanded, onToggleBuild, playerOpen, chatBusy, game, onPlay } = props
  const historical = Boolean(build && !isLast)
  const playing = playerOpen && !chatBusy
  const open = !historical || expanded || playing
  const toggle = () => {
    if (playing) {
      props.onClosePlayer()
    }

    if (!playing || expanded) {
      onToggleBuild(turn.key)
    }
  }

  return jsxs('section', {
    className: 'cs-b-turn',
    'data-history': historical || undefined,
    'data-live': live || undefined,
    'data-turn': turn.key,
    children: [
      historical ? jsxs('div', {
        className: 'cs-b-history',
        children: [
          jsxs('button', {
            'aria-expanded': open,
            className: 'cs-b-history-row',
            onClick: toggle,
            type: 'button',
            children: [
              jsx('span', { className: 'cs-b-history-number', children: `#${build.n}` }),
              jsx('span', { className: 'cs-b-history-title', children: build.title }),
              build.state === 'failed' ? jsx('span', { className: 'cs-b-history-failed', children: 'Failed' }) : null,
              build.state === 'unknown' ? jsx('span', { className: 'cs-faint', children: 'Outcome unknown' }) : null,
              jsx(Codicon, { name: open ? 'chevron-down' : 'chevron-right', size: 12 })
            ]
          }),
          !open && !chatBusy && canPlayInBuild(game)
            ? jsx('button', { className: 'cs-b-link cs-b-history-play', onClick: onPlay, type: 'button', children: playsBuild(game, build) ? `Play build #${build.n}` : 'Play' })
            : null
        ]
      }) : null,
      open ? jsx(TurnBody, { ...props }) : null
    ]
  })
}

const sameItems = (a, b) => a.length === b.length && a.every((item, index) => item === b[index])

export const TurnMemo = memo(
  TurnView,
  (previous, next) =>
    sameItems(previous.turn.items, next.turn.items) &&
    previous.turn.user === next.turn.user &&
    previous.live === next.live &&
    previous.turnStartedAt === next.turnStartedAt &&
    previous.previousModel?.model === next.previousModel?.model &&
    previous.previousModel?.effort === next.previousModel?.effort &&
    previous.chatBusy === next.chatBusy &&
    previous.latestBuild === next.latestBuild &&
    previous.build === next.build &&
    previous.isLast === next.isLast &&
    previous.expanded === next.expanded &&
    previous.playerOpen === next.playerOpen &&
    previous.root === next.root &&
    previous.stored === next.stored &&
    previous.helpers === next.helpers &&
    previous.pickedHelper === next.pickedHelper &&
    (!next.latestBuild || previous.game === next.game) &&
    previous.onFrame === next.onFrame &&
    previous.onOpenAsset === next.onOpenAsset
)
