<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute, onBeforeRouteLeave } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { studyRepo } from './repo.js'
import { useSettingsStore } from '@/core/settings/store.js'
import { useLibraryStore } from '@/core/library/store.js'
import { toast, confirm } from '@/shared/ui/feedback.js'
import { markDaily, afterTraining } from '@/core/daily.js'
import { activeStages } from './stages.js'
import { buildPlan } from './domain.js'
import StudySelect from './stages/StudySelect.vue'
import StudyResult from './stages/StudyResult.vue'

const router        = useRouter()
const route         = useRoute()
const { t }         = useI18n()
const settingsStore = useSettingsStore()
const library       = useLibraryStore()

const wordsPerSession = computed(() => settingsStore.settings.learning.words_per_session)
const stages          = computed(() => activeStages(settingsStore.settings.stages))
// порядок: ?order= (кнопки плитки «Учить»), иначе из настроек
const order = computed(() => (['stages', 'words'].includes(route.query.order)
  ? route.query.order
  : settingsStore.settings.learning.order ?? 'stages'))

const loadingWords = ref(false)
const saving       = ref(false)
const finished     = ref(false)
const newWords     = ref([])
const extraWords   = ref([])
const studyWords   = ref([])
const failedIds    = ref(new Set())

const step      = ref('select') // select | stages | result
const plan      = ref([])       // шаги занятия — buildPlan
const planIndex = ref(0)
const restarts  = ref(0)        // в ключе: заново с того же шага — новый экран

const current = computed(() => plan.value[planIndex.value])

// шаг блока одного слова — шапка показывает слово занятия, а не очередь этапа
const session = computed(() => {
  const word = current.value?.word
  if (!word) return null
  const n = studyWords.value.findIndex(w => w.id === word.id) + 1
  return {
    counter:  t('study.stages.wordOf', { n, total: studyWords.value.length }),
    progress: (planIndex.value / plan.value.length) * 100,
  }
})
const allWords     = computed(() => [...newWords.value, ...extraWords.value])

// «Учить слова текста» и т.п.: ?ids=1,2,3 — учим только из этих слов
const onlyIds = computed(() => route.query.ids ? String(route.query.ids).split(',').filter(Boolean) : null)

async function fetchWords() {
  loadingWords.value = true
  try {
    const data = await studyRepo.start(library.current.id, onlyIds.value)
    newWords.value   = data.newWords
    extraWords.value = data.extraWords
  } catch {
    toast.error(t('errors.load'))
  } finally {
    loadingWords.value = false
  }
}

function onStart(selectedIds) {
  studyWords.value = newWords.value
    .filter(w => selectedIds.includes(w.id))
    .map(w => ({ ...w, has_error: false }))
  failedIds.value  = new Set()
  plan.value       = buildPlan(stages.value, studyWords.value, order.value)
  goToStep(0)
}

function goToStep(i) {
  if (i >= plan.value.length) step.value = 'result'
  else {
    planIndex.value = i
    step.value      = 'stages'
  }
}

// свойства шага: блоку слова — шапка и «Учить слово заново» (кроме знакомства), «На слух» — пропуск этапа.
// Только то, что этап объявляет: лишнее Vue пытается повесить на корень
const stepProps = computed(() => {
  const { stage, word } = current.value ?? {}
  const props = {}
  if (stage?.key === 'listen') props.onSkipStage = skipStage
  if (word) props.session = session.value
  if (word && stage.key !== 'intro') Object.assign(props, { restartable: true, onRestart: restartWord })
  return props
})

// «Пропустить этап» («На слух» в тишине): без ошибок; по словам — и у всех оставшихся слов
function skipStage() {
  const key = current.value.stage.key
  plan.value = plan.value.filter((s, i) => i <= planIndex.value || s.stage.key !== key)
  goToStep(planIndex.value + 1)
}

// «Учить слово заново»: ошибки слова забыты, блок слова — с первого этапа
function restartWord() {
  const word = current.value.word
  failedIds.value.delete(word.id)
  word.has_error = false
  restarts.value++
  goToStep(plan.value.findIndex(s => s.word === word))
}

function onStageDone(errorIds) {
  errorIds.forEach(id => {
    failedIds.value.add(id)
    const word = studyWords.value.find(w => w.id === id)
    if (word) word.has_error = true
  })

  goToStep(planIndex.value + 1)
}

function toggleResult(id) {
  if (failedIds.value.has(id)) failedIds.value.delete(id)
  else failedIds.value.add(id)
}

async function completeSession() {
  saving.value = true
  try {
    const learnedIds = studyWords.value
      .filter(w => !failedIds.value.has(w.id))
      .map(w => w.id)
    await studyRepo.complete(library.current.id, learnedIds)
    markDaily(library.current.id, 'learn')
    finished.value = true
    toast.success(t('study.completed'))
    router.push(afterTraining(router, route, { name: 'home' }))
  } catch {
    toast.error(t('errors.save'))
  } finally {
    saving.value = false
  }
}

function exit() {
  router.push({ name: 'home' })
}

// любой уход с начатого занятия (крестик, «Назад», ссылка) — с подтверждением
onBeforeRouteLeave(() => {
  if (step.value === 'select' || finished.value) return true
  return confirm({
    message:     t('study.exitConfirm'),
    confirmText: t('study.exitYes'),
    cancelText:  t('study.exitNo'),
    danger:      true,
    history:     false,
  })
})

onMounted(fetchWords)
</script>

<template>
  <StudySelect
      v-if="step === 'select'"
      :new-words="newWords"
      :loading="loadingWords"
      :words-per-session="wordsPerSession"
      @start="onStart"
      @exit="exit"
  />

  <component
      :is="current.stage.component"
      v-else-if="step === 'stages'"
      :key="`${planIndex}-${restarts}`"
      :words="current.words"
      :all-words="allWords"
      :mode="current.stage.mode"
      :title="t(current.stage.title)"
      v-bind="stepProps"
      :extra-letters="settingsStore.settings.learning?.extra_letters ?? 0"
      @done="onStageDone"
      @exit="exit"
  />

  <StudyResult
      v-else-if="step === 'result'"
      :words="studyWords"
      :failed-ids="failedIds"
      :saving="saving"
      @toggle="toggleResult"
      @complete="completeSession"
      @exit="exit"
  />
</template>
