// A conversation as turns, and the numbered builds among them.
import { mergeUnfinished } from '#pages/build/chat/report.js'
import { replyAssets } from './reply.js'
import { assetKind, capturedFrames, BUILD_STEPS, HIDDEN_STEPS, shortTool, stepImages, stepWords } from './step-words.js'

/** The flat transcript as turns, keeping mid-turn user corrections with the work they redirected. */
export function deriveTurns(items) {
  const turns = []
  let current = null

  items.forEach((item, index) => {
    // A turn nobody typed here (started in the full chat, or an automation) follows the last one's end.
    if ((item.kind === 'user' && !item.followup) || !current || (current.ended && item.kind !== 'end')) {
      current = { key: `t${index}`, user: item.kind === 'user' ? item : null, items: item.kind === 'user' ? [] : [item], ended: false }
      turns.push(current)
    } else {
      current.items.push(item)
    }

    if (item.kind === 'end') {
      current.ended = true
    }
  })

  return turns
}

/** One turn, as the reply shows it: the words before anything else, its trace (the steps and thoughts in the
 *  order they happened, with the words between them as notes), the words after its last step, and what needs
 *  the user. */
export function turnParts(turn, root) {
  const tokens = []
  const prompts = []
  const errors = []
  let end = null
  let report = null
  let reportAt = null
  const hasCard = turn.items.some(item => item.kind === 'clarify')

  for (const item of turn.items) {
    if ((item.kind === 'assistant' || item.kind === 'thought') && !item.held && item.text.trim()) {
      tokens.push({ type: item.kind === 'thought' ? 'thought' : 'text', item })
    } else if (item.kind === 'tools') {
      for (const tool of item.tools) {
        const short = shortTool(tool.name)

        // The build card's words: the last report the turn made.
        const reported = short === 'build_report' && tool.state !== 'failed' ? (tool.info?.report ?? tool.report) : null

        if (reported) {
          report = reported
          reportAt = tool.info?.reportedAt ?? tool.finishedAt ?? tool.startedAt ?? null
        }

        if (!HIDDEN_STEPS.has(short) && !(short === 'clarify' && hasCard)) {
          tokens.push({ type: 'step', tool })
        }
      }
    } else if (item.kind === 'clarify' || item.kind === 'approval') {
      if (item.answered) {
        tokens.push({ type: 'asked', item })
      } else {
        prompts.push(item)
      }
    } else if (item.kind === 'error') {
      errors.push(item)
    } else if (item.kind === 'end') {
      end = item
    }
  }

  // A turn that ended on thoughts still closes with the words before them: those thoughts end the trace.
  let placed = tokens.length

  while (end && placed > 0 && tokens[placed - 1].type === 'thought') {
    placed--
  }

  // The trace runs from the first step, answer or thought to the last: words alone are a plain reply.
  const started = tokens.findIndex(token => token.type !== 'text')
  const first = started === -1 || started >= placed ? placed : started
  const closing = Math.max(first, tokens.slice(0, placed).findLastIndex(token => token.type !== 'text') + 1)
  const intro = tokens.slice(0, first)
  const outro = tokens.slice(closing, placed)
  const entries = [...tokens.slice(first, closing), ...tokens.slice(placed)].map(token => (token.type === 'text' ? { type: 'note', item: token.item } : token))
  const steps = entries.filter(entry => entry.type === 'step').map(entry => entry.tool)
  const assets = []
  const frames = []

  for (const tool of steps) {
    const samples = capturedFrames(tool, root)
    const byPath = new Map()
    for (const path of stepImages(tool, root)) {
      const known = assets.findIndex(asset => asset.path === path)
      // Only looked at (never written) by every step of the turn that touched it.
      const looked = LOOK_STEPS.test(shortTool(tool.name)) && (known === -1 || assets[known].looked)

      if (known !== -1) {
        assets.splice(known, 1)
      }

      const asset = { path, version: tool.id, kind: assetKind(path), step: stepWords(tool)[1], at: tool.startedAt ?? null, looked }

      assets.push(asset)
      byPath.set(path, asset)
      if (!samples.length && !looked && asset.kind === 'Playtest frame') {
        frames.push(asset)
      }
    }
    for (const path of samples) {
      frames.push(byPath.get(path))
    }
  }

  const builds = steps.filter(tool => BUILD_STEPS.has(shortTool(tool.name)))
  const lastBuild = builds[builds.length - 1] ?? null
  const presented = [...steps].reverse().find(tool => shortTool(tool.name) === 'present_game' && tool.state === 'done') ?? null

  return {
    intro: intro.map(token => token.item),
    outro: outro.map(token => token.item),
    replies: tokens.filter(token => token.type === 'text').map(token => token.item),
    entries,
    steps,
    prompts,
    errors,
    end,
    assets,
    frames,
    built: builds.some(tool => tool.state === 'done'),
    buildFailed: lastBuild?.state === 'failed' ? (lastBuild.info?.error ?? 'The build failed.') : null,
    buildState: compileState(lastCompile(turn)),
    report,
    reportAt,
    note: presented?.info?.note ?? null,
    unfinished: mergeUnfinished(report?.unfinished, presented?.info?.unfinished),
    running: steps.find(tool => tool.state === 'running') ?? null
  }
}

// The steps that make a numbered build (a present or a player refresh alone does not).
const COMPILE_STEPS = new Set(['rom_build', 'web_build'])

/** The last finished compile in the turn, if any. */
function lastCompile(turn) {
  let compile = null

  for (const item of turn.items) {
    if (item.kind === 'tools') {
      for (const tool of item.tools) {
        if (COMPILE_STEPS.has(shortTool(tool.name)) && ['done', 'failed', 'unknown'].includes(tool.state)) {
          compile = tool
        }
      }
    }
  }

  return compile
}

function compileState(compile) {
  return compile ? (compile.state === 'done' ? 'built' : compile.state) : null
}

function isGameBuild(tool) {
  return shortTool(tool.name) === 'rom_build' && tool.state !== 'failed' && !tool.args?.sourcePath
}

/** The conversation's builds in order, numbered from 1: one per turn that compiled the game, with the
 *  card's title (the report's, else the message that asked for it), when it ran and whether it was reported or
 *  shown unfinished. */
export function buildHistory(turns) {
  const builds = []

  turns.forEach((turn, index) => {
    const compile = lastCompile(turn)
    const state = compileState(compile)

    if (!state) {
      return
    }

    let report = null
    let shown = null
    let endAt = null
    let startAt = turn.user?.at ?? null
    let thumb = null

    for (const item of turn.items) {
      if (item.kind === 'end') {
        endAt = item.at ?? endAt
        startAt = startAt ?? item.startedAt ?? null
      } else if (item.kind === 'tools') {
        for (const tool of item.tools) {
          if (shortTool(tool.name) === 'build_report' && tool.state !== 'failed') {
            report = tool.info?.report ?? tool.report ?? report
          } else if (shortTool(tool.name) === 'present_game' && tool.state === 'done') {
            shown = tool.info?.unfinished ?? null
          }

          for (const path of tool.state === 'failed' ? [] : (tool.info?.images ?? [])) {
            if (assetKind(path) === 'Playtest frame') {
              thumb = { path, version: tool.id, kind: 'Playtest frame' }
            }
          }

          startAt = startAt ?? tool.startedAt ?? null
        }
      }
    }

    const asked = String(turn.user?.text ?? '').trim().split('\n')[0]

    builds.push({
      n: builds.length + 1,
      key: turn.key,
      index,
      state,
      title: report?.title ?? (asked ? (asked.length > 48 ? `${asked.slice(0, 47)}…` : asked) : `Build ${builds.length + 1}`),
      startAt,
      endAt,
      unfinished: Boolean(mergeUnfinished(report?.unfinished, shown)),
      buildRef: isGameBuild(compile) ? compile.info?.buildRef ?? null : null,
      resultCall: isGameBuild(compile) ? compile.resultCall ?? null : null,
      thumb
    })
  })

  return builds
}

/** Whether a turn built the game (cheap: the transcript asks it of every turn): a build step finished, and its
 *  last compile did not fail (a retry that stopped leaves the earlier turn's build the one that plays). */
export function turnBuilt(turn) {
  const state = compileState(lastCompile(turn))

  return (
    (state === null || state === 'built') &&
    turn.items.some(item => item.kind === 'tools' && item.tools.some(tool => tool.state === 'done' && BUILD_STEPS.has(shortTool(tool.name))))
  )
}

// Steps that only look at a picture (it is shown under the step, but the turn did not make it).
const LOOK_STEPS = /^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/

/** What a turn made, for the folded line and the Assets panel: the pictures its steps wrote and its
 *  replies delivered (the notes in its trace too), without ones it only looked at and without playtest frames. */
export function madeAssets(parts, root) {
  const made = parts.assets.filter(asset => !asset.looked && asset.kind !== 'Playtest frame')

  for (const asset of replyAssets(parts.replies, root)) {
    if (asset.kind !== 'Playtest frame' && !made.some(entry => entry.path === asset.path)) {
      made.push(asset)
    }
  }

  return made
}
