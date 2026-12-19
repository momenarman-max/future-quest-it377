import { tr as t } from './ui.js'

// The network is a schematic. The inset follows the three labelled wires on slide 11.
function network() {
  const columns = [
    [23, 53, 83],
    [12, 39, 66, 93],
    [12, 39, 66, 93],
    [12, 39, 66, 93],
    [38, 68],
  ]
  const x = (i) => 10 + 25 * i
  const wires = columns
    .slice(1)
    .map((rows, i) =>
      rows.map((y) => columns[i].map((prev) => `M${x(i)} ${prev}L${x(i + 1)} ${y}`).join('')).join(''),
    )
    .join('')
  const nodes = columns
    .map((rows, i) => rows.map((y) => `<circle cx="${x(i)}" cy="${y}" r="4.4"/>`).join(''))
    .join('')
  return `<path d="${wires}" stroke="currentColor" opacity=".45" fill="none"/>
    <g stroke="currentColor" stroke-width="1.8" fill="var(--paper)">${nodes}</g>
    <path d="M44 30L131 5M44 48L131 100" stroke="var(--good)" stroke-dasharray="3 2" fill="none" stroke-width="1.6"/>
    <rect x="26" y="30" width="18" height="18" rx="3" stroke="var(--good)" stroke-width="3" fill="none"/>
    <circle cx="35" cy="39" r="4" fill="var(--mint)" stroke="currentColor"/>
    <rect x="131" y="4" width="218" height="97" rx="9" stroke="var(--good)" stroke-width="2.5" fill="var(--paper)"/>`
}

export function neuronDiagram({ zoom = false, values, bias, out } = {}) {
  const inputs = values ? [1, values[0], values[1]] : ['1', 'x₁', 'x₂']
  const weights = values ? ['−' + bias, 1, 1] : ['w₀', 'w₁', 'w₂']
  const alt = zoom
    ? t(
        'Green frame within the first hidden layer, enlarged to show weighted inputs and a step.',
        'إطار أخضر في الطبقة المخفية الأولى وتكبير يعرض مدخلات موزونة ودالة خطوة.',
        'Зелена рамка в першому прихованому шарі та збільшення зі зваженими входами й кроком.',
      )
    : t(
        'Three input lines feed a sum followed by a step.',
        'ثلاثة خطوط تدخل إلى جامع ثم دالة خطوة.',
        'Три входи ведуть до суми і ступінчастої функції.',
      )
  return `<svg class="neuron-figure${zoom ? ' network' : ''}" dir="ltr" viewBox="${zoom ? '0 0 354 105' : '132 2 218 101'}" ${values ? 'aria-hidden="true"' : `role="img" aria-label="${alt}"`}>
    ${zoom ? network() : ''}
    ${inputs
      .map((v, i) => {
        const y = 22 + 30 * i
        return `<path d="M164 ${y}H205L244 52" fill="none" stroke="currentColor" stroke-width="2" ${v === 0 ? 'stroke-dasharray="3 3"' : ''}/>
      <circle cx="153" cy="${y}" r="12" fill="${v === 1 ? 'var(--sun)' : 'var(--paper)'}" stroke="currentColor" stroke-width="1.8"/>
      <rect x="174" y="${y - 10}" width="38" height="20" rx="5" fill="var(--ice)" stroke="currentColor" stroke-width="1.5"/>
      <text x="153" y="${y + 5}">${v}</text><text x="193" y="${y + 5}">${weights[i]}</text>`
      })
      .join('')}
    <path d="M244 52H315M309 47L315 52L309 57" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="244" cy="52" r="15" fill="var(--sun)" stroke="currentColor" stroke-width="2"/>
    <text x="244" y="58" font-size="18">Σ</text>
    <circle cx="285" cy="52" r="15" fill="var(--paper)" stroke="currentColor" stroke-width="2"/>
    <path d="M275 58H285V46H295" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <circle cx="330" cy="52" r="13" fill="${out ? 'var(--mint)' : 'var(--paper)'}" stroke="currentColor" stroke-width="2"/>
    <text x="330" y="57">${out ?? 'y'}</text></svg>`
}
