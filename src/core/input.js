export function shuffle(input) {
  const copy = input.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function parseInput(text) {
  const tokens = text.trim().split(/\s*,\s*|\s+/)
  if (
    tokens.length < 2 ||
    tokens.length > 100 ||
    !tokens.every((t) => /^\d+$/.test(t) && Number(t) >= 1 && Number(t) <= 100)
  )
    return null
  return tokens.map(Number)
}

export function generate(size, pattern = 'random') {
  const a = Array.from({ length: size }, () => Math.floor(Math.random() * 93) + 7)
  if (pattern === 'random') return a
  if (pattern === 'duplicates') return a.map((v) => 20 * (1 + (v % 5)))
  a.sort((a, b) => a - b)
  if (pattern === 'reverse') a.reverse()
  if (pattern === 'nearly') {
    const i = Math.floor(size / 2)
    ;[a[i], a[i - 1]] = [a[i - 1], a[i]]
  }
  return a
}
