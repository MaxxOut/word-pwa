// feel — чувствовать (себя), на ощупь, хотеться (feel like)… Задания — фразы с пропуском
import { gapItem, pick } from '../items.js'

export const PHRASES = [
  { text: 'I always ___ tired after work.', answer: 'feel', wrong: ['feels', 'feeling'], ru: 'После работы я всегда чувствую усталость.', uk: 'Після роботи я завжди відчуваю втому.' },
  { text: 'She ___ sick yesterday, so she stayed at home.', answer: 'felt', wrong: ['feel', 'fell'], ru: 'Вчера ей было плохо, поэтому она осталась дома.', uk: 'Учора їй було погано, тому вона залишилася вдома.' },
  { text: 'This blanket feels ___.', answer: 'soft', wrong: ['softly', 'softness'], ru: 'Это одеяло мягкое на ощупь.', uk: 'Ця ковдра м’яка на дотик.' },
  { text: 'The water felt ___.', answer: 'cold', wrong: ['coldly', 'coldness'], ru: 'Вода была холодной.', uk: 'Вода була холодною.' },
  { text: 'I feel ___ when I speak in public.', answer: 'nervous', wrong: ['nervously', 'nerves'], ru: 'Я нервничаю, когда выступаю на публике.', uk: 'Я нервую, коли виступаю на публіці.' },
  { text: "I don't feel ___ going out tonight.", answer: 'like', wrong: ['as', 'so'], ru: 'Мне не хочется сегодня никуда идти.', uk: 'Мені не хочеться сьогодні нікуди йти.' },
  { text: 'I feel like ___ a pizza.', answer: 'eating', wrong: ['eat', 'to eat'], ru: 'Мне хочется пиццы.', uk: 'Мені хочеться піци.' },
  { text: 'It feels ___ rain.', answer: 'like', wrong: ['as', 'so'], ru: 'Похоже, будет дождь.', uk: 'Схоже, буде дощ.' },
  { text: 'I feel sorry ___ him.', answer: 'for', wrong: ['to', 'of'], ru: 'Мне его жаль.', uk: 'Мені його шкода.' },
  { text: 'Feel ___ to ask questions.', answer: 'free', wrong: ['easy', 'open'], ru: 'Не стесняйтесь задавать вопросы.', uk: 'Не соромтеся ставити запитання.' },
  { text: 'Are you feeling ___ now? — Yes, much better, thanks.', answer: 'better', wrong: ['more good', 'best'], ru: 'Тебе уже лучше? — Да, гораздо лучше, спасибо.', uk: 'Тобі вже краще? — Так, набагато краще, дякую.' },
  { text: 'I ___ that something was wrong.', answer: 'felt', wrong: ['feeled', 'fell'], ru: 'Я чувствовал, что что-то не так.', uk: 'Я відчував, що щось не так.' },
]

function make({ count = 10, rnd = Math.random } = {}) {
  return pick(PHRASES, count, rnd).map(x => gapItem(x, rnd))
}

export default {
  id:      'feel',
  level:   'A2',
  name:    'feel',
  meaning: { ru: 'Чувствовать (себя), на ощупь, хотеться', uk: 'Відчувати (себе), на дотик, хотітися' },
  phrases: PHRASES,
  make,
  theory: [
    {
      title: { ru: 'Значения', uk: 'Значення' },
      examples: [
        ['I feel tired.', 'чувствовать себя: Я устал.', 'почуватися: Я втомився.'],
        ['The towel feels soft.', 'на ощупь: Полотенце мягкое на ощупь.', 'на дотик: Рушник м’який на дотик.'],
        ['I felt a cold wind.', 'ощущать: Я почувствовал холодный ветер.', 'відчувати: Я відчув холодний вітер.'],
        ['I feel like a coffee.', 'feel like — хотеться: Хочется кофе.', 'feel like — хотітися: Хочеться кави.'],
        ['I feel that he is right.', 'считать: Мне кажется, он прав.', 'вважати: Мені здається, він має рацію.'],
      ],
    },
    {
      title: { ru: 'Выражения', uk: 'Вирази' },
      table: [
        ['feel like + -ing', { ru: 'хотеться что-то сделать', uk: 'хотітися щось зробити' }],
        ['feel sorry for', { ru: 'жалеть кого-то', uk: 'жаліти когось' }],
        ['feel free to', { ru: 'не стесняйтесь', uk: 'не соромтеся' }],
        ['it feels like', { ru: 'похоже на, кажется', uk: 'схоже на, здається' }],
      ],
    },
    {
      note:  true,
      title: { ru: 'Обратите внимание', uk: 'Зверніть увагу' },
      bullets: {
        ru: [
          'Формы: feel — felt — felt. Не путать с fall — fell — fallen (падать).',
          'После feel — прилагательное, не наречие: feel good, feel nervous (не nervously).',
          'После feel like — существительное или -ing: feel like a walk, feel like walking.',
        ],
        uk: [
          'Форми: feel — felt — felt. Не плутати з fall — fell — fallen (падати).',
          'Після feel — прикметник, не прислівник: feel good, feel nervous (не nervously).',
          'Після feel like — іменник або -ing: feel like a walk, feel like walking.',
        ],
      },
    },
  ],
}
