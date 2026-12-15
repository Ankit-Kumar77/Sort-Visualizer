const linear = 'O(n)',
  log = 'O(n log n)',
  square = 'O(n²)',
  constant = 'O(1)'
const count = 'O(n + k)',
  radix = 'O(d(n + b))'

// Keep legacy IDs in order so existing Algorithm Academy results still match.
export const lessons = [
  {
    id: 'bubble',
    level: 'Beginner',
    group: 'Elementary',
    summary: 'Compare adjacent elements and swap them until the array is sorted.',
    cost: [linear, square, square, constant],
    stable: true,
    inPlace: true,
    pseudo: `for end = n − 1 down to 1
  swapped = false
  for j = 0 to end − 1
    if A[j] > A[j + 1]
      swap A[j], A[j + 1]
      swapped = true
  if not swapped: break
return A`,
    steps: [
      'Start on the left and compare two neighbors.',
      'Swap them if the left value is larger. Each pass pushes the largest remaining value to the right.',
      'Skip the sorted tail. Stop after a full pass with no swaps.',
    ],
    use: 'Useful for demonstrating inversions. On already sorted input, one pass is enough. A small value at the far right can take many passes to reach the front.',
    example: [2, 3, 4, 5, 1],
    experiment: 'Follow the 1. How far can it travel left in a single pass?',
    answer:
      'Just one position. The scan moves right after each comparison, leaving the 1 behind until the next pass.',
  },
  {
    id: 'selection',
    level: 'Beginner',
    group: 'Elementary',
    summary: 'Find the smallest remaining element and move it to the front.',
    cost: [square, square, square, constant],
    stable: false,
    inPlace: true,
    pseudo: `for i = 0 to n − 2
  min = i
  for j = i + 1 to n − 1
    if A[j] < A[min]
      min = j
  if min ≠ i: swap A[i], A[min]
  mark i as sorted
return A`,
    steps: [
      'Treat the first unsorted value as the minimum.',
      'Check the rest of the array for a smaller value.',
      'Swap the minimum into the first open position and repeat one position farther right.',
    ],
    use: 'Choose this for tiny inputs when writes are expensive. At most n − 1 swaps are needed, but each minimum still requires a full scan.',
    example: [4, 4, 1, 3],
    experiment: 'Label the two 4s A and B. Which one comes first after the first swap?',
    answer:
      'B comes first. The swap sends A past B, showing why selection sort can change the order of equal keys.',
  },
  {
    id: 'insertion',
    level: 'Beginner',
    group: 'Elementary',
    summary: 'Build an ordered section by inserting one element at a time.',
    cost: [linear, square, square, constant],
    stable: true,
    inPlace: true,
    pseudo: `for i = 1 to n − 1
  j = i
  while j > 0
    if A[j − 1] ≤ A[j]: break
    swap A[j − 1], A[j]
    j = j − 1
return A`,
    steps: [
      'The first item is already ordered by itself.',
      'Take the next item and move it left past larger neighbors.',
      'Stop at an equal or smaller value. The ordered section now contains one more item.',
    ],
    use: 'A good fit for small batches or almost sorted data. Each adjacent swap removes one out-of-order pair. Reverse order creates the most such pairs.',
    example: [1, 2, 3, 5, 4, 6],
    experiment: 'How many swaps fix this nearly sorted array?',
    answer: 'One. Only 5 and 4 are out of order.',
  },
  {
    id: 'merge',
    level: 'Intermediate',
    group: 'Divide and conquer',
    summary: 'Split the array into smaller halves, then merge them in order.',
    cost: [log, log, log, linear],
    stable: true,
    inPlace: false,
    pseudo: `if length ≤ 1: return
split at the midpoint
sort both halves
while both have items
  take the smaller front item
append the remaining items
copy buffer into A
return A`,
    steps: [
      'Divide until each section has one element.',
      'Compare the fronts of two ordered halves. Take the smaller value, choosing the left one on ties.',
      'Append any leftovers and copy the buffer back. Repeat for larger sections.',
    ],
    use: 'Useful when equal keys must keep their order, such as sorting records by a second field. Merging takes linear work per level and needs a temporary buffer.',
    example: [2, 8, 3, 5],
    experiment: 'Which half runs out first during the final merge?',
    answer:
      'The right half. The buffer takes 2, then 3 and 5, and finally appends 8 from the left.',
  },
  {
    id: 'quick',
    level: 'Intermediate',
    group: 'Divide and conquer',
    summary: 'Partition around a pivot, then recursively sort each side.',
    cost: [log, log, square, 'O(log n)*'],
    stable: false,
    inPlace: true,
    note: '*Average stack space. Consistently uneven partitions use O(n) stack space. Partitioning happens in place.',
    pseudo: `if lo ≥ hi: return
pivot = A[hi]
p = lo
for j = lo to hi − 1
  if A[j] < pivot
    swap A[p], A[j]; p++
swap A[p], A[hi]
sort both sides of p
return A`,
    steps: [
      'Pick the last value as the pivot. Track the next spot for a smaller value.',
      'Scan left to right. Move smaller values to the left, then put the pivot between the partitions.',
      'Repeat on each side. The pivot stays fixed.',
    ],
    use: 'Often efficient on shuffled data. This last-pivot version makes uneven partitions on sorted or all-equal inputs. Random pivot selection can reduce the risk on ordered data.',
    example: [1, 2, 3, 4, 5],
    experiment: 'How many values land to the right of the first pivot?',
    answer:
      'Zero. Each call removes just one value, so five elements take 4 + 3 + 2 + 1 comparisons.',
  },
  {
    id: 'heap',
    level: 'Advanced',
    group: 'Heap-based',
    summary: 'Build a max heap and repeatedly move its largest element to the end.',
    cost: [log, log, log, constant],
    stable: false,
    inPlace: true,
    note: 'Time bounds assume distinct keys. With all keys equal this implementation stops each sift early and runs in O(n).',
    pseudo: `build a max heap
for end = n − 1 down to 1
  swap A[0], A[end]
  sift root in smaller heap
sift while children exist
  choose the larger child
  if parent ≥ child: stop
  swap and follow child
return A`,
    steps: [
      'Read the array as a tree. Index i has children at 2i + 1 and 2i + 2.',
      'Starting with the last parent, sift values down until each parent is at least as large as its children.',
      'Swap the root with the last heap item. Shrink the heap and sift the new root down.',
    ],
    use: 'Useful for a predictable worst-case time with little extra memory. Long-distance swaps can reorder ties and access distant parts of memory.',
    example: [3, 9, 7, 1, 2],
    experiment: 'Which value must occupy index 0 before the first extraction?',
    answer:
      '9. A max heap places the largest value at the root, even when the remaining values are only partially ordered.',
  },
  {
    id: 'counting',
    level: 'Intermediate',
    group: 'Distribution',
    summary: 'Count each integer key and use cumulative totals to place values.',
    cost: [count, count, count, count],
    stable: true,
    inPlace: false,
    note: 'k is the number of counters, from zero through the largest key.',
    pseudo: `create k empty counters
for each value v
  count[v]++
compute cumulative counts
for v in reverse order
  output[--count[v]] = v
copy output into A
return A`,
    steps: [
      'Count how often each nonnegative integer occurs.',
      'Add each count to the previous total. Each total marks the end of a group of equal keys.',
      'Read backward, decrement the total and place the item at that index. Copy the result back.',
    ],
    use: 'Good for a compact range such as exam scores from 0 to 100. A few large keys can make the counter array much larger than the input.',
    example: [3, 1, 2, 3, 1],
    experiment: 'What is the cumulative count at key 2?',
    answer:
      'Three values are at most 2. The single 2 goes to index 2, immediately after the two 1s.',
  },
  {
    id: 'radix',
    level: 'Advanced',
    group: 'Distribution',
    summary: 'Group values by digit, moving from the least to the most significant.',
    cost: [radix, radix, radix, 'O(n + b)'],
    stable: true,
    inPlace: false,
    note: 'd is the number of digits in the largest key. b is the base, here 10.',
    pseudo: `find the largest value
for each place from right to left
  create ten buckets
  for each value v
    append v to its digit bucket
  for bucket = 0 to 9
    copy back in arrival order
return A`,
    steps: [
      'Group nonnegative integers by their ones digit.',
      'Collect buckets from 0 to 9 without reordering items inside a bucket.',
      'Repeat for tens, hundreds and any remaining places. Earlier digit ordering breaks ties.',
    ],
    use: 'A good choice for many integer keys with a limited number of digits. Each extra place requires another full pass and the buckets need storage.',
    example: [21, 13, 12, 22],
    experiment: 'What order follows the ones pass?',
    answer:
      '21, 12, 22, 13. The two values ending in 2 stay in their original order until the tens pass.',
  },
].map((item, index) => ({
  ...item,
  legacyId: index + 1,
  name: item.id[0].toUpperCase() + item.id.slice(1) + ' Sort',
}))
export const lookup = (id) => lessons.find((item) => item.id === id)
