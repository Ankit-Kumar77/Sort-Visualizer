import { trace } from '../core/trace.js'
import { generate, parseInput, shuffle } from '../core/input.js'
import { complete } from '../core/progress.js'
import { lessons } from '../content/lessons.js'
import { connectDropdown, dismissDropdown, dropdown } from '../ui/dropdown.js'
import { guide, connectGuide } from '../ui/code.js'
import { chart, drawChart } from '../ui/chart.js'
import { main, $, badge, button, icon, modal, dialog, notify, properties } from '../ui/shared.js'

let input = [64, 28, 83, 47, 16, 72, 39, 91, 54, 23, 67, 42, 78, 32, 58, 19]
let speed = 1

const symbols = {
  bubble: 'Bubbles',
  selection: 'MousePointer2',
  insertion: 'BetweenHorizontalStart',
  merge: 'GitMerge',
  quick: 'Split',
  heap: 'Network',
  counting: 'ListOrdered',
  radix: 'Columns3',
}
function picker(item, other) {
  const choices = lessons.map(({ id, name, level }) => ({
    name,
    value: id,
    selected: id === item.id,
    disabled: id === other,
    prefix: icon(symbols[id] || 'ChartNoAxesColumn'),
    detail: `<span class="level ${level}">${id === other ? 'In use' : level}</span>`,
  }))
  const label = other ? 'Compare ' + item.name : 'Choose algorithm'
  return `<h1 class="picker" aria-label="${item.name}">${dropdown('algorithms-' + item.id, label, item.name, choices)}</h1>`
}

function controls() {
  return `<div class="player">
    <div class="row timeline"><span id="steps"></span><input type="range" aria-label="Seek to step" id="seek" min="0" value="0"></div>
    <div class="row tools"><div class="row playback">
      ${button('reset', 'Reset to first step (R)', 'RotateCcw')}
      ${button('prev', 'Previous step (←)', 'SkipBack')}
      <button class="primary" id="play"></button>
      ${button('next', 'Next step (→)', 'SkipForward')}</div>
      <div class="row settings">
        <label for="speed">${icon('Timer', 17)}<select aria-label="Speed" id="speed">${[0.25, 0.5, 1, 1.5, 2, 4, 8, 16].map((n) => `<option value="${n}" ${speed === n ? 'selected' : ''}>${n}×</option>`).join('')}</select>${icon('ChevronDown', 15)}</label>
        <label for="size">Size <input type="range" id="size" min="2" max="100" value="${input.length}"><output for="size">${input.length}</output></label>
      </div>
    </div>
  </div>`
}
function notes(item) {
  return `<section class="card notes">
  <div class="row between"><h2>${icon('BookOpen', 20)}How it works</h2>
  <a class="text-link" href="/practice/${item.id}">Take quiz ${icon('ArrowRight', 16)}</a></div>
  <ol>${item.steps.map((step) => `<li>${step}</li>`).join('')}</ol>
  <div class="detail"><div><h3>When to use it</h3><p>${item.use}</p></div><div><h3>Try it yourself</h3>
  <p>${item.experiment}</p>
  <button class="text-link" id="example">Load [${item.example.join(', ')}] ${icon('ArrowRight', 15)}</button>
  <details><summary>Show answer</summary><p>${item.answer}</p></details></div></div>
  <div class="traits"><span>Stable <b>${item.stable ? 'Yes' : 'No'}</b></span><span>In-place <b>${item.inPlace ? 'Yes' : 'No'}</b></span><a href="/learn/glossary">Glossary</a></div></section>`
}
function comparison(items) {
  const rows = [...properties, 'Stable', 'In-place', 'When to use it']
  return `<section class="card table"><h2>${icon('Columns2')}Side by side</h2><table>
    <thead><tr><th>Property</th>${items.map((l) => `<th><a href="/sort/${l.id}">${l.name}</a></th>`).join('')}</tr></thead>
    <tbody>${rows.map((title, i) => `<tr><th>${title}</th>${items.map((l) => `<td>${[...l.cost, l.stable ? 'Yes' : 'No', l.inPlace ? 'Yes' : 'No', l.use][i]}</td>`).join('')}</tr>`).join('')}</tbody>
    </table><p>Each tick advances both algorithms by one recorded step. Writes count assignments to the main array only. Playback time measures the animation, not CPU speed.</p>
    ${items
      .filter((l) => l.note)
      .map((l) => `<p>${l.name} · ${l.note}</p>`)
      .join('')}</section>`
}

function editArray(apply) {
  modal(
    'Edit array',
    `<form><p>Enter 2–100 whole numbers from 1 to 100, separated by commas or spaces.</p>
 <textarea aria-label="Array values" rows="4" autofocus>${input.join(', ')}</textarea>
 <div class="row presets">${['Random', 'Sorted', 'Nearly sorted', 'Reverse', 'Duplicates'].map((s) => `<button type="button">${s}</button>`).join('')}</div>
 <p id="error" role="alert"></p><button class="primary">Apply array</button></form>`,
  )
  const field = $('textarea')
  dialog.querySelectorAll('.presets button').forEach(
    (btn, i) =>
      (btn.onclick = () => {
        field.value = generate(
          input.length,
          ['random', 'sorted', 'nearly', 'reverse', 'duplicates'][i],
        ).join(', ')
        $('#error').textContent = ''
      }),
  )
  $('form').onsubmit = (e) => {
    e.preventDefault()
    const values = parseInput(field.value)
    if (!values) {
      $('#error').textContent = 'Use 2–100 integers between 1 and 100. Check for empty values.'
      return
    }
    dialog.close()
    apply(values)
  }
}
function fillRange(el) {
  el.style.setProperty('--percent', ((el.value - el.min) / (el.max - el.min)) * 100 + '%')
}

export function visualizer(items, onProgress, navigate) {
  const [item, other] = items
  const actions = `<div class="row actions"><button id="edit">${icon('SquarePen', 17)}Edit array</button><button id="shuffle">${icon('Shuffle', 17)}Shuffle</button></div>`
  const title = other ? '<h1>Compare algorithms</h1>' : picker(item) + badge(item)
  main.innerHTML =
    `<div class="page-heading"><div><div class="row title">${title}</div>
   <p>${other ? 'Run two algorithms on the same array, one step at a time.' : item.summary}</p></div>${actions}</div>` +
    (other
      ? `<div class="duo">${items.map((l, i) => `<section class="card">${picker(l, items[1 - i].id)}${chart(true)}</section>`).join('')}</div>
 <section class="card wide">${controls()}</section>${comparison(items)}`
      : `<div class="workspace"><section class="card visual">${chart()}${controls()}</section>${guide(item)}</div>${notes(item)}`)
  main.querySelectorAll('.picker button').forEach((trigger, i) =>
    connectDropdown(trigger, (value) => {
      if (value === items[i].id) return
      const ids = items.map((l) => l.id)
      ids[i] = value
      navigate((other ? '/compare/' : '/sort/') + ids.join('/'))
      main.querySelectorAll('.picker button')[i].focus({ preventScroll: true })
    }),
  )
  const showCode = other ? null : connectGuide(item)
  const play = $('#play'),
    seek = $('#seek'),
    size = $('#size')
  const charts = [...main.querySelectorAll('.plot')]
  let runs,
    draw,
    last,
    pos,
    timer,
    credited,
    expanded = false
  function update(index) {
    pos = Math.min(last, Math.max(0, index))
    runs.forEach((run, i) => {
      const frame = run[Math.min(pos, run.length - 1)]
      draw[i](frame)
      showCode?.(frame)
    })
    seek.value = pos
    fillRange(seek)
    $('#steps').innerHTML = `Step <b>${pos + 1}</b> / ${last + 1}`
    $('#prev').disabled = pos === 0
    $('#next').disabled = pos === last
    if (pos === last) {
      pause()
      if (!credited) {
        credited = true
        if (!complete(items))
          notify('Storage unavailable. Progress is saved for this session only.')
        onProgress()
      }
    }
    const state = timer ? 'Pause' : pos === last ? 'Replay' : pos ? 'Resume' : 'Play'
    play.classList.toggle('replay', state === 'Replay')
    play.innerHTML = icon(timer ? 'Pause' : pos === last ? 'RotateCcw' : 'Play', 17) + state
  }
  function pause() {
    clearTimeout(timer)
    timer = null
  }
  function stop() {
    pause()
    update(pos)
  }
  function tick() {
    // Batch steps that would otherwise be faster than the display refresh rate.
    const delay = Math.min(640, 50000 / last) / speed
    const stride = Math.ceil(16 / delay)
    timer = setTimeout(() => {
      update(pos + stride)
      if (timer) tick()
    }, delay * stride)
  }
  function toggle() {
    if (timer) {
      stop()
      return
    }
    if (pos === last) {
      pos = 0
      credited = false
    }
    tick()
    update(pos)
  }
  function seekTo(n) {
    pause()
    update(n)
  }
  function load(values) {
    pause()
    input = values
    credited = false
    runs = items.map((l) => trace(l.id, input))
    draw = charts.map((c) => drawChart(c, input))
    last = Math.max(...runs.map((r) => r.length)) - 1
    seek.max = last
    size.value = input.length
    $('output').textContent = input.length
    fillRange(size)
    update(0)
  }
  function expand() {
    expanded = !expanded
    $('.visual').classList.toggle('expanded', expanded)
    document.body.classList.toggle('locked', expanded)
    const control = $('#expand')
    control.innerHTML = icon(expanded ? 'Minimize' : 'Maximize')
    control.ariaLabel = control.title = expanded ? 'Exit expanded view' : 'Expand chart'
    if (expanded) control.focus()
  }
  if (!other) {
    $('#expand').onclick = expand
    $('#example').onclick = () => {
      load(item.example)
      window.scrollTo(0, 0)
    }
  }
  $('#edit').onclick = () => {
    stop()
    editArray(load)
  }
  $('#shuffle').onclick = () => load(shuffle(input))
  size.oninput = () => {
    stop()
    $('output').textContent = size.value
    fillRange(size)
  }
  size.onchange = () => load(generate(Number(size.value)))
  $('#speed').onchange = (e) => {
    speed = Number(e.target.value)
    if (timer) {
      pause()
      tick()
    }
  }
  play.onclick = toggle
  $('#reset').onclick = () => seekTo(0)
  $('#next').onclick = () => seekTo(pos + 1)
  $('#prev').onclick = () => seekTo(pos - 1)
  seek.oninput = () => seekTo(Number(seek.value))
  function shortcuts(e) {
    if (dialog.open || e.ctrlKey || e.altKey || e.metaKey) return
    if (e.key === 'Escape' && expanded) expand()
    if (e.target.closest('input,select,textarea,summary,.dropdown-trigger')) return
    if (e.key === ' ' && !e.target.closest('button,a')) {
      e.preventDefault()
      toggle()
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      seekTo(pos + (e.key === 'ArrowLeft' ? -1 : 1))
    }
    if (e.key.toLowerCase() === 'r') seekTo(0)
  }
  load(input)
  document.addEventListener('keydown', shortcuts)
  return () => {
    dismissDropdown()
    pause()
    document.body.classList.remove('locked')
    document.removeEventListener('keydown', shortcuts)
  }
}
