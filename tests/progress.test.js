import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons } from '../src/content/lessons.js'
import { loadProgress, complete, score, progress } from '../src/core/progress.js'
test('legacy progress survives upgrades and invalid entries are ignored', () => {
  let current = JSON.stringify({
    algorithmsCompleted: ['1', 1, 2, 99],
    quizScores: { 1: 80, 2: 'bad', 8: 110 },
  })
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: () => current,
      setItem: (_, value) => {
        current = value
      },
    },
  })
  try {
    const saved = loadProgress()
    assert.deepEqual(saved.algorithmsCompleted, [1, 2])
    assert.deepEqual(saved.quizScores, { 1: 80 })
    Object.assign(progress, saved)
    complete([lessons[0], lessons[3]])
    score(lessons[0], 50)
    score(lessons[3], 100)
    assert.deepEqual(loadProgress().algorithmsCompleted, [1, 2, 4])
    assert.deepEqual(loadProgress().quizScores, { 1: 80, 4: 100 })
    current = '{'
    assert.deepEqual(loadProgress().algorithmsCompleted, [])
  } finally {
    delete globalThis.localStorage
  }
})
