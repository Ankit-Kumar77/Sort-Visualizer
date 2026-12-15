import { glossary } from '../content/glossary.js'
import { lessons } from '../content/lessons.js'
import { questions } from '../content/questions.js'
import { shuffle } from '../core/input.js'
import { progress, score } from '../core/progress.js'
import { main, heading, icon, badge, $, notify } from '../ui/shared.js'

const quizScore = (item) => progress.quizScores[item.legacyId]
const watched = (item) => progress.algorithmsCompleted.includes(item.legacyId)
const arrow = icon('ArrowRight', 17)
export function academy(mode) {
  const isQuiz = mode === 'practice'
  main.innerHTML =
    heading(
      isQuiz ? 'Practice' : 'Learn sorting',
      isQuiz
        ? 'Check your understanding with four questions per algorithm. Your best score is saved.'
        : 'Start with neighboring values, then explore partitions, heaps and digit-based sorting.',
      isQuiz ? '' : `<a class="btn" href="#learn/glossary">${icon('BookMarked')}Glossary</a>`,
    ) +
    `<div class="catalog">${lessons
      .map(
        (l) => `<a class="card lesson" href="${isQuiz ? '#practice' : '#visualizer'}/${l.id}">
 <div class="row between">${badge(l)}<span>${isQuiz ? (quizScore(l) != null ? 'Best ' + quizScore(l) + '%' : '4 questions') : l.group}</span></div>
 <h2>${l.name}</h2><p>${l.summary}</p>
 <span class="text-link">${isQuiz ? (quizScore(l) != null ? 'Retake quiz' : 'Start quiz') : watched(l) ? 'Review lesson' : 'Explore lesson'} ${arrow}</span>
 </a>`,
      )
      .join('')}</div>`
}
export function glossaryPage() {
  main.innerHTML =
    heading(
      'Sorting glossary',
      'A reference for the terms and measurements used in SortLab.',
      `<a class="btn" href="#learn">${icon('ArrowLeft')}All lessons</a>`,
    ) +
    `<div class="glossary card">${glossary.map(([term, body]) => `<article><h2>${term}</h2><p>${body}</p></article>`).join('')}</div>`
}
export function progressPage() {
  const scores = Object.values(progress.quizScores)
  const count = progress.algorithmsCompleted.length
  const next = lessons.find((l) => !watched(l))
  main.innerHTML =
    heading(
      'My progress',
      'Lessons and quiz scores are stored in this browser.',
      `<a class="primary btn" href="${next ? '#visualizer/' + next.id : '#practice'}">${next ? 'Continue learning' : 'Practice'} ${arrow}</a>`,
    ) +
    `<div class="stats">${[
      ['Lessons completed', count + ' / 8'],
      ['Visualizations', progress.totalVisualizationsWatched],
      ['Quizzes completed', scores.length + ' / 8'],
      [
        'Average best score',
        scores.length ? Math.round(scores.reduce((a, b) => a + b) / scores.length) + '%' : '—',
      ],
    ]
      .map(([label, value]) => `<div class="card"><p>${label}</p><strong>${value}</strong></div>`)
      .join('')}</div>
 <div class="card table"><h2>${icon('Trophy')}Learning record</h2><table><thead><tr><th>Algorithm</th><th>Lesson</th><th>Best score</th><th>Practice</th></tr></thead><tbody>
 ${lessons.map((l) => `<tr><th><a href="#visualizer/${l.id}">${l.name}</a></th><td>${watched(l) ? 'Completed' : 'Not finished'}</td><td>${quizScore(l) != null ? quizScore(l) + '%' : '—'}</td><td><a class="text-link" href="#practice/${l.id}">Quiz ${arrow}</a></td></tr>`).join('')}</tbody></table></div>`
}

export function quiz(item) {
  const list = questions[item.id]
  let index = 0,
    correct = 0
  main.innerHTML = `<div class="quiz"><a class="text-link" href="#practice">${icon('ArrowLeft')}All quizzes</a><h1>${item.name}</h1><section class="card" tabindex="-1"></section></div>`
  const box = $('.quiz section')
  function render() {
    if (index === list.length) {
      const percent = Math.round((correct / list.length) * 100)
      if (!score(item, percent))
        notify('Storage unavailable. Scores are saved for this session only.')
      box.innerHTML = `<h2>${icon('Trophy', 24)} ${correct} of ${list.length} correct</h2><p>You scored ${percent}%. Your best score is ${quizScore(item)}%.</p><div class="row actions"><button id="again">Try again</button><a class="btn" href="#visualizer/${item.id}">Review lesson</a><a class="primary btn" href="#progress">My progress ${arrow}</a></div>`
      $('#again').onclick = () => {
        index = correct = 0
        render()
      }
      box.focus()
      return
    }
    const [question, answer, b, c, reason] = list[index]
    const options = shuffle([answer, b, c])
    box.innerHTML = `<p>Question ${index + 1} of ${list.length}</p><h2>${question}</h2>
   ${options.map((o) => `<button class="option">${o}</button>`).join('')}<div role="status" id="feedback"></div>`
    box.focus()
    const buttons = [...box.querySelectorAll('button')]
    buttons.forEach(
      (btn, i) =>
        (btn.onclick = () => {
          const right = options[i] === answer
          if (right) correct++
          buttons.forEach((el, j) => {
            el.disabled = true
            if (options[j] === answer) el.classList.add('success')
          })
          if (!right) btn.classList.add('error')
          $('#feedback').innerHTML =
            `<p><strong>${right ? 'Correct!' : 'Correct answer — ' + answer + '.'}</strong> ${reason}</p><button class="primary">${index === list.length - 1 ? 'See results' : 'Next question'} ${arrow}</button>`
          $('#feedback button').onclick = () => {
            index++
            render()
          }
          $('#feedback button').focus()
        }),
    )
  }
  render()
}
