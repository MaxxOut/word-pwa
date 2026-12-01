// день: шаги из модулей + что сегодня пройдено. Шаг: done — пройден, empty — сегодня нечего (count = 0),
// иначе — впереди. Прогресс — пройденные из тех, что не пустые; next — первый непройденный
export function buildDay(steps, ctx, done) {
  const list = steps.map(step => {
    const count = step.count ? step.count(ctx) : null
    const state = done.includes(step.id) ? 'done' : count === 0 ? 'empty' : 'todo'
    return { ...step, count, state }
  })
  const active = list.filter(s => s.state !== 'empty')
  return {
    steps: list,
    done:  active.filter(s => s.state === 'done').length,
    total: active.length,
    next:  list.find(s => s.state === 'todo') ?? null,
  }
}

// маршрут шага с пометкой «из Занятия дня» — тренировка вернёт сюда
export const stepRoute = step => ({ ...step.to, query: { ...step.to.query, daily: 1 } })
