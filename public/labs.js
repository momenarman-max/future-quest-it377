import { neuronDiagram } from './neuron.js'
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
// Test all four combinations. The first trial lands exactly on the threshold.
const trials = [
  [1, 1],
  [1, 0],
  [0, 0],
  [0, 1],
]
const trialSum = ([x, y]) => 2 * x - y
const neuronFires = (inputs) => Number(trialSum(inputs) > 1)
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
  if (id === 11)
    return (
      a >= 0 &&
      a <= trials.length &&
      (b === -1 || (a < trials.length && (b === 0 || b === 1) && b !== neuronFires(trials[a])))
    )
  if (id === 7) return a >= 0 && a <= 100 && a % 5 === 0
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
      // Percent scores for two equal-length sequences, with one continuation each.
      const left = a / 5
      const right = ((100 - a) * 4) / 5
      const leading = (x, y) => (x === y ? '=' : x > y ? 'A' : 'B')
      return { solved: a === 75, left, right, greedy: leading(a, 100 - a), beam: leading(left, right) }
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
      return { solved: a === trials.length, step: a, failed: b !== -1 }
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
      return testNeuron(s)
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
        neuronDiagram({ values: v, bias: s.bias, out: s.out }) +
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
          'The slide requires a sum above the threshold. This exercise uses a threshold of zero.',
          'تشترط الشريحة تجاوز العتبة. في هذا التمرين اخترنا عتبة تساوي صفرًا.',
          'На слайді сума має перевищувати поріг. У цій вправі поріг дорівнює нулю.',
        ),
      ]
    case 7: {
      const winner = (code) => (code === '=' ? t('Tie', 'تعادل', 'Нічия') : code)
      return [
        t('Greedy or beam search?', 'بحث جشع أم بحث بالحزمة؟', 'Жадібний чи променевий пошук?'),
        t(
          'Make A three times as likely as B for the first token. Greedy takes the leader. Beam search keeps both. Which path leads after two tokens?',
          'اجعل احتمال A ثلاثة أضعاف احتمال B في الخطوة الأولى. يختار البحث الجشع المتصدّر ويحتفظ بحث الحزمة بالمسارين. أيهما يتقدّم بعد وحدتين؟',
          'Зроби A утричі ймовірнішим за B на першому кроці. Жадібний пошук бере лідера, променевий зберігає обидва шляхи. Хто лідирує після двох токенів?',
        ),
        slider(
          0,
          100,
          5,
          a,
          t('First token · Chance of A', 'الوحدة الأولى · احتمال A', 'Перший токен · Імовірність A'),
        ),
        `<span>${t('Greedy', 'الجشع', 'Жадібний')} · <b>${winner(s.greedy)}</b> <bdi dir="ltr">(A ${a}% / B ${100 - a}%)</bdi></span>` +
          `<span>${t('Multiply by each best next-token chance.', 'اضرب في احتمال أفضل وحدة تالية لكل مسار.', 'Помнож на шанс найкращого наступного токена.')}</span>` +
          meter(s.left, `<bdi dir="ltr">A · ${a}% × 20% = ${s.left}%</bdi>`) +
          meter(s.right, `<bdi dir="ltr">B · ${100 - a}% × 80% = ${s.right}%</bdi>`) +
          `<span>${t('Beam search', 'بحث الحزمة', 'Променевий')} · <b>${winner(s.beam)}</b></span>`,
        t(
          'Divide 100% into four equal shares. Give three to A and one to B.',
          'قسّم 100% إلى أربعة أجزاء متساوية. أعطِ A ثلاثة أجزاء وB جزءًا واحدًا.',
          'Поділи 100% на чотири рівні частини. Дай три для A й одну для B.',
        ),
      ]
    }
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
        6: t('Test four pairs', 'اختبر أربعة أزواج', 'Чотири пари'),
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
  if (id === 11 && target.dataset.predict !== undefined && v[0] < trials.length) {
    const prediction = Number(target.dataset.predict)
    if (prediction === neuronFires(trials[v[0]])) {
      v[0]++
      v[1] = -1
    } else v[1] = prediction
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

function testNeuron(s) {
  const { step, solved, failed } = s
  const prediction = t('Output', 'الناتج', 'Вихід')
  const [x, y] = trials[step] || []
  const last = failed ? step : step - 1
  const equation = ([a, b]) => `<bdi dir="ltr">2 × ${a} − ${b} = ${trialSum([a, b])}</bdi>`
  const feedback = () => {
    if (last < 0) return t('Try the first pair.', 'جرّب الزوج الأول.', 'Спробуй першу пару.')
    const inputs = trials[last]
    const note =
      trialSum(inputs) === 1
        ? t('Equality gives 0.', 'المساواة تعطي 0.', 'За рівності маємо 0.')
        : neuronFires(inputs)
          ? t('Above 1 gives 1.', 'تجاوز العتبة يعطي 1.', 'Понад 1 дає 1.')
          : t('Below 1 gives 0.', 'أقل من العتبة يعطي 0.', 'Менше 1 дає 0.')
    return `<span>${failed ? t('Try again', 'أعد المحاولة', 'Спробуй ще раз') : t('Correct', 'صحيح', 'Правильно')} · ${equation(inputs)} · ${note}</span>`
  }
  return [
    t('Test four input pairs', 'اختبر أربعة أزواج من المدخلات', 'Перевір чотири пари входів'),
    t(
      'Predict each output. The weights are 2 and −1, with no bias. Only a sum above 1 turns the neuron on.',
      'توقّع كل ناتج. الوزنان 2 و‎−1‎ دون انحياز. تنشط الخلية فقط عندما يتجاوز المجموع 1.',
      'Передбач виходи. Ваги 2 і −1, без зміщення. Нейрон активується, лише коли сума перевищує 1.',
    ),
    solved
      ? `<button data-reset>${t('Try again', 'جرّب مجدّدًا', 'Спробувати знову')}</button>`
      : `<div class="neuron-trial" tabindex="-1">${icon('brain')}<b dir="ltr">x₁ = ${x}, x₂ = ${y}<br>2 × ${x} − ${y} &gt; 1 ?</b></div><div class="choices">${[0, 1].map((i) => `<button data-predict="${i}">${prediction} ${i}</button>`).join('')}</div>`,
    meter(step * 25, `<bdi>${step} / 4</bdi>`) +
      feedback() +
      (solved
        ? trials.map((pair) => `<span>${equation(pair)} → ${prediction} ${neuronFires(pair)}</span>`).join('')
        : ''),
    t(
      'Double the first input and subtract the second. A sum of exactly 1 still gives 0.',
      'ضاعف المدخل الأول واطرح الثاني. إذا كان المجموع 1 بالضبط فالناتج 0.',
      'Подвой перший вхід і відніми другий. Якщо сума дорівнює 1, вихід усе ще 0.',
    ),
  ]
}
