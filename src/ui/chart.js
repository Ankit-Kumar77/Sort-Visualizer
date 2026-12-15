import { icon, legend, button } from './shared.js'

export function chart(compare = false) {
  return `<div class="plot">
    <div class="metrics">
      ${['Comparisons', 'Swaps', 'Writes'].map((m, i) => `<span title="${['Pairs of keys compared', 'Pairs exchanged', 'Values assigned to the main array'][i]}">${icon(['GitCompareArrows', 'ArrowLeftRight', 'PencilLine'][i], 16)}${m} <b>0</b></span>`).join('')}
      ${compare ? '' : button('expand', 'Expand chart', 'Maximize')}
    </div>
    <div class="chart" role="img"></div>
    ${legend}
    ${compare ? '<div class="summary"></div>' : ''}
 </div>`
}

export function drawChart(container, input) {
  const chart = container.querySelector('.chart')
  const stats = container.querySelectorAll('.metrics b')
  const summary = container.querySelector('.summary')
  const labels = container.querySelectorAll('.legend span')
  const length = input.length,
    max = Math.max(...input)
  chart.style.setProperty('--count', length)
  chart.classList.toggle('dense', length > 24)
  chart.classList.toggle('medium', length > 12)
  chart.classList.toggle('crowded', length > 18)
  chart.innerHTML = input
    .map((_, i) => `<div class="bar"><b></b><small>${i}</small></div>`)
    .join('')
  const bars = [...chart.children]
  return (frame) => {
    const { values, active, kind, fixed, comparisons, swaps, writes } = frame
    labels[1].lastChild.textContent = kind === 'focus' ? 'Focused' : 'Comparing'
    labels[2].lastChild.textContent = kind === 'write' ? 'Writing' : 'Swapping'
    chart.setAttribute('aria-label', `Array ${values.join(', ')}. ${frame.message}`)
    bars.forEach((bar, i) => {
      const name = active.includes(i) ? kind : fixed.has(i) ? 'sorted' : ''
      bar.className = 'bar ' + name
      bar.style.height = (values[i] / max) * 100 + '%'
      bar.firstChild.textContent = values[i]
      bar.title = `Index ${i} · ${values[i]}`
    })
    stats[0].textContent = comparisons
    stats[1].textContent = swaps
    stats[2].textContent = writes
    if (summary) summary.textContent = frame.message
  }
}
