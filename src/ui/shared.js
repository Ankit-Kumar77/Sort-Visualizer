import {
  createElement,
  ChartNoAxesColumn,
  BookOpen,
  Columns2,
  GraduationCap,
  Sun,
  Moon,
  ChevronDown,
  Shuffle,
  SquarePen,
  Maximize,
  Minimize,
  ArrowLeftRight,
  GitCompareArrows,
  PencilLine,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Copy,
  Lightbulb,
  Clock3,
  Info,
  CodeXml,
  ListTree,
  ArrowRight,
  ArrowLeft,
  X,
  Trophy,
  Timer,
  BookMarked,
} from 'lucide'
import { lessons } from '../content/lessons.js'

const icons = {
  ChartNoAxesColumn,
  BookOpen,
  Columns2,
  GraduationCap,
  Sun,
  Moon,
  ChevronDown,
  Shuffle,
  SquarePen,
  Maximize,
  Minimize,
  ArrowLeftRight,
  GitCompareArrows,
  PencilLine,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Copy,
  Lightbulb,
  Clock3,
  Info,
  CodeXml,
  ListTree,
  ArrowRight,
  ArrowLeft,
  X,
  Trophy,
  Timer,
  BookMarked,
}
export const icon = (name, size = 18) =>
  createElement(icons[name], {
    width: size,
    height: size,
    'aria-hidden': 'true',
    'stroke-width': 1.85,
  }).outerHTML
export const $ = (selector) => document.querySelector(selector)
export const main = $('main')
export const dialog = $('dialog')
export function modal(title, body) {
  dialog.innerHTML = `<div class="row between"><h2 id="dialog-title">${title}</h2><button class="icon" aria-label="Close" id="close">${icon('X')}</button></div>${body}`
  $('#close').onclick = () => dialog.close()
  dialog.showModal()
}
export const badge = (item) => `<span class="badge ${item.level}">${item.level}</span>`
export const heading = (title, subtitle, actions = '') =>
  `<div class="page-heading"><div><h1>${title}</h1><p>${subtitle}</p></div>${actions}</div>`
export const picker = (item, other) => `<div class="picker">
  <h1>${item.name}${icon('ChevronDown', 24)}</h1>
  <select aria-label="${other ? 'Compare ' + item.name : 'Choose algorithm'}">
    ${lessons.map((l) => `<option value="${l.id}" ${item.id === l.id ? 'selected' : ''} ${l.id === other ? 'disabled' : ''}>${l.name}</option>`).join('')}
  </select></div>`
export const button = (id, label, symbol) =>
  `<button class="icon" id="${id}" title="${label}" aria-label="${label}">${icon(symbol)}</button>`
let messageTimer
export function notify(message) {
  const box = $('#notice')
  box.textContent = message
  clearTimeout(messageTimer)
  messageTimer = setTimeout(() => (box.textContent = ''), 2400)
}
export const properties = ['Best case', 'Average case', 'Worst case', 'Space']
export const legend = `<div class="legend">${['Unsorted', 'Comparing', 'Swapping', 'Sorted'].map((name, i) => `<span><i class="${['', 'compare', 'swap', 'sorted'][i]}"></i>${name}</span>`).join('')}</div>`
