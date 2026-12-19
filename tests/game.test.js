import test from 'node:test'
import assert from 'node:assert/strict'
import {
  duelScore,
  course,
  keysFor,
  begin,
  fresh,
  check,
  points,
  current,
  draftFor,
  questionOf,
  advance,
  nextIsland,
  pending,
  review,
  restore,
  pair,
  matches,
  ready,
} from '../public/engine.js'
import { simulate, newLab } from '../public/labs.js'

test('All translations use the same playable course, answer keys and illustrated examples', () => {
  assert.equal(keysFor('class').length, 24)
  assert.equal(new Set(keysFor('full')).size, 47)
  for (const lang of ['en', 'ar', 'uk']) {
    const data = course(lang)
    assert.equal(data.length, 8)
    assert.equal(data.flatMap((m) => m.examples).length, 78)
    for (const key of keysFor('full')) {
      const q = questionOf(key, data)
      assert.ok(q.title && q.prompt && q.why && q.items.length > 1, key)
      assert.equal(q.items.length, questionOf(key).items.length)
      if (['choice', 'tf'].includes(q.type)) assert.ok(q.items[q.answer])
      if (['match', 'drop'].includes(q.type)) assert.ok(q.items.every((v) => v.length === 2))
    }
  }
})

test('An incorrect answer can be corrected without overwriting first attempts or farming XP', () => {
  const state = fresh(),
    run = (state.runs[0] = begin('0'))
  run.screen = 'question'
  for (const pick of [0, 1, 2]) {
    run.draft = draftFor(questionOf(current(run)))
    run.draft.pick = pick
    check(run)
    check(run)
    advance(state, run)
  }
  run.draft = draftFor(questionOf(current(run)))
  run.draft.pairs = [0, 1, 2]
  check(run)
  advance(state, run)
  assert.equal(run.screen, 'recap')
  assert.equal(state.stars[0], 2)
  nextIsland(run)
  assert.equal(points(run), 30)
  assert.deepEqual(pending(run), ['0-0'])
  review(run)
  run.draft = draftFor(questionOf(current(run)))
  run.draft.pick = 1
  check(run)
  advance(state, run)
  assert.equal(run.screen, 'results')
  assert.deepEqual(pending(run), [])
  assert.equal(points(run), 30)
})

test('Tap and drag can replace a pairing but cannot duplicate it or edit after scoring', () => {
  const q = questionOf('1-3')
  const d = draftFor(q)
  pair(d, 0, 0)
  pair(d, 1, 0)
  assert.deepEqual(d.pairs, [null, 0, null])
  assert.equal(ready(q, d), false)
  pair(d, 0, 0)
  pair(d, 1, 1)
  pair(d, 2, 2)
  assert.equal(matches(q, d), true)
  d.checked = true
  pair(d, 1, null)
  assert.deepEqual(d.pairs, [0, 1, 2])
})

test('Reload keeps independent routes, checked answers and the exact shuffle', () => {
  const s = fresh()
  s.last = 'class'
  s.runs.full = begin('full')
  const r = (s.runs.class = begin('class'))
  r.screen = 'question'
  r.draft = draftFor(questionOf(current(r)))
  r.draft.pick = 1
  check(r)
  assert.deepEqual(restore(JSON.stringify(s)), s)
  assert.equal(points(r), 10)
  assert.equal(points(s.runs.full), 0)
  r.at = 80
  const recovered = restore(JSON.stringify(s))
  assert.equal(recovered.last, null)
  assert.deepEqual(recovered.runs.full, s.runs.full)
  assert.equal(recovered.runs.class, undefined)
  assert.deepEqual(restore('broken'), fresh())
})

test('All labs have useful non-winning starting states and achievable goals', () => {
  const solutions = [[1], [2], [1, 1], [72], [1, 2, 0], [1, 1], [1, 1], [75], [0, 1, 1, 0, 1]]
  solutions.forEach((v, i) => {
    assert.equal(simulate(i, newLab(i).values).solved, false)
    assert.equal(simulate(i, v).solved, true)
  })
  assert.equal(simulate(3, [66]).error, 6)
  assert.equal(simulate(6, [1, 0]).sum, -0.5)
  assert.equal(simulate(6, [1, 1]).out, 1)
  assert.equal(simulate(7, [25]).sum, 5)
  assert.equal(simulate(7, [75]).sum, 7)
  assert.equal(simulate(8, [1, 0, 1, 0, 1]).solved, false)
  assert.equal(simulate(8, [0, 1, 0, 1, 1]).solved, false)
})

test('A duel gives each team four questions, preserves solo saves and cannot unlock islands', () => {
  const state = fresh()
  state.runs.class = begin('class')
  state.last = 'class'
  const run = (state.runs.duel = begin('duel'))
  assert.equal(new Set(run.path).size, 8)
  for (let i = 0; i < 8; i++) {
    const q = questionOf(current(run))
    assert.equal(q.type, 'choice')
    run.draft = draftFor(q)
    run.draft.pick = i % 2 === 0 ? q.answer : (q.answer + 1) % q.items.length
    check(run)
    advance(state, run)
    assert.deepEqual(restore(JSON.stringify(state)), state)
  }
  assert.equal(duelScore(run, 0), 4)
  assert.equal(duelScore(run, 1), 0)
  assert.equal(run.screen, 'results')
  assert.equal(state.runs.class.at, 0)
  assert.equal(0, state.stars.filter(Boolean).length)
})
