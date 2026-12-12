import { host, jsx, useEffect, useState } from '#sdk'
import { buildRpc } from '#pages/build/binding.js'
import { lastSaid, notesMessage } from './art-card.js'
import { BuildProgress } from './build-progress.js'
import { PlanSheet } from './plan-sheet.js'
import { PlanTrack } from './plan-track.js'
import { APPROVED, PICKED_STAGES, STAGE_NAMES } from './plan-view.js'
import { QuestionForm } from './question-form.js'
import { ReviewBar } from './review-bar.js'
import { LevelCard, PlanTail, StageCard } from './stage-card.js'

function approvalMessage(plan, pick, rest) {
  const option = PICKED_STAGES.includes(plan.shown) ? plan.cards[plan.shown]?.options?.[pick] : null
  const what = `${STAGE_NAMES[plan.shown].toLowerCase()}${option ? ` (${option.name})` : ''}`

  return rest ? `${APPROVED}${what}. Skip the rest of the reviews and build the game.` : `${APPROVED}${what}.`
}

function usePlan(target, busy, steps) {
  const [plan, setPlan] = useState(null)
  const key = target ? JSON.stringify(target) : null
  const load = () =>
    key
      ? buildRpc({ action: 'plan', ...JSON.parse(key) })
          .then(answer => setPlan(answer?.ok ? { key, ...answer.plan } : null))
          .catch(() => {})
      : setPlan(null)

  useEffect(() => {
    void load()
  }, [key, busy, steps])

  return [plan?.key === key && plan.all ? plan : null, load]
}

export function usePlanSession({ ctx, game, pending, chat, send, onPlay, playing, onLibraryChanged, hardwareOn }) {
  const target = game ? (game.stages ? { game: game.id } : null) : pending?.stages ? { stored: pending.storedId } : null
  const busy = Boolean(chat?.busy)
  const [found, load] = usePlan(target, busy, target && busy ? (chat?.items?.length ?? 0) : 0)
  const [work, setWork] = useState(false)
  const [pick, setPick] = useState(null)
  const [notes, setNotes] = useState({})
  const shown = found?.shown ?? null

  useEffect(() => {
    setPick(null)
    setNotes({})
  }, [shown])

  useEffect(() => {
    if (target && !busy) {
      onLibraryChanged()
    }
  }, [busy])

  if (!found) {
    return null
  }

  const plan = found
  const options = PICKED_STAGES.includes(shown) ? (plan.cards[shown]?.options ?? []) : []
  const reviewing = Boolean(shown) && !busy
  const noted = Object.keys(notes).length
  const noting = reviewing && shown === 'art'
  const tuning = reviewing && shown === 'level' ? (plan.cards.level?.tuning ?? []) : []

  const approve = async rest => {
    const answer = await buildRpc({ action: 'approve', ...target, pick, rest, review: plan.review, stage: shown }).catch(() => null)

    if (!answer?.ok) {
      host.notify({ kind: 'error', message: answer?.error ?? 'Could not approve it.' })
    } else {
      void send(approvalMessage(plan, pick, rest))
    }

    void load()
  }

  let tail = null

  if (plan.building) {
    tail = jsx(BuildProgress, { busy, chat, ctx, game, hardwareOn, onPlay, plan })
  } else if (reviewing && !(playing && tuning.length)) {
    tail = jsx(StageCard, { game, notes, onPick: setPick, pick, plan, since: lastSaid(chat?.items) })
  }

  return {
    ask: plan.questions.length && !busy ? jsx(QuestionForm, { onSend: text => void send(text), questions: plan.questions }, plan.questions.join('\n')) : null,
    notes: noting ? notes : null,
    onNotes: noting ? setNotes : null,
    placeholder: reviewing ? 'Or say what to change…' : null,
    review: reviewing
      ? jsx(ReviewBar, {
          notes: noted,
          onApprove: rest => void approve(rest),
          onNotes: () => {
            void send(notesMessage(notes))
            setNotes({})
          },
          plan,
          ready: !options.length || pick != null
        })
      : null,
    sheet: jsx(PlanSheet, { plan }),
    track: jsx(PlanTrack, { onWork: () => setWork(!work), plan, work }),
    view: { aside: tuning.length ? jsx(LevelCard, { tuning }) : null, quiet: !work, tail: tail ? jsx(PlanTail, { children: tail }, plan.building ? 'build' : shown) : null }
  }
}
