<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { tenseGroupsOf } from './tenses/index.js'
import { THEORY } from './tenses/theory.js'
import { grammarRepo } from './repo.js'
import { useLibraryStore } from '@/core/library/store.js'
import AppTopBar from '@/core/shell/AppTopBar.vue'
import UiButton from '@/shared/ui/UiButton.vue'
import TopicItem from './TopicItem.vue'

// список времён (строка — TopicItem): неготовые — с меткой «Скоро», чтобы не казалось, что времён всего три
const { t, locale } = useI18n()
const library = useLibraryStore()

const groups = computed(() => tenseGroupsOf(library.current?.id))

// смешанная тренировка — когда потренировано хотя бы два времени
const practiced = computed(() => groups.value.flatMap(g => g.tenses).filter(x => x.active && stats.value.has(x.id)).length)
const stats  = ref(new Map()) // тема → результат тренировок
const theory = ref({})        // тема → когда отметили «теория изучена»

watch(() => library.current?.id, async id => {
  stats.value  = id ? await grammarRepo.all(id) : new Map()
  theory.value = id ? await grammarRepo.theory(id) : {}
}, { immediate: true })
</script>

<template>
  <AppTopBar :title="t('grammar.tenses.title')" :back="{ name: 'grammar' }" />

  <section class="mixed">
    <span class="grow">
      <b>{{ t('grammar.mixed.title') }}</b>
      <span class="muted small mixed-hint">{{ practiced >= 2 ? t('grammar.mixed.hint') : t('grammar.mixed.need') }}</span>
    </span>
    <UiButton
        variant="filled"
        icon="train"
        :disabled="practiced < 2"
        @click="$router.push({ name: 'grammar-train', params: { id: 'mixed' } })"
    >
      {{ t('grammar.tenses.train') }}
    </UiButton>
  </section>

  <section v-for="g in groups" :key="g.group" class="group">
  <ul class="list">
    <li v-for="tense in g.tenses" :key="tense.id">
      <TopicItem
          :to="tense.active ? { name: 'grammar-tense', params: { id: tense.id } } : null"
          :title="tense.name"
          :sub="THEORY[tense.id]?.meaning[locale]"
          :practiced="stats.get(tense.id)?.practiced_at"
          :theory="!!theory[tense.id]"
      />
    </li>
  </ul>
  </section>
</template>

<style scoped>
.mixed {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  padding: 0.75rem 0.75rem 0.75rem 1rem;
  border-radius: var(--radius-m);
  background: var(--container-hi);
}
.mixed .grow { display: grid; gap: 0.125rem; }

/* группы (simple, continuous…) — без заголовков, отступом */
.group + .group { margin-top: 1.5rem; }

.list {
  display: grid;
  gap: 0.375rem;
  list-style: none;
}
</style>
