export const glossary = [
  [
    'Big O',
    'An upper bound on how work grows with input size n. Doubling n roughly doubles linear work, while quadratic work grows about fourfold.',
  ],
  [
    'Time complexity',
    'Best, average and worst cases describe how input order affects the amount of work at a given size. Average cases here assume random permutations of distinct keys for comparison sorts.',
  ],
  [
    'Auxiliary space',
    'Extra storage used while sorting, including recursion and buffers. The visualizer also keeps a separate history so you can rewind.',
  ],
  [
    'Stable sorting',
    'Items with equal keys keep their original order. Imagine sorting students by score while preserving alphabetical order within ties.',
  ],
  [
    'In-place sorting',
    'Values are rearranged within the original array without another full output array. We label Quick Sort in-place and report its recursion stack separately.',
  ],
  [
    'Comparisons, swaps and writes',
    'Comparisons count key-to-key ordering decisions. A swap exchanges two positions and counts as two main-array writes. Buffer writes, index checks and finding a key range are excluded.',
  ],
  [
    'Distribution sorts',
    'Counting and Radix Sort use keys to choose positions or buckets. Zero pairwise comparisons still involves reading, grouping and writing values.',
  ],
  [
    'Reading the chart',
    'The top number is the value. The bottom number is the zero-based index. Amber indicates a comparison or a focused item, pink a swap or write, and green a final position. Narrow bars show details on hover.',
  ],
]
