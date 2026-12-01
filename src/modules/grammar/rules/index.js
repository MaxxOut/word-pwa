// правила по библиотекам: разделы, готовые правила, поиск правила
import { SECTIONS } from './catalog.js'

// готовое — у правила есть тренировка
const withState = (rule, section) => ({ ...rule, section, kind: 'rule', active: typeof rule.make === 'function' })

// все разделы: [{ id, icon, rules: [...] }] — правила с active
export function allSectionsOf(libraryId) {
  return (SECTIONS[libraryId] ?? []).map(s => ({ ...s, rules: s.rules.map(r => withState(r, s.id)) }))
}

// разделы, где есть хоть одно готовое правило
export function sectionsOf(libraryId) {
  return allSectionsOf(libraryId).filter(s => s.rules.some(r => r.active))
}

export function findSection(libraryId, id) {
  return sectionsOf(libraryId).find(s => s.id === id) ?? null
}

// готовые правила библиотеки по порядку
export function rulesOf(libraryId) {
  return allSectionsOf(libraryId).flatMap(s => s.rules).filter(r => r.active)
}

export function findRule(libraryId, id) {
  return rulesOf(libraryId).find(r => r.id === id) ?? null
}
