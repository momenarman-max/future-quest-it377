import { tr as t, esc } from './ui.js'

// T and 5 refer to PDF pages, S to the numbered slide and F to reading topics.
// A leading asterisk flags an invented exercise that applies the cited idea.
export const labSources = [
  '*T.3-4 5.4',
  '*T.12 T.17',
  '*T.23',
  '*T.30',
  '*5.4',
  '*5.4 5.8',
  '*S.11',
  '*F.decoding',
  '*5.4-5 F.checks',
  '*T.31',
  '*5.4 5.7-8',
  '*S.11',
]
const topics = {
  training: ['Training', 'التدريب', 'Навчання'],
  tokens: ['Tokens and embeddings', 'الوحدات والتضمين', 'Токени та вектори'],
  context: ['Context and attention', 'السياق والانتباه', 'Контекст та увага'],
  decoding: ['Choosing tokens', 'اختيار الوحدات', 'Вибір токенів'],
  checks: ['Checking claims', 'فحص الادعاءات', 'Перевірка тверджень'],
  uses: ['Uses and risks', 'الاستخدامات والمخاطر', 'Застосування та ризики'],
}
export function sourceText(key) {
  const [file, part] = key.split('.')
  if (file === 'F') return 'Financial Times · ' + t(...topics[part])
  if (file === 'S') return t('Perceptron slide ', 'شريحة Perceptron رقم ', 'Слайд про перцептрон ') + part
  const title = file === 'T' ? t('Trends (توجهات)', 'توجهات', 'Тенденції (توجهات)') : '5_Scenarios.pdf'
  return title + t(' · p. ', ' · ص ', ' · с. ') + part.replace('-', '–')
}

export function cite(source) {
  const label = source.startsWith('*') ? t('Practice based on', 'تطبيق على', 'Вправа за матеріалами') : ''
  const keys = source.replace(/^\*/, '').split(' ')
  const refs = keys
    .filter((key) => !key.startsWith('F.'))
    .map((key) => {
      const [file, part] = sourceText(key).split(' · ')
      const text = `<bdi>${esc(file)}</bdi>${part ? ' · <bdi>' + esc(part) + '</bdi>' : ''}`
      return text
    })
  const reading = keys.filter((key) => key.startsWith('F.')).map((key) => sourceText(key).split(' · ')[1])
  if (reading.length)
    refs.push(
      `<a href="https://ig.ft.com/generative-ai/" target="_blank" rel="noopener noreferrer"><bdi>Financial Times</bdi> · ${esc(reading.join(' / '))}</a>`,
    )
  return `<p class="source">${label}${label ? ' ' : ''}${refs.join(' / ')}</p>`
}
