// One step of the agent's work, with its command or detail: a row of a turn's trace, and of a helper's own chat.
import { Codicon, jsx, jsxs, memo } from '#sdk'
import { AssetStrip } from '#pages/build/assets/images.js'
import { spanWords } from '#shared/ui/time.js'
import { shortTool, stepDetail, stepWords } from './step-words.js'

const STEP_ICON = { failed: 'error', stopped: 'debug-stop', unknown: 'question' }

const samePictures = (a, b) => a.length === b.length && a.every((asset, index) => asset.path === b[index].path && asset.version === b[index].version)

const freshPictures = ({ assets, freshFrom }) => (freshFrom == null ? 0 : assets.filter(asset => asset.at != null && asset.at >= freshFrom).length)

/** A step that has not changed is not drawn again while the turn's words stream past it. `freshFrom` moves with the
 *  clock, so what counts is whether it still marks the same pictures as just arrived. */
const sameStep = (before, after) =>
  before.tool === after.tool &&
  before.named === after.named &&
  before.onOpenAsset === after.onOpenAsset &&
  samePictures(before.assets, after.assets) &&
  freshPictures(before) === freshPictures(after)

/** `named`: the row also names its tool (the trace). */
export const StepRow = memo(function StepRow({ tool, assets, onOpenAsset, freshFrom, named = false }) {
  const [running, done] = stepWords(tool)
  const live = tool.state === 'running'
  const detail = stepDetail(tool)
  const percent = typeof tool.progress?.percent === 'number' ? Math.max(0, Math.min(100, tool.progress.percent)) : null

  return jsxs('div', {
    className: 'cs-b-tool',
    'data-state': tool.state,
    children: [
      jsxs('div', {
        className: 'cs-b-tool-line',
        children: [
          jsx('span', {
            className: 'cs-b-ico',
            children: live
              ? jsx('i', { className: 'cs-b-spin' })
              : jsx(Codicon, { name: STEP_ICON[tool.state] ?? 'check', size: 12 })
          }),
          jsx('span', { className: live ? 'cs-b-tool-name cs-b-shimmer' : 'cs-b-tool-name', children: live ? running : tool.state === 'failed' ? `${running} failed` : done }),
          named ? jsx('code', { className: 'cs-b-tool-id', children: shortTool(tool.name) }) : null,
          detail ? jsx('span', { className: 'cs-b-tool-detail', title: detail, children: detail }) : null,
          assets.length ? jsx(AssetStrip, { assets, freshFrom, onOpen: onOpenAsset, size: 'xs' }) : null,
          jsx('span', { className: 'cs-grow' }),
          live ? null : typeof tool.duration === 'number' && tool.duration >= 1 ? jsx('span', { className: 'cs-b-dur', children: spanWords(tool.duration * 1000) }) : null
        ]
      }),
      percent != null && live ? jsx('div', { className: 'cs-b-bar', children: jsx('i', { style: { width: `${percent}%` } }) }) : null
    ]
  })
}, sameStep)
