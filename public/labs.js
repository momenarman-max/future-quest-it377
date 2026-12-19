import { cite, labSources } from './sources.js'
import { tr as t, icon, button, esc } from './ui.js'

const world = () => [
  t(
    'A few courses use separate tools. Privacy varies.',
    'بعض المساقات تستخدم أدوات مختلفة. حماية البيانات متفاوتة.',
    'Окремі курси мають різні інструменти. Захист даних різниться.',
  ),
  t(
    'Most courses use AI. Providers can store extra data.',
    'معظم المساقات تستخدم الذكاء الاصطناعي. بإمكان المزوّدين حفظ بيانات إضافية.',
    'Більшість курсів використовує ШІ. Постачальники можуть зберігати зайві дані.',
  ),
  t(
    'A small pilot runs with strict data limits.',
    'تجربة محدودة مع قيود واضحة على جمع البيانات.',
    'Невеликий пілот із суворими обмеженнями даних.',
  ),
  t(
    'Tutors are widely available and keep only essential data.',
    'المساعدون متاحون للجميع ويحفظون البيانات الضرورية فقط.',
    'Помічники доступні багатьом і зберігають лише необхідні дані.',
  ),
]

export const caseLabs = { 3: 9, 5: 10, 6: 11 }
export const labId = (m, lab) => (lab.alternate ? caseLabs[m] : m)
const defaults = [
  [-1],
  [0],
  [0, 0],
  [120],
  [],
  [0, 0],
  [0, 0],
  [50],
  [0, 0, 0, 0, 0],
  [0, 0],
  [0, 0, 0, 0, 0],
  [0, -1],
]
const rounds = [
  [60, 10, 95, 40, 20],
  [32, 70, 55, 25, 45],
]
const routes = [0, 3, 1, 2]
export function newLab(m, alternate = false) {
  const lab = { hint: false, alternate: Boolean(alternate && caseLabs[m]) }
  return { ...lab, values: defaults[labId(m, lab)].slice() }
}

export function validLab(m, lab) {
  const v = lab.values,
    id = labId(m, lab)
  if (!Array.isArray(v) || !v.every(Number.isInteger) || !defaults[id]) return false
  if (id === 4) return new Set(v).size === v.length && v.every((x) => x >= 0 && x <= 2)
  if (id === 6 && v.length === 3)
    return v.slice(0, 2).every((n) => n === 0 || n === 1) && v[2] >= 0 && v[2] <= 2
  if (v.length !== defaults[id].length) return false
  const [a, b] = v
  if (id === 9) return a >= 0 && a <= 100 && a % 5 === 0 && (b === 0 || b === 1)
  if (id === 11) return a >= 0 && a <= routes.length && b >= -1 && b < 4
  if (v.length > 1) return v.every((n) => n === 0 || n === 1)
  return a >= (id === 0 ? -1 : 0) && a <= [2, 2, 0, 120, 0, 0, 0, 100][id]
}

export function simulate(index, v) {
  const [a, b] = v
  switch (index) {
    case 0:
      return { solved: a === 1, coverage: [a === 0 || a === 1, a === 1 || a === 2] }
    case 1:
      return { solved: a === 2, samples: [[4], [4, 4, 4], [4, 7, 12]][a] }
    case 2:
      return { solved: a === 1 && b === 1 }
    case 3:
      return { solved: a === 72, error: Math.abs(72 - a) }
    case 4:
      return { solved: v.join() === '1,2,0', error: v.some((n, i) => n !== [1, 2, 0][i]) }
    case 5:
      return { solved: a === 1 && b === 1, id: a + 2 * b }
    case 6: {
      const bias = [1.5, 1, 0.5][v[2] ?? 0]
      const sum = a + b - bias
      return { solved: sum > 0, bias, sum, out: Number(sum > 0) }
    }
    case 7: {
      const sum = (a * 8 + (100 - a) * 4) / 100
      return { solved: sum === 7, sum }
    }
    case 9: {
      const estimates = rounds[b]
      const sorted = estimates.slice().sort((x, y) => x - y)
      const median = sorted[2]
      return { solved: b === 1 && a === median, median, sorted, estimates, round: b, matched: a === median }
    }
    case 10: {
      const count = v.reduce((n, x) => n + x, 0)
      const solved = count === 2 && Boolean(v[2] && (a || b))
      return { solved, count, duplicate: Boolean(a && b), fixed: !!v[3], minor: !!v[4] }
    }
    case 11:
      return { solved: a === routes.length, step: a, failed: b !== -1 }
    case 8: {
      const spent = v.reduce((cost, value, i) => cost + value * [3, 2, 2, 1, 1][i], 0)
      const tests = [v[1] || v[0], v[2], v[4]]
      return { solved: spent <= 5 && tests.every(Boolean), spent, tests }
    }
  }
}

const switcher = (i, label, on) =>
  `<button class="switch" data-flip="${i}" aria-pressed="${!!on}">${label}<span aria-hidden="true"></span></button>`
const signal = (name, pass) =>
  `<span class="signal ${pass ? 'lit' : ''}">${icon(pass ? 'check' : 'close')}${name}</span>`
const choice = (choices, selected) =>
  `<div class="choices">${choices.map((c, i) => `<button data-select="${i}" aria-pressed="${selected === i}">${c}</button>`).join('')}</div>`
const slider = (min, max, step, val, label) =>
  `<label class="slider">${label}<input type="range" data-range min="${min}" max="${max}" step="${step}" value="${val}"></label>`
const meter = (percent, label) =>
  `<div class="meter"><b style="--amount:${percent / 100}"></b><span>${label}</span></div>`

function challenge(m, v, s) {
  const [a, b] = v
  switch (m) {
    case 9:
      return delphi(a, s)
    case 10:
      return chooseAxes(v, s)
    case 11:
      return routeTicket(s)
    case 0:
      return [
        t('A campus in 2040', 'جامعة عام 2040', 'Університет у 2040 році'),
        t(
          'Students need AI tutors, but the network may go down. Pick a plan that keeps lessons running in both futures.',
          'يحتاج الطلاب إلى مساعدين أذكياء، وقد تنقطع الشبكة. اختر خطة تضمن استمرار الدروس في الحالتين.',
          'Студентам потрібен ШІ, але мережа може зникнути. Вибери план, що підтримує навчання в обох випадках.',
        ),
        choice(
          [
            t('Cloud AI only', 'مساعد سحابي فقط', 'Лише хмарний ШІ'),
            t(
              'AI with an offline alternative',
              'مساعد ذكي مع بديل دون إنترنت',
              'ШІ з автономним запасним варіантом',
            ),
            t('Remove all AI tools', 'إلغاء كل أدوات الذكاء الاصطناعي', 'Відмовитися від усіх засобів ШІ'),
          ],
          a,
        ),
        a < 0
          ? t(
              'Test a plan to see which needs it meets.',
              'جرّب خطة لترى أيّ الاحتياجات تلبّيها.',
              'Випробуй план і перевір, які вимоги він виконує.',
            )
          : signal(
              t('Students need an AI tutor', 'الطلاب بحاجة إلى مساعد ذكي', 'Студентам потрібен ШІ-помічник'),
              s.coverage[0],
            ) + signal(t('The network goes offline', 'الشبكة تتوقّف', 'Мережа не працює'), s.coverage[1]),
        t(
          'Keep a fallback if the network fails.',
          'وفّر بديلًا إذا تعطّلت الشبكة.',
          'Підготуй запасний варіант на випадок збою мережі.',
        ),
      ]
    case 1:
      return [
        t('Scan the evidence', 'افحص الأدلّة', 'Перевір докази'),
        t(
          'Find evidence that digital jacket sales are rising over time.',
          'ابحث عن دليل أن مبيعات السترات الرقمية ترتفع مع الزمن.',
          'Знайди докази зростання продажів цифрових курток із часом.',
        ),
        choice(
          [
            t('One shop', 'متجر واحد', 'Один магазин'),
            t('Three shops today', 'ثلاثة متاجر اليوم', 'Три магазини сьогодні'),
            t('One shop over three years', 'متجر واحد خلال ثلاث سنوات', 'Один магазин за три роки'),
          ],
          a,
        ),
        `<div class="bars" dir="ltr">${s.samples.map((n, i) => `<div><b style="--size:${n * 4}px">${n}</b>${a === 2 ? 2024 + i : 'ABC'[i]}</div>`).join('')}</div>` +
          [
            t('One sales record is a signal.', 'سجل بيع واحد هو إشارة.', 'Один запис про продаж є сигналом.'),
            t(
              'This is a repeated pattern at one time.',
              'هذا نمط يتكرر في نفس الفترة.',
              'Це повторення в один момент часу.',
            ),
            t(
              'Comparable annual totals show a rising trend.',
              'المجاميع السنوية القابلة للمقارنة تُظهر اتجاهًا صاعدًا.',
              'Порівнянні річні підсумки показують висхідний тренд.',
            ),
          ][a],
        t(
          'A trend needs a direction and a time axis.',
          'الاتجاه يحتاج مسارًا ومحورًا زمنيًا.',
          'Для тренду потрібні напрямок і вісь часу.',
        ),
      ]
    case 2:
      return [
        t('Wire the smart shoe', 'وصّل الحذاء الذكي', 'Налаштуй розумне взуття'),
        t(
          'Guide a walker at a turn using touch alone. Switch the input and output.',
          'وجّه شخصًا عند المنعطف باللمس وحده. بدّل المدخل والمخرج.',
          'Направ пішохода на повороті лише дотиком. Зміни вхід і вихід.',
        ),
        switcher(
          0,
          icon(a ? 'compass' : 'clock') +
            (a ? t('Location', 'الموقع', 'Геолокація') : t('Clock', 'الساعة', 'Годинник')),
          a,
        ) +
          switcher(
            1,
            icon(b ? 'shoe' : 'phone') +
              (b
                ? t('Vibration', 'اهتزاز', 'Вібрація')
                : t('Screen alert', 'إشعار الشاشة', 'Екранне сповіщення')),
            b,
          ),
        signal(t('Detects the turn', 'يكتشف المنعطف', 'Розпізнає поворот'), a) +
          signal(t('Haptic feedback', 'استجابة لمسية', 'Тактильний відгук'), b),
        t(
          'Sense position, then give a physical cue.',
          'حدّد الموقع ثم أرسل إشارة محسوسة.',
          'Визнач позицію, потім дай фізичну підказку.',
        ),
      ]
    case 3:
      return [
        t('Repair the forecast', 'عدّل التوقّع', 'Скоригуй прогноз'),
        t(
          'We expected 120 meals. A closure cuts demand by 40%. Set the new forecast.',
          'توقّعنا 120 وجبة. الإغلاق خفّض الطلب 40%. اضبط التوقّع الجديد.',
          'Очікували 120 порцій. Закриття знизило попит на 40%. Встанови новий прогноз.',
        ),
        slider(0, 120, 6, a, t('Meals', 'الوجبات', 'Порції')),
        meter(a / 1.2, `<bdi>${a} / 120</bdi>`) +
          (s.solved
            ? t(
                'The old trend missed a structural break.',
                'الاتجاه السابق لم يأخذ التغيّر الهيكلي بالحسبان.',
                'Стара тенденція не врахувала структурного зламу.',
              )
            : (a > 72
                ? t('Over by ', 'زيادة قدرها ', 'Забагато на ')
                : t('Short by ', 'نقص قدره ', 'Бракує ')) + s.error),
        t(
          'Keep 60% of the original demand.',
          'احتفظ بـ60% من الطلب الأصلي.',
          'Залиш 60% початкового попиту.',
        ),
      ]
    case 4: {
      const steps = [
        t('Start a pilot today', 'أطلق تجربة اليوم', 'Запусти пілот сьогодні'),
        t('Set the 2040 goal', 'حدّد هدف 2040', 'Визнач мету на 2040'),
        t('Set a 2035 milestone', 'حدّد محطة 2035', 'Заплануй етап на 2035'),
      ]
      return [
        t('Plan backwards', 'خطّط من المستقبل', 'Плануй у зворотному напрямку'),
        t(
          'Tap the steps in backcasting order. Tap again to undo.',
          'اضغط الخطوات بترتيب التخطيط العكسي. اضغط مجددًا للتراجع.',
          'Натискай кроки у зворотному плануванні. Натисни знову, щоб скасувати.',
        ),
        steps
          .map(
            (step, i) =>
              `<button data-sequence="${i}" aria-pressed="${v.includes(i)}"><b>${v.includes(i) ? v.indexOf(i) + 1 : '–'}</b> ${step}</button>`,
          )
          .join(''),
        s.error
          ? t('Check where the plan begins.', 'راجع نقطة بداية الخطة.', 'Перевір, де починається план.')
          : v.length + ' / 3',
        t(
          'Begin with the desired future, then work toward today.',
          'ابدأ بالمستقبل المرغوب وارجع حتى اليوم.',
          'Почни з бажаного майбутнього й рухайся до сьогодні.',
        ),
      ]
    }
    case 5:
      return [
        t('Build a campus world', 'ابنِ سيناريو الجامعة', 'Створи сценарій університету'),
        t(
          'Reach most students while limiting the data collected. Explore all four worlds.',
          'أوصل الخدمة لأغلب الطلاب وقلّل جمع البيانات. جرّب العوالم الأربعة.',
          'Охопи більшість студентів, обмеживши збір даних. Досліди чотири світи.',
        ),
        switcher(0, t('Wide AI use', 'انتشار الذكاء الاصطناعي', 'Широке використання ШІ'), a) +
          switcher(1, t('Strict privacy rules', 'قواعد خصوصية صارمة', 'Сувора приватність'), b),
        `<div class="matrix" dir="ltr" aria-hidden="true">${[2, 3, 0, 1].map((n) => `<i class="${s.id === n ? 'on' : ''}"></i>`).join('')}</div>${world()[s.id]}`,
        t('Change one axis at a time.', 'غيّر محورًا واحدًا كل مرة.', 'Змінюй по одній осі.'),
      ]
    case 6:
      return [
        t('Fire the neuron', 'فعّل الخلية العصبية', 'Активуй нейрон'),
        t(
          'Make the neuron fire. Both weights are 1. Change the bias to test what happens exactly at zero.',
          'فعّل الخلية. الوزنان 1. غيّر الانحياز واختبر شو بصير لما المجموع يساوي صفر بالضبط.',
          'Отримай вихід 1. Обидві ваги дорівнюють 1. Зміни зміщення й перевір, що буде за нульової суми.',
        ),
        switcher(0, `<bdi>x₁ = ${a}</bdi>`, a) +
          switcher(1, `<bdi>x₂ = ${b}</bdi>`, b) +
          `<div class="bias-options" role="group" aria-label="${t('Bias', 'الانحياز', 'Зміщення')}"><b>${t('Bias', 'الانحياز', 'Зміщення')}</b>${[1.5, 1, 0.5].map((bias, i) => `<button dir="ltr" data-bias="${i}" aria-pressed="${s.bias === bias}">−${bias}</button>`).join('')}</div>`,
        `<div class="formula" dir="ltr">${a} + ${b} − ${s.bias} = ${s.sum}</div>` +
          signal(t('Output', 'الناتج', 'Вихід') + ' ' + s.out, s.out) +
          (s.sum === 0
            ? t(
                'At equality the output stays 0. The sum must exceed zero.',
                'عند المساواة الناتج بظلّ 0. لازم المجموع يتجاوز الصفر.',
                'За рівності вихід 0. Сума має перевищувати нуль.',
              )
            : ''),
        t(
          'As on slide 11, the weighted sum plus the bias must be greater than zero.',
          'حسب الشريحة 11، لازم المجموع الموزون مع الانحياز يتجاوز الصفر.',
          'Як на слайді 11, зважена сума зі зміщенням має перевищувати нуль.',
        ),
      ]
    case 7:
      return [
        t('Balance attention', 'وازِن الانتباه', 'Збалансуй увагу'),
        t(
          'Combine values 8 and 4 to get 7. Move the first weight. The two weights must add up to 1.',
          'ادمج القيمتين 8 و4 لتحصل على 7. حرّك الوزن الأول. مجموع الوزنين يساوي 1.',
          'Поєднай значення 8 і 4, щоб отримати 7. Рухай першу вагу. Сума ваг дорівнює 1.',
        ),
        slider(0, 100, 5, a, t('Weight of the first value', 'وزن القيمة الأولى', 'Вага першого значення')),
        meter(a, `<bdi>${a}% / ${100 - a}%</bdi>`) +
          `<div class="formula" dir="ltr">${a / 100} × 8 + ${(100 - a) / 100} × 4 = ${s.sum}</div>`,
        t(
          'Give the larger value three times the weight of the smaller one.',
          'أعطِ القيمة الأكبر ثلاثة أضعاف وزن الصغرى.',
          'Надай більшому значенню втричі більшу вагу.',
        ),
      ]
    case 8: {
      const items = [
        t('Full local server', 'خادم محلي كامل', 'Локальний сервер'),
        t('Offline lessons', 'دروس بلا إنترنت', 'Автономні заняття'),
        t('Source verification', 'التحقّق من المصادر', 'Перевірка джерел'),
        t('Extra bandwidth', 'سرعة إنترنت إضافية', 'Швидший інтернет'),
        t('Minimal data storage', 'تخزين الحد الأدنى من البيانات', 'Мінімізація даних'),
      ]
      const needs = [
        t('Works offline', 'يعمل دون إنترنت', 'Працює без мережі'),
        t('Checks AI claims', 'يفحص ادعاءات الذكاء الاصطناعي', 'Перевіряє твердження ШІ'),
        t('Protects privacy', 'يحمي الخصوصية', 'Захищає приватність'),
      ]
      return [
        t('Power the beacon', 'شغّل المنارة', 'Увімкни маяк'),
        t(
          'Spend up to 5 credits on a campus plan that passes all three tests.',
          'أنفق حتى 5 أرصدة على خطة تنجح في الاختبارات الثلاثة.',
          'Витрать до 5 кредитів на план, що проходить три перевірки.',
        ),
        items.map((label, i) => switcher(i, `${label} <bdi>(${[3, 2, 2, 1, 1][i]})</bdi>`, v[i])).join(''),
        signal(`<bdi>${s.spent} / 5</bdi>`, s.spent <= 5) +
          needs.map((n, i) => signal(n, s.tests[i])).join(''),
        t(
          'A local server and offline lessons both work without a network. Which costs less?',
          'الخادم المحلي والدروس المخزنة يعملان دون شبكة. أيّهما أوفر؟',
          'Обидва автономні варіанти працюють без мережі. Який дешевший?',
        ),
      ]
    }
  }
}

export function labHtml(m, lab) {
  const id = labId(m, lab)
  const sim = simulate(id, lab.values)
  const [title, prompt, controls, output, hint] = challenge(id, lab.values, sim)
  const swap = lab.alternate
    ? t('Original lab', 'المختبر الأصلي', 'Основний дослід')
    : {
        3: t('Delphi lab', 'مختبر دلفي', 'Метод Дельфі'),
        5: t('Choose axes', 'اختيار المحاور', 'Вибір осей'),
        6: t('City desk', 'مكتب البلاغات', 'Міські заявки'),
      }[m]
  return `<h2 id="lab-title" tabindex="-1">${title}</h2><p>${prompt}</p>
    <div class="controls">${controls}</div>
    <output aria-live="polite" class="readout ${sim.solved ? 'ok' : ''}">${output}${sim.solved ? `<strong>${icon('check')}${t('Target reached', 'تحقّق الهدف', 'Мети досягнуто')}</strong>` : ''}</output>
    <div class="actions"><button class="btn primary" data-do="solve" ${sim.solved ? '' : 'disabled'}>${m === 8 ? t('Activate', 'تشغيل', 'Активувати') : t('Start challenges', 'ابدأ التحديات', 'До завдань')}</button>
    ${button('hint', t('Hint', 'تلميح', 'Підказка'), 'text', 'help')}</div>${lab.hint ? `<p class="hint">${esc(hint)}</p>` : ''}
    <div class="lab-foot">${cite(labSources[id])}${caseLabs[m] ? button('changeLab', swap, 'small', 'sliders') : ''}</div>`
}

export function interact(m, lab, target) {
  const { flip, select, sequence, range } = target.dataset
  const v = lab.values
  if (target.dataset.bias !== undefined) v[2] = +target.dataset.bias
  if (flip !== undefined) v[+flip] = 1 - v[+flip]
  if (select !== undefined) v[0] = +select
  if (sequence !== undefined)
    lab.values = v.includes(+sequence) ? v.filter((n) => n !== +sequence) : [...v, +sequence]
  if (range !== undefined) v[0] = Number(target.value)
  const id = labId(m, lab)
  if (id === 9 && target.dataset.publish !== undefined && v[1] === 0 && simulate(id, v).matched) v[1] = 1
  if (id === 11 && target.dataset.route !== undefined && v[0] < routes.length) {
    const action = Number(target.dataset.route)
    if (action === routes[v[0]]) {
      v[0]++
      v[1] = -1
    } else v[1] = action
  }
  if (id === 11 && target.dataset.reset !== undefined) lab.values = [0, -1]
  return simulate(id, lab.values).solved
}

function delphi(value, s) {
  const estimates = s.estimates
    .map((n, i) => `<span class="bar-vote" style="--vote:${n}px"><b>${n}%</b><i></i></span>`)
    .join('')
  const feedback = s.matched
    ? `<bdi dir="ltr">${s.sorted.map((x) => x + '%').join(' · ')}</bdi>` +
      (s.round === 0
        ? `<button class="btn small" data-publish>${t('Share the median and request revisions', 'شارك الوسيط واطلب مراجعة التقديرات', 'Повідомити медіану й попросити нові оцінки')}</button>`
        : t(
            'The median moved from 40% to 45%. Estimates are closer, but the whole panel could still share a bias.',
            'انتقل الوسيط من 40% إلى 45%. التقديرات تقاربت، لكن ممكن يظلّ في تحيّز مشترك بين الخبراء.',
            'Медіана зросла з 40% до 45%. Оцінки зблизились, але спільне упередження досі можливе.',
          ))
    : t(
        'How many estimates are below your mark? Aim for two below and two above.',
        'كم تقدير تحت اختيارك؟ خلّي تقديرين تحته وتقديرين فوقه.',
        'Скільки оцінок нижчі від твого числа? Потрібно дві нижчі й дві вищі.',
      )
  return [
    t('Run a Delphi panel', 'أدِر جولتين من دلفي', 'Проведи раунди Дельфі'),
    t(
      'Five experts privately estimate AI adoption by 2035. Set the median for each round.',
      'خمسة خبراء قدّروا بشكل مستقل نسبة تبنّي الذكاء الاصطناعي بحلول 2035. اضبط الوسيط بكل جولة.',
      'П’ятеро експертів анонімно оцінюють поширення ШІ до 2035 року. Встанови медіану для кожного раунду.',
    ),
    `<b>${t('Anonymous round', 'جولة مجهولة الهوية', 'Анонімний раунд')} <bdi>${s.round + 1} / 2</bdi></b><div class="panel-votes" dir="ltr">${estimates}</div>` +
      slider(0, 100, 5, value, t('Median (%)', 'الوسيط (%)', 'Медіана (%)')),
    meter(value, `<bdi>${value}%</bdi>`) + feedback,
    t(
      'Sort the five numbers. The third number is the median. Only the group statistic goes back to the experts.',
      'رتّب الأرقام الخمسة. الرقم الثالث هو الوسيط. الخبراء بستلموا إحصائية المجموعة فقط.',
      'Розташуй п’ять чисел за зростанням. Третє число є медіаною. Експертам передають лише групову статистику.',
    ),
  ]
}

function chooseAxes(v, s) {
  const options = [
    t(
      'Share of AI users · high impact, uncertain',
      'نسبة مستخدمي الذكاء الاصطناعي · أثر كبير، غير مؤكّدة',
      'Частка користувачів ШІ · великий вплив, непевна',
    ),
    t(
      'Share of non-users · high impact, uncertain',
      'نسبة غير المستخدمين · أثر كبير، غير مؤكّدة',
      'Частка тих, хто не користується ШІ · великий вплив, непевна',
    ),
    t(
      'Privacy rules · high impact, uncertain',
      'قواعد الخصوصية · أثر كبير، غير مؤكّدة',
      'Правила приватності · великий вплив, непевні',
    ),
    t(
      'Signed lease · high impact, fixed',
      'عقد إيجار موقّع · أثر كبير، محسوم',
      'Укладена оренда · великий вплив, фіксована',
    ),
    t(
      'Logo colour · low impact, uncertain',
      'لون الشعار · أثر محدود، غير مؤكّد',
      'Колір логотипа · малий вплив, непевний',
    ),
  ]
  const result = s.solved
    ? `<div class="axis-worlds">${(v[0] ? [2, 3, 0, 1] : [3, 2, 1, 0]).map((i) => `<span>${world()[i]}</span>`).join('')}</div>`
    : s.duplicate
      ? t(
          'Users and non-users add up to 100%. They cannot vary independently.',
          'مجموع المستخدمين وغير المستخدمين 100%. ما بقدروا يتغيّروا باستقلال.',
          'Разом користувачі та решта становлять 100%. Ці частки взаємозалежні.',
        )
      : s.fixed
        ? t(
            'The lease is already signed. Keep it in all four worlds.',
            'العقد موقّع. احتفظ فيه بكل العوالم الأربعة.',
            'Договір підписано. Врахуй його в усіх світах.',
          )
        : s.minor
          ? t(
              'Set aside the low-impact factor.',
              'استبعد العامل قليل الأثر.',
              'Відклади маловпливовий чинник.',
            )
          : t(
              'Select two factors that can vary independently.',
              'اختَر عاملين ممكن يتغيّروا بشكل مستقل.',
              'Вибери два незалежні чинники.',
            )
  return [
    t('Design the 2×2 matrix', 'صمّم مصفوفة 2×2', 'Створи матрицю 2×2'),
    t(
      'Which two critical uncertainties create four different futures for campus tutoring?',
      'أي عاملين حاسمين وغير مؤكّدين بصنعوا أربع مستقبلات مختلفة للتدريس بالجامعة؟',
      'Які дві критичні невизначеності дають чотири варіанти навчання?',
    ),
    options.map((item, i) => switcher(i, item, v[i])).join(''),
    `<b>${t('Axes selected', 'المحاور المختارة', 'Обрані осі')} <bdi>${s.count} / 2</bdi></b>` + result,
    t(
      'Pair adoption or its opposite with a factor that can change separately.',
      'اربط التبنّي أو عكسه بعامل ممكن يتغيّر لحاله.',
      'Поєднай поширення або його протилежність з окремим чинником.',
    ),
  ]
}

function routeTicket(s) {
  const reports = [
    t(
      '“The streetlight is out.” No address was supplied.',
      '«ضوّ الشارع مطفّي». ما وصل عنوان.',
      '«Ліхтар не працює». Адресу не вказано.',
    ),
    t(
      'New report of an open manhole. The address is verified and the urgency flag is on.',
      'بلاغ جديد عن فتحة صرف مكشوفة. العنوان مؤكّد والبلاغ معلّم كعاجل.',
      'Нове звернення про відкритий люк. Адресу перевірено, позначено як термінове.',
    ),
    t(
      'A waste collection report. The address failed both lookup attempts in Al-Khalil.',
      'بلاغ نفايات. فشل التحقّق من العنوان بالصيغتين داخل الخليل.',
      'Звернення про сміття. Обидві спроби перевірки адреси в Аль-Халілі не вдалися.',
    ),
    t(
      'The streetlight caller sent an address. It is verified. The request is routine.',
      'صاحب بلاغ الإنارة بعت العنوان وتحقّقنا منه. الطلب عادي.',
      'Автор звернення про ліхтар надіслав адресу. Її перевірено. Заявка звичайна.',
    ),
  ]
  const responses = [
    t('Ask for an address', 'اطلب العنوان', 'Запитати адресу'),
    t(
      'Explain failed verification, no ticket',
      'وضّح فشل التحقّق دون تسجيل',
      'Пояснити відмову без реєстрації',
    ),
    t('Issue and confirm a ticket', 'سجّل التذكرة وأكّدها', 'Створити й підтвердити заявку'),
    t(
      'Issue, confirm and alert the operator',
      'سجّل وأكّد ونبّه المشغّل',
      'Зареєструвати, підтвердити й сповістити оператора',
    ),
  ]
  const explanation = [
    t(
      'A missing field calls for a follow-up before verification.',
      'الحقل الناقص لازم نطلبه قبل التحقّق.',
      'Уточни відсутні дані перед перевіркою.',
    ),
    t(
      'An urgent verified request needs both a ticket and an operator alert.',
      'البلاغ العاجل المؤكّد بحاجة لتذكرة وتنبيه للمشغّل.',
      'Перевірена термінова заявка потребує реєстрації та сповіщення.',
    ),
    t(
      'Both checks failed. Tell the resident why no ticket was created.',
      'فشلت المحاولتان. وضّح للمواطن ليش ما تسجّلت تذكرة.',
      'Обидві перевірки не вдалися. Поясни мешканцю відсутність реєстрації.',
    ),
    t(
      'A verified routine request gets a ticket without an urgent alert.',
      'الطلب العادي المؤكّد بحصل على تذكرة بدون تنبيه عاجل.',
      'Перевірену звичайну заявку реєструють без термінового сповіщення.',
    ),
  ]
  const step = s.step
  return [
    t('Work the city desk', 'استلم مكتب البلاغات', 'Опрацюй міські заявки'),
    t(
      'Route four simulated messages using the n8n assignment rules. All actions stay in the game.',
      'وجّه أربع رسائل افتراضية حسب تمرين n8n. كل الإجراءات داخل اللعبة.',
      'Скеруй чотири умовні повідомлення за правилами завдання n8n. Усі дії залишаються в грі.',
    ),
    s.solved
      ? `<button data-reset>${t('Try again', 'جرّب مجدّدًا', 'Спробувати знову')}</button>`
      : `<div class="dispatch-note" tabindex="-1" role="status">${icon('phone')}<b>${reports[step]}</b></div><div class="choices">${responses.map((text, i) => `<button data-route="${i}">${text}</button>`).join('')}</div>`,
    meter(step * 25, `<bdi>${step} / 4</bdi>`) +
      (s.failed
        ? explanation[step]
        : step
          ? explanation[step - 1]
          : t('Check address status first.', 'راجع حالة العنوان أوّلًا.', 'Спочатку перевір стан адреси.')),
    t(
      'Only verified addresses get a ticket. Alert the operator when urgency is true.',
      'فقط العناوين المؤكّدة بتحصل على تذكرة. نبّه المشغّل للحالات العاجلة.',
      'Заявку реєструють лише після перевірки адреси. Про термінові випадки повідомляють оператора.',
    ),
  ]
}
