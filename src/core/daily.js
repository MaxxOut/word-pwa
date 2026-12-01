// «Занятие дня»: какие шаги пройдены сегодня — по библиотеке, в localStorage; новый день — всё сначала.
// Шаги объявляют модули (поле daily в index.js), а отмечают сами, когда заканчивается их тренировка:
// markDaily(библиотека, шаг). Модуля «Занятие дня» может не быть — тогда отметки просто никто не читает
import { localDate } from '@/shared/utils/dates.js'

const key = libraryId => `daily:${libraryId}`

// пройденные сегодня шаги: ['repeat', 'grammar']
export function dailyDone(libraryId, today = localDate()) {
  try {
    const saved = JSON.parse(localStorage.getItem(key(libraryId)))
    return saved?.date === today ? saved.done : []
  } catch {
    return []
  }
}

export function markDaily(libraryId, step) {
  const done = dailyDone(libraryId)
  if (!libraryId || done.includes(step)) return
  try {
    localStorage.setItem(key(libraryId), JSON.stringify({ date: localDate(), done: [...done, step] }))
  } catch { /* приватный режим и т.п. — шаг просто не отметится */ }
}

// куда идти после тренировки: пришли из «Занятия дня» (?daily) — обратно к нему, иначе — fallback
export function afterTraining(router, route, fallback) {
  return route.query.daily && router.hasRoute('daily') ? { name: 'daily' } : fallback
}
