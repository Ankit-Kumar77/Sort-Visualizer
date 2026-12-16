import { icon, main } from './shared.js'

export function dropdown(id, label, trigger, options) {
  return `<button type="button" class="dropdown-trigger" role="combobox" aria-label="${label}"
    aria-expanded="false" aria-controls="${id}" aria-haspopup="listbox">
    ${trigger}${icon('ChevronDown', 18)}</button>
    <div hidden class="dropdown" id="${id}" role="listbox" aria-label="${label}">
      ${options
        .map(
          ({ value, name, selected, disabled, prefix, detail }) =>
            `<div role="option" id="${id}-${value}" data-value="${value}" aria-label="${name}"
          aria-selected="${!!selected}" ${disabled ? 'aria-disabled="true"' : ''}>
          ${prefix}<span>${name}</span>${detail || ''}${icon('Check', 17)}
        </div>`,
        )
        .join('')}
    </div>`
}

let closeDropdown
export function dismissDropdown() {
  closeDropdown?.()
}

// Cards clip their contents. Put the open list outside them and keep it in the viewport.
function position(trigger, list) {
  const anchor = trigger.getBoundingClientRect()
  const { clientWidth, clientHeight } = document.documentElement
  const below = clientHeight - anchor.bottom - 20
  const above = anchor.top - 20
  const flip = below < list.scrollHeight + 2 && above > below
  const start = trigger.closest('.language')?.getBoundingClientRect().left ?? anchor.left
  list.style.maxHeight = Math.max(0, flip ? above : below) + 'px'
  list.style.left = Math.max(12, Math.min(start, clientWidth - list.offsetWidth - 12)) + 'px'
  list.style.top = (flip ? anchor.top - list.offsetHeight - 8 : anchor.bottom + 8) + 'px'
}

export function connectDropdown(trigger, onChoose) {
  const list = trigger.nextElementSibling
  main.append(list)
  const options = [...list.querySelectorAll('[role="option"]:not([aria-disabled])')]
  const selected = () => list.querySelector('[aria-selected="true"]')
  trigger.ariaDescription = selected().ariaLabel
  let current,
    listeners,
    lastKey = 0,
    query = ''

  function highlight(option, source = 'keyboard') {
    current?.classList.remove('highlight')
    current = option
    current.classList.toggle('highlight', source !== 'initial')
    trigger.setAttribute('aria-activedescendant', current.id)
    if (source !== 'pointer') current.scrollIntoView({ block: 'nearest' })
  }
  function close() {
    if (list.hidden) return
    listeners.abort()
    list.hidden = true
    trigger.ariaExpanded = 'false'
    trigger.removeAttribute('aria-activedescendant')
    closeDropdown = null
    query = ''
  }
  function open() {
    dismissDropdown()
    trigger.focus({ preventScroll: true })
    trigger.ariaExpanded = 'true'
    list.hidden = false
    position(trigger, list)
    highlight(selected(), 'initial')
    closeDropdown = close
    listeners = new AbortController()
    const { signal } = listeners
    const outside = (e) => {
      if (!trigger.contains(e.target) && !list.contains(e.target)) close()
    }
    document.addEventListener('pointerdown', outside, { signal })
    document.addEventListener('focusin', outside, { signal })
    const reposition = () => {
      const rect = trigger.getBoundingClientRect()
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) close()
      else position(trigger, list)
    }
    window.addEventListener('resize', reposition, { signal })
    window.addEventListener('scroll', reposition, { signal })
  }
  function choose(option) {
    if (!options.includes(option)) return
    selected().ariaSelected = 'false'
    option.ariaSelected = 'true'
    trigger.ariaDescription = option.ariaLabel
    close()
    trigger.focus({ preventScroll: true })
    onChoose(option.dataset.value)
  }
  trigger.onclick = () => (list.hidden ? open() : close())
  list.onmousedown = (e) => e.preventDefault()
  list.onclick = (e) => choose(e.target.closest('[role="option"]'))
  list.onpointermove = (event) => {
    const option = event.target.closest('[role="option"]')
    if (event.pointerType === 'mouse' && option !== current && options.includes(option))
      highlight(option, 'pointer')
  }
  trigger.onkeydown = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const key = e.key
    if (key === 'Tab') return close()
    if (key === 'Escape') return close()
    if (key === 'Enter' || key === ' ') {
      e.preventDefault()
      return list.hidden ? open() : choose(current)
    }
    const typed = key.length === 1
    if (!typed && !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return
    e.preventDefault()
    if (list.hidden) open()
    if (typed) {
      query = (e.timeStamp - lastKey < 600 ? query : '') + key.toLowerCase()
      lastKey = e.timeStamp
      const match = options.find((option) => option.ariaLabel.toLowerCase().startsWith(query))
      if (match) highlight(match)
      return
    }
    const next = options.indexOf(current) + (key === 'ArrowUp' ? -1 : 1)
    if (key === 'Home') highlight(options[0])
    else if (key === 'End') highlight(options.at(-1))
    else highlight(options[(next + options.length) % options.length])
  }
}
