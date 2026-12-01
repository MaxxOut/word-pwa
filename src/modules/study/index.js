// Изучение и повторение: занятия по этапам, плитки «Учить» / «Повторить» и активность
import studyIcon from '@material-symbols/svg-400/rounded/school.svg?raw'
import studyFill from '@material-symbols/svg-400/rounded/school-fill.svg?raw'
import repeatIcon from '@material-symbols/svg-400/rounded/replay.svg?raw'
import replaceIcon from '@material-symbols/svg-400/rounded/sync.svg?raw'
import skipIcon from '@material-symbols/svg-400/rounded/skip_next.svg?raw'
import StudyView from './StudyView.vue'
import RepeatView from './RepeatView.vue'
import LearnTile from './home/LearnTile.vue'
import RepeatTile from './home/RepeatTile.vue'
import ActivityTile from './home/ActivityTile.vue'
import LearningSettings from './LearningSettings.vue'
import RepeatSettings from './RepeatSettings.vue'
import { wordStats } from '@/core/words/domain.js'
import { dueCount } from './domain.js'

export default {
  // занятия — во весь экран, без нижнего меню
  routes: [
    { path: '/study',  name: 'study',  component: StudyView,  meta: { immersive: true } },
    { path: '/repeat', name: 'repeat', component: RepeatView, meta: { immersive: true } },
  ],
  home: [
    { component: LearnTile,    order: 10 },
    { component: RepeatTile,   order: 20 },
    { component: ActivityTile, order: 50 },
  ],
  // «Занятие дня»: сначала повторить, потом новые слова (набор можно поменять на экране занятия)
  daily: [
    { id: 'repeat', order: 10, icon: 'repeat', label: 'study.daily.repeat', hint: 'study.daily.repeatHint', to: { name: 'repeat' },
      count: ({ words, settings }) => dueCount(words, settings.repeat) },
    { id: 'learn', order: 20, icon: 'study', label: 'study.daily.learn', hint: 'study.daily.learnHint', to: { name: 'study', query: { order: 'words' } },
      count: ({ words }) => wordStats(words).new },
  ],
  settingsTabs: [{ id: 'study', icon: 'study', label: 'study.settings.tab', order: 10 }],
  settings: [
    { tab: 'study', component: LearningSettings, order: 10 },
    { tab: 'study', component: RepeatSettings,   order: 20 },
  ],
  icons: { study: studyIcon, 'study-fill': studyFill, repeat: repeatIcon, replace: replaceIcon, skip: skipIcon },
}
