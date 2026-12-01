// der, die, das: род существительного и артикль. Задания: «___ Tisch» (der / die / das)
// и «Das ist ___ Lampe.» (ein / eine)
import { gapItem, pick, shuffle } from '../items.js'

// [род, слово, ru, uk]
export const NOUNS = [
  ['der', 'Tisch', 'стол', 'стіл'],
  ['der', 'Stuhl', 'стул', 'стілець'],
  ['der', 'Mann', 'мужчина', 'чоловік'],
  ['der', 'Hund', 'собака', 'собака'],
  ['der', 'Apfel', 'яблоко', 'яблуко'],
  ['der', 'Tag', 'день', 'день'],
  ['der', 'Bruder', 'брат', 'брат'],
  ['der', 'Zug', 'поезд', 'потяг'],
  ['der', 'Lehrer', 'учитель', 'учитель'],
  ['der', 'Kaffee', 'кофе', 'кава'],
  ['der', 'Schlüssel', 'ключ', 'ключ'],
  ['der', 'Garten', 'сад', 'сад'],
  ['die', 'Frau', 'женщина', 'жінка'],
  ['die', 'Lampe', 'лампа', 'лампа'],
  ['die', 'Katze', 'кошка', 'кішка'],
  ['die', 'Tür', 'дверь', 'двері'],
  ['die', 'Stadt', 'город', 'місто'],
  ['die', 'Schule', 'школа', 'школа'],
  ['die', 'Zeitung', 'газета', 'газета'],
  ['die', 'Blume', 'цветок', 'квітка'],
  ['die', 'Mutter', 'мама', 'мама'],
  ['die', 'Straße', 'улица', 'вулиця'],
  ['die', 'Uhr', 'часы', 'годинник'],
  ['die', 'Tasche', 'сумка', 'сумка'],
  ['das', 'Kind', 'ребёнок', 'дитина'],
  ['das', 'Buch', 'книга', 'книжка'],
  ['das', 'Haus', 'дом', 'будинок'],
  ['das', 'Auto', 'машина', 'машина'],
  ['das', 'Fenster', 'окно', 'вікно'],
  ['das', 'Mädchen', 'девочка', 'дівчинка'],
  ['das', 'Brot', 'хлеб', 'хліб'],
  ['das', 'Wasser', 'вода', 'вода'],
  ['das', 'Zimmer', 'комната', 'кімната'],
  ['das', 'Bett', 'кровать', 'ліжко'],
  ['das', 'Handy', 'мобильный телефон', 'мобільний телефон'],
  ['das', 'Brötchen', 'булочка', 'булочка'],
]

const ARTICLES   = ['der', 'die', 'das']
const indefinite = gender => (gender === 'die' ? 'eine' : 'ein')

function definite([gender, noun, ru, uk], rnd) {
  return gapItem({ text: `___ ${noun}`, answer: gender, wrong: ARTICLES.filter(a => a !== gender), ru, uk }, rnd)
}

function withEin([gender, noun, ru, uk], rnd) {
  const answer = indefinite(gender)
  return gapItem({ text: `Das ist ___ ${noun}.`, answer, wrong: [answer === 'ein' ? 'eine' : 'ein'], ru, uk }, rnd)
}

// 10 заданий: 6 der / die / das, 4 ein / eine; слова не повторяются
function make({ count = 10, rnd = Math.random } = {}) {
  const nouns = pick(NOUNS, count, rnd)
  const split = Math.round(count * 0.6)
  return shuffle(nouns.map((n, i) => (i < split ? definite : withEin)(n, rnd)), rnd)
}

export default {
  id:      'artikel',
  level:   'A1',
  name:    'der, die, das',
  meaning: { ru: 'Род существительного и артикль', uk: 'Рід іменника та артикль' },
  make,
  theory: [
    {
      title: { ru: 'Главное', uk: 'Головне' },
      bullets: {
        ru: [
          'У каждого существительного есть род: мужской — der, женский — die, средний — das.',
          'Существительные всегда пишутся с большой буквы: der Tisch, die Lampe, das Buch.',
          'Род часто не совпадает с русским: die Sonne (солнце), das Mädchen (девочка). Учите слово сразу с артиклем.',
          'Неопределённый артикль («какой-то, один»): ein — для der и das, eine — для die.',
        ],
        uk: [
          'Кожен іменник має рід: чоловічий — der, жіночий — die, середній — das.',
          'Іменники завжди пишуться з великої літери: der Tisch, die Lampe, das Buch.',
          'Рід часто не збігається з українським: die Sonne (сонце), das Mädchen (дівчинка). Вчіть слово одразу з артиклем.',
          'Неозначений артикль («якийсь, один»): ein — для der і das, eine — для die.',
        ],
      },
    },
    {
      title: { ru: 'Артикли', uk: 'Артиклі' },
      table: [
        ['der', 'ein', 'der Mann, der Tisch'],
        ['die', 'eine', 'die Frau, die Lampe'],
        ['das', 'ein', 'das Kind, das Buch'],
      ],
    },
    {
      note:  true,
      title: { ru: 'Подсказки', uk: 'Підказки' },
      bullets: {
        ru: [
          '-ung, -heit, -keit, -schaft, -ion → die: die Zeitung, die Freiheit, die Information.',
          '-chen, -lein → das: das Mädchen, das Brötchen.',
          'Профессии на -er → der: der Lehrer, der Fahrer. Женская форма на -in → die: die Lehrerin.',
          'Подсказки помогают не всегда — надёжнее запоминать артикль вместе со словом.',
        ],
        uk: [
          '-ung, -heit, -keit, -schaft, -ion → die: die Zeitung, die Freiheit, die Information.',
          '-chen, -lein → das: das Mädchen, das Brötchen.',
          'Професії на -er → der: der Lehrer, der Fahrer. Жіноча форма на -in → die: die Lehrerin.',
          'Підказки допомагають не завжди — надійніше запам’ятовувати артикль разом зі словом.',
        ],
      },
    },
    {
      title: { ru: 'Примеры', uk: 'Приклади' },
      examples: [
        ['Das ist ein Tisch. Der Tisch ist neu.', 'Это стол. Стол новый.', 'Це стіл. Стіл новий.'],
        ['Das ist eine Katze. Die Katze ist klein.', 'Это кошка. Кошка маленькая.', 'Це кішка. Кішка маленька.'],
        ['Das ist ein Buch. Das Buch ist gut.', 'Это книга. Книга хорошая.', 'Це книжка. Книжка добра.'],
      ],
    },
  ],
}
