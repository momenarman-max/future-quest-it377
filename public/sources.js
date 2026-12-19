import { tr as t, esc } from './ui.js'

// 1–5 use the page numbers printed on the individual PDFs. An asterisk
// marks a classroom adaptation, where the setting or numbers are invented.
export const labSources = [
  '*1.3-4 5.4',
  '*2.2-3 2.6-7',
  '*3.3',
  '*4.3',
  '*5.4',
  '*5.4 5.8',
  '*S.11',
  'X',
  '*5.4-5 G.12',
  '*4.4',
  '*5.4 5.7-8',
  '*N.2-3',
]

export function sourceText(key) {
  const [file, pages] = key.split('.')
  if (file === 'X') return t('Extra practice', 'تدريب إضافي', 'Додаткова вправа')
  if (file === 'F') return t('Financial Times reading', 'قراءة Financial Times', 'Стаття Financial Times')
  if (file === 'S') return t('Perceptron slide ', 'شريحة Perceptron رقم ', 'Слайд про перцептрон ') + pages
  const title =
    {
      G: t('Topic Guide', 'دليل المراجعة', 'Посібник'),
      N: t('n8n assignment', 'تمرين n8n', 'Завдання n8n'),
      P: t('City project', 'مشروع المدينة', 'Проєкт міста'),
    }[file] || (file === '5' ? '5_Scenarios.pdf' : file + '.pdf')
  return title + t(' · p. ', ' · ص ', ' · с. ') + pages.replace('-', '–')
}

export function cite(source) {
  const label = source.startsWith('*') ? t('Practice based on', 'تطبيق على', 'Вправа за матеріалами') : ''
  const refs = source
    .replace(/^\*/, '')
    .split(' ')
    .map((key) => {
      const text = sourceText(key)
      const [file, ...rest] = text.split(' · ')
      const name = /^\d/.test(file) ? `<bdi dir="ltr">${esc(file)}</bdi>` : esc(file)
      return `<bdi>${name}${rest.length ? ' · ' + esc(rest[0]) : ''}</bdi>`
    })
    .join(' / ')
  return `<p class="source">${label}${label ? ' ' : ''}${refs}</p>`
}
