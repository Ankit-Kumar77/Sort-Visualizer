import './styles/base.css'
import './styles/visualizer.css'
import './styles/academy.css'
import { lookup, lessons } from './content/lessons.js'
import { progress, save } from './core/progress.js'
import { $, icon, dialog } from './ui/shared.js'
import { visualizer } from './features/visualizer.js'
import { academy, glossaryPage, progressPage, quiz } from './features/academy.js'

const nav = [
  ['visualizer', 'Visualizer', 'ChartNoAxesColumn'],
  ['learn', 'Learn', 'BookOpen'],
  ['compare', 'Compare', 'Columns2'],
  ['practice', 'Practice', 'GraduationCap'],
]
let selected = lessons[0],
  cleanup
function header(page) {
  const amount = progress.algorithmsCompleted.length
  const light = progress.theme === 'light'
  document.documentElement.dataset.theme = progress.theme
  $('header').innerHTML = `<div class="shell row">
 <a href="#visualizer" class="brand"><img src="/mark.svg" width="36" height="36" alt="">SortLab</a>
 <nav>${nav.map(([path, name, symbol]) => `<a href="#${path}" ${path === page ? 'aria-current="page"' : ''}>${icon(symbol, 18)}${name}</a>`).join('')}</nav>
 <div class="row utilities"><a href="#progress" ${page === 'progress' ? 'aria-current="page"' : ''} title="${amount} of 8 lessons completed"><span class="ring" style="--done:${amount * 45}deg"></span>My progress</a>
 <button class="icon" aria-label="Switch to ${light ? 'dark' : 'light'} theme" id="theme">${icon(light ? 'Moon' : 'Sun', 20)}</button></div></div>`
  $('#theme').onclick = () => {
    progress.theme = light ? 'dark' : 'light'
    save()
    header(page)
    $('#theme').focus()
  }
}
function route() {
  cleanup?.()
  cleanup = null
  dialog.close()
  const [path, id, second] = location.hash.slice(1).split('/')
  const page = [...nav.map((n) => n[0]), 'progress'].includes(path) ? path : 'visualizer'
  const item = lookup(id)
  const refresh = () => header(page)
  if (page === 'visualizer' || page === 'compare') {
    selected = item || selected
    const items = [selected]
    if (page === 'compare') {
      const match = lookup(second)
      items.push(
        match && match !== selected
          ? match
          : selected.id === 'merge'
            ? lessons[0]
            : lookup('merge'),
      )
    }
    cleanup = visualizer(items, refresh)
  } else if (page === 'progress') progressPage()
  else if (page === 'learn' && id === 'glossary') glossaryPage()
  else if (page === 'practice' && item) quiz(item)
  else academy(page)
  refresh()
  document.title = ($('main h1')?.textContent.trim() || 'Visualizer') + ' · SortLab'
  window.scrollTo(0, 0)
}
$('.skip').onclick = (e) => {
  e.preventDefault()
  $('main').focus()
}
window.addEventListener('hashchange', route)
route()
