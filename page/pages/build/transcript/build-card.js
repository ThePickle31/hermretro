// A build in the conversation: the game's picture with its name, number and test counts beside it, and Details under them.
// A build that is not the newest is one line of the same.
import { Button, Codicon, host, jsx, jsxs, useContext, useState } from '#sdk'
import { AssetGame, forgetAsset, useAssetPreview } from '#pages/build/assets/cache.js'
import { AssetThumb, SheetFrame } from '#pages/build/assets/images.js'
import { reportLines } from '#pages/build/chat/report.js'
import { injectBuildDraft } from '#pages/build/chat/store.js'
import { callStudioOnly, describeRequestError } from '#app/backend.js'
import { AGENT } from '#app/ids.js'
import { baseName, isAbsolute, joinPath } from '#app/paths.js'
import { RPC_ASSET_RESTORE } from '#app/rpc.js'
import { timeOfDay } from '#shared/ui/time.js'
import { assetKind } from './step-words.js'
import { madeAssets } from './turns.js'

const CHANGE_MARK = { added: '+', changed: '~', removed: '\u2212' }

function changeImage(change, root, version) {
  const raw = change.asset?.replace(/^file:\/\//, '')
  const path = raw && (isAbsolute(raw) ? raw : joinPath(root, raw))

  return path ? { path, version, kind: assetKind(path), step: change.text } : null
}

export function buildCardArt(parts, root) {
  const made = madeAssets(parts, root).filter(asset => asset.kind !== 'Image' || /cover\.png$/i.test(asset.path))
  const reported = parts.report?.changes ?? []
  const listed = reported.map(change => ({ ...change, image: changeImage(change, root, parts.reportAt ? `reply:${parts.reportAt}` : 'card') }))
  const primary =
    listed.find(change => change.kind !== 'removed' && /\.(png|gif|jpe?g|webp)$/i.test(change.image?.path ?? ''))?.image.path ??
    parts.assets.find(asset => !asset.looked && asset.kind !== 'Playtest frame')?.path ??
    null
  const edited = [...new Set([
    ...listed.filter(change => change.kind === 'changed' && change.image).map(change => change.image.path),
    ...made.map(asset => asset.path)
  ])].slice(0, 2)
  // The pictures the turn made that its report leaves out are listed after it by name: as the turn left them, since
  // it may have gone on after its report (a turn without a report lists them as they are now).
  const left = parts.report && parts.end?.at ? `reply:${parts.end.at}` : 'card'
  const unlisted = [...new Set([primary, ...made.map(asset => asset.path)])]
    .filter(path => path && !listed.some(change => change.image?.path === path))
    .slice(0, 6)
  const changes = [...listed, ...unlisted.map(path => ({ kind: 'changed', text: baseName(path), unlisted: true, image: changeImage({ asset: path, text: baseName(path) }, root, left) }))]

  return { changes, edited, primary }
}

/** An edited picture as it was before the turn and as it is after, with Keep and Undo (Undo puts the
 *  earlier version back through the kept versions; the one there now is kept too, so it can be redone).
 *  `alone`: a picture with nothing before it shows too, with its name. */
function BeforeAfter({ path, from, to, actions, alone = false, onOpen, onSend }) {
  const beforeVersion = from ? `reply:${from}` : null
  const afterVersion = to ? `reply:${to}` : null
  const before = useAssetPreview(from ? path : null, beforeVersion)
  const after = useAssetPreview(path, afterVersion)
  const root = useContext(AssetGame)
  const [state, setState] = useState(null)

  const compare = before.state === 'ok' && before.asset.earlier

  // Its room is held while it is read, so the result does not grow when it arrives.
  if (after.state === 'loading' || (from && before.state === 'loading')) {
    return jsx('div', { 'aria-hidden': true, className: 'cs-b-ba-wait' })
  }

  if (after.state !== 'ok' || (!compare && !alone)) {
    return null
  }

  const name = after.asset.sprite?.name || after.asset.name
  const undo = async () => {
    setState('busy')

    try {
      const answer = await callStudioOnly(RPC_ASSET_RESTORE, { path, root, version: before.asset.versionId }, 20_000)

      if (!answer?.ok) {
        throw new Error(answer?.error ?? 'It could not be put back.')
      }

      forgetAsset(path, answer.path)
      setState('undone')
    } catch (error) {
      setState(null)
      host.notify({ kind: 'error', message: `Could not undo ${name}: ${describeRequestError(error).message}` })
    }
  }
  const side = (loaded, label, now) =>
    jsx('button', {
      'aria-label': compare ? `Look closer at ${label.toLowerCase()} version of ${name}` : `Look closer at ${name}`,
      className: now ? 'cs-b-ba-side now' : 'cs-b-ba-side',
      onClick: event => onOpen?.({ path, version: now ? afterVersion : beforeVersion, kind: assetKind(path), step: label }, event.currentTarget),
      type: 'button',
      children: jsx(SheetFrame, { loaded })
    })
  const deciding = compare && actions && state !== 'kept'

  return jsxs('div', {
    className: 'cs-b-ba',
    children: [
      jsxs('div', {
        className: 'cs-b-ba-pair',
        children: [
          compare ? side(before.asset, 'Before', false) : null,
          compare ? jsx('span', { 'aria-hidden': true, className: 'cs-b-ba-arrow', children: '\u2192' }) : null,
          side(after.asset, compare ? 'After' : name, true),
          compare ? null : jsx('span', { className: 'cs-b-ba-cap', children: name }),
          deciding && state !== 'undone' ? jsx(Button, { disabled: state === 'busy', onClick: () => setState('kept'), size: 'sm', variant: 'outline', children: 'Keep' }) : null,
          deciding && state !== 'undone' ? jsx(Button, { disabled: state === 'busy', onClick: () => void undo(), size: 'sm', variant: 'outline', children: state === 'busy' ? 'Undoing…' : 'Undo' }) : null
        ]
      }),
      deciding && state === 'undone'
        ? jsxs('div', {
            className: 'cs-row',
            children: [
              jsx('span', { className: 'cs-small cs-grow', children: `Put back the earlier ${name}. Rebuild to see it in the game.` }),
              jsx(Button, { onClick: () => onSend?.(`I put back the earlier version of ${baseName(path)}. Please build the game again.`), size: 'sm', children: 'Rebuild' })
            ]
          })
        : null
    ]
  })
}

function ChangeRow({ change, onOpen }) {
  return jsxs('li', {
    'data-kind': change.kind,
    children: [
      jsx('span', { 'aria-hidden': true, className: 'cs-b-bc-mark', children: CHANGE_MARK[change.kind] ?? '~' }),
      change.image ? jsx(AssetThumb, { asset: change.image, onOpen, size: 'xs' }) : null,
      jsx('span', { children: change.text })
    ]
  })
}

/** A picture the report leaves out. Its name alone says nothing: no row when the backend will not give the picture
 *  (another game's that a reply named, or one that is gone). */
function UnlistedRow({ change, onOpen }) {
  const { state } = useAssetPreview(change.image.path, change.image.version)

  return state === 'none' ? null : jsx(ChangeRow, { change, onOpen })
}

/** What changed, from the report and then the pictures the turn made: + added, ~ changed, − removed. */
function ChangeList({ changes, onOpen }) {
  return jsx('ul', {
    className: 'cs-b-bc-changes',
    children: changes.map((change, index) => jsx(change.unlisted ? UnlistedRow : ChangeRow, { change, onOpen }, index))
  })
}

/** The mark that leads a line of a build's result: passed, failed, not tested, a note. */
function Mark({ icon, tone }) {
  return jsx('span', { className: tone ? `cs-b-bc-ico ${tone}` : 'cs-b-bc-ico', children: jsx(Codicon, { name: icon, size: 13 }) })
}

/** A list of a build's details, each line led by the same mark. */
function Lines({ icon, tone, lines, one = false }) {
  return jsx('ul', {
    className: one ? 'cs-b-bc-lines one' : 'cs-b-bc-lines',
    children: lines.map((line, index) => jsxs('li', { children: [jsx(Mark, { icon, tone }), jsx('span', { children: line })] }, index))
  })
}

/** A part of a build's details under its heading (`wide`: across both columns). */
function Section({ heading, wide = false, children }) {
  return jsxs('div', { className: wide ? 'cs-b-bc-wide' : undefined, children: [jsx('span', { className: 'cs-eyebrow', children: heading }), children] })
}

export function BuildCard({ art, primary, replay, play, build, parts, report, at, isLast, line = false, chatBusy, onOpenAsset, onSend, playLabel }) {
  const [details, setDetails] = useState(false)
  const failed = build?.state === 'failed'
  const { changes, edited } = art
  const { tested, failed: failedChecks, untested } = reportLines(report)
  const notes = report?.notes ?? []
  const difficulty = report?.difficulty
  const unfinished = parts.unfinished
  const title = failed ? `Build #${build.n} didn\u2019t finish` : report?.title ?? build?.title ?? (primary ? baseName(primary) : 'Done')
  const summary = report?.summary
  // Every picture the turn edited shows as it was and as it is; what a turn without a build drew shows even when new.
  const pictures = [...new Set([primary, ...edited])].filter(Boolean)
  const counts = [
    [tested.length, 'check', 'ok', 'play-tested'],
    [failedChecks.length, 'close', 'bad', 'failed'],
    [untested.length, 'circle-large', null, 'not tested'],
    [notes.length, 'warning', 'warn', notes.length === 1 ? 'note' : 'notes']
  ].filter(([count]) => count)
  const hasDetails = summary || changes.length || counts.length || difficulty || unfinished || replay
  const compared = pictures.map(path => jsx(BeforeAfter, {
    actions: isLast && !chatBusy,
    alone: !build && path === primary,
    from: parts.startedAt,
    onOpen: onOpenAsset,
    onSend,
    path,
    to: parts.endedAt
  }, path))
  const oneLine = line && !failed

  return jsxs('div', {
    className: failed ? 'cs-b-bc bad' : oneLine ? 'cs-b-bc line' : 'cs-b-bc',
    'data-build': build?.n ?? undefined,
    children: [
      failed ? null : play,
      // On one line there is no room beside the name: what the turn edited goes above it.
      ...(oneLine ? compared : []),
      jsxs('div', {
        className: 'cs-b-bc-info',
        children: [
          jsx('b', { className: 'cs-b-bc-title', title: oneLine ? title : undefined, children: title }),
          failed
            ? null
            : jsxs('div', {
                className: 'cs-b-bc-meta',
                children: [
                  jsx('span', { children: [build ? `Build #${build.n}` : null, at ? timeOfDay(at) : null].filter(Boolean).join(' · ') }),
                  build?.state === 'unknown' ? jsx('span', { children: 'Outcome unknown' }) : null,
                  unfinished ? jsx('span', { className: 'cs-b-bc-unfinished', children: 'Unfinished' }) : null,
                  playLabel
                ]
              }),
          failed && parts.buildFailed ? jsx('pre', { className: 'cs-b-cmd', children: parts.buildFailed }) : null,
          play && parts.note ? jsx('p', { className: 'cs-b-bc-note', children: parts.note }) : null,
          ...(oneLine ? [] : compared),
          counts.length
            ? jsx('ul', {
                className: 'cs-b-bc-counts',
                children: counts.map(([count, icon, tone, words]) => jsxs('li', { children: [jsx(Mark, { icon, tone }), jsx('b', { children: count }), jsx('span', { children: words })] }, words))
              })
            : null,
          failed && isLast && !chatBusy
            ? jsx('div', { className: 'cs-row', children: jsx(Button, { onClick: () => onSend?.('The build failed. Please fix it and build again.'), size: 'sm', variant: 'outline', children: `Ask ${AGENT} to fix it` }) })
            : null,
          hasDetails
            ? jsxs('button', {
                'aria-expanded': details,
                className: 'cs-b-link cs-b-bc-more',
                onClick: () => setDetails(!details),
                type: 'button',
                children: ['Details', jsx(Codicon, { name: details ? 'chevron-down' : 'chevron-right', size: 11 })]
              })
            : null
        ]
      }),
      details
        ? jsxs('div', {
            className: 'cs-b-bc-details',
            children: [
              summary ? jsx('p', { className: 'cs-b-bc-sum cs-b-bc-wide', children: summary }) : null,
              unfinished
                ? jsxs('div', {
                    className: 'cs-b-bc-unfinished-why cs-b-bc-wide',
                    children: [
                      jsx('span', { className: 'cs-eyebrow', children: 'Unfinished' }),
                      ...[unfinished.reason, unfinished.notCurrent, ...unfinished.notVerified].filter(Boolean).map((line, index) => jsx('p', { children: line }, index))
                    ]
                  })
                : null,
              changes.length
                ? jsx(Section, { heading: changes.every(change => change.kind === 'added') ? 'Made' : 'Changed', wide: true, children: jsx(ChangeList, { changes, onOpen: onOpenAsset }) })
                : null,
              replay ? jsx('div', { className: 'cs-b-bc-wide', children: replay }) : null,
              tested.length
                ? jsx(Section, { heading: 'Play-tested', wide: true, children: jsx(Lines, { icon: 'check', lines: tested, tone: 'ok' }) })
                : null,
              failedChecks.length
                ? jsx(Section, { heading: 'Failed', wide: true, children: jsx(Lines, { icon: 'close', lines: failedChecks, tone: 'bad' }) })
                : null,
              untested.length
                ? jsx(Section, { heading: 'Not tested', children: jsx(Lines, { icon: 'circle-large', lines: untested, one: true }) })
                : null,
              notes.length ? jsx(Section, { heading: 'You might notice', children: notes.map((line, index) => jsx('p', { children: line }, index)) }) : null,
              difficulty ? jsx(Section, { heading: 'Difficulty', children: jsx('p', { children: difficulty }) }) : null
            ]
          })
        : null
    ]
  })
}

/** Next steps the reply suggested: each puts its words in the message box (never sends them). */
export function NextSteps({ stored, suggestions }) {
  if (!stored || !suggestions?.length) {
    return null
  }

  return jsx('div', {
    className: 'cs-b-next-steps',
    children: suggestions.map(text =>
      jsx('button', { className: 'cs-b-sugg-chip', onClick: () => injectBuildDraft(stored, text), type: 'button', children: text }, text)
    )
  })
}
