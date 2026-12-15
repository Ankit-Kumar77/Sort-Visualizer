import * as algorithms from './algorithms.js'

export function trace(id, input) {
  const a = input.slice()
  const frames = []
  // Share sorted positions across frames until another position becomes final.
  let fixed = new Set()
  let comparisons = 0,
    swaps = 0,
    writes = 0
  function record(line, kind, active, message, index) {
    if (index !== undefined) fixed = new Set(fixed).add(index)
    if (kind === 'compare') comparisons++
    if (kind === 'swap') {
      swaps++
      writes += 2
    }
    if (kind === 'write') writes++
    frames.push({
      line,
      kind,
      active,
      message,
      comparisons,
      swaps,
      writes,
      values: Uint8Array.from(a),
      fixed,
    })
  }
  algorithms[id + 'Sort'](a, record)
  fixed = new Set(a.keys())
  record(0, 'done', [], 'Sorted! Every element is now in its final position.')
  return frames
}
