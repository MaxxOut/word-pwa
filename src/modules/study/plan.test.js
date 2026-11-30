import { describe, it, expect } from 'vitest'
import { buildPlan, vowelGaps, hasVowels } from './domain.js'

// как в stages.js, без компонентов
const STAGES = ['intro', 'direct', 'reverse', 'vowels', 'constructor', 'listen', 'input']
  .map(key => ({ key, byWords: key === 'vowels' }))

const words = [{ id: 1, word: 'cat' }, { id: 2, word: 'hmm' }]
const keys  = plan => plan.map(s => `${s.stage.key}:${s.words.map(w => w.id).join(',')}`)

describe('план занятия', () => {
  it('по этапам — каждый этап по всем словам, без «Гласных»', () => {
    const plan = buildPlan(STAGES, words, 'stages')
    expect(plan.every(s => s.words === words && !s.word)).toBe(true)
    expect(plan.map(s => s.stage.key)).not.toContain('vowels')
  })

  it('по словам — блок каждого слова, потом переводы всех', () => {
    const on = STAGES.filter(s => s.key !== 'listen')
    expect(keys(buildPlan(on, words, 'words'))).toEqual([
      'intro:1', 'vowels:1', 'constructor:1', 'input:1',
      'intro:2', 'constructor:2', 'input:2', // в «hmm» нет гласных
      'direct:1,2', 'reverse:1,2',
    ])
  })

  it('выключенные этапы пропускаются', () => {
    const on = STAGES.filter(s => ['vowels', 'direct'].includes(s.key))
    expect(keys(buildPlan(on, words, 'words'))).toEqual(['vowels:1', 'direct:1,2'])
  })
})

describe('гласные', () => {
  it('места гласных, y и умлауты — тоже', () => {
    expect(vowelGaps('table')).toEqual([1, 4])
    expect(vowelGaps('Mädchen')).toEqual([1, 5])
    expect(vowelGaps('sky')).toEqual([2])
    expect(hasVowels('hmm')).toBe(false)
  })
})
