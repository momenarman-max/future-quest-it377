import { $, tr as t, langs, button, tool, icon, bot, island, esc, sound, effects, burst } from './ui.js'
import {
  course,
  keysFor,
  isPreviousRoute,
  islands,
  duelScore,
  current,
  islandOf,
  questionOf,
  begin,
  restore,
  points,
  stats,
  draftFor,
  check,
  pair,
  advance,
  nextIsland,
  pending,
  review,
} from './engine.js'
import { cite } from './sources.js'
import { neuronDiagram } from './neuron.js'
import { newLab, interact, labHtml, simulate, labId, caseLabs } from './labs.js'
import { controlsHtml, actionsHtml, answer, diagram } from './quiz.js'

const app = $('#app'),
  popup = $('#popup')
const saveKey = 'fq-it377-v1'
let safe = true
function stored(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    safe = false
  }
}
const state = restore(stored(saveKey))
let page = 'home',
  lang = stored('future-quest-language'),
  missions,
  lib = 0,
  query = ''
let run = state.runs[state.last],
  confirmMode,
  bonus = newLab(8)
effects.enabled = stored('fq-audio') !== 'off'
function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state))
    localStorage.setItem('future-quest-language', lang)
    localStorage.setItem('fq-audio', effects.enabled ? 'on' : 'off')
  } catch {
    safe = false
  }
  if (!safe) {
    $('#storage').hidden = false
    $('#storage').textContent = t(
      'Storage unavailable. Keep this tab open to keep your progress.',
      'الحفظ غير متاح. اترك الصفحة مفتوحة للحفاظ على تقدّمك.',
      'Немає доступу до сховища. Залиш вкладку відкритою, щоб зберегти прогрес.',
    )
  }
}
function setLang(next) {
  lang = Object.hasOwn(langs, next) ? next : 'en'
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.title = 'Future Quest IT377 | ' + t('Modern Trends', 'توجهات حديثة', 'Сучасні тенденції')
  missions = course(lang)
}
const count = () => state.stars.filter((x) => x > 0).length
const duelName = () => t('Team Duel', 'تحدّي الفريقين', 'Дуель команд')
const teamName = (n) => t('Team ', 'الفريق ', 'Команда ') + t('AB', 'أب', 'АБ')[n]
const modeName = (mode) =>
  mode === 'duel'
    ? duelName()
    : mode === 'class'
      ? t('Class quest', 'مسار الصف', 'Маршрут курсу')
      : mode === 'cases'
        ? t('Case Quest', 'تحدّيات تطبيقية', 'Практичні кейси')
        : mode === 'lectures'
          ? t('Lectures 1–5', 'المحاضرات 1–5', 'Лекції 1–5')
          : mode === 'chapter6'
            ? t('Chapter 6', 'الفصل السادس', 'Розділ 6')
            : mode === 'full'
              ? t('Full practice', 'التدريب الكامل', 'Повна практика')
              : missions[mode].short
const here = () => (page === 'bonus' ? 8 : islandOf(current(run)))
const mapName = () => t('World Map', 'خريطة العالم', 'Карта світу')
const guideName = () => t('Field Guide', 'دليل المساق', 'Довідник')
const helpName = () => t('How to play', 'طريقة اللعب', 'Як грати')
const resume = () => t('Continue Quest', 'تابع الرحلة', 'Продовжити')
const resultsLabel = () => t('Results', 'النتائج', 'Результати')
const gems = () =>
  `<span class="stat" aria-label="${t('Crystals', 'بلورات', 'Кристали')}">${icon('gem')}<bdi>${count()} / 8</bdi></span>`
const stars = (n) =>
  `<div class="stars" role="img" aria-label="${n} / 3">${[0, 1, 2].map((i) => `<span class="${i >= n ? 'unearned' : ''}">${icon('star')}</span>`).join('')}</div>`
function header() {
  const home = page === 'home'
  const soundLabel = effects.enabled
    ? t('Mute sound', 'كتم الصوت', 'Вимкнути звук')
    : t('Enable sound', 'تشغيل الصوت', 'Увімкнути звук')
  const full = document.fullscreenElement
  const back = t('Main menu', 'القائمة الرئيسية', 'Головне меню')
  $('#bar').innerHTML = `<div class="nav">
    ${
      home
        ? `<div class="brand" dir="ltr">${bot}<span>IT377</span><i></i><b>${t('Modern Trends', 'توجهات حديثة', 'Сучасні тенденції')}</b></div>`
        : tool('home', back, 'home') +
          (page === 'map' ? '' : tool('map', mapName(), 'map')) +
          (page === 'run' && run.mode === 'duel'
            ? '<span class="stat duel-icon">' + icon('duel') + '</span>'
            : page === 'run'
              ? button('results', '<bdi dir="ltr">' + points(run) + ' XP</bdi>', 'stat dark', 'bolt')
              : gems())
    }
    </div><div class="nav">
    <div class="languages">${tool('language', t('Choose language', 'اختيار اللغة', 'Обрати мову'), 'globe')}${button(lang === 'ar' ? 'lang-en' : 'lang-ar', lang === 'ar' ? 'English' : 'العربية', 'language')}</div>
    ${tool('audio', soundLabel, effects.enabled ? 'sound' : 'mute')}
    ${document.fullscreenEnabled ? tool('expand', full ? t('Exit fullscreen', 'مغادرة ملء الشاشة', 'Вийти з повноекранного режиму') : t('Full screen', 'ملء الشاشة', 'На весь екран'), full ? 'shrink' : 'expand') : ''}
    </div>`
}
function homeHtml() {
  const playing = run && run.screen !== 'results'
  return `<section class="title-screen">
    <div class="glints" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="menu">
      <h1><img src="art/title.svg" alt="Future Quest" width="670" height="317"></h1>
      <div class="menu-buttons">
        ${button(playing ? 'resume' : 'play', playing ? resume() : t('Start Quest', 'ابدأ الرحلة', 'Почати гру'), 'primary', 'play')}
        ${button('map', mapName(), '', 'map')}
        ${button('library', guideName(), '', 'book')}
      </div>
    </div>
    <footer>${button('help', helpName(), 'dark', 'help')}${button('duel', duelName(), 'dark', 'duel')}</footer>
  </section>`
}
function mapHtml() {
  const route = (mode, label) => button('go-' + mode, label, '', 'play')
  return `<section class="map-screen">
    <h1>${mapName()}</h1>
    <p>${t('Choose an island or play through the course.', 'اختر جزيرة أو العب المساق بالترتيب.', 'Обери острів або проходь курс по порядку.')}</p>
    <div class="world">
      <svg class="trail" preserveAspectRatio="none" aria-hidden="true" viewBox="0 0 1000 460">
        <path d="M125 134Q241 147 375 80T625 134T875 80C1045 114 960 358 875 338Q746 295 625 365T375 338T125 365"/>
      </svg>
      ${islands
        .map(
          (m) => `<button data-do="go-${m}" class="station s${m} ${state.stars[m] ? 'cleared' : ''}">
        ${island(m)}<span class="station-label"><b>${m + 1}</b>${esc(missions[m].short)}${state.stars[m] ? icon('gem') : ''}</span>${state.stars[m] ? stars(state.stars[m]) : ''}</button>`,
        )
        .join('')}
    </div>
    <div class="actions">
      ${run ? button('results', t('My progress', 'تقدّمي', 'Мій прогрес'), '', 'chart') : ''}
      ${button('go-class', modeName('class') + ' (' + keysFor('class').length + ')', 'primary', 'play')}
      ${button('go-cases', modeName('cases') + ' (' + keysFor('cases').length + ')', '', 'sliders')}
      ${route('full', modeName('full') + ' (' + keysFor('full').length + ')')}
      ${button('bonus', (state.final ? t('Beacon online', 'المنارة تعمل', 'Маяк увімкнено') : t('Final beacon', 'المنارة الأخيرة', 'Фінальний маяк')) + ' ' + count() + '/8', 'dark', 'gem')}
    </div>
  </section>`
}
const slideTitle = () => t('Perceptron · Slide 11', 'الـPerceptron · الشريحة 11', 'Перцептрон · Слайд 11')
const slideImage = () => `<img class="slide" src="./art/perceptron.jpg" loading="lazy" alt="${slideTitle()}">`
const viewSlide = () => button('slide', t('View slide 11', 'اعرض الشريحة 11', 'Слайд 11'), 'small', 'search')
function lesson(m) {
  const data = missions[m]
  return `<h2>${esc(data.lesson.title)}</h2><p>${esc(data.lesson.setup)}</p><p>${esc(data.lesson.reveal)}</p>
    <ul>${data.notes.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
    ${cite(data.reading)}`
}
function goal(m, topic) {
  if (run.mode === 'lectures' && m === 0)
    return t(
      'Review five lectures across six islands. Each explanation points to a page in the Trends or Scenarios PDF.',
      'راجع المحاضرات الخمس عبر ست جزر. بعد كل إجابة بتلاقي الملف والصفحة تحت التفسير.',
      'Повтори п’ять лекцій на шести островах. Після кожної відповіді звір файл і сторінку під поясненням.',
    )
  if (m === 0 && count() === 0 && run.mode !== '0')
    return t(
      'The campus beacon is dark. Earn one crystal on each of eight islands to bring it back online.',
      'انطفأت منارة الجامعة. اجمع بلورة من كل جزيرة من الجزر الثماني لتشغيلها من جديد.',
      'Маяк університету згас. Збери по кристалу на кожному з восьми островів, щоб увімкнути його.',
    )
  return esc(topic.goal)
}
function labPage(m) {
  const final = m === 8,
    topic = missions[m]
  return `<section class="play-screen"><div class="board">
    <aside class="isle">
      <span class="chapter">${final ? t('Final mission', 'المهمة الأخيرة', 'Остання місія') : esc(topic.lesson.chapter)}</span>
      ${island(final ? 7 : m)}
      <h1>${final ? t('The 2040 beacon', 'منارة 2040', 'Маяк 2040') : esc(topic.name)}</h1>
      <p>${final ? t('Your eight crystals are ready. The university needs a plan that survives a surprise.', 'جمعت ثماني بلورات. الجامعة بحاجة لخطة تصمد أمام المفاجآت.', 'Вісім кристалів зібрано. Університету потрібен стійкий план.') : goal(m, topic)}</p>
      ${final ? '' : `<div class="actions">${button('notes', t('Lesson', 'الدرس', 'Урок'), 'small', 'book')}${button('examples', t('Examples', 'أمثلة', 'Приклади'), 'small')}</div>`}
    </aside>
    <section class="sheet lab">${labHtml(m, final ? bonus : run.lab)}${final ? '' : previousScore()}</section>
    </div></section>`
}
function questionPage() {
  const m = here(),
    q = questionOf(current(run), missions)
  const showNeuron = ['6-1', '6-5', '6-9'].includes(current(run))
  const route = run.review || run
  const seen = route.at + (run.draft.checked !== null ? 1 : 0)
  const total = route.path.length
  const progress = t('Progress', 'التقدّم', 'Прогрес')
  const streak = run.path
    .slice(0, seen)
    .reverse()
    .findIndex((key) => run.results[key] !== 'correct')
  const combo = streak === -1 ? seen : streak
  return `<section class="play-screen">
    ${run.mode === 'duel' ? duelTeams() : ''}
    <div class="progress"><span>${run.review ? t('Review', 'مراجعة', 'Повторення') : modeName(run.mode)}</span>
      <progress max="${total}" value="${seen}" aria-label="${progress}"></progress>
      <bdi>${route.at + 1} / ${total}</bdi></div>
    <div class="board test">
      <aside class="isle">
        ${island(m)}<h2>${esc(missions[m].short)}</h2>
        ${diagram(q)}${run.mode !== 'duel' && !run.review && combo > 1 ? `<strong class="combo">${icon('bolt')}${combo} ${t('in a row', 'على التوالي', 'поспіль')}</strong>` : ''}
      </aside>
      <section class="sheet challenge">
        <h1>${esc(q.title)}</h1><p>${esc(q.prompt)}</p>
        ${showNeuron ? `<div class="neuron-study">${neuronDiagram({ zoom: current(run) === '6-5' })}${viewSlide()}</div>` : ''}
        <div id="choices">${controlsHtml(q, run.draft)}</div>
        <div id="actions">${actionsHtml(q, run.draft, !!run.review)}</div>
      </section>
    </div></section>`
}

function recapHtml() {
  const m = here(),
    next = run.path[run.at + 1],
    data = missions[m]
  const { right, count: n, stars: earned } = stats(run, m)
  return `<section class="sheet summary">
    ${island(m)}<h1>${earned ? t('Crystal recovered!', 'حصلت على بلورة!', 'Кристал здобуто!') : t('Island complete', 'أنهيت الجزيرة', 'Острів пройдено')}</h1>
    ${stars(earned)}${gems()}
    <h2>${esc(data.name)} <bdi>${right} / ${n}</bdi></h2>
    <p>${esc(data.lesson.recap)}</p>
    <p>${!earned ? t('Get one answer right on a fresh island run to earn this crystal.', 'أعد الجزيرة وأجب عن سؤال واحد بشكل صحيح لتحصل على البلورة.', 'Пройди острів знову й дай одну правильну відповідь, щоб отримати кристал.') : next ? esc(data.lesson.bridge) : ''}</p>
    <div class="actions">${button('forward', next ? t('Next island', 'الجزيرة التالية', 'Наступний острів') : resultsLabel(), 'primary', 'play')}${button('map', mapName(), '', 'map')}</div>
  </section>`
}
function duelTeams() {
  return (
    '<div class="duel-teams">' +
    [0, 1]
      .map((i) => {
        const turn = run.screen === 'question' && run.at % 2 === i
        return `<div class="team ${turn ? 'turn' : ''}" ${turn ? 'aria-current="step"' : ''}>${turn ? icon('play') : ''} ${teamName(i)} <strong>${duelScore(run, i) * 10} XP</strong></div>`
      })
      .join('') +
    '</div>'
  )
}
function duelIntro() {
  const match = state.runs.duel
  modal(
    duelName(),
    `<p>${t('Two teams share one screen. Each takes four turns. The gold panel marks whose turn it is.', 'فريقان على شاشة واحدة. لكل فريق أربع محاولات. اللون الذهبي يحدّد صاحب الدور.', 'Дві команди грають на одному екрані. Кожна має чотири ходи. Золота панель позначає чергу.')}</p>
    <p>${t('Each correct answer earns 10 XP. Discuss the explanation together before passing the turn. Your solo progress stays separate.', 'كل جواب صحيح يساوي 10 نقاط. ناقشوا التفسير قبل نقل الدور. تقدّمك الفردي محفوظ بشكل مستقل.', 'Правильна відповідь дає 10 XP. Обговоріть пояснення разом перед наступним ходом. Одиночний прогрес зберігається окремо.')}</p>
    <div class="actions">${match ? button('duelLoad', match.screen === 'results' ? resultsLabel() : t('Resume match', 'تابع التحدّي', 'Продовжити дуель'), 'primary') : ''}
    ${button('duelStart', match ? t('Restart match', 'أعد التحدّي', 'Грати знову') : t('Start match', 'ابدأ التحدّي', 'Почати гру'), match ? '' : 'primary', 'play')}</div>`,
  )
}
function duelResults() {
  const diff = duelScore(run, 0) - duelScore(run, 1)
  const title =
    diff === 0
      ? t('A draw!', 'تعادل!', 'Нічия!')
      : teamName(diff > 0 ? 0 : 1) + t(' wins!', ' يفوز!', ' перемагає!')
  return `<section class="sheet summary duel-result">
    ${bot}<h1>${title}</h1>${duelTeams()}
    <p>${t('Both teams played four turns.', 'لعب كل فريق أربع مرات.', 'Кожна команда зіграла чотири рази.')}</p>
    <div class="actions">${button('duelStart', t('Rematch', 'تحدٍّ جديد', 'Реванш'), 'primary', 'play')}${button('home', t('Main menu', 'القائمة الرئيسية', 'Головне меню'), '', 'home')}</div>
    <details><summary>${t('Review the eight answers', 'راجع الإجابات الثماني', 'Перегляд восьми відповідей')}</summary>
      ${run.path
        .map((key, i) => {
          const q = questionOf(key, missions)
          return `<article><h2>${icon(run.results[key] === 'correct' ? 'check' : 'close')} ${teamName(i % 2)} — ${esc(q.title)}</h2><p>${esc(q.why)}</p></article>`
        })
        .join('')}</details>
  </section>`
}
function previousScore() {
  if (!run.previousScore?.answered) return ''
  const { right, answered } = run.previousScore
  return `<p class="source">${t('Before the Chapter 6 update', 'قبل تحديث الفصل السادس', 'До оновлення розділу 6')} <bdi>${Number(right)} / ${Number(answered)}</bdi> · ${t('Play resumes at the first replaced question. Earlier answers and best stars carry over.', 'تُستأنف الجولة من أول سؤال تغيّر، مع الاحتفاظ بالإجابات السابقة له وأفضل النجوم.', 'Гра продовжується з першого зміненого завдання. Попередні відповіді й найкращі зірки збережено.')}</p>`
}

function resultsHtml() {
  if (run.mode === 'duel') return duelResults()
  const missed = pending(run),
    full = run.screen === 'results'
  const right = points(run) / 10,
    fixed = Object.values(run.results).filter((v) => v === 'fixed').length
  const mList = [...new Set(run.path.map(islandOf))]
  return `<section class="sheet report">
    <h1>${modeName(run.mode)} — ${resultsLabel()}</h1>${previousScore()}
    <p>${t('First try', 'المحاولة الأولى', 'Перша спроба')} <bdi>${right} / ${run.path.length}</bdi> &nbsp; <bdi>${points(run)} XP</bdi></p>
    ${fixed ? `<p>${t('Corrected in review', 'تصحيحات المراجعة', 'Виправлено під час повторення')} ${fixed}</p>` : ''}
    <div class="actions">
      ${!full ? button('resume', resume(), 'primary', 'play') : missed.length ? button('review', t('Review mistakes', 'راجع الأخطاء', 'Розібрати помилки') + ' (' + missed.length + ')', 'primary', 'book') : `<strong class="all-clear">${icon('check')} ${t('All answers mastered', 'أتقنت جميع الإجابات', 'Усі відповіді опановано')}</strong>`}
      ${count() === 8 ? button('bonus', t('Final beacon', 'المنارة الأخيرة', 'Фінальний маяк'), 'primary', 'gem') : ''}
      ${full ? button('restart', t('Play again', 'العب مجددًا', 'Зіграти ще')) : ''}
      ${button('print', t('Print report', 'اطبع التقرير', 'Друкувати звіт'), '', 'printer')}
    </div>
    ${
      missed.length
        ? `<details class="study-list" open><summary>${t('What to revisit', 'شو تراجع؟', 'Що повторити')} (${missed.length})</summary>
    <ul>${missed
      .map((key) => {
        const question = questionOf(key, missions)
        return `<li><b>${esc(question.title)}</b>${cite(question.source)}</li>`
      })
      .join('')}</ul></details>`
        : ''
    }
    ${mList
      .map((m) => {
        const s = stats(run, m),
          finished = run.path.filter((k) => islandOf(k) === m && run.results[k]).length
        return `<article class="result-row">${island(m)}<div><h2>${esc(missions[m].name)} <bdi>${s.right} / ${s.count}</bdi></h2>
        <p>${esc(missions[m].lesson.recap)}</p>
      </div>${finished === s.count ? stars(s.stars) : '—'}</article>`
      })
      .join('')}
    <div class="actions">${button('map', mapName(), '', 'map')}${button('home', t('Main menu', 'القائمة الرئيسية', 'Головне меню'))}</div>
  </section>`
}
function examplesHtml() {
  const list = missions
    .flatMap((m, i) => m.examples.map((item, j) => ({ item, i, source: m.exampleSources[j] })))
    .filter(({ item, i }) =>
      query ? item.join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()) : i === lib,
    )
  return (
    list
      .map(
        ({ item: [name, img, desc], i, source }) => `<article class="example">${icon(img)}<div>
    <h2>${esc(name)}</h2><p>${esc(desc)}</p>${cite(source)}${query ? button('topic-' + i, esc(missions[i].short), 'text small') : ''}</div></article>`,
      )
      .join('') ||
    `<p>${t('No examples found. Try another term.', 'ما في نتائج. جرّب كلمة ثانية.', 'Збігів немає. Спробуй інше слово.')}</p>`
  )
}
function libraryHtml() {
  const size = missions.reduce((sum, m) => sum + m.examples.length, 0)
  return `<section class="sheet library">
    <h1>${guideName()}</h1>
    <div class="lib-tools">
      <select aria-label="${t('Topic', 'الموضوع', 'Тема')}" id="chapter">
        ${missions.map((m, i) => `<option value="${i}" ${i === lib ? 'selected' : ''}>${i + 1}. ${esc(m.name)}</option>`).join('')}
      </select>
      <input type="search" id="search" value="${esc(query)}" aria-label="${t('Search', 'ابحث', 'Пошук')}" placeholder="${t(`Search ${size} examples`, `ابحث في ${size} مثالًا`, `Пошук серед ${size} прикладів`)}">
      ${button('go-' + lib, t('Play island', 'العب الجزيرة', 'Грати'), 'primary', 'play')}
      ${button('go-lectures', modeName('lectures') + ' (' + keysFor('lectures').length + ')', '', 'book')}
      ${button('go-chapter6', modeName('chapter6') + ' (' + keysFor('chapter6').length + ')', '', 'chip')}
      ${run && run.screen !== 'results' ? button('resume', resume()) : ''}
    </div>
    <details><summary>${t('Lesson and course sources', 'الدرس ومراجع المساق', 'Урок і джерела курсу')}</summary>
      ${lesson(lib)}
      <p class="source">${t('Pages refer to the combined Trends PDF and the Scenarios PDF. Chapter 6 uses slide 11 and the Financial Times reading. Practice cases use invented details.', 'الصفحات حسب ملف «توجهات» المجمّع وملف السيناريوهات. يعتمد الفصل السادس على الشريحة 11 ومقال Financial Times. الحالات التطبيقية تستخدم تفاصيل افتراضية.', 'Сторінки відповідають збірнику лекцій і файлу сценаріїв. Розділ 6 спирається на слайд 11 і статтю Financial Times. У вправах є вигадані деталі.')}</p>
      ${lib === 6 ? slideImage() + viewSlide() : ''}
      ${lib === 7 ? '<a target="_blank" rel="noreferrer" href="https://ig.ft.com/generative-ai/">Financial Times — Generative AI exists because of the transformer</a>' : ''}
    </details>
    <div class="examples" aria-live="polite">${examplesHtml()}</div>
  </section>`
}
function ending() {
  return `<section class="sheet summary end">
    ${island(7)}<h1>${t('The beacon is online!', 'أضأت المنارة!', 'Маяк увімкнено!')}</h1>
    <p>${t('Eight crystals restored. Your campus can keep teaching through a network outage, verify claims and protect student data.', 'استعدت البلورات الثماني. جامعتك قادرة على مواصلة التعليم عند انقطاع الشبكة والتحقّق من المعلومات وحماية بيانات الطلاب.', 'Вісім кристалів відновлено. Університет може навчати без мережі, перевіряти твердження і захищати дані студентів.')}</p>
    <h2>${icon('star')} <bdi>${state.stars.reduce((a, b) => a + b, 0)} / 24</bdi></h2>
    <div class="actions">${button('map', mapName(), 'primary', 'map')}${button('library', guideName(), '', 'book')}</div>
  </section>`
}
function render(keep = false) {
  const active = page === 'run' ? run.screen : page
  if (active === 'lab') run.lab ??= newLab(here(), run.mode === 'cases')
  if (active === 'question') run.draft ??= draftFor(questionOf(current(run)))
  document.body.dataset.screen = active
  header()
  app.innerHTML = {
    home: homeHtml,
    map: mapHtml,
    library: libraryHtml,
    lab: () => labPage(here()),
    question: questionPage,
    results: resultsHtml,
    recap: recapHtml,
    bonus: () => labPage(8),
    ending,
  }[active]()
  save()
  if (!keep) {
    const title = $('h1', app)
    title.tabIndex = -1
    title.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }
}
function show(name) {
  if (popup.open) popup.close()
  if (
    location.hash === '#chapter6' &&
    ['home', 'map', 'library'].includes(name) &&
    location.protocol !== 'file:'
  )
    history.replaceState(null, '', location.pathname + location.search)
  if ((name === 'home' || name === 'map') && run?.mode === 'duel') run = state.runs[state.last]
  page = name
  render()
}
function modal(title, html) {
  popup.innerHTML = `<div class="modal-head"><h2 id="dialog-title">${title}</h2>${tool('close', t('Close', 'إغلاق', 'Закрити'), 'close')}</div>${html}`
  popup.showModal()
  popup.scrollTop = 0
}
function launch(mode, restart = false, playSound = true) {
  const prev = state.runs[mode]
  if (!restart && prev) {
    confirmMode = mode
    modal(
      modeName(mode),
      `<p>${t('Answered', 'أجبت عن', 'Відповіді')} <bdi>${Object.keys(prev.results).length} / ${prev.path.length}</bdi></p>
      ${isPreviousRoute(prev) ? `<p>${t('This save follows the earlier question set. Start over for the expanded set or choose Case Quest to play the new questions separately.', 'هاي الجولة محفوظة بالأسئلة السابقة. ابدأ من جديد للمجموعة الموسّعة أو اختَر تحدّيات تطبيقية لتجربة الأسئلة الجديدة لحالها.', 'Ця спроба має попередній набір завдань. Почни заново для повного набору або обери практичні кейси для нових завдань.')}</p>` : ''}
      <p>${t('Restarting replaces this run. Best stars stay saved.', 'البدء من جديد يستبدل هذه الجولة. أفضل نجومك محفوظة.', 'Нова гра замінить цю спробу. Найкращі зірки збережуться.')}</p>
      <div class="actions">${button('load', prev.screen === 'results' ? resultsLabel() : resume(), 'primary')}${button('replace', t('Start over', 'ابدأ من جديد', 'Спочатку'))}</div>`,
    )
    return
  }
  run = state.runs[mode] = begin(mode)
  state.last = mode
  if (playSound) sound('start')
  show('run')
  fly()
}
function fly() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const destination = $('.isle .island')
  if (!destination) return
  const rect = destination.getBoundingClientRect()
  const ship = document.createElement('div')
  ship.innerHTML = bot
  ship.className = 'traveller'
  $('#fx').append(ship)
  const endX = rect.left + rect.width * 0.65,
    endY = rect.top + rect.height * 0.54
  const from = lang === 'ar' ? innerWidth + 35 : -55
  ship.animate(
    [
      { transform: 'translate(' + from + 'px,' + (endY + 60) + 'px) rotate(-15deg)' },
      {
        transform: 'translate(' + (endX * 0.74 + from * 0.26) + 'px,' + (endY - 55) + 'px) rotate(12deg)',
        offset: 0.45,
      },
      { transform: 'translate(' + endX + 'px,' + endY + 'px) scale(1.1)', opacity: 1, offset: 0.8 },
      { transform: 'translate(' + endX + 'px,' + endY + 'px) scale(.35)', opacity: 0 },
    ],
    { duration: 860, easing: 'ease-out' },
  ).onfinish = () => ship.remove()
}
function help() {
  modal(
    helpName(),
    `<p>${t('The campus beacon went dark in 2040. Help your robot recover eight crystals and switch it back on.', 'انطفأت منارة الجامعة عام 2040. ساعد الروبوت في جمع ثماني بلورات وإعادتها للعمل.', 'У 2040 році маяк університету згас. Допоможи роботу зібрати вісім кристалів і ввімкнути його.')}</p>
    <ol>
      <li>${t('Play a lab and three questions on each island. On the World Map choose Case Quest for practical cases or Full practice for every question.', 'جرّب مختبر وثلاثة أسئلة بكل جزيرة. من الخريطة اختَر تحدّيات تطبيقية للحالات العملية أو التدريب الكامل لكل الأسئلة.', 'На кожному острові є дослід і три завдання. На карті є нові практичні кейси або повний набір завдань.')}</li>
      <li>${t('Open the Field Guide to play Lectures 1–5 or Chapter 6 separately.', 'من دليل المساق اختَر المحاضرات 1–5 أو الفصل السادس لمراجعته بشكل مستقل.', 'У довіднику можна окремо пройти «Лекції 1–5» або «Розділ 6».')}</li>
      <li>${t('Finish an island with at least one correct answer to earn a crystal. A perfect first try earns three stars.', 'أنهِ الجزيرة بإجابة صحيحة واحدة على الأقل لتحصل على بلورتها. إذا صحّت كل إجاباتك من المحاولة الأولى تكسب ثلاث نجوم.', 'Заверши острів з хоча б однією правильною відповіддю для кристала. Усі правильні з першого разу дають три зірки.')}</li>
      <li>${t('Each correct first answer earns 10 XP. Review missed answers at the end without changing your original score.', 'كل إجابة صحيحة من أول محاولة تكسبك عشر نقاط خبرة. راجع الأخطاء في النهاية دون تغيير نتيجتك الأصلية.', 'За правильну першу відповідь отримуєш 10 XP. Повторення в кінці не змінює початковий бал.')}</li>
    </ol>
    <p>${t('Progress is stored in this browser. Press Esc for the map.', 'يُحفظ التقدّم في هذا المتصفّح. استخدم Esc للخريطة.', 'Прогрес зберігається в браузері. Esc відкриває карту.')}</p>
    <div class="actions">${button('go-class', modeName('class'), 'primary', 'play')}${button('go-full', modeName('full'))}</div>`,
  )
}

function focusFeedback() {
  const feedback = $('#feedback')
  feedback.focus({ preventScroll: true })
  const target = $('#actions')
  if (target.getBoundingClientRect().bottom > innerHeight - 12)
    target.scrollIntoView({ block: target.offsetHeight > innerHeight ? 'start' : 'end' })
}
const actions = {
  home: () => show('home'),
  map: () => show('map'),
  help,
  duel: duelIntro,
  duelStart: () => {
    run = state.runs.duel = begin('duel')
    sound('start')
    show('run')
  },
  duelLoad: () => {
    run = state.runs.duel
    show('run')
  },
  language: () =>
    modal(
      t('Language', 'اللغة', 'Мова'),
      `<div class="controls">${Object.entries(langs)
        .map(([code, label]) => button('lang-' + code, label, lang === code ? 'primary' : ''))
        .join('')}</div>`,
    ),
  audio: () => {
    effects.enabled = !effects.enabled
    header()
    save()
    if (effects.enabled) sound('good')
    $('[data-do="audio"]').focus({ preventScroll: true })
  },
  expand: async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      $('#bar [data-do="expand"]').hidden = true
    }
  },
  play: () => launch('class'),
  resume: () => show('run'),
  results: () => show('results'),
  load: () => {
    run = state.runs[confirmMode]
    state.last = confirmMode
    show('run')
  },
  replace: () => launch(confirmMode, true),
  restart: () => launch(run.mode),
  close: () => popup.close(),
  print: () => window.print(),
  library: () => {
    query = ''
    show('library')
  },
  examples: () => {
    lib = here()
    actions.library()
  },
  slide: () =>
    modal(
      slideTitle(),
      `<div class="lecture-image" dir="ltr" tabindex="0">${slideImage()}</div>
    <button class="btn small" data-do="zoomSlide" aria-pressed="false">${icon('search')}${t('Zoom', 'تكبير', 'Збільшити')}</button>`,
    ),
  zoomSlide: () => {
    const enlarged = $('.lecture-image', popup).classList.toggle('enlarged')
    $('[data-do="zoomSlide"]', popup).setAttribute('aria-pressed', String(enlarged))
  },
  notes: () =>
    modal(esc(missions[here()].name), lesson(here()) + button('examples', guideName(), 'small', 'book')),
  bonus: () => {
    if (count() !== 8) {
      modal(
        t('The final beacon', 'المنارة الأخيرة', 'Фінальний маяк'),
        `<p>${t('Earn a crystal on each island to unlock the final mission.', 'احصل على بلورة كل جزيرة لفتح المهمة الأخيرة.', 'Здобудь кристал на кожному острові, щоб відкрити фінальну місію.')}</p>
        <div class="actions">${gems()}${button('go-' + state.stars.indexOf(0), esc(missions[state.stars.indexOf(0)].short), 'primary', 'play')}</div>`,
      )
    } else {
      bonus = newLab(8)
      show('bonus')
    }
  },
  hint: () => {
    const lab = page === 'bonus' ? bonus : run.lab
    lab.hint = !lab.hint
    refreshLab()
    $('.hint')?.scrollIntoView({ block: 'nearest' })
  },
  changeLab: () => {
    const m = here()
    if (page !== 'run' || run.screen !== 'lab' || !caseLabs[m]) return
    run.lab = newLab(m, !run.lab.alternate)
    render(true)
    $('#lab-title').focus()
  },
  solve: () => {
    const final = page === 'bonus'
    const currentLab = final ? bonus : run.lab
    if (!simulate(labId(here(), currentLab), currentLab.values).solved) return
    if (final) {
      state.final = true
      sound('finish')
      show('ending')
      burst($('.end h1'))
    } else {
      run.screen = 'question'
      sound('start')
      show('run')
    }
  },
  check: () => {
    if (run.draft?.checked !== null) return
    check(run)
    if (run.draft.checked === null) return
    render(true)
    sound(run.draft.checked ? 'good' : 'retry')
    focusFeedback()
    if (run.draft.checked) burst($('#feedback h2'))
  },
  next: () => {
    advance(state, run)
    show('run')
    if (run.screen === 'recap' && stats(run, here()).right) {
      sound('win')
      burst($('.summary h1'))
    }
    if (run.screen === 'results' && (run.mode === 'duel' || !pending(run).length)) {
      sound('finish')
      burst($('.report h1'))
    }
  },
  forward: () => {
    nextIsland(run)
    show('run')
    if (run.screen === 'lab') fly()
  },
  review: () => {
    review(run)
    show('run')
  },
}
function dispatch(key) {
  if (!['audio', 'check', 'replace', 'solve', 'play'].includes(key)) sound()
  if (key.startsWith('go-')) launch(key.slice(3))
  else if (key.startsWith('lang-')) {
    if (popup.open) popup.close()
    setLang(key.slice(5))
    render(true)
    $('.language').focus({ preventScroll: true })
  } else if (key.startsWith('topic-')) {
    lib = Number(key.slice(6))
    query = ''
    show('library')
  } else actions[key]?.()
}

function refreshLab(target) {
  const lab = page === 'bonus' ? bonus : run.lab
  const m = here()
  if (target) {
    const was = simulate(labId(m, lab), lab.values).solved
    const now = interact(m, lab, target)
    if (now && !was) sound('good')
    else if (!target.matches('input')) sound()
  }
  const wrap = $('.lab')
  if (target?.matches('input')) {
    const temp = document.createElement('div')
    temp.innerHTML = labHtml(m, lab)
    $('output', wrap).replaceWith($('output', temp))
    $('[data-do="solve"]', wrap).disabled = !simulate(labId(m, lab), lab.values).solved
  } else {
    const index = [...wrap.querySelectorAll('button')].indexOf(target)
    wrap.innerHTML = labHtml(m, lab)
    const focus = target?.matches('[data-publish]')
      ? $('[data-range]', wrap)
      : target?.matches('[data-predict],[data-reset]')
        ? $('.neuron-trial', wrap) || $('[data-do="solve"]', wrap)
        : index < 0
          ? $('[data-do="hint"]')
          : wrap.querySelectorAll('button')[index]
    focus?.focus({ preventScroll: true })
  }
  save()
}
function updateAnswer(target, slot) {
  const q = questionOf(current(run), missions)
  const selector = slot || answer(run.draft, target)
  const choices = $('#choices')
  const idx = [...choices.querySelectorAll('button,select')].indexOf(target)
  choices.innerHTML = controlsHtml(q, run.draft)
  $('#actions').innerHTML = actionsHtml(q, run.draft, !!run.review)
  const focus = selector ? $(selector, choices) : choices.querySelectorAll('button,select')[idx]
  focus?.focus({ preventScroll: true })
  if (selector) focus?.scrollIntoView({ block: 'nearest' })
  sound()
  save()
}
document.addEventListener('click', (e) => {
  if (e.target === popup) {
    const r = popup.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) popup.close()
  }
  const b = e.target.closest('button')
  if (!b || b.disabled) return
  if (b.dataset.do) dispatch(b.dataset.do)
  else if (b.closest('.lab')) refreshLab(b)
  else if (b.closest('#choices')) updateAnswer(b)
})
document.addEventListener('input', (e) => {
  if (e.target.matches('[data-range]')) refreshLab(e.target)
  if (e.target.id === 'search') {
    query = e.target.value
    $('.examples').innerHTML = examplesHtml()
  }
})
document.addEventListener('change', (e) => {
  if (e.target.matches('[data-match]')) updateAnswer(e.target)
  if (e.target.id === 'chapter') {
    lib = +e.target.value
    query = ''
    render(true)
    $('#chapter').focus({ preventScroll: true })
  }
})
let dragged = null
document.addEventListener('dragstart', (e) => {
  const token = e.target.closest('[data-token]')
  if (!token || token.disabled) return
  dragged = +token.dataset.token
  e.dataTransfer.setData('text/plain', token.innerText)
  e.dataTransfer.effectAllowed = 'move'
})
document.addEventListener('dragover', (e) => {
  const slot = e.target.closest('[data-slot]')
  if (slot && dragged !== null) {
    e.preventDefault()
    slot.classList.add('hover')
  }
})
document.addEventListener('dragleave', (e) => e.target.closest('[data-slot]')?.classList.remove('hover'))
document.addEventListener('dragend', () => {
  dragged = null
  document.querySelectorAll('.hover').forEach((el) => el.classList.remove('hover'))
})
document.addEventListener('drop', (e) => {
  const slot = e.target.closest('[data-slot]')
  if (!slot || dragged === null) return
  e.preventDefault()
  pair(run.draft, +slot.dataset.slot, dragged)
  dragged = null
  updateAnswer(slot, `[data-slot="${slot.dataset.slot}"]`)
})
document.addEventListener('fullscreenchange', header)
document.addEventListener('keydown', (e) => {
  if (e.repeat && ['Enter', ' '].includes(e.key)) {
    e.preventDefault()
    return
  }
  if (popup.open || e.target.matches('input,select') || e.ctrlKey || e.altKey || e.metaKey) return
  if (e.key === 'Escape') {
    if (document.fullscreenElement) return
    if (page === 'library' && run && run.screen !== 'results') return show('run')
    if (page !== 'home') show(page === 'map' ? 'home' : 'map')
  }
  if (page === 'run' && run.screen === 'question' && /^[1-4]$/.test(e.key)) {
    document.querySelectorAll('[data-pick]')[Number(e.key) - 1]?.click()
  }
})
setLang(lang)
render()
function openChapterLink() {
  if (location.hash !== '#chapter6') return
  if (popup.open) popup.close()
  launch('chapter6', false, false)
}
window.addEventListener('hashchange', openChapterLink)
openChapterLink()
