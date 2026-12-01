// задания правил — того же вида, что у времён (тренировка одна): texts (кусочки между пропусками),
// gaps [{ answer, options }], ctx, ru / uk (перевод — после ответа), sentence (целиком)
import { shuffle } from '../tenses/generate.js'

export { shuffle }

// { ctx?, text: 'Wie ___ du?', answer, wrong: [...], ru?, uk? } → задание с одним пропуском
export function gapItem({ ctx = '', text, answer, wrong, ru = '', uk = '' }, rnd = Math.random) {
  const texts = text.split('___')
  return {
    ctx, ru, uk, texts,
    gaps:     [{ answer, options: shuffle([answer, ...wrong], rnd) }],
    sentence: texts.join(answer),
  }
}

// n случайных из списка (без повторов)
export const pick = (list, n, rnd = Math.random) => shuffle(list, rnd).slice(0, n)
