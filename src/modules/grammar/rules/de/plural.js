// множественное число: артикль всегда die, окончание — у каждого слова своё.
// Задания: «ein Tisch — zwei ___» (форма) и «der Tisch → ___ Tische» (артикль)
import { gapItem, pick, shuffle } from '../items.js'

// [род, ед. число, мн. число, неверные формы, ru, uk] — неверные не совпадают с настоящими словами
export const PLURALS = [
  ['der', 'Tisch', 'Tische', ['Tischer', 'Tischs'], 'стол', 'стіл'],
  ['der', 'Hund', 'Hunde', ['Hunder', 'Hünde'], 'собака', 'собака'],
  ['der', 'Tag', 'Tage', ['Täge', 'Tags'], 'день', 'день'],
  ['der', 'Stuhl', 'Stühle', ['Stuhle', 'Stuhlen'], 'стул', 'стілець'],
  ['der', 'Zug', 'Züge', ['Zuge', 'Züger'], 'поезд', 'потяг'],
  ['der', 'Apfel', 'Äpfel', ['Apfels', 'Apfele'], 'яблоко', 'яблуко'],
  ['der', 'Lehrer', 'Lehrer', ['Lehrers', 'Lehrere'], 'учитель', 'учитель'],
  ['der', 'Bruder', 'Brüder', ['Bruderen', 'Bruders'], 'брат', 'брат'],
  ['die', 'Stadt', 'Städte', ['Stadten', 'Stadts'], 'город', 'місто'],
  ['die', 'Lampe', 'Lampen', ['Lämpen', 'Lampes'], 'лампа', 'лампа'],
  ['die', 'Frau', 'Frauen', ['Fraus', 'Fräue'], 'женщина', 'жінка'],
  ['die', 'Zeitung', 'Zeitungen', ['Zeitunge', 'Zeitungs'], 'газета', 'газета'],
  ['die', 'Tür', 'Türen', ['Türs', 'Türer'], 'дверь', 'двері'],
  ['die', 'Katze', 'Katzen', ['Kätze', 'Katzes'], 'кошка', 'кішка'],
  ['die', 'Blume', 'Blumen', ['Blumes', 'Blümen'], 'цветок', 'квітка'],
  ['die', 'Uhr', 'Uhren', ['Uhrs', 'Ühre'], 'часы', 'годинник'],
  ['das', 'Kind', 'Kinder', ['Kinds', 'Kinden'], 'ребёнок', 'дитина'],
  ['das', 'Buch', 'Bücher', ['Buchs', 'Büchen'], 'книга', 'книжка'],
  ['das', 'Haus', 'Häuser', ['Hauser', 'Häuse'], 'дом', 'будинок'],
  ['das', 'Auto', 'Autos', ['Auten', 'Autoe'], 'машина', 'машина'],
  ['das', 'Handy', 'Handys', ['Handies', 'Handyen'], 'мобильный телефон', 'мобільний телефон'],
  ['das', 'Fenster', 'Fenster', ['Fensters', 'Fenstere'], 'окно', 'вікно'],
  ['das', 'Mädchen', 'Mädchen', ['Mädchens', 'Mädchenen'], 'девочка', 'дівчинка'],
  ['das', 'Zimmer', 'Zimmer', ['Zimmers', 'Zimmere'], 'комната', 'кімната'],
]

const ein = gender => (gender === 'die' ? 'eine' : 'ein')

function form([gender, one, many, wrong, ru, uk], rnd) {
  return gapItem({ text: `${ein(gender)} ${one} — zwei ___`, answer: many, wrong, ru, uk }, rnd)
}

function article([gender, one, many, , ru, uk], rnd) {
  return gapItem({ text: `${gender} ${one} → ___ ${many}`, answer: 'die', wrong: ['der', 'das'], ru, uk }, rnd)
}

// 10 заданий: 7 на форму, 3 на артикль
function make({ count = 10, rnd = Math.random } = {}) {
  const nouns = pick(PLURALS, count, rnd)
  const split = Math.round(count * 0.7)
  return shuffle(nouns.map((n, i) => (i < split ? form : article)(n, rnd)), rnd)
}

export default {
  id:      'plural',
  level:   'A1',
  name:    'Plural',
  meaning: { ru: 'Множественное число', uk: 'Множина' },
  make,
  theory: [
    {
      title: { ru: 'Главное', uk: 'Головне' },
      bullets: {
        ru: [
          'Во множественном числе артикль всегда die — для всех родов: der Tisch → die Tische, das Buch → die Bücher.',
          'Неопределённого артикля во множественном нет: ein Buch → Bücher.',
          'Окончание у каждого слова своё — учите форму вместе со словом. Но есть частые типы.',
        ],
        uk: [
          'У множині артикль завжди die — для всіх родів: der Tisch → die Tische, das Buch → die Bücher.',
          'Неозначеного артикля в множині немає: ein Buch → Bücher.',
          'Закінчення в кожного слова своє — вчіть форму разом зі словом. Але є часті типи.',
        ],
      },
    },
    {
      title: { ru: 'Частые типы', uk: 'Часті типи' },
      table: [
        ['-e', 'der Tag → die Tage', 'der Hund → die Hunde'],
        ['¨-e', 'der Stuhl → die Stühle', 'die Stadt → die Städte'],
        ['-(e)n', 'die Lampe → die Lampen', 'die Frau → die Frauen'],
        ['-er / ¨-er', 'das Kind → die Kinder', 'das Buch → die Bücher'],
        ['-s', 'das Auto → die Autos', 'das Handy → die Handys'],
        ['— / ¨', 'der Lehrer → die Lehrer', 'der Apfel → die Äpfel'],
      ],
    },
    {
      note:  true,
      title: { ru: 'Подсказки', uk: 'Підказки' },
      bullets: {
        ru: [
          'Слова женского рода чаще всего на -(e)n: die Schule → die Schulen, die Zeitung → die Zeitungen.',
          'На -er, -el, -en, -chen часто без окончания: das Fenster → die Fenster, das Mädchen → die Mädchen.',
          'Во многих словах появляется умлаут ä, ö, ü: das Haus → die Häuser, der Zug → die Züge.',
          'Слова из других языков — на -s: das Auto → die Autos, das Hotel → die Hotels.',
        ],
        uk: [
          'Слова жіночого роду найчастіше на -(e)n: die Schule → die Schulen, die Zeitung → die Zeitungen.',
          'На -er, -el, -en, -chen часто без закінчення: das Fenster → die Fenster, das Mädchen → die Mädchen.',
          'У багатьох словах з’являється умлаут ä, ö, ü: das Haus → die Häuser, der Zug → die Züge.',
          'Слова з інших мов — на -s: das Auto → die Autos, das Hotel → die Hotels.',
        ],
      },
    },
    {
      title: { ru: 'Примеры', uk: 'Приклади' },
      examples: [
        ['Ich habe zwei Brüder.', 'У меня два брата.', 'У мене два брати.'],
        ['Die Kinder spielen im Garten.', 'Дети играют в саду.', 'Діти граються в саду.'],
        ['Hier sind drei Stühle.', 'Здесь три стула.', 'Тут три стільці.'],
      ],
    },
  ],
}
