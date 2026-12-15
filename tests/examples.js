import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { lessons } from '../src/content/lessons.js'

const output = resolve('output/examples')
mkdirSync(output, { recursive: true })
const compiler = process.env.CXX || 'g++'
const python = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3')
const run = (cmd, ...args) => execFileSync(cmd, args, { encoding: 'utf8', windowsHide: true })
const runners = {
  python: (path) => run(python, path + '/main.py'),
  java: (path) => run('java', path + '/Main.java'),
  cpp: (path) => {
    const target = resolve(output, process.platform === 'win32' ? 'sort.exe' : 'sort')
    const flags = /zig(\.exe)?$/i.test(compiler) ? ['c++'] : []
    run(compiler, ...flags, '-std=c++17', path + '/main.cpp', '-o', target)
    return run(target)
  },
}

for (const [language, execute] of Object.entries(runners)) {
  if (process.argv[2] && process.argv[2] !== language) continue
  for (const lesson of lessons) {
    const printed = execute('src/content/examples/' + lesson.id)
    const values = printed.match(/-?\d+/g)?.map(Number)
    assert.deepEqual(
      values,
      lesson.example.toSorted((a, b) => a - b),
      language + ' ' + lesson.name,
    )
    console.log('Passed', language, lesson.name)
  }
}
