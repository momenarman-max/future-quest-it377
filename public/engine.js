import { original, translations } from './course.js'
import { validLab } from './labs.js'

export function course(lang) {
  if (lang === 'en') return original
  return original.map((mission, m) => {
    const local = translations[lang][m]
    return {
      ...mission,
      ...local,
      lesson: { ...mission.lesson, ...local.lesson },
      questions: mission.questions.map((q, i) => ({
        ...q,
        ...local.questions[i],
        visual: { ...q.visual, labels: local.questions[i].labels },
      })),
    }
  })
}

// Each team answers one question per pair, on the same concept and in the same format.
const pairs = [
  ['0-0', '0-2'],
  ['1-1', '1-5'],
  ['3-0', '3-2'],
  ['5-3', '5-4'],
  ['6-4', '7-4'],
  ['7-1', '7-8'],
  ['0-5', '1-8'],
  ['2-6', '4-5'],
  ['3-7', '6-6'],
]
function duelPath() {
  return shuffled(pairs)
    .slice(0, 4)
    .flatMap((i) => (Math.random() < 0.5 ? pairs[i] : [...pairs[i]].reverse()))
}
export const duelScore = (run, team) =>
  run.path.filter((key, i) => i % 2 === team && run.results[key] === 'correct').length

const indexes = (items) => items.map((_, i) => i)
export const islands = indexes(original)
export const keysFor = (mode) =>
  (islands.includes(+mode) ? [+mode] : islands).flatMap((m) =>
    (mode === 'class' ? original[m].lesson.featured : indexes(original[m].questions))
      .filter((q) => mode !== 'cases' || original[m].questions[q].caseStudy)
      .filter(() => mode !== 'lectures' || m < 6)
      .filter(() => mode !== 'chapter6' || m >= 6)
      .map((q) => m + '-' + q),
  )
export const islandOf = (key) => +key.split('-')[0]
export const questionOf = (key, missions = original) => missions[islandOf(key)].questions[+key.split('-')[1]]
export const fresh = () => ({ runs: {}, stars: islands.map(() => 0), last: null, final: false })
export const begin = (mode) => ({
  edition: 3,
  mode,
  path: mode === 'duel' ? duelPath() : keysFor(mode),
  at: 0,
  screen: mode === 'duel' ? 'question' : 'lab',
  lab: null,
  draft: null,
  results: {},
  review: null,
})
export const current = (run) => (run.review ? run.review.path[run.review.at] : run.path[run.at])
export const pending = (run) => run.path.filter((key) => run.results[key] === 'miss')
export const points = (run) => Object.values(run.results).filter((x) => x === 'correct').length * 10

function shuffled(items) {
  const result = indexes(items)
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
export function draftFor(q) {
  const order = shuffled(q.items)
  if (['drop', 'match', 'order'].includes(q.type) && order.every((v, i) => i === v)) {
    order.push(order.shift())
  }
  return { order, pick: null, pairs: q.items.map(() => null), held: null, checked: null }
}
export function ready(q, d) {
  if (q.type === 'order') return true
  if (q.type === 'match' || q.type === 'drop') return !d.pairs.includes(null)
  return d.pick !== null
}
export function matches(q, d) {
  if (q.type === 'tf' || q.type === 'choice') return d.pick === q.answer
  return (q.type === 'order' ? d.order : d.pairs).every((v, i) => v === i)
}
// Pairings stay one-to-one. Picking a placed term frees its old slot.
export function pair(d, slot, value) {
  if (d.checked !== null || !(slot in d.pairs) || (value !== null && !d.order.includes(value))) return
  d.pairs = d.pairs.map((v, i) => (i === slot ? value : v === value ? null : v))
  d.held = null
}
export function check(run) {
  const d = run.draft
  const key = current(run)
  const q = questionOf(key)
  if (!d || d.checked !== null || !ready(q, d)) return
  d.checked = matches(q, d)
  run.results[key] = d.checked ? (run.review ? 'fixed' : 'correct') : 'miss'
}
export function stats(run, m) {
  const keys = run.path.filter((key) => islandOf(key) === m)
  const right = keys.filter((k) => run.results[k] === 'correct').length
  const count = keys.length
  const fixed = keys.filter((k) => run.results[k] === 'fixed').length
  const stars = right === count ? 3 : right / count >= 0.65 ? 2 : right ? 1 : 0
  return { count, right, stars, fixed }
}
export function advance(state, run) {
  if (run.draft?.checked == null) return
  run.draft = null
  if (run.mode === 'duel') {
    if (run.at === run.path.length - 1) run.screen = 'results'
    else run.at++
    return
  }
  if (run.review) {
    if (++run.review.at >= run.review.path.length) {
      run.review = null
      run.screen = 'results'
    }
    return
  }
  const m = islandOf(current(run))
  if (run.path[run.at + 1] && islandOf(run.path[run.at + 1]) === m) {
    run.at++
  } else {
    run.screen = 'recap'
    state.stars[m] = Math.max(state.stars[m], stats(run, m).stars)
  }
}
export function nextIsland(run) {
  if (run.screen !== 'recap') return
  if (run.at === run.path.length - 1) {
    run.screen = 'results'
  } else {
    run.at++
    run.lab = null
    run.screen = 'lab'
  }
}
export function review(run) {
  const path = pending(run)
  if (!path.length) return
  run.review = { path, at: 0 }
  run.screen = 'question'
}

// Keep an in-progress original run on its exact route, including review and shuffled answers.
function originalRoute(mode) {
  return keysFor(mode).filter((key) => !questionOf(key).caseStudy)
}
export const isPreviousRoute = (run) =>
  run.mode !== 'duel' &&
  run.mode !== 'cases' &&
  run.mode !== 'lectures' &&
  run.mode !== 'class' &&
  run.path.length !== keysFor(run.mode).length &&
  JSON.stringify(run.path) === JSON.stringify(originalRoute(run.mode))

function validRun(key, run) {
  if (
    String(run.mode) !== key ||
    !['class', 'full', 'cases', 'lectures', 'chapter6', 'duel', ...islands.map(String)].includes(key)
  )
    return false
  if (!['lab', 'question', 'recap', 'results'].includes(run.screen)) return false
  const path = key === 'duel' || isPreviousRoute(run) ? run.path : keysFor(key)
  if (
    key === 'duel' &&
    (!Array.isArray(path) ||
      path.length !== 8 ||
      new Set(path).size !== 8 ||
      !path.every((k) => pairs.flat().includes(k)) ||
      run.review ||
      !['question', 'results'].includes(run.screen))
  )
    return false
  if (JSON.stringify(run.path) !== JSON.stringify(path) || !Number.isInteger(run.at) || !path[run.at])
    return false
  if (
    run.review &&
    (!Number.isInteger(run.review.at) ||
      !Array.isArray(run.review.path) ||
      !run.review.path.every((k) => path.includes(k)) ||
      !run.review.path[run.review.at])
  )
    return false
  if (
    !Object.entries(run.results).every(
      ([k, v]) => path.includes(k) && ['miss', 'fixed', 'correct'].includes(v),
    )
  )
    return false
  if (run.lab && !validLab(islandOf(path[run.at]), run.lab)) return false
  const d = run.draft
  if (!d) return true
  const ids = indexes(questionOf(current(run)).items)
  return (
    Array.isArray(d.order) &&
    d.order.length === ids.length &&
    ids.every((i) => d.order.includes(i)) &&
    Array.isArray(d.pairs) &&
    d.pairs.length === ids.length &&
    d.pairs.every((v) => v === null || ids.includes(v)) &&
    [null, ...ids].includes(d.pick) &&
    [true, false, null].includes(d.checked)
  )
}

// Old scores for the replaced questions cannot be credited to the new prompts.
// Keep the prefix, including any in-progress lecture question, and all best stars.
const replaced = new Set(['6-0', '6-1', '6-2', '6-5', '6-7', '6-8', '7-2', '7-3', '7-4', '7-5'])
function migrate(run) {
  if (run.edition != null) return
  const { mode, path } = run
  const updated = keysFor(mode)
  const previous = updated.filter((key) => {
    const [m, q] = key.split('-').map(Number)
    return m < 6 || q < (m === 6 ? 9 : 11)
  })
  if (mode !== 'duel' && JSON.stringify(path) === JSON.stringify(previous)) run.path = updated
  const first = path.findIndex((key) => replaced.has(key))
  if (first >= 0 && run.at >= first) {
    run.previousScore = { right: points(run) / 10, answered: Object.keys(run.results).length }
    run.at = first
    run.results = Object.fromEntries(Object.entries(run.results).filter(([key]) => path.indexOf(key) < first))
    run.screen = mode === 'duel' ? 'question' : 'lab'
    run.review = run.draft = run.lab = null
  }
  if (mode !== 'duel' && islandOf(run.path[run.at]) >= 6) run.lab = null
  run.edition = 3
}

export function restore(json) {
  try {
    const data = JSON.parse(json)
    if (
      !Array.isArray(data.stars) ||
      data.stars.length !== islands.length ||
      !data.stars.every((n) => [0, 1, 2, 3].includes(n))
    )
      return fresh()
    // A damaged slot should never hide the other islands or their earned stars.
    for (const [key, run] of Object.entries(data.runs)) {
      try {
        migrate(run)
        if (!validRun(key, run)) delete data.runs[key]
      } catch {
        delete data.runs[key]
      }
    }
    if (data.last === 'duel' || !Object.hasOwn(data.runs, data.last)) data.last = null
    return data
  } catch {
    return fresh()
  }
}
