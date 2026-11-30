// One step of the agent's work, with its command or detail: the Technical view, and a helper's own chat.
import { Codicon, jsx, jsxs } from '#sdk'
import { AssetStrip } from '#pages/build/assets/images.js'
import { spanWords } from '#shared/ui/time.js'
import { stepDetail, stepWords } from './step-words.js'

export const STEP_ICON = { failed: 'error', stopped: 'debug-stop', unknown: 'question' }

export function StepRow({ tool, assets, onOpenAsset, freshFrom }) {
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
          detail ? jsx('span', { className: 'cs-b-tool-detail', title: detail, children: detail }) : null,
          jsx('span', { className: 'cs-grow' }),
          live ? null : typeof tool.duration === 'number' && tool.duration >= 1 ? jsx('span', { className: 'cs-b-dur', children: spanWords(tool.duration * 1000) }) : null
        ]
      }),
      percent != null && live ? jsx('div', { className: 'cs-b-bar', children: jsx('i', { style: { width: `${percent}%` } }) }) : null,
      assets.length ? jsx('div', { className: 'cs-b-tool-assets', children: jsx(AssetStrip, { assets, freshFrom, onOpen: onOpenAsset }) }) : null
    ]
  })
}
