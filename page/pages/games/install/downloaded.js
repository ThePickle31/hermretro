// The Downloaded section of the Games page: its heading with the link field (always shown, in an empty library too),
// what a link holds once read, the downloaded games' cards (`cards`, the Games page's) and the games being installed (a
// running install has no folder yet), the dialog an edited game's change asks with, and a hidden live region that
// announces what each change is doing.
import { host, jsx, jsxs } from '#sdk'
import { RPC_GAME_GO_BACK, RPC_GAME_UPDATE } from '#app/rpc.js'
import { Cartridge } from '#pages/games/cartridge.js'
import { ChoiceDialog } from './choice.js'
import { LinkBox, useLinkReview } from './link-box.js'
import { ReviewCard } from './review-card.js'
import { jobFor, jobLabel, running, startJob } from './use-jobs.js'

/** Start a change of a library game from its card (Update, Go back, Reinstall); a refusal is told. */
export async function changeGame(ctx, method, params) {
  const started = await startJob(ctx, method, params)

  if (started.error) {
    host.notify({ kind: 'error', message: started.error })
  }
}

/** The card menu's changes of a downloaded game. */
export const gameChanges = ctx => ({
  update: game => changeGame(ctx, RPC_GAME_UPDATE, { id: game.id }),
  goBack: game => changeGame(ctx, RPC_GAME_GO_BACK, { id: game.id }),
  reinstall: game => changeGame(ctx, RPC_GAME_UPDATE, { id: game.id, repair: true })
})

function Read({ review }) {
  const read = review.review

  if (!read) {
    return null
  }

  const error = read.error ?? (read.answer?.ok === false && !read.answer.problems ? read.answer.error : null)

  if (error) {
    return jsx('p', { className: 'cs-gtag bad', role: 'alert', children: error })
  }

  if (read.answer?.ok === false) {
    return jsx('ul', { className: 'cs-dl-findings', role: 'alert', children: read.answer.problems.map(problem => jsx('li', { children: problem.message }, problem.message)) })
  }

  return null
}

function Installing({ job }) {
  return jsxs('article', {
    className: 'cs-gcard',
    children: [
      jsx(Cartridge, { disabled: true, game: null, label: job.title, title: job.title }),
      jsxs('div', {
        className: 'info',
        children: [jsx('h3', { title: job.title, children: job.title }), jsx('div', { className: 'cs-gline', children: jsxs('span', { className: 'cs-gst warn', children: [jsx('i', {}), jobLabel(job)] }) })]
      })
    ]
  })
}

/** What every running change is doing, for a screen reader (visually hidden). */
function Announcer({ jobs, games }) {
  const titles = Object.fromEntries(games.map(game => [game.id, game.displayTitle || game.title]))
  const said = [...games.map(game => jobFor(jobs, game)), ...Object.values(jobs).filter(job => job.kind === 'install')]
    .filter(running)
    .map(job => `${titles[job.game] ?? job.title}: ${jobLabel(job)}`)

  return jsx('div', { 'aria-live': 'polite', className: 'cs-sr', children: [...new Set(said)].join('. ') })
}

export function Downloaded({ ctx, cards = [], games, jobs, partial }) {
  const review = useLinkReview()
  const answer = review.review?.answer?.ok ? review.review.answer : null
  // An install shows as a card of its own when its review card is not on screen (after a reload, from another window).
  const installing = Object.values(jobs).filter(job => job.kind === 'install' && running(job) && job.game !== answer?.id)

  return jsxs('section', {
    'aria-label': 'Downloaded',
    className: 'cs-dl',
    children: [
      jsxs('div', { className: 'cs-dl-head', children: [jsx('h3', { className: 'cs-dl-title', children: 'Downloaded' }), jsx(LinkBox, { review })] }),
      jsx(Read, { review }),
      answer && !partial ? jsx(ReviewCard, { ctx, answer, games, jobs, onClose: review.close }, `${review.review.link}:${answer.commit}`) : null,
      cards.length || installing.length ? jsx('div', { className: 'cs-shelf', children: [...cards, ...installing.map(job => jsx(Installing, { job }, job.id))] }) : null,
      partial ? null : jsx(ChoiceDialog, { ctx, games, jobs }),
      jsx(Announcer, { games, jobs })
    ]
  })
}
