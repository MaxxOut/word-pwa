// знакомство: heißen и sein, du и Sie. Задания — фразы с пропуском
import { gapItem, pick } from '../items.js'

export const PHRASES = [
  { text: 'Wie ___ du?', answer: 'heißt', wrong: ['heiße', 'heißen'], ru: 'Как тебя зовут?', uk: 'Як тебе звати?' },
  { text: 'Ich ___ Anna.', answer: 'heiße', wrong: ['heißt', 'heißen'], ru: 'Меня зовут Анна.', uk: 'Мене звати Анна.' },
  { text: 'Er ___ Paul.', answer: 'heißt', wrong: ['heiße', 'heißen'], ru: 'Его зовут Пауль.', uk: 'Його звати Пауль.' },
  { text: 'Wie heißen ___? — Ich heiße Müller.', answer: 'Sie', wrong: ['du', 'ich'], ru: 'Как вас зовут? — Моя фамилия Мюллер.', uk: 'Як вас звати? — Моє прізвище Мюллер.' },
  { text: 'Und wie heißt ___? — Ich heiße Ben.', answer: 'du', wrong: ['ich', 'wir'], ru: 'А тебя как зовут? — Меня зовут Бен.', uk: 'А тебе як звати? — Мене звати Бен.' },
  { text: '___ heißen Sie? — Schmidt.', answer: 'Wie', wrong: ['Wer', 'Was'], ru: 'Как вас зовут? — Шмидт.', uk: 'Як вас звати? — Шмідт.' },
  { text: 'Ich ___ Max.', answer: 'bin', wrong: ['ist', 'bist'], ru: 'Я Макс.', uk: 'Я Макс.' },
  { text: 'Ich bin Lena. Und wer ___ du?', answer: 'bist', wrong: ['ist', 'bin'], ru: 'Я Лена. А ты кто?', uk: 'Я Лена. А ти хто?' },
  { text: 'Das ___ mein Bruder Tom.', answer: 'ist', wrong: ['bin', 'sind'], ru: 'Это мой брат Том.', uk: 'Це мій брат Том.' },
  { text: 'Das ___ Anna und Max.', answer: 'sind', wrong: ['ist', 'seid'], ru: 'Это Анна и Макс.', uk: 'Це Анна і Макс.' },
  { text: 'Wir ___ Anna und Tom.', answer: 'sind', wrong: ['ist', 'seid'], ru: 'Мы Анна и Том.', uk: 'Ми Анна і Том.' },
  { text: 'Ihr ___ neu hier, oder?', answer: 'seid', wrong: ['sind', 'bist'], ru: 'Вы здесь новенькие, да?', uk: 'Ви тут новенькі, так?' },
  { text: 'Mein Name ___ Peter.', answer: 'ist', wrong: ['bin', 'heißt'], ru: 'Меня зовут Петер.', uk: 'Мене звати Петер.' },
  { text: '___ Sie Frau Schmidt? — Ja, das bin ich.', answer: 'Sind', wrong: ['Ist', 'Bist'], ru: 'Вы госпожа Шмидт? — Да, это я.', uk: 'Ви пані Шмідт? — Так, це я.' },
  { text: '___ ist das? — Das ist Anna.', answer: 'Wer', wrong: ['Wie', 'Wo'], ru: 'Кто это? — Это Анна.', uk: 'Хто це? — Це Анна.' },
]

function make({ count = 10, rnd = Math.random } = {}) {
  return pick(PHRASES, count, rnd).map(x => gapItem(x, rnd))
}

export default {
  id:      'heissen-sein',
  level:   'A1',
  name:    'heißen und sein',
  meaning: { ru: 'Как представиться и спросить имя', uk: 'Як представитися і запитати ім’я' },
  phrases: PHRASES,
  make,
  theory: [
    {
      title: { ru: 'Как спросить', uk: 'Як запитати' },
      examples: [
        ['Wie heißt du?', 'Как тебя зовут?', 'Як тебе звати?'],
        ['Wie heißen Sie?', 'Как вас зовут? (вежливо)', 'Як вас звати? (ввічливо)'],
        ['Wer ist das? — Das ist Anna.', 'Кто это? — Это Анна.', 'Хто це? — Це Анна.'],
      ],
    },
    {
      title: { ru: 'Как ответить', uk: 'Як відповісти' },
      examples: [
        ['Ich heiße Max.', 'Меня зовут Макс.', 'Мене звати Макс.'],
        ['Ich bin Max.', 'Я Макс.', 'Я Макс.'],
        ['Mein Name ist Max.', 'Меня зовут Макс (моё имя — Макс).', 'Мене звати Макс (моє ім’я — Макс).'],
      ],
    },
    {
      title: { ru: 'heißen — называться', uk: 'heißen — називатися' },
      plain: true,
      table: [
        ['ich heiße', 'wir heißen'],
        ['du heißt', 'ihr heißt'],
        ['er / sie heißt', 'sie / Sie heißen'],
      ],
    },
    {
      title: { ru: 'sein — быть', uk: 'sein — бути' },
      plain: true,
      table: [
        ['ich bin', 'wir sind'],
        ['du bist', 'ihr seid'],
        ['er / sie / es ist', 'sie / Sie sind'],
      ],
    },
    {
      note:  true,
      title: { ru: 'Обратите внимание', uk: 'Зверніть увагу' },
      bullets: {
        ru: [
          'du — «ты»: друзья, семья, дети. Sie — вежливое «вы», всегда с большой буквы.',
          'Глагол с Sie — как с «они»: Sie heißen, Sie sind.',
          'Mein Name ist Max — не «Mein Name heißt Max»: имя не «называется», оно «есть».',
          'du heißt — без лишней s: ß уже в корне (heiß-t).',
          'В вопросе с вопросительным словом глагол — на втором месте: Wie heißt du? Wer bist du?',
        ],
        uk: [
          'du — «ти»: друзі, родина, діти. Sie — ввічливе «ви», завжди з великої літери.',
          'Дієслово з Sie — як із «вони»: Sie heißen, Sie sind.',
          'Mein Name ist Max — не «Mein Name heißt Max»: ім’я не «називається», воно «є».',
          'du heißt — без зайвої s: ß уже в корені (heiß-t).',
          'У питанні з питальним словом дієслово — на другому місці: Wie heißt du? Wer bist du?',
        ],
      },
    },
  ],
}
