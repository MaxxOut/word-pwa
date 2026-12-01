<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { grammarRepo } from './repo.js'
import { tensesOf } from './tenses/index.js'
import { rulesOf } from './rules/index.js'
import { nextTopic, whenKey } from './tenses/result.js'
import { levelsOf } from './tenses/levels.js'
import { useLibraryStore } from '@/core/library/store.js'
import { useSettingsStore } from '@/core/settings/store.js'
import UiButton from '@/shared/ui/UiButton.vue'

// плитка главной — что на очереди: время или правило, которому пора на повторение (самое давнее) — с прошлым
// процентом и сколько дней назад, у времени кнопки уровней (каждая начинает свой), у правила — «Тренировать»;
// иначе следующее не тренированное (сначала времена, потом правила по разделам); иначе плитки нет
defineProps({ words: { type: Array, default: null } })

const router  = useRouter()
const { t }   = useI18n()
const library = useLibraryStore()
const settings = useSettingsStore()

const next   = ref(null) // { kind: 'due' | 'new', tense (время или правило), row?, days? }
const isRule = computed(() => next.value?.tense.kind === 'rule')

watch(() => library.current?.id, async id => {
  const topics = [...tensesOf(id).filter(x => x.active), ...rulesOf(id)]
  const days = settings.settings.grammar?.repeat_days
  next.value = topics.length ? nextTopic(topics, await grammarRepo.all(id), new Date(), days) : null
}, { immediate: true })

function open() {
  router.push({ name: isRule.value ? 'grammar-rule' : 'grammar-tense', params: { id: next.value.tense.id } })
}

function train(level) {
  if (isRule.value) return router.push({ name: 'grammar-rule-train', params: { id: next.value.tense.id } })
  router.push({ name: 'grammar-train', params: { id: next.value.tense.id }, query: { level } })
}
</script>

<template>
  <section v-if="next" class="tile-grammar">
    <div class="label">{{ t(next.kind === 'due' ? 'grammar.home.due' : isRule ? 'grammar.home.newRule' : 'grammar.home.new') }}</div>
    <b class="title">{{ next.tense.name }}</b>
    <template v-if="next.kind === 'due'">
      <span class="small">{{ t('grammar.home.last', { n: next.row.last }) }}</span>
      <span class="muted small">{{ t(whenKey(next.days), { n: next.days }) }}</span>
    </template>
    <span v-else class="muted small">{{ t('grammar.home.notYet') }}</span>
    <div v-if="next.kind === 'due' && isRule" class="levels">
      <UiButton variant="outlined" icon="train" @click="train()">{{ t('grammar.tenses.train') }}</UiButton>
    </div>
    <div v-else-if="next.kind === 'due'" class="levels">
      <UiButton v-for="l in levelsOf(next.tense.id)" :key="l" variant="outlined" @click="train(l)">
        {{ t(`grammar.tenses.levels.${l}`) }}
      </UiButton>
    </div>
    <UiButton v-else variant="outlined" class="action" @click="open">{{ t('grammar.home.startBtn') }}</UiButton>
  </section>
</template>

<style scoped>
.tile-grammar {
  display: grid;
  gap: 0.25rem;
  padding: 1rem 1.125rem;
  border-radius: 0.5rem;
  /* свой цвет раздела — плитки главной не одинаковые */
  background: var(--teal-c);
  color: var(--on-teal-c);
  box-shadow: var(--shadow-card);
}

.label {
  font-size: 0.8125rem;
  letter-spacing: 0.02em;
  color: var(--muted);
}

/* на цветном фоне серый плохо читается — приглушаем цвет самой плитки */
.tile-grammar .label, .tile-grammar .muted { color: inherit; opacity: 0.75; }

.title {
  font-family: var(--font-title);
  font-size: 1.125rem;
}

.action { justify-self: end; margin-top: 0.5rem; }
.levels { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 0.5rem; margin-top: 0.5rem; }
</style>
