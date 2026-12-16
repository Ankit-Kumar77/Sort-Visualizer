import { example } from '../core/example.js'
import source from '../core/algorithms.js?raw'
import { $, button, dialog, icon, modal, notify, properties } from './shared.js'
import { connectDropdown, dropdown } from './dropdown.js'

const sources = import.meta.glob('../content/examples/*/*.{py,cpp,java}', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const languages = {
  JavaScript: (id) => example(source, id),
  Java: (id) => sources[`../content/examples/${id}/Main.java`],
  'C++': (id) => sources[`../content/examples/${id}/main.cpp`],
  Python: (id) => sources[`../content/examples/${id}/main.py`],
}
const marks = { JavaScript: 'JS', Java: icon('Coffee', 16), 'C++': 'C++', Python: 'Py' }
// Keep the selected tab and language when moving from one lesson to another.
let language = 'JavaScript'
let showingCode = false

function highlight(line) {
  const escaped = line.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  if (/^\s*(# |\/\/)/.test(line)) return `<span class="comment">${escaped}</span>`
  return escaped.replace(
    /\b(for|while|if|not|to|down|break|return|else|function|const|let|of|swap|false|true|True|False|def|in|and|or|import|class|public|static|void|int|long|bool|boolean|new|auto|include|static_cast)\b|\b(\d+)\b|\b(A|a|std|vector|String|List|ArrayList|range|len|print|Arrays)\b/g,
    (word, keyword, number) =>
      `<span class="${keyword ? 'kw' : number ? 'num' : 'arr'}">${word}</span>`,
  )
}
export function guide(item) {
  const choices = Object.keys(languages).map((name) => ({
    name,
    value: name,
    selected: name === language,
    prefix: `<span class="language-mark" aria-hidden="true">${marks[name]}</span>`,
  }))
  return `<aside class="guide">
  <section class="card listing">
    <div class="tabs"> <button id="pseudo" aria-pressed="true">${icon('ListTree')}Pseudocode</button>
    <div class="language">
      <button id="implementation" aria-pressed="false">${icon('CodeXml')}<span>${language}</span></button>
      ${dropdown('languages', 'Code language', '', choices)}
    </div>
    <div class="code-actions">
      ${button('copy', 'Copy code', 'Copy')}
      ${button('expand-code', 'Expand code', 'Maximize')}
    </div></div>
    <pre tabindex="0" aria-label="Algorithm listing"><code></code></pre>
    <div class="explanation">${icon('Lightbulb', 20)}<span id="explain"></span></div>
  </section>
  <section class="card complexity">
    <div class="row between"><h2>${icon('Clock3', 19)}Complexity</h2><a class="icon" href="/learn/glossary" aria-label="About complexity" title="About complexity">${icon('Info', 17)}</a></div>
    <div class="costs">${properties.map((label, i) => `<div>${label}<strong>${item.cost[i]}</strong></div>`).join('')}</div>
    ${item.note ? `<p class="small">${item.note}</p>` : ''}
  </section></aside>`
}

export function connectGuide(item) {
  let line = 0,
    active,
    content
  function selectLine(n) {
    line = n
    active?.classList.remove('current')
    active = $('code').children[(line || item.pseudo.split('\n').length) - 1]
    if (!showingCode && active) {
      active.classList.add('current')
      const box = $('pre')
      if (
        active.offsetTop < box.scrollTop ||
        active.offsetTop + active.offsetHeight > box.scrollTop + box.clientHeight
      )
        box.scrollTop = active.offsetTop - box.clientHeight / 2
    }
  }
  function display(code) {
    showingCode = code
    content = code ? languages[language](item.id).trimEnd() : item.pseudo
    $('#pseudo').ariaPressed = String(!code)
    $('#implementation').ariaPressed = String(code)
    $('#implementation span').textContent = language
    $('#expand-code').hidden = !code
    $('pre').ariaLabel = code ? language + ' example' : 'Pseudocode'
    $('code').classList.toggle('source', code)
    $('code').innerHTML = content
      .split('\n')
      .map(
        (line, i) =>
          `<span class="line"><i aria-hidden="true">${i + 1}</i><span>${highlight(line)}</span></span>`,
      )
      .join('')
    $('pre').scrollTo(0, 0)
    selectLine(line)
  }
  $('#pseudo').onclick = () => display(false)
  $('#implementation').onclick = () =>
    showingCode ? $('.language .dropdown-trigger').click() : display(true)
  connectDropdown($('.language .dropdown-trigger'), (value) => {
    language = value
    display(true)
  })
  async function copy() {
    const feedback = (message) => {
      if (dialog.open && $('#copy-status')) $('#copy-status').textContent = message
      else notify(message)
    }
    try {
      await navigator.clipboard.writeText(content)
      feedback('Copied to clipboard')
    } catch {
      feedback('Select the code to copy it manually.')
    }
  }
  $('#copy').onclick = copy
  $('#expand-code').onclick = () => {
    modal(
      `${item.name} · ${language}`,
      `
      <pre tabindex="0" aria-label="Full example"><code>${content.split('\n').map(highlight).join('\n')}</code></pre>
      <div class="row between"><span id="copy-status" role="status"></span>
      <button id="copy-full">${icon('Copy', 16)}Copy code</button></div>`,
    )
    $('#copy-full').onclick = copy
    dialog.addEventListener(
      'close',
      () => {
        if (!dialog.open) dialog.replaceChildren()
      },
      { once: true },
    )
  }
  display(showingCode)
  return (frame) => {
    $('#explain').textContent = frame.message
    selectLine(frame.line)
  }
}
