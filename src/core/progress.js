const key = 'algorithmAcademyProgress'
export function loadProgress() {
  let data = {}
  try {
    data = JSON.parse(localStorage.getItem(key)) || {}
  } catch {
    /* Storage can be disabled. */
  }
  const ids = Array.isArray(data.algorithmsCompleted) ? data.algorithmsCompleted : []
  return {
    ...data,
    algorithmsCompleted: [
      ...new Set(ids.map(Number).filter((id) => Number.isInteger(id) && id >= 1 && id <= 8)),
    ],
    quizScores: Object.fromEntries(
      Object.entries(data.quizScores || {}).filter(
        ([id, v]) => /^[1-8]$/.test(id) && Number.isFinite(v) && v >= 0 && v <= 100,
      ),
    ),
    totalVisualizationsWatched: Number.isSafeInteger(data.totalVisualizationsWatched)
      ? data.totalVisualizationsWatched
      : 0,
    theme: data.theme === 'light' ? 'light' : 'dark',
  }
}
export const progress = loadProgress()
export function save() {
  try {
    localStorage.setItem(key, JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}
export function complete(items) {
  progress.totalVisualizationsWatched++
  progress.algorithmsCompleted = [
    ...new Set([...progress.algorithmsCompleted, ...items.map((l) => l.legacyId)]),
  ]
  return save()
}
export function score(item, percent) {
  progress.quizScores[item.legacyId] = Math.max(progress.quizScores[item.legacyId] || 0, percent)
  return save()
}
