import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { trace } from '../src/core/trace.js'
import { parseInput, shuffle } from '../src/core/input.js'
import { example } from '../src/core/example.js'
import { lessons } from '../src/content/lessons.js'
import { questions } from '../src/content/questions.js'

test('shuffle preserves every input value, including duplicates', () => {
  const input = Object.freeze([3, 3, 7, 8, 9, 100])
  assert.deepEqual(
    shuffle(input).sort((a, b) => a - b),
    input,
  )
})

const source = readFileSync(new URL('../src/core/algorithms.js', import.meta.url), 'utf8')
const ascending = Array.from({ length: 100 }, (_, i) => i + 1)
const inputs = [
  [1, 1],
  [100, 1],
  [4, 3, 7, 3, 1, 10, 100, 10],
  ascending,
  ascending.toReversed(),
  Array(25).fill(77),
]
for (const lesson of lessons) {
  test(lesson.name + ' matches numeric sorting and keeps its input intact', () => {
    const code = example(source, lesson.id)
    assert.doesNotMatch(code, /record/)
    const sort = Function('return ' + code)()
    for (const input of [...inputs, lesson.example]) {
      const before = input.slice()
      const expected = input.toSorted((a, b) => a - b)
      const frames = trace(lesson.id, input)
      assert.deepEqual(input, before)
      assert.deepEqual([...frames.at(-1).values], expected)
      assert.deepEqual(sort(input.slice()), expected)
      assert.equal(frames.at(-1).fixed.size, input.length)
      for (const frame of frames) {
        assert.ok(frame.line >= 0 && frame.line <= lesson.pseudo.split('\n').length)
        assert.ok(frame.active.every((i) => i >= 0 && i < input.length))
        for (const i of frame.fixed) assert.equal(frame.values[i], expected[i])
      }
    }
  })
  test(lesson.name + ' quiz has distinct choices and feedback', () => {
    const quiz = questions[lesson.id]
    assert.equal(quiz.length, 4)
    quiz.forEach(([prompt, a, b, c, feedback]) => {
      assert.equal(new Set([a, b, c]).size, 3)
      assert.ok(prompt && feedback && a && b && c)
    })
  })
}
test('operation counts and intermediate frames are accurate', () => {
  const run = trace('bubble', [3, 2, 1])
  assert.deepEqual([...run[0].values], [3, 2, 1])
  assert.deepEqual([...run[1].values], [2, 3, 1])
  assert.equal(run[1].writes, 2)
  assert.equal(run.at(-1).swaps, 3)
  assert.equal(run.at(-1).comparisons, 3)
  assert.equal(trace('bubble', ascending).at(-1).comparisons, 99)
  assert.equal(trace('selection', ascending).at(-1).comparisons, 4950)
  assert.equal(trace('counting', ascending).at(-1).comparisons, 0)
  assert.equal(trace('radix', ascending).at(-1).writes, 300)
})
test('custom input accepts only 2–100 integers in range, with commas or whitespace', () => {
  assert.deepEqual(parseInput(' 1, 2  100\n7 '), [1, 2, 100, 7])
  assert.deepEqual(parseInput(ascending.join(',')), ascending)
  for (const input of [
    '1',
    '',
    '2,,3',
    '0,3',
    '-1,2',
    '3,2.5',
    '3,101',
    '1e1,4',
    '2,3,',
    Array(101).fill(1).join(','),
  ])
    assert.equal(parseInput(input), null)
})
