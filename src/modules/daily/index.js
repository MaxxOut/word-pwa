// Занятие дня: шаги из других модулей (поле daily в их index.js) — повторить, новые слова, грамматика,
// чтение. Сам ничего не тренирует: открывает их экраны и показывает, что сегодня пройдено (core/daily.js)
import daily from '@material-symbols/svg-400/rounded/today.svg?raw'
import dailyDone from '@material-symbols/svg-400/rounded/task_alt.svg?raw'
import DailyView from './DailyView.vue'
import DailyTile from './DailyTile.vue'

export default {
  routes: [{ path: '/daily', name: 'daily', component: DailyView }],
  home:   [{ component: DailyTile, order: 5 }],
  icons:  { daily, 'daily-done': dailyDone },
}
