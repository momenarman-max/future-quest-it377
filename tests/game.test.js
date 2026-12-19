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
  assert.equal(new Set(keysFor('full')).size, 80)
  assert.equal(new Set(keysFor('cases')).size, 33)
  for (const lang of ['en', 'ar', 'uk']) {
    const data = course(lang)
    assert.equal(data.length, 8)
    assert.equal(data.flatMap((m) => m.examples).length, 96)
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
  assert.deepEqual(simulate(7, [75]), { solved: true, left: 15, right: 20, greedy: 'A', beam: 'B' })
  assert.equal(simulate(7, [80]).beam, '=')
  assert.equal(simulate(7, [85]).beam, 'A')
  assert.equal(simulate(7, [50]).greedy, '=')
  assert.equal(validLab(7, { values: [76] }), false)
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

test('Every reference uses one of the two PDFs, slide 11, or a named topic in the FT reading', () => {
  const limits = { T: 40, 5: 9, S: 11 }
  function validate(source) {
    assert.ok(source)
    for (const code of source.replace(/^\*/, '').split(' ')) {
      if (/^F\.(tokens|context|training|uses|decoding|checks)$/.test(code)) continue
      const match = /^([T5S])\.(\d+)(?:-(\d+))?$/.exec(code)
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
        if (q.caseStudy || q.source.includes('S.') || q.source.includes('F.')) {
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

test('Lectures 1–5 and Chapter 6 partition the bank without gaps or duplicate questions', () => {
  assert.equal(keysFor('lectures').length, 52)
  assert.deepEqual(
    keysFor('lectures'),
    keysFor('full').filter((key) => +key[0] < 6),
  )
  assert.equal(keysFor('chapter6').length, 28)
  assert.deepEqual([...keysFor('lectures'), ...keysFor('chapter6')], keysFor('full'))
  assert.equal(keysFor('6').length, 12)
  assert.equal(keysFor('7').length, 16)
  for (const key of keysFor('6')) assert.match(questionOf(key).source, /^\*?S\.11$/)
  for (const key of keysFor('7')) assert.match(questionOf(key).source, /^\*?F\./)
  for (const lang of ['en', 'ar', 'uk'])
    assert.doesNotMatch(
      JSON.stringify(course(lang).slice(6)),
      /n8n|XOR|backpropagation|softmax|QKV|agent type|ticket|cross-attention|الانتشار العكسي|البلاغات/i,
    )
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
test('All four binary pairs are tested, with retries and progress across reloads', () => {
  const state = fresh()
  const run = (state.runs.chapter6 = begin('chapter6'))
  const lab = (run.lab = newLab(6, true))
  const predict = (predict) => interact(6, lab, { dataset: { predict } })
  assert.equal(labId(6, lab), 11)
  assert.equal(predict('1'), false)
  assert.deepEqual(simulate(11, lab.values), { solved: false, step: 0, failed: true })
  for (const n of [0, 1, 0]) {
    assert.equal(predict(String(n)), false)
    assert.deepEqual(restore(JSON.stringify(state)), state)
  }
  assert.equal(predict('0'), true)
  assert.equal(interact(6, lab, { dataset: { reset: '' } }), false)
  assert.deepEqual(lab, newLab(6, true))
  assert.equal(validLab(0, lab), false)
  assert.equal(validLab(6, { alternate: true, values: [4, 0] }), false)
})
test('Migrate older saves without crediting replaced material or losing the lecture scores', () => {
  for (const mode of ['full', 'cases', 'class', '6', '7', 'lectures']) {
    const s = fresh()
    s.stars[6] = 2
    const run = (s.runs[mode] = begin(mode))
    delete run.edition
    run.path = run.path.filter((k) => !/^6-(9|10|11)$|^7-1[1-5]$/.test(k))
    run.screen = 'results'
    run.at = run.path.length - 1
    run.results = Object.fromEntries(run.path.map((key) => [key, 'correct']))
    const restored = restore(JSON.stringify(s))
    const migrated = restored.runs[mode]
    assert.deepEqual(migrated.path, keysFor(mode))
    if (mode !== 'lectures')
      assert.deepEqual(migrated.previousScore, { right: run.path.length, answered: run.path.length })
    assert.equal(restored.stars[6], 2)
    for (const k of keysFor(mode).filter((key) => key[0] < '6')) assert.equal(migrated.results[k], 'correct')
    if (mode === 'lectures') assert.equal(migrated.screen, 'results')
    else {
      assert.equal(migrated.screen, 'lab')
      assert.equal(current(migrated), mode === '7' ? '7-2' : mode === 'cases' ? '6-7' : '6-0')
      assert.equal(migrated.results[current(migrated)], undefined)
    }
    assert.deepEqual(restore(JSON.stringify(restored)), restored)
  }
})
test('The revised edition keeps a checked chapter question on a second reload', () => {
  const s = fresh()
  const run = (s.runs.chapter6 = begin('chapter6'))
  run.screen = 'question'
  run.draft = draftFor(questionOf('6-0'))
  run.draft.pick = 1
  check(run)
  assert.equal(points(run), 10)
  assert.deepEqual(restore(JSON.stringify(s)), s)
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
