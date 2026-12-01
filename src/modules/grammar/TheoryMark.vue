<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { grammarRepo } from './repo.js'
import { daysSince, whenKey } from './tenses/result.js'
import { useLibraryStore } from '@/core/library/store.js'
import UiButton from '@/shared/ui/UiButton.vue'

// внизу теории (время, правило): «Теория изучена» — отметка с датой, снять можно
const props = defineProps({
  topic: { type: String, required: true },
})

const { t }   = useI18n()
const library = useLibraryStore()

const done = ref(null) // когда отметили
const days = computed(() => (done.value ? daysSince(done.value) : null))

watch(() => library.current?.id, async id => {
  done.value = id ? (await grammarRepo.theory(id))[props.topic] ?? null : null
}, { immediate: true })

async function toggle() {
  const topics = await grammarRepo.markTheory(library.current.id, props.topic, !done.value)
  done.value = topics[props.topic] ?? null
}
</script>

<template>
  <section class="mark" :class="{ 'mark--done': done }">
    <span class="grow small">{{ done ? t('grammar.theory.doneWhen', { when: t(whenKey(days), { n: days }) }) : t('grammar.theory.hint') }}</span>
    <UiButton v-if="done" variant="text" @click="toggle">{{ t('grammar.theory.undo') }}</UiButton>
    <UiButton v-else variant="tonal" icon="check" @click="toggle">{{ t('grammar.theory.mark') }}</UiButton>
  </section>
</template>

<style scoped>
.mark {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  padding: 0.5rem 0.5rem 0.5rem 1rem;
  border-radius: var(--radius-m);
  box-shadow: inset 0 0 0 1px var(--outline);
}
.mark--done { box-shadow: none; background: var(--success-c); color: var(--on-success-c); }
</style>
