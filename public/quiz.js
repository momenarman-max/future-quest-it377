import { tr as t, esc, word, button, icon } from './ui.js'
import { cite } from './sources.js'
import { ready, pair } from './engine.js'

const mark = (correct) => icon(correct ? 'check' : 'close')
const letters = () => t('ABCD', 'أبجد', 'АБВГ')
const label = (q, d, i) => `<span class="key">${letters()[i]}</span>${word(q.items[d.order[i]])}`

export function controlsHtml(q, d) {
  const locked = d.checked !== null
  const disabled = locked ? 'disabled' : ''
  const status = (ok, show = true) => (locked && show ? (ok ? ' right' : ' wrong') : '')
  const badge = (ok, show = true) => (locked && show ? mark(ok) : '')
  const group = (text) => `<p class="instruction">${text}</p>`
  if (q.type === 'choice' || q.type === 'tf') {
    return d.order
      .map(
        (v, i) =>
          `<button class="answer${status(v === q.answer, v === d.pick || v === q.answer)}" data-pick="${v}" aria-pressed="${v === d.pick}" ${disabled}>${label(q, d, i)}${badge(v === q.answer, v === d.pick || v === q.answer)}</button>`,
      )
      .join('')
  }
  if (q.type === 'order') {
    return (
      group(
        t('Move each step up or down.', 'حرّك كل خطوة للأعلى أو الأسفل.', 'Переміщуй кроки вгору або вниз.'),
      ) +
      d.order
        .map(
          (v, i) =>
            `<div class="step${status(v === i)}"><span class="key">${i + 1}</span>${word(q.items[v])}${
              locked
                ? badge(v === i)
                : [-1, 1]
                    .map(
                      (dir) =>
                        `<button data-step="${i}" data-dir="${dir}" aria-label="${dir < 0 ? t('Move up', 'ارفع', 'Вгору') : t('Move down', 'اخفض', 'Вниз')} ${esc(q.items[v])}" ${d.order[i + dir] === undefined ? 'disabled' : ''}>${icon('down')}</button>`,
                    )
                    .join('')
            }</div>`,
        )
        .join('')
    )
  }
  if (q.type === 'match') {
    return (
      group(
        t(
          'Match each example to a different term.',
          'اختر مصطلحًا مختلفًا لكل مثال.',
          'Підбери окремий термін до кожного прикладу.',
        ),
      ) +
      q.items
        .map(
          (
            item,
            i,
          ) => `<label class="pair${status(d.pairs[i] === i)}"><span>${badge(d.pairs[i] === i)} ${esc(item[1])}</span><select data-match="${i}" ${disabled}>
      <option value="">${t('Choose a term', 'اختر مصطلحًا', 'Обери термін')}</option>
      ${d.order.map((j) => `<option value="${j}" ${d.pairs[i] === j ? 'selected' : ''}>${esc(q.items[j][0])}</option>`).join('')}</select></label>`,
        )
        .join('')
    )
  }
  return (
    group(
      t(
        'Drag or tap a card, then tap its slot. Tap a filled slot to clear it.',
        'اسحب البطاقة أو اضغطها ثم اختر مكانها. اضغط المكان المعبّأ لتفريغه.',
        'Перетягни картку або вибери картку й комірку. Натисни заповнену комірку, щоб очистити.',
      ),
    ) +
    `<div class="bank">${d.order.map((i) => `<button data-token="${i}" draggable="${!locked}" aria-pressed="${d.held === i}" ${locked || d.pairs.includes(i) ? 'disabled' : ''}>${esc(q.items[i][1])}</button>`).join('')}</div>
    <div class="slots">${q.items.map(([name], i) => `<button class="slot${status(d.pairs[i] === i)}" data-slot="${i}" ${disabled}><strong>${esc(name)} ${badge(d.pairs[i] === i)}</strong><span>${d.pairs[i] === null ? t('Empty', 'فارغ', 'Порожньо') : esc(q.items[d.pairs[i]][1])}</span></button>`).join('')}</div>`
  )
}
export function answer(d, target) {
  if (d.checked !== null) return
  const { pick, step, dir, match, slot, token } = target.dataset
  if (pick !== undefined) d.pick = +pick
  if (step !== undefined) {
    const from = +step,
      to = from + Number(dir)
    if (d.order[to] === undefined) return
    ;[d.order[from], d.order[to]] = [d.order[to], d.order[from]]
    return `[data-step="${to}"][data-dir="${d.order[to + Number(dir)] === undefined ? -dir : dir}"]`
  }
  if (match !== undefined) pair(d, +match, target.value === '' ? null : +target.value)
  if (token !== undefined) d.held = d.held === +token ? null : +token
  if (slot !== undefined) pair(d, +slot, d.held)
}

export function actionsHtml(q, d, reviewing) {
  if (d.checked === null)
    return `<div class="actions"><button class="btn primary" data-do="check" ${ready(q, d) ? '' : 'disabled'}>${t('Check answer', 'تحقّق من الإجابة', 'Перевірити')}</button>
    ${button('notes', t('Study notes', 'ملاحظات الدرس', 'Конспект'), 'text', 'book')}</div>`
  const solution = Number.isInteger(q.answer)
    ? word(q.items[q.answer])
    : `<ol>${q.items.map((v) => `<li>${Array.isArray(v) ? `<b>${esc(v[0])}</b> — ${esc(v[1])}` : esc(v)}</li>`).join('')}</ol>`
  return `<section tabindex="-1" id="feedback" class="feedback ${d.checked ? 'right' : 'wrong'}" role="status">
    <h2>${mark(d.checked)} ${d.checked ? (reviewing ? t('Corrected', 'تمّ التصحيح', 'Виправлено') : t('Correct! +10 XP', 'إجابة صحيحة! ‎+10 XP‎', 'Правильно! +10 XP')) : t('Let’s review', 'نراجعها معًا', 'Розберімося')}</h2>
    <p>${esc(q.why)}</p>${d.checked ? '' : `<div class="solution"><strong>${t('Correct answer', 'الإجابة الصحيحة', 'Правильна відповідь')}</strong> ${solution}</div>`}
    ${cite(q.source)}</section><div class="actions">${button('next', t('Continue', 'متابعة', 'Далі'), 'primary', 'play')}</div>`
}

export function diagram({ visual: v }) {
  const [a, b] = v.labels.map(esc)
  if (v.kind === 'xor')
    return `<figure><div class="xor" dir="ltr">${['01', '11', '00', '10'].map((k, i) => `<div>${k}<b>${i === 0 || i === 3 ? 1 : 0}</b></div>`).join('')}</div><figcaption>${a}</figcaption></figure>`
  if (v.kind === 'break' || v.kind === 'cone')
    return `<figure><svg class="chart" viewBox="0 0 200 90" aria-hidden="true">${
      v.kind === 'cone'
        ? '<path d="M8 45 192 4V86Z" class="range-a"/><path d="M8 45 192 22V68Z" class="range-b"/><path d="M8 45 192 36V54Z" class="range-c"/>'
        : '<path d="M8 4V82H196M10 74 70 41 106 36 126 66 183 60" fill="none"/><path d="M106 36 183 10" stroke-dasharray="5 4" fill="none"/>'
    }</svg><figcaption>${a} / ${b}</figcaption></figure>`
  return `<figure class="diagram">${v.icons.map((name, i) => `<div>${icon(name)}<span>${esc(v.labels[i] || '')}</span></div>`).join('')}</figure>`
}
