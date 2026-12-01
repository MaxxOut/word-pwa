// give — дать, подарить, вернуть, бросить (give up)… Задания — фразы с пропуском
import { gapItem, pick } from '../items.js'

export const PHRASES = [
  { text: 'My parents ___ me a bike for my birthday.', answer: 'gave', wrong: ['give', 'given'], ru: 'Родители подарили мне велосипед на день рождения.', uk: 'Батьки подарували мені велосипед на день народження.' },
  { text: 'The teacher has ___ us a lot of homework.', answer: 'given', wrong: ['gave', 'give'], ru: 'Учитель задал нам много домашней работы.', uk: 'Учитель задав нам багато домашньої роботи.' },
  { text: 'He wants to give ___ smoking.', answer: 'up', wrong: ['away', 'back'], ru: 'Он хочет бросить курить.', uk: 'Він хоче кинути курити.' },
  { text: 'Never give ___! Try again.', answer: 'up', wrong: ['off', 'back'], ru: 'Никогда не сдавайся! Попробуй ещё раз.', uk: 'Ніколи не здавайся! Спробуй ще раз.' },
  { text: 'Please give the book ___ when you finish it.', answer: 'back', wrong: ['up', 'away'], ru: 'Пожалуйста, верни книгу, когда дочитаешь.', uk: 'Будь ласка, поверни книжку, коли дочитаєш.' },
  { text: 'She gave ___ her old clothes to a charity shop.', answer: 'away', wrong: ['up', 'back'], ru: 'Она отдала старую одежду в благотворительный магазин.', uk: 'Вона віддала старий одяг у благодійну крамницю.' },
  { text: 'I gave the keys ___ my neighbour.', answer: 'to', wrong: ['for', 'at'], ru: 'Я отдал ключи соседу.', uk: 'Я віддав ключі сусідові.' },
  { text: 'Give it ___ me!', answer: 'to', wrong: ['for', 'at'], ru: 'Дай это мне!', uk: 'Дай це мені!' },
  { text: "I'll give you a ___ tomorrow.", answer: 'call', wrong: ['phone', 'talk'], ru: 'Я позвоню тебе завтра.', uk: 'Я зателефоную тобі завтра.' },
  { text: 'Can you give me a ___ to the station?', answer: 'lift', wrong: ['trip', 'way'], ru: 'Подбросишь меня до вокзала?', uk: 'Підвезеш мене до вокзалу?' },
  { text: 'Could you give me a ___ with these bags?', answer: 'hand', wrong: ['arm', 'finger'], ru: 'Поможешь мне с этими сумками?', uk: 'Допоможеш мені з цими сумками?' },
  { text: 'She gave a ___ about her trip to Japan.', answer: 'talk', wrong: ['say', 'tell'], ru: 'Она рассказала о своей поездке в Японию (выступила).', uk: 'Вона розповіла про свою поїздку до Японії (виступила).' },
  { text: 'I give ___. What is the answer?', answer: 'up', wrong: ['out', 'off'], ru: 'Сдаюсь. Какой ответ?', uk: 'Здаюся. Яка відповідь?' },
  { text: 'Can you ___ me your phone number?', answer: 'give', wrong: ['gave', 'given'], ru: 'Дашь мне свой номер телефона?', uk: 'Даси мені свій номер телефону?' },
]

function make({ count = 10, rnd = Math.random } = {}) {
  return pick(PHRASES, count, rnd).map(x => gapItem(x, rnd))
}

export default {
  id:      'give',
  level:   'A2',
  name:    'give',
  meaning: { ru: 'Дать, подарить, вернуть, бросить', uk: 'Дати, подарувати, повернути, кинути' },
  phrases: PHRASES,
  make,
  theory: [
    {
      title: { ru: 'Значения', uk: 'Значення' },
      examples: [
        ['Give me the pen, please.', 'дать: Дай мне ручку, пожалуйста.', 'дати: Дай мені ручку, будь ласка.'],
        ['She gave me a book for my birthday.', 'подарить: Она подарила мне книгу на день рождения.', 'подарувати: Вона подарувала мені книжку на день народження.'],
        ['The doctor gave me some medicine.', 'дать, назначить: Врач дал мне лекарство.', 'дати, призначити: Лікар дав мені ліки.'],
        ['He gave a great talk.', 'провести (речь, урок): Он отлично выступил.', 'провести (виступ, урок): Він чудово виступив.'],
      ],
    },
    {
      title: { ru: 'Два порядка слов', uk: 'Два порядки слів' },
      bullets: {
        ru: [
          'give + кому + что: I gave my sister a present.',
          'give + что + to + кому: I gave a present to my sister.',
          'Если «что» — местоимение (it, them), то только с to: Give it to me (не Give me it).',
        ],
        uk: [
          'give + кому + що: I gave my sister a present.',
          'give + що + to + кому: I gave a present to my sister.',
          'Якщо «що» — займенник (it, them), то лише з to: Give it to me (не Give me it).',
        ],
      },
    },
    {
      title: { ru: 'give + маленькое слово и выражения', uk: 'give + маленьке слово та вирази' },
      table: [
        ['give up', { ru: 'бросить (привычку), сдаться', uk: 'кинути (звичку), здатися' }],
        ['give back', { ru: 'вернуть', uk: 'повернути' }],
        ['give away', { ru: 'отдать даром', uk: 'віддати задарма' }],
        ['give sb a call', { ru: 'позвонить', uk: 'зателефонувати' }],
        ['give sb a lift', { ru: 'подвезти', uk: 'підвезти' }],
        ['give sb a hand', { ru: 'помочь', uk: 'допомогти' }],
      ],
    },
    {
      note:  true,
      title: { ru: 'Обратите внимание', uk: 'Зверніть увагу' },
      bullets: {
        ru: ['Формы: give — gave — given.', 'give up + -ing: give up smoking, give up eating sugar.'],
        uk: ['Форми: give — gave — given.', 'give up + -ing: give up smoking, give up eating sugar.'],
      },
    },
  ],
}
