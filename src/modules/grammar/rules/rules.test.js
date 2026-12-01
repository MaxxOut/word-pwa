import { describe, it, expect } from 'vitest'
import { SECTIONS } from './catalog.js'
import { sectionsOf, rulesOf, findRule } from './index.js'
import { tensesOf } from '../tenses/index.js'
import { sayTime, digital } from './en/time.js'

const seeded = (seed = 1) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

describe('правила: каталог', () => {
  it('id правил уникальны в библиотеке и не совпадают с временами', () => {
    for (const lib of Object.keys(SECTIONS)) {
      const ids = [...SECTIONS[lib].flatMap(s => s.rules.map(r => r.id)), ...tensesOf(lib).map(x => x.id)]
      expect(new Set(ids).size).toBe(ids.length)
    }
  })

  it('видны только разделы с готовыми правилами', () => {
    expect(sectionsOf('en').map(s => s.id)).toEqual(['everyday', 'verbs'])
    expect(sectionsOf('de').map(s => s.id)).toEqual(['nouns', 'present'])
    expect(findRule('de', 'plural')?.section).toBe('nouns')
    expect(findRule('de', 'ein-kein')).toBeNull()
  })
})

describe('правила: содержимое', () => {
  const all = Object.keys(SECTIONS).flatMap(lib => rulesOf(lib))

  it('теория и смысл — на ru и uk', () => {
    for (const rule of all) {
      expect(rule.meaning.ru && rule.meaning.uk, rule.id).toBeTruthy()
      for (const block of rule.theory) {
        expect(block.title.ru && block.title.uk, rule.id).toBeTruthy()
        if (block.bullets) expect(block.bullets.ru.length, rule.id).toBe(block.bullets.uk.length)
        for (const e of block.examples ?? []) expect(e.length, `${rule.id}: ${e[0]}`).toBe(3)
      }
    }
  })

  it('фразы: один пропуск, ответ не среди неверных, перевод на ru и uk', () => {
    for (const rule of all) {
      for (const p of rule.phrases ?? []) {
        expect(p.text.split('___').length, p.text).toBe(2)
        expect(p.wrong, p.text).not.toContain(p.answer)
        expect(p.ru && p.uk, p.text).toBeTruthy()
      }
    }
  })

  it('тренировка: 10 заданий, ответ среди вариантов, варианты без повторов', () => {
    for (const rule of all) {
      for (let seed = 1; seed < 30; seed++) {
        const items = rule.make({ count: 10, rnd: seeded(seed) })
        expect(items, rule.id).toHaveLength(10)
        for (const item of items) {
          expect(item.texts.length).toBe(item.gaps.length + 1)
          for (const g of item.gaps) {
            expect(g.options, item.sentence).toContain(g.answer)
            expect(new Set(g.options).size, item.sentence).toBe(g.options.length)
          }
        }
      }
    }
  })
})

describe('Telling the time', () => {
  it('past до получаса, to — после, o\'clock — ровный час', () => {
    expect(sayTime(7, 0)).toBe("seven o'clock")
    expect(sayTime(7, 10)).toBe('ten past seven')
    expect(sayTime(7, 15)).toBe('quarter past seven')
    expect(sayTime(7, 30)).toBe('half past seven')
    expect(sayTime(7, 45)).toBe('quarter to eight')
    expect(sayTime(7, 35)).toBe('twenty-five to eight')
    expect(sayTime(12, 50)).toBe('ten to one')
    expect(sayTime(11, 55)).toBe('five to twelve')
  })

  it('цифрами — 12-часовой формат', () => {
    expect(digital(7, 5)).toBe('7:05')
    expect(digital(12, 30)).toBe('12:30')
    expect(digital(13, 0)).toBe('1:00')
    expect(digital(0, 0)).toBe('12:00')
  })
})
