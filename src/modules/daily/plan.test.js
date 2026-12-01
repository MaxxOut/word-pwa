import { describe, it, expect } from 'vitest'
import { buildDay, stepRoute } from './plan.js'

const steps = [
  { id: 'repeat', count: ({ due }) => due, to: { name: 'repeat' } },
  { id: 'learn', count: () => 5, to: { name: 'study', query: { order: 'words' } } },
  { id: 'grammar', to: { name: 'grammar' } },
]

describe('Занятие дня', () => {
  it('нечего повторить — шаг пустой и не считается', () => {
    const day = buildDay(steps, { due: 0 }, [])
    expect(day.steps.map(s => s.state)).toEqual(['empty', 'todo', 'todo'])
    expect([day.done, day.total, day.next.id]).toEqual([0, 2, 'learn'])
  })

  it('пройденные — по порядку, следующий — первый непройденный', () => {
    const day = buildDay(steps, { due: 3 }, ['learn'])
    expect([day.done, day.total, day.next.id]).toEqual([1, 3, 'repeat'])
    expect(buildDay(steps, { due: 3 }, ['repeat', 'learn', 'grammar']).next).toBeNull()
  })

  it('маршрут шага — с ?daily, свои параметры сохраняются', () => {
    expect(stepRoute(steps[1])).toEqual({ name: 'study', query: { order: 'words', daily: 1 } })
  })
})
