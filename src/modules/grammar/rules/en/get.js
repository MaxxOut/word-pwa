// get — получить, добраться, стать, сесть / выйти, встать… Задания — фразы с пропуском
import { gapItem, pick } from '../items.js'

export const PHRASES = [
  { text: 'I usually get ___ at seven.', answer: 'up', wrong: ['on', 'off'], ru: 'Я обычно встаю в семь.', uk: 'Я зазвичай встаю о сьомій.' },
  { text: 'Get ___ the bus at the next stop.', answer: 'off', wrong: ['out', 'up'], ru: 'Выходи из автобуса на следующей остановке.', uk: 'Виходь з автобуса на наступній зупинці.' },
  { text: 'She got ___ the taxi and closed the door.', answer: 'into', wrong: ['on', 'up'], ru: 'Она села в такси и закрыла дверь.', uk: 'Вона сіла в таксі й зачинила двері.' },
  { text: 'Get ___ of the car, please.', answer: 'out', wrong: ['off', 'up'], ru: 'Выйдите из машины, пожалуйста.', uk: 'Вийдіть з машини, будь ласка.' },
  { text: "It's getting ___. Let's go home.", answer: 'dark', wrong: ['darkly', 'darkness'], ru: 'Темнеет. Пойдём домой.', uk: 'Темніє. Ходімо додому.' },
  { text: "I'm getting ___ — let's eat.", answer: 'hungry', wrong: ['hunger', 'hungrily'], ru: 'Я уже проголодался — давай поедим.', uk: 'Я вже зголоднів — давай поїмо.' },
  { text: 'They got ___ last year.', answer: 'married', wrong: ['marry', 'marriage'], ru: 'Они поженились в прошлом году.', uk: 'Вони одружилися минулого року.' },
  { text: 'How do I get ___ the station?', answer: 'to', wrong: ['at', 'in'], ru: 'Как добраться до вокзала?', uk: 'Як дістатися до вокзалу?' },
  { text: 'What time did you get ___ last night?', answer: 'home', wrong: ['to home', 'at home'], ru: 'Во сколько вы вчера добрались домой?', uk: 'О котрій ви вчора дісталися додому?' },
  { text: 'I ___ your message this morning.', answer: 'got', wrong: ['get', 'getting'], ru: 'Я получил твоё сообщение сегодня утром.', uk: 'Я отримав твоє повідомлення сьогодні вранці.' },
  { text: 'Do you get ___ well with your boss?', answer: 'on', wrong: ['up', 'off'], ru: 'Ты ладишь со своим начальником?', uk: 'Ти ладнаєш зі своїм начальником?' },
  { text: "I've ___ two brothers.", answer: 'got', wrong: ['get', 'gets'], ru: 'У меня два брата.', uk: 'У мене два брати.' },
  { text: "It's late, I need to get ___.", answer: 'going', wrong: ['go', 'gone'], ru: 'Уже поздно, мне пора идти.', uk: 'Уже пізно, мені час іти.' },
  { text: "Sorry, I don't ___ it. Can you explain again?", answer: 'get', wrong: ['got', 'gets'], ru: 'Извини, я не понимаю. Объяснишь ещё раз?', uk: 'Вибач, я не розумію. Поясниш ще раз?' },
]

function make({ count = 10, rnd = Math.random } = {}) {
  return pick(PHRASES, count, rnd).map(x => gapItem(x, rnd))
}

export default {
  id:      'get',
  level:   'A2',
  name:    'get',
  meaning: { ru: 'Получить, добраться, стать — один глагол на всё', uk: 'Отримати, дістатися, стати — одне дієслово на все' },
  phrases: PHRASES,
  make,
  theory: [
    {
      title: { ru: 'Значения', uk: 'Значення' },
      examples: [
        ['I got a letter.', 'получить: Я получил письмо.', 'отримати: Я отримав листа.'],
        ['Can you get some bread?', 'купить, принести: Купишь хлеба?', 'купити, принести: Купиш хліба?'],
        ['How do I get to the station?', 'добраться: Как добраться до вокзала?', 'дістатися: Як дістатися до вокзалу?'],
        ["It's getting cold.", 'стать (+ прилагательное): Становится холодно.', 'ставати (+ прикметник): Стає холодно.'],
        ["I don't get it.", 'понять: Я не понимаю.', 'зрозуміти: Я не розумію.'],
        ["I've got a car.", 'have got = have: У меня есть машина.', 'have got = have: У мене є машина.'],
      ],
    },
    {
      title: { ru: 'get + маленькое слово', uk: 'get + маленьке слово' },
      table: [
        ['get up', { ru: 'вставать', uk: 'вставати' }],
        ['get on / off', { ru: 'сесть / выйти: автобус, поезд', uk: 'сісти / вийти: автобус, потяг' }],
        ['get into / out of', { ru: 'сесть / выйти: машина, такси', uk: 'сісти / вийти: авто, таксі' }],
        ['get on with', { ru: 'ладить с кем-то', uk: 'ладнати з кимось' }],
        ['get back', { ru: 'вернуться', uk: 'повернутися' }],
      ],
    },
    {
      note:  true,
      title: { ru: 'Обратите внимание', uk: 'Зверніть увагу' },
      bullets: {
        ru: [
          'Формы: get — got — got (в американском — gotten).',
          'get home — без to: get home, но get to work, get to the station.',
          'get + прилагательное (не наречие): get tired, get dark, get angry.',
          'Автобус, поезд, самолёт — on / off; машина, такси — into / out of.',
        ],
        uk: [
          'Форми: get — got — got (в американській — gotten).',
          'get home — без to: get home, але get to work, get to the station.',
          'get + прикметник (не прислівник): get tired, get dark, get angry.',
          'Автобус, потяг, літак — on / off; авто, таксі — into / out of.',
        ],
      },
    },
  ],
}
