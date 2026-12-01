// leave — уйти / уехать, оставить, забыть, бросить… Задания — фразы с пропуском
import { gapItem, pick } from '../items.js'

export const PHRASES = [
  { text: 'The train ___ at 6:15 every morning.', answer: 'leaves', wrong: ['leave', 'leaving'], ru: 'Поезд отправляется каждое утро в 6:15.', uk: 'Потяг відправляється щоранку о 6:15.' },
  { text: 'I ___ home at eight yesterday.', answer: 'left', wrong: ['leaved', 'leave'], ru: 'Вчера я вышел из дома в восемь.', uk: 'Учора я вийшов з дому о восьмій.' },
  { text: 'She ___ the room without a word.', answer: 'left', wrong: ['leaved', 'lived'], ru: 'Она вышла из комнаты, не сказав ни слова.', uk: 'Вона вийшла з кімнати, не сказавши ні слова.' },
  { text: "We're leaving ___ Paris tomorrow.", answer: 'for', wrong: ['to', 'at'], ru: 'Завтра мы уезжаем в Париж.', uk: 'Завтра ми їдемо до Парижа.' },
  { text: 'I left my phone ___ home.', answer: 'at', wrong: ['in', 'on'], ru: 'Я забыл телефон дома.', uk: 'Я забув телефон удома.' },
  { text: 'Can I leave a ___ for Mr Brown?', answer: 'message', wrong: ['call', 'say'], ru: 'Можно оставить сообщение для мистера Брауна?', uk: 'Можна залишити повідомлення для містера Брауна?' },
  { text: 'Leave me ___!', answer: 'alone', wrong: ['lonely', 'only'], ru: 'Оставь меня в покое!', uk: 'Дай мені спокій!' },
  { text: "Don't ___ the door open.", answer: 'leave', wrong: ['let', 'stay'], ru: 'Не оставляй дверь открытой.', uk: 'Не залишай двері відчиненими.' },
  { text: 'He left ___ saying goodbye.', answer: 'without', wrong: ['no', 'not'], ru: 'Он ушёл не попрощавшись.', uk: 'Він пішов не попрощавшись.' },
  { text: 'Is there any cake ___?', answer: 'left', wrong: ['leave', 'leaving'], ru: 'Торт ещё остался?', uk: 'Торт ще лишився?' },
  { text: 'There are only five minutes ___.', answer: 'left', wrong: ['leave', 'leaving'], ru: 'Осталось всего пять минут.', uk: 'Лишилося всього п’ять хвилин.' },
  { text: 'She ___ her job last year.', answer: 'left', wrong: ['leaved', 'lived'], ru: 'В прошлом году она ушла с работы.', uk: 'Торік вона звільнилася.' },
]

function make({ count = 10, rnd = Math.random } = {}) {
  return pick(PHRASES, count, rnd).map(x => gapItem(x, rnd))
}

export default {
  id:      'leave',
  level:   'A2',
  name:    'leave',
  meaning: { ru: 'Уйти, уехать, оставить, забыть', uk: 'Піти, поїхати, залишити, забути' },
  phrases: PHRASES,
  make,
  theory: [
    {
      title: { ru: 'Значения', uk: 'Значення' },
      examples: [
        ['I leave home at eight.', 'уходить, уезжать: Я выхожу из дома в восемь.', 'іти, їхати: Я виходжу з дому о восьмій.'],
        ['Leave the keys on the table.', 'оставить: Оставь ключи на столе.', 'залишити: Залиш ключі на столі.'],
        ['I left my umbrella on the bus.', 'забыть (где-то): Я забыл зонт в автобусе.', 'забути (десь): Я забув парасольку в автобусі.'],
        ['She left her job.', 'бросить, уйти с: Она ушла с работы.', 'кинути, піти з: Вона звільнилася.'],
        ['There is some soup left.', 'left — оставшийся: Ещё осталось немного супа.', 'left — що лишився: Ще лишилося трохи супу.'],
      ],
    },
    {
      title: { ru: 'Куда и откуда', uk: 'Куди і звідки' },
      bullets: {
        ru: [
          'leave + место — откуда уходишь (без предлога): leave home, leave the office.',
          'leave for + место — куда уезжаешь: leave for Paris, leave for work.',
          'Забыл где-то — left + at / in / on: I left my bag at work / in the car / on the train.',
        ],
        uk: [
          'leave + місце — звідки йдеш (без прийменника): leave home, leave the office.',
          'leave for + місце — куди їдеш: leave for Paris, leave for work.',
          'Забув десь — left + at / in / on: I left my bag at work / in the car / on the train.',
        ],
      },
    },
    {
      note:  true,
      title: { ru: 'Обратите внимание', uk: 'Зверніть увагу' },
      bullets: {
        ru: [
          'Формы: leave — left — left (не leaved).',
          'leave ≠ live: leave — уходить, live — жить (lived).',
          'leave ≠ let: leave the door open — оставь открытой, let me go — отпусти.',
          'leave me alone — оставь в покое; alone — один, без других.',
        ],
        uk: [
          'Форми: leave — left — left (не leaved).',
          'leave ≠ live: leave — іти, live — жити (lived).',
          'leave ≠ let: leave the door open — залиш відчиненими, let me go — відпусти.',
          'leave me alone — дай спокій; alone — сам, без інших.',
        ],
      },
    },
  ],
}
