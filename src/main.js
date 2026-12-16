import './styles/base.css'
import './styles/dropdown.css'
import './styles/visualizer.css'
import './styles/academy.css'
import { lookup, lessons } from './content/lessons.js'
import { progress, save } from './core/progress.js'
import { $, icon, dialog } from './ui/shared.js'
import { visualizer } from './features/visualizer.js'
import { academy, glossaryPage, progressPage, quiz } from './features/academy.js'

const nav = [
  ['sort', 'Visualizer', 'ChartNoAxesColumn'],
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
 <a href="/" class="brand"><img src="/mark.svg" width="36" height="36" alt="">SortLab</a>
 <nav>${nav.map(([path, name, symbol]) => `<a href="${path === 'sort' ? '/' : '/' + path}" ${path === page ? 'aria-current="page"' : ''}>${icon(symbol, 18)}${name}</a>`).join('')}</nav>
 <div class="row utilities"><a href="/progress" ${page === 'progress' ? 'aria-current="page"' : ''} title="${amount} of 8 lessons completed"><span class="ring" style="--done:${amount * 45}deg"></span>My progress</a>
 <button class="icon" aria-label="Switch to ${light ? 'dark' : 'light'} theme" id="theme">${icon(light ? 'Moon' : 'Sun', 20)}</button></div></div>`
  $('#theme').onclick = () => {
    progress.theme = light ? 'dark' : 'light'
    save()
    header(page)
    $('#theme').focus()
  }
}
function navigate(path) {
  if (path === location.pathname + location.search + location.hash) return
  history.pushState(null, '', path)
  route()
}

function route() {
  // Keep bookmarks from the original hash router working without an extra Back step.
  if (/^#(visualizer|learn|practice|compare|progress)(\/[a-z]+){0,2}\/?$/.test(location.hash)) {
    const legacy = location.hash.slice(1).replace(/\/$/, '')
    const target = legacy === 'visualizer' ? '/' : '/' + legacy.replace(/^visualizer\//, 'sort/')
    history.replaceState(null, '', target + location.search)
  }
  cleanup?.()
  cleanup = null
  dialog.close()
  const [path, id, second] = location.pathname.slice(1).split('/')
  const page = [...nav.map((n) => n[0]), 'progress'].includes(path) ? path : 'sort'
  const item = lookup(id)
  const refresh = () => header(page)
  if (page === 'sort' || page === 'compare') {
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
    cleanup = visualizer(items, refresh, navigate)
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
document.addEventListener('click', (event) => {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return
  const link = event.target.closest('a[href^="/"]')
  if (!link || link.origin !== location.origin || link.target || link.hasAttribute('download'))
    return
  event.preventDefault()
  navigate(link.pathname + link.search + link.hash)
})
window.addEventListener('popstate', route)
route()
