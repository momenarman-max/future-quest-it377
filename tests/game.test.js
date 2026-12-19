import test from 'node:test'
import assert from 'node:assert/strict'
import {
  duelScore,
  course,
  isPreviousRoute,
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
import { simulate, newLab, interact, validLab, labId } from '../public/labs.js'
import { labSources } from '../public/sources.js'
import { icons } from '../public/symbols.js'

test('All translations use the same playable course, answer keys and illustrated examples', () => {
  assert.equal(keysFor('class').length, 24)
  assert.equal(new Set(keysFor('full')).size, 72)
  assert.equal(new Set(keysFor('cases')).size, 25)
  for (const lang of ['en', 'ar', 'uk']) {
    const data = course(lang)
    assert.equal(data.length, 8)
    assert.equal(data.flatMap((m) => m.examples).length, 90)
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
  // A first-edition save must still finish after its original four questions.
  run.path = ['0-0', '0-1', '0-2', '0-3']
  run.screen = 'question'
  assert.ok(isPreviousRoute(run))
  assert.deepEqual(restore(JSON.stringify(state)), state)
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
  assert.deepEqual(restore(JSON.stringify(state)), state)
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

test('Every reference points to an available page, reading, or explicitly supplemental item', () => {
  const limits = { 1: 8, 2: 8, 3: 6, 4: 10, 5: 9, S: 11, G: 12, N: 6, P: 14 }
  function validate(source) {
    assert.ok(source)
    for (const code of source.replace(/^\*/, '').split(' ')) {
      if (['X', 'F'].includes(code)) continue
      const match = /^([1-5SGNP])\.(\d+)(?:-(\d+))?$/.exec(code)
      assert.ok(match, code)
      const [, file, start, end = start] = match
      assert.ok(+start > 0 && +start <= +end && +end <= limits[file], code)
      if (file === 'S') assert.equal(+start, 11)
    }
  }
  labSources.forEach(validate)
  for (const lang of ['en', 'ar', 'uk']) {
    const courseData = course(lang)
    const titles = new Set()
    for (const mission of courseData) {
      validate(mission.reading)
      assert.equal(mission.exampleSources.length, mission.examples.length)
      mission.exampleSources.forEach(validate)
      for (const [name, icon, text] of mission.examples) assert.ok(name && text && icons[icon], name)
      for (const q of mission.questions) {
        validate(q.source)
        assert.ok(!titles.has(q.title), q.title)
        titles.add(q.title)
        assert.ok(q.items.flat().every(Boolean) && q.visual.labels.every(Boolean), q.title)
        if (q.caseStudy) {
          assert.ok(q.visual.icons.every((name) => icons[name]))
          assert.equal(q.visual.labels.length, q.visual.icons.length)
          assert.notEqual(q.source, 'X')
        }
        if (['match', 'drop'].includes(q.type)) {
          for (const side of [0, 1])
            assert.equal(new Set(q.items.map((item) => item[side])).size, q.items.length)
        }
      }
    }
  }
})

test('Reading route excludes supplemental exercises, and class and case sets use supported questions', () => {
  assert.equal(keysFor('lectures').length, 52)
  assert.deepEqual(
    keysFor('lectures'),
    keysFor('full').filter((key) => +key[0] < 6),
  )
  assert.equal(keysFor('full').filter((key) => questionOf(key).source === 'X').length, 7)
  for (const key of [...keysFor('cases'), ...keysFor('class')]) assert.notEqual(questionOf(key).source, 'X')
  const oldLengths = [4, 6, 4, 7, 4, 7, 6, 9]
  const oldKeys = oldLengths.flatMap((n, m) => Array.from({ length: n }, (_, q) => m + '-' + q))
  assert.deepEqual(
    keysFor('full').filter((key) => !keysFor('cases').includes(key)),
    oldKeys,
  )
  const s = fresh()
  s.last = 'full'
  s.runs.cases = begin('cases')
  s.runs.lectures = begin('lectures')
  s.runs.full = {
    ...begin('full'),
    path: oldKeys,
    at: 19,
    results: { '0-0': 'correct' },
    screen: 'question',
    draft: draftFor(questionOf(oldKeys[19])),
  }
  assert.ok(isPreviousRoute(s.runs.full))
  assert.deepEqual(restore(JSON.stringify(s)), s)
  s.runs.full.path.reverse()
  const restored = restore(JSON.stringify(s))
  assert.equal(restored.runs.full, undefined)
  assert.deepEqual(restored.runs.lectures, s.runs.lectures)
})

test('Delphi requires two correct medians and saves the revised round independently', () => {
  const lab = newLab(3, true)
  const change = (dataset) => interact(3, lab, { dataset })
  assert.equal(labId(3, lab), 9)
  assert.equal(simulate(9, lab.values).median, 40)
  assert.equal(change({ publish: '' }), false)
  assert.equal(lab.values[1], 0)
  lab.values[0] = 40
  assert.equal(change({ publish: '' }), false)
  assert.equal(simulate(9, lab.values).median, 45)
  const s = fresh()
  const run = (s.runs.cases = begin('cases'))
  run.at = run.path.indexOf('3-7')
  run.lab = lab
  assert.deepEqual(restore(JSON.stringify(s)), s)
  assert.equal(interact(3, lab, { dataset: { range: '' }, value: '45' }), true)
  lab.values[1] = 2
  assert.equal(restore(JSON.stringify(s)).runs.cases, undefined)
})
test('Matrix permits either expression of adoption, never two dependent axes', () => {
  const solutions = []
  for (let i = 0; i < 32; i++) {
    const v = Array.from({ length: 5 }, (_, j) => (i >> j) & 1)
    if (simulate(10, v).solved) solutions.push(v)
  }
  assert.deepEqual(solutions, [
    [1, 0, 1, 0, 0],
    [0, 1, 1, 0, 0],
  ])
  assert.equal(simulate(10, [1, 1, 0, 0, 0]).duplicate, true)
})
test('Missing, urgent, unverified and routine reports follow distinct routes', () => {
  const lab = newLab(6, true)
  const route = (route) => interact(6, lab, { dataset: { route } })
  assert.equal(labId(6, lab), 11)
  assert.equal(route('2'), false)
  assert.equal(simulate(11, lab.values).step, 0)
  for (const n of [0, 3, 1]) assert.equal(route(String(n)), false)
  assert.equal(route('2'), true)
  assert.equal(interact(6, lab, { dataset: { reset: '' } }), false)
  assert.deepEqual(lab, newLab(6, true))
  assert.equal(validLab(0, lab), false)
})
test('Slide 11 requires a strict threshold, including when the sum is exactly zero', () => {
  const lab = newLab(6)
  interact(6, lab, { dataset: { flip: '0' } })
  assert.equal(interact(6, lab, { dataset: { bias: '1' } }), false)
  assert.equal(simulate(6, lab.values).sum, 0)
  assert.equal(simulate(6, lab.values).out, 0)
  assert.equal(validLab(6, lab), true)
  assert.equal(interact(6, lab, { dataset: { bias: '2' } }), true)
  assert.equal(simulate(6, lab.values).sum, 0.5)
  assert.equal(validLab(6, { values: [1, 1, 3] }), false)
})
