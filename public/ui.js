import { icons } from './symbols.js'

export const $ = (selector, root = document) => root.querySelector(selector)
export const langs = { en: 'English', ar: 'العربية', uk: 'Українська' }
export const tr = (en, ar, uk) => ({ en, ar, uk })[document.documentElement.lang]
export const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const word = (value) => `<bdi>${esc(value)}</bdi>`
export const bot = '<img class="bot" src="art/bot.svg" alt="">'
export const island = (m) =>
  `<img class="island" width="400" height="400" src="./art/island-${m + 1}.webp" alt="">`

const symbols = {
  duel: '<path fill="#ffe397" d="M1 2h5v2h2v2h2v2h4V6h2V4h2V2h5v5h-2v2h-2v2h-2v2h-2v2h4v-2h3v3h-2v2h2v2h2v3h-4v-2h-2v-2h-2v3h-3v-4h2v-2h-2v-2h-2v2H9v2h2v4H8v-3H6v2H4v2H0v-3h2v-2h2v-2H2v-3h3v2h4v-2H7v-2H5V9H3V7H1z"/><path fill="#fff" d="M1 2h4v2H3v3H1zm18 0h4v4h-2V4h-2z"/>',
  map: '<path fill="#5fd3a8" d="M1 5h3V4h3V3h2v1h3v1h3V4h3V3h2v16h-3v1h-3v1h-2v-1H9v-1H6v1H3v1H1z"/><path fill="#ffe293" d="M8 4h2v1h3v14h-3v-1H8z"/><path d="M0 5h2v14h2v2H0zM2 3h3v2H2zM5 2h4v2H5zM7 4h2v15H7zM9 4h3v2H9zM12 5h3v16h-3zM15 4h3v2h-3zM18 3h4v16h-2V5h-2zM15 19h5v2h-5zM9 18h3v2H9zM4 18h3v2H4z"/><path fill="#fb622e" d="M15 9h4v4h-4z"/>',
  book: '<path fill="#ffb562" d="M3 3h7V4h2V3h8v16h-8v2h-2v-2H3z"/><path fill="#fff1b8" d="M3 5h6v12H3zm10 0h6v12h-6z"/><path d="M0 3h2v15h6v2H0zM2 2h7v2H2zM9 4h4v16H9zM13 2h7v2h-7zM20 3h2v17h-8v-2h6zM8 20h6v2H8zM3 7h5v2H3zm11 0h5v2h-5zM3 12h4v2H3zm11 0h4v2h-4z"/>',
  play: '<path d="M4 2h4v2h4v2h3v2h3v2h3v4h-3v2h-3v2h-3v2H8v2H4z"/>',
  gem: '<path d="M9 0h6v3h3v4h3v10h-3v4h-3v3H9v-3H6v-4H3V7h3V3h3z"/><path fill="#2debd9" d="M10 2h4v3h3v4h2v6h-3v4h-3v3h-2v-3H8v-4H5V9h2V5h3z"/><path fill="#0684ba" d="M14 6h2v4h3v5h-3v4h-3v2h-2v-4h3z"/><path fill="white" d="M10 5h3v3h-3v5H7V9h2V7h1z"/>',
  star: '<path d="M10 1h4v4h2v3h7v4h-3v3h-2v4h2v4h-4v-2h-3v-2h-2v2H8v2H4v-4h2v-4H4v-3H1V8h7V5h2z"/><path fill="#ffbd20" d="M11 5h2v3h2v2h5v1h-2v2h-2v5h-2v-1h-4v1H8v-5H6v-2H4v-1h5V8h2z"/>',
  sound:
    '<path d="M1 9h4V7h3V5h2V3h3v18h-3v-2H8v-2H5v-2H1zm15-2h2v2h2v6h-2v2h-2v-3h1v-4h-1zm3-4h2v2h2v4h1v6h-1v4h-2v2h-2v-3h2V6h-2z"/>',
  mute: '<path d="M1 9h4V7h3V5h2V3h3v18h-3v-2H8v-2H5v-2H1zm14-1h3v2h2V8h3v3h-2v2h2v3h-3v-2h-2v2h-3v-3h2v-2h-2z"/>',
  expand: '<path d="M2 2h8v3H5v5H2zm12 0h8v8h-3V5h-5zM2 14h3v5h5v3H2zm17 0h3v8h-8v-3h5z"/>',
  shrink: '<path d="M7 1h3v9H1V7h6zm7 0h3v6h6v3h-9zM1 14h9v9H7v-6H1zm13 0h9v3h-6v6h-3z"/>',
  home: '<path d="M1 11h2V9h2V7h2V5h2V3h6v2h2v2h2v2h2v2h2v3h-3v8h-6v-7h-4v7H4v-8H1z"/>',
  close:
    '<path d="M3 3h4v2h2v2h2v2h2V7h2V5h2V3h4v4h-2v2h-2v2h-2v2h2v2h2v2h2v4h-4v-2h-2v-2h-2v-2h-2v2H9v2H7v2H3v-4h2v-2h2v-2h2v-2H7V9H5V7H3z"/>',
  check:
    '<path d="M1 12h4v2h2v2h3v-3h2v-2h2V9h2V7h2V5h5v4h-2v2h-2v2h-2v2h-2v2h-2v2h-2v2H7v-2H5v-2H3v-2H1z"/>',
  down: '<path d="M3 8h4v2h3v2h4v-2h3V8h4v4h-3v2h-3v2h-2v2h-2v-2H9v-2H6v-2H3z"/>',
  help: '<path d="M6 2h12v2h3v8h-3v2h-4v3h-4v-6h6V6H8v3H3V4h3zm4 17h4v4h-4z"/>',
}
export function icon(name) {
  if (!name) return ''
  const pixel = symbols[name]
  return `<svg aria-hidden="true" class="ico ${name}" viewBox="0 0 ${pixel ? '24 24' : '100 100'}" fill="currentColor">${pixel || `<path d="${icons[name] || icons.compass}" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`}</svg>`
}

export const button = (action, label, style = '', symbol = '') =>
  `<button type="button" class="btn ${style}" data-do="${action}">${icon(symbol)}<span>${label}</span></button>`
export const tool = (action, label, symbol) =>
  `<button type="button" class="btn tool" data-do="${action}" aria-label="${label}" title="${label}">${icon(symbol)}</button>`

let context
export const effects = { enabled: true }
const sounds = {
  tap: [440],
  start: [392, 523, 659],
  win: [523, 659, 784, 1047],
  good: [660, 880],
  retry: [330, 294],
  finish: [392, 523, 659, 784, 659, 1047, 1175, 1568],
}
export function sound(name = 'tap') {
  if (!effects.enabled || !window.AudioContext) return
  try {
    context ??= new AudioContext()
    if (context.state === 'suspended') context.resume().catch(() => {})
    sounds[name].forEach((frequency, i) => {
      const osc = context.createOscillator(),
        env = context.createGain()
      const time = context.currentTime + i * 0.085
      const duration = name === 'tap' ? 0.06 : 0.2
      osc.frequency.value = frequency
      osc.type = 'triangle'
      env.gain.setValueAtTime(0.0001, time)
      env.gain.exponentialRampToValueAtTime(0.14, time + 0.009)
      env.gain.exponentialRampToValueAtTime(0.0001, time + duration)
      osc.connect(env).connect(context.destination)
      osc.start(time)
      osc.stop(time + duration + 0.01)
    })
  } catch {
    effects.enabled = false
  }
}
export function burst(origin) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !origin) return
  const r = origin.getBoundingClientRect()
  for (let i = 0; i < 24; i++) {
    const flake = document.createElement('i')
    const vx = Math.sin(i * 2.4) * (50 + Math.random() * 165)
    const vy = -70 - Math.random() * 175
    const start = `translate(${r.x + r.width / 2}px,${r.y + r.height / 2}px)`
    $('#fx').append(flake)
    flake.animate(
      [
        { transform: start, opacity: 1 },
        { transform: `${start} translate(${vx * 0.72}px,${vy}px) rotate(160deg)`, offset: 0.42, opacity: 1 },
        { transform: `${start} translate(${vx}px,${vy + 240}px) rotate(320deg)`, opacity: 0 },
      ],
      { duration: 660 + Math.random() * 390, easing: 'ease-out' },
    ).onfinish = () => flake.remove()
  }
}
