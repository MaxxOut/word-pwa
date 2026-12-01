// Telling the time: который час и во сколько. Задания: часы → фраза, фраза → часы (генератор),
// и фразы с пропуском (at / in, past / to, a.m. / p.m., вопросы)
import { gapItem, pick, shuffle } from '../items.js'

const HOURS   = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven']
const MINUTES = { 5: 'five', 10: 'ten', 20: 'twenty', 25: 'twenty-five' }

const hourWord = h => HOURS[((h % 12) + 12) % 12]
const hour12   = h => ((((h - 1) % 12) + 12) % 12) + 1

// 7:00 → seven o'clock, 7:15 → quarter past seven, 7:50 → ten to eight (минуты кратны 5)
export function sayTime(h, m) {
  if (m === 0)  return `${hourWord(h)} o'clock`
  if (m === 15) return `quarter past ${hourWord(h)}`
  if (m === 30) return `half past ${hourWord(h)}`
  if (m === 45) return `quarter to ${hourWord(h + 1)}`
  return m < 30 ? `${MINUTES[m]} past ${hourWord(h)}` : `${MINUTES[60 - m]} to ${hourWord(h + 1)}`
}

export const digital = (h, m) => `${hour12(h)}:${String(m).padStart(2, '0')}`

// похожие, но неверные: час ±1 (half past seven вместо 6:30), past ↔ to, сдвиг на четверть
function nearTimes(h, m) {
  const list = [[h + 1, m], [h - 1, m], [h, (m + 15) % 60]]
  if (m % 30) list.push([h, 60 - m], [h - 1, 60 - m], [h + 1, 60 - m])
  return list.map(([hh, mm]) => [hour12(hh), mm])
}

function wrongOf(h, m, show, rnd) {
  const answer = show(h, m)
  const pool = [...new Set(nearTimes(h, m).map(([hh, mm]) => show(hh, mm)))].filter(x => x !== answer)
  return pick(pool, 3, rnd)
}

const randomTime = rnd => [1 + Math.floor(rnd() * 12), Math.floor(rnd() * 12) * 5]

// часы → фраза: «6:30 — It's ___.»
function clockToWords(h, m, rnd) {
  return gapItem({ ctx: 'What time is it?', text: `${digital(h, m)} — It's ___.`, answer: sayTime(h, m), wrong: wrongOf(h, m, sayTime, rnd) }, rnd)
}

// фраза → часы: «It's quarter to nine. = ___»
function wordsToClock(h, m, rnd) {
  return gapItem({ text: `It's ${sayTime(h, m)}. = ___`, answer: digital(h, m), wrong: wrongOf(h, m, digital, rnd) }, rnd)
}

const PHRASES = [
  { text: 'What ___ is it?', answer: 'time', wrong: ['hour', 'clock'], ru: 'Который час?', uk: 'Котра година?' },
  { text: 'Excuse me, do you have the ___?', answer: 'time', wrong: ['hour', 'clock'], ru: 'Простите, не подскажете, который час?', uk: 'Перепрошую, не підкажете, котра година?' },
  { text: '___ time does the bus leave?', answer: 'What', wrong: ['How', 'Where'], ru: 'Во сколько уходит автобус?', uk: 'О котрій відходить автобус?' },
  { text: '___ does the concert start? — At eight.', answer: 'When', wrong: ['Where', 'Who'], ru: 'Когда начинается концерт? — В восемь.', uk: 'Коли починається концерт? — О восьмій.' },
  { text: 'What time ___ the museum open?', answer: 'does', wrong: ['is', 'do'], ru: 'Во сколько открывается музей?', uk: 'О котрій відкривається музей?' },
  { text: "The lesson starts ___ nine o'clock.", answer: 'at', wrong: ['in', 'on'], ru: 'Урок начинается в девять часов.', uk: "Урок починається о дев'ятій годині." },
  { text: 'I get up at seven ___ the morning.', answer: 'in', wrong: ['at', 'on'], ru: 'Я встаю в семь утра.', uk: 'Я встаю о сьомій ранку.' },
  { text: 'I never drink coffee ___ night.', answer: 'at', wrong: ['in', 'on'], ru: 'Я никогда не пью кофе ночью.', uk: 'Я ніколи не п’ю каву вночі.' },
  { ctx: '7:00', text: "It's seven ___.", answer: "o'clock", wrong: ['hours', 'clock'], ru: 'Семь часов.', uk: 'Сьома година.' },
  { ctx: '5:50', text: "It's ten ___ six.", answer: 'to', wrong: ['past', 'for'], ru: 'Без десяти шесть.', uk: 'За десять шоста.' },
  { ctx: '4:20', text: "It's twenty ___ four.", answer: 'past', wrong: ['to', 'on'], ru: 'Двадцать минут пятого.', uk: 'Двадцять хвилин на п’яту.' },
  { ctx: '2:30', text: "It's half ___ two.", answer: 'past', wrong: ['to', 'of'], ru: 'Половина третьего.', uk: 'Пів на третю.' },
  { ctx: '10:45', text: "It's quarter ___ eleven.", answer: 'to', wrong: ['past', 'for'], ru: 'Без четверти одиннадцать.', uk: 'За чверть одинадцята.' },
  { ctx: '21:00', text: 'The film starts at 9 ___.', answer: 'p.m.', wrong: ['a.m.'], ru: 'Фильм начинается в 9 вечера.', uk: 'Фільм починається о 9 вечора.' },
  { ctx: '07:30', text: 'My alarm rings at 7:30 ___.', answer: 'a.m.', wrong: ['p.m.'], ru: 'Мой будильник звонит в 7:30 утра.', uk: 'Мій будильник дзвонить о 7:30 ранку.' },
  { ctx: '12:00', text: 'We have lunch at ___.', answer: 'noon', wrong: ['midnight', 'night'], ru: 'Мы обедаем в полдень.', uk: 'Ми обідаємо опівдні.' },
]

// 10 заданий: 4 «часы → фраза», 3 «фраза → часы», 3 фразы; время не повторяется
function make({ count = 10, rnd = Math.random } = {}) {
  const clocks = Math.round(count * 0.7)
  const times  = new Map()
  while (times.size < clocks) {
    const [h, m] = randomTime(rnd)
    times.set(`${h}:${m}`, [h, m])
  }
  const generated = [...times.values()].map(([h, m], i) => (i < Math.ceil(clocks * 4 / 7) ? clockToWords : wordsToClock)(h, m, rnd))
  const phrases   = pick(PHRASES, count - clocks, rnd).map(x => gapItem(x, rnd))
  return shuffle([...generated, ...phrases], rnd)
}

export default {
  id:      'time',
  level:   'A1',
  name:    'Telling the time',
  meaning: { ru: 'Который час и во сколько', uk: 'Котра година і о котрій' },
  phrases: PHRASES,
  make,
  theory: [
    {
      title: { ru: 'Как спросить', uk: 'Як запитати' },
      examples: [
        ['What time is it?', 'Который час?', 'Котра година?'],
        ["What's the time?", 'Сколько времени?', 'Скільки часу?'],
        ['What time does the film start?', 'Во сколько начинается фильм?', 'О котрій починається фільм?'],
        ['When does the shop open? — At nine.', 'Когда открывается магазин? — В девять.', "Коли відкривається магазин? — О дев'ятій."],
      ],
    },
    {
      title: { ru: 'Как ответить', uk: 'Як відповісти' },
      table: [
        ['7:00', "It's seven o'clock."],
        ['7:10', "It's ten past seven."],
        ['7:15', "It's quarter past seven."],
        ['7:30', "It's half past seven."],
        ['7:45', "It's quarter to eight."],
        ['7:50', "It's ten to eight."],
      ],
    },
    {
      title: { ru: 'Правило', uk: 'Правило' },
      bullets: {
        ru: [
          'До получаса — past («после» часа): ten past seven = 7:10.',
          'После получаса — to («до» следующего часа): ten to eight = 7:50.',
          "o'clock — только с ровным часом: seven o'clock. С минутами его не говорят.",
          'Можно проще — цифрами подряд: 7:45 = seven forty-five, 7:05 = seven oh five.',
          'Минуты не кратные пяти — со словом minutes: three minutes past seven.',
        ],
        uk: [
          'До пів години — past («після» години): ten past seven = 7:10.',
          'Після пів години — to («до» наступної години): ten to eight = 7:50.',
          "o'clock — лише з рівною годиною: seven o'clock. З хвилинами його не кажуть.",
          'Можна простіше — цифрами підряд: 7:45 = seven forty-five, 7:05 = seven oh five.',
          "Хвилини, не кратні п'яти, — зі словом minutes: three minutes past seven.",
        ],
      },
    },
    {
      note:  true,
      title: { ru: 'Обратите внимание', uk: 'Зверніть увагу' },
      bullets: {
        ru: [
          'half past seven — это 7:30. Не путать с «половина восьмого» и немецким halb acht.',
          "Во сколько — at: at seven o'clock, at half past six. Но части дня — in: in the morning, in the evening; ночью — at night.",
          'a.m. — до полудня, p.m. — после: 7 a.m. = 07:00, 7 p.m. = 19:00. 12:00 — noon, 00:00 — midnight.',
          'quarter можно и с a: (a) quarter past six — оба варианта верны.',
        ],
        uk: [
          'half past seven — це 7:30. Не плутати з «пів на восьму» та німецьким halb acht.',
          "О котрій — at: at seven o'clock, at half past six. Але частини дня — in: in the morning, in the evening; вночі — at night.",
          'a.m. — до полудня, p.m. — після: 7 a.m. = 07:00, 7 p.m. = 19:00. 12:00 — noon, 00:00 — midnight.',
          'quarter можна і з a: (a) quarter past six — обидва варіанти правильні.',
        ],
      },
    },
    {
      title: { ru: 'Примеры', uk: 'Приклади' },
      examples: [
        ['The train leaves at a quarter to six.', 'Поезд уходит без четверти шесть.', 'Потяг відходить за чверть шоста.'],
        ['We usually have dinner at half past seven.', 'Мы обычно ужинаем в половине восьмого.', 'Ми зазвичай вечеряємо о пів на восьму.'],
        ["It's five past ten — we're late!", 'Пять минут одиннадцатого — мы опаздываем!', "П'ять хвилин на одинадцяту — ми запізнюємося!"],
        ['The shop closes at 8 p.m.', 'Магазин закрывается в 8 вечера.', 'Магазин зачиняється о 8 вечора.'],
      ],
    },
  ],
}
