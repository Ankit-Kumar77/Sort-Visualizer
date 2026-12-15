// The first argument of each optional trace call is a 1-based pseudocode line.
// Keep each call on its own statement so the code viewer can omit it.
export function bubbleSort(a, record) {
  for (let end = a.length - 1; end > 0; end--) {
    let swapped = false
    for (let j = 0; j < end; j++) {
      record?.(
        4,
        'compare',
        [j, j + 1],
        `Compare ${a[j]} and ${a[j + 1]}. ${a[j] > a[j + 1] ? 'The left value is larger, so swap them next.' : 'They are already in order.'}`,
      )
      if (a[j] > a[j + 1]) {
        ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
        record?.(
          5,
          'swap',
          [j, j + 1],
          `Swap the pair. ${a[j + 1]} moves one position to the right.`,
        )
        swapped = true
      }
    }
    record?.(
      7,
      'mark',
      [],
      `${a[end]} is in its final position. ${swapped ? 'Shorten the next pass.' : 'No swaps were needed.'}`,
      end,
    )
    if (!swapped) break
  }
  return a
}

export function selectionSort(a, record) {
  for (let i = 0; i < a.length - 1; i++) {
    let min = i
    record?.(2, 'focus', [min], `Start with ${a[min]} as the smallest remaining value.`)
    for (let j = i + 1; j < a.length; j++) {
      record?.(
        4,
        'compare',
        [min, j],
        `Compare ${a[j]} with ${a[min]}. ${a[j] < a[min] ? 'Update the minimum.' : 'Keep the current minimum.'}`,
      )
      if (a[j] < a[min]) min = j
    }
    if (min !== i) {
      ;[a[i], a[min]] = [a[min], a[i]]
      record?.(6, 'swap', [i, min], `Move the minimum, ${a[i]}, to index ${i}.`)
    }
    record?.(7, 'mark', [], `Index ${i} now holds its final value, ${a[i]}.`, i)
  }
  return a
}

export function insertionSort(a, record) {
  for (let i = 1; i < a.length; i++) {
    let j = i
    record?.(2, 'focus', [j], `Insert ${a[j]} into the ordered section to its left.`)
    while (j > 0) {
      record?.(
        4,
        'compare',
        [j - 1, j],
        `Compare ${a[j - 1]} and ${a[j]}. ${a[j - 1] <= a[j] ? 'Stop here.' : 'Move the smaller value left.'}`,
      )
      if (a[j - 1] <= a[j]) break
      ;[a[j - 1], a[j]] = [a[j], a[j - 1]]
      record?.(5, 'swap', [j - 1, j], `Move ${a[j - 1]} left past ${a[j]}.`)
      j--
    }
  }
  return a
}

export function mergeSort(a, record) {
  function sort(lo, hi) {
    if (hi - lo <= 1) return
    const mid = Math.floor((lo + hi) / 2)
    record?.(2, 'focus', [lo, hi - 1], `Split indices ${lo}–${hi - 1} just before index ${mid}.`)
    sort(lo, mid)
    sort(mid, hi)
    const merged = []
    let i = lo,
      j = mid
    while (i < mid && j < hi) {
      record?.(
        5,
        'compare',
        [i, j],
        `Compare ${a[i]} and ${a[j]}. Append ${Math.min(a[i], a[j])} to the buffer.`,
      )
      merged.push(a[i] <= a[j] ? a[i++] : a[j++])
    }
    merged.push(...a.slice(i, mid), ...a.slice(j, hi))
    for (let k = lo; k < hi; k++) {
      a[k] = merged[k - lo]
      record?.(
        7,
        'write',
        [k],
        `Copy ${a[k]} from the merge buffer to index ${k}.`,
        hi - lo === a.length ? k : undefined,
      )
    }
  }
  sort(0, a.length)
  return a
}

export function quickSort(a, record) {
  function sort(lo, hi) {
    if (lo >= hi) {
      if (lo === hi) {
        record?.(1, 'mark', [], `${a[lo]} is alone in this partition and is now fixed.`, lo)
      }
      return
    }
    const pivot = a[hi]
    record?.(2, 'focus', [hi], `Choose ${pivot}, the last value in this partition, as the pivot.`)
    let p = lo
    for (let j = lo; j < hi; j++) {
      record?.(
        5,
        'compare',
        [j, hi],
        `${a[j]} ${a[j] < pivot ? 'belongs to the left of' : 'is at least as large as'} pivot ${pivot}.`,
      )
      if (a[j] < pivot) {
        if (p !== j) {
          ;[a[p], a[j]] = [a[j], a[p]]
          record?.(6, 'swap', [p, j], `Move ${a[p]} into the smaller partition.`)
        }
        p++
      }
    }
    if (p !== hi) {
      ;[a[p], a[hi]] = [a[hi], a[p]]
      record?.(7, 'swap', [p, hi], `Swap the pivot into index ${p}.`)
    }
    record?.(8, 'mark', [], `Pivot ${pivot} is fixed. Sort each side independently.`, p)
    sort(lo, p - 1)
    sort(p + 1, hi)
  }
  sort(0, a.length - 1)
  return a
}

export function heapSort(a, record) {
  function sift(root, size) {
    while (2 * root + 1 < size) {
      let child = 2 * root + 1
      if (child + 1 < size) {
        record?.(
          6,
          'compare',
          [child, child + 1],
          `Select the larger child of ${a[root]} from ${a[child]} and ${a[child + 1]}.`,
        )
        if (a[child + 1] > a[child]) child++
      }
      record?.(
        7,
        'compare',
        [root, child],
        `Compare parent ${a[root]} with child ${a[child]}. ${a[root] >= a[child] ? 'Heap order holds.' : 'The child must rise.'}`,
      )
      if (a[root] >= a[child]) break
      ;[a[root], a[child]] = [a[child], a[root]]
      record?.(8, 'swap', [root, child], `Lift ${a[root]} and continue from index ${child}.`)
      root = child
    }
  }
  for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) {
    sift(i, a.length)
  }
  for (let end = a.length - 1; end > 0; end--) {
    ;[a[0], a[end]] = [a[end], a[0]]
    record?.(3, 'swap', [0, end], `Extract the largest remaining value, ${a[end]}, from the heap.`)
    record?.(4, 'mark', [], `Fix ${a[end]} at index ${end}. Restore the smaller heap.`, end)
    sift(0, end)
  }
  return a
}

export function countingSort(a, record) {
  const counts = Array(Math.max(...a) + 1).fill(0)
  for (let i = 0; i < a.length; i++) {
    counts[a[i]]++
    record?.(3, 'focus', [i], `Count ${a[i]}. Its frequency is now ${counts[a[i]]}.`)
  }
  for (let k = 1; k < counts.length; k++) {
    counts[k] += counts[k - 1]
  }
  const output = []
  for (let i = a.length - 1; i >= 0; i--) {
    output[--counts[a[i]]] = a[i]
    record?.(6, 'focus', [i], `Cumulative counts put ${a[i]} at output index ${counts[a[i]]}.`)
  }
  for (let i = 0; i < a.length; i++) {
    a[i] = output[i]
    record?.(7, 'write', [i], `Copy ${a[i]} to its final position at index ${i}.`, i)
  }
  return a
}

export function radixSort(a, record) {
  const max = Math.max(...a)
  for (let place = 1; place <= max; place *= 10) {
    const buckets = Array.from({ length: 10 }, () => [])
    for (let i = 0; i < a.length; i++) {
      const digit = Math.floor(a[i] / place) % 10
      buckets[digit].push(a[i])
      record?.(
        5,
        'focus',
        [i],
        `The ${place}s digit of ${a[i]} is ${digit}. Add it to bucket ${digit}.`,
      )
    }
    let i = 0
    for (const bucket of buckets) {
      for (const value of bucket) {
        a[i] = value
        record?.(
          7,
          'write',
          [i],
          `Collect ${value} in bucket order for the ${place}s place.`,
          place * 10 > max ? i : undefined,
        )
        i++
      }
    }
  }
  return a
}
