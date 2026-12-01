// разделы правил по библиотекам — каркас: правила по порядку, готовые — с содержимым (файл в en/, de/),
// остальные — только название («Скоро»). Наполняем постепенно: написали файл — заменили строку на импорт.
// Раздел без готовых правил не показываем. Английский — от A2 и выше (времена — отдельно), немецкий — азы
import time from './en/time.js'
import get from './en/get.js'
import give from './en/give.js'
import feel from './en/feel.js'
import leave from './en/leave.js'
import artikel from './de/artikel.js'
import plural from './de/plural.js'
import heissenSein from './de/heissen-sein.js'

// [id, название] — правило ещё не написано
const soon = (id, name) => ({ id, name })

export const SECTIONS = {
  en: [
    { id: 'everyday', icon: 'grammar-everyday', rules: [time, soon('dates', 'Days and dates'), soon('numbers', 'Numbers and prices')] },
    { id: 'verbs', icon: 'grammar-verbs-use', rules: [get, give, feel, leave, soon('take', 'take'), soon('make-do', 'make / do'), soon('have', 'have'), soon('keep', 'keep'), soon('go', 'go'), soon('come', 'come')] },
    { id: 'nouns', icon: 'grammar-nouns', rules: [soon('articles', 'a / an / the'), soon('no-article', 'No article'), soon('some-any', 'some / any'), soon('much-many', 'much / many / a lot of')] },
    { id: 'adjectives', icon: 'grammar-adjectives', rules: [soon('comparative', 'Comparatives'), soon('superlative', 'Superlatives'), soon('as-as', 'as … as'), soon('too-enough', 'too / enough')] },
    { id: 'modals', icon: 'grammar-modals', rules: [soon('can', 'can / could'), soon('must', 'must / have to'), soon('should', 'should'), soon('may', 'may / might')] },
    { id: 'conditionals', icon: 'grammar-conditionals', rules: [soon('cond-0-1', 'Zero and first conditional'), soon('cond-2', 'Second conditional'), soon('cond-3', 'Third conditional'), soon('wish', 'I wish')] },
    { id: 'passive', icon: 'grammar-passive', rules: [soon('passive-simple', 'Passive: present and past'), soon('passive-modal', 'Passive with modals')] },
    { id: 'reported', icon: 'grammar-reported', rules: [soon('reported-statements', 'Reported statements'), soon('reported-questions', 'Reported questions'), soon('reported-requests', 'Reported requests')] },
    { id: 'patterns', icon: 'grammar-patterns', rules: [soon('gerund-infinitive', 'Gerund or infinitive'), soon('used-to', 'used to / be used to')] },
    { id: 'sentence', icon: 'grammar-sentence', rules: [soon('questions', 'Questions'), soon('relative', 'who / which / that'), soon('tags', 'Question tags')] },
    { id: 'prepositions', icon: 'grammar-prepositions', rules: [soon('prep-time', 'in / on / at: time'), soon('prep-place', 'in / on / at: place')] },
  ],
  de: [
    { id: 'nouns', icon: 'grammar-nouns', rules: [artikel, plural, soon('ein-kein', 'ein, eine, kein')] },
    { id: 'present', icon: 'grammar-verbs-use', rules: [heissenSein, soon('praesens', 'Präsens'), soon('haben', 'haben'), soon('trennbar', 'Trennbare Verben')] },
    { id: 'order', icon: 'grammar-order', rules: [soon('verb-zwei', 'Verb an Position 2'), soon('w-fragen', 'W-Fragen'), soon('klammer', 'Satzklammer')] },
    { id: 'negation', icon: 'grammar-negation', rules: [soon('nicht-kein', 'nicht / kein')] },
    { id: 'cases', icon: 'grammar-cases', rules: [soon('akkusativ', 'Akkusativ'), soon('dativ', 'Dativ')] },
    { id: 'pronouns', icon: 'grammar-pronouns', rules: [soon('personal', 'ich, du, er…'), soon('possessiv', 'mein, dein, sein…')] },
    { id: 'modals', icon: 'grammar-modals', rules: [soon('koennen-muessen', 'können / müssen'), soon('wollen-moechten', 'wollen / möchten'), soon('duerfen-sollen', 'dürfen / sollen')] },
    { id: 'past', icon: 'grammar-past', rules: [soon('perfekt', 'Perfekt'), soon('war-hatte', 'war / hatte')] },
    { id: 'prepositions', icon: 'grammar-prepositions', rules: [soon('praep-akk', 'Präpositionen + Akkusativ'), soon('praep-dat', 'Präpositionen + Dativ'), soon('wechsel', 'Wo? Wohin?')] },
  ],
}
