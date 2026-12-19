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

export const newLab = (index) => ({
  values: [[-1], [0], [0, 0], [120], [], [0, 0], [0, 0], [50], [0, 0, 0, 0, 0]][index].slice(),
  hint: false,
})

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
      const sum = a + b - 1.5
      return { solved: sum >= 0, sum, out: Number(sum >= 0) }
    }
    case 7: {
      const sum = (a * 8 + (100 - a) * 4) / 100
      return { solved: sum === 7, sum }
    }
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
          'Turn the output to 1. Both weights are 1, the bias is −1.5 and the threshold is zero.',
          'اجعل الناتج 1. الوزنان 1 والانحياز ‎−1.5‎ والعتبة صفر.',
          'Отримай вихід 1. Обидві ваги дорівнюють 1, зміщення −1,5 і поріг нуль.',
        ),
        switcher(0, `<bdi>x₁ = ${a}</bdi>`, a) + switcher(1, `<bdi>x₂ = ${b}</bdi>`, b),
        `<div class="formula" dir="ltr">${a} + ${b} − 1.5 = ${s.sum}</div>` +
          signal(t('Output', 'الناتج', 'Вихід') + ' ' + s.out, s.out),
        t(
          'The neuron fires when the weighted sum plus the bias reaches zero or higher.',
          'تعمل الخلية عندما يصبح المجموع الموزون مع الانحياز صفرًا أو أكثر.',
          'Нейрон спрацьовує, коли зважена сума зі зміщенням досягає нуля або більше.',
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
  const sim = simulate(m, lab.values)
  const [title, prompt, controls, output, hint] = challenge(m, lab.values, sim)
  return `<h2 id="lab-title">${title}</h2><p>${prompt}</p>
    <div class="controls">${controls}</div>
    <output aria-live="polite" class="readout ${sim.solved ? 'ok' : ''}">${output}${sim.solved ? `<strong>${icon('check')}${t('Target reached', 'تحقّق الهدف', 'Мети досягнуто')}</strong>` : ''}</output>
    <div class="actions"><button class="btn primary" data-do="solve" ${sim.solved ? '' : 'disabled'}>${m === 8 ? t('Activate', 'تشغيل', 'Активувати') : t('Start challenges', 'ابدأ التحديات', 'До завдань')}</button>
    ${button('hint', t('Hint', 'تلميح', 'Підказка'), 'text', 'help')}</div>${lab.hint ? `<p class="hint">${esc(hint)}</p>` : ''}`
}

export function interact(m, lab, target) {
  const { flip, select, sequence, range } = target.dataset
  const v = lab.values
  if (flip !== undefined) v[+flip] = 1 - v[+flip]
  if (select !== undefined) v[0] = +select
  if (sequence !== undefined)
    lab.values = v.includes(+sequence) ? v.filter((n) => n !== +sequence) : [...v, +sequence]
  if (range !== undefined) v[0] = Number(target.value)
  return simulate(m, lab.values).solved
}
