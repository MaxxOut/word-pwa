<script setup>
import { toRef } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useDay } from './useDay.js'
import UiButton from '@/shared/ui/UiButton.vue'
import AppIcon from '@/shared/components/AppIcon.vue'

// плитка главной: «Занятие дня» — точки шагов, сколько пройдено, кнопка к экрану занятия.
// Всё пройдено — «Выполнено» (плитка остаётся: видно, что сегодня занимались)
const props = defineProps({ words: { type: Array, default: null } })

const router = useRouter()
const { t }  = useI18n()
const day    = useDay(toRef(props, 'words'))
</script>

<template>
  <section v-if="words?.length && day?.total" class="tile tile--wide daily" :class="{ 'daily--done': !day.next }">
    <div class="tile-label">{{ t('daily.title') }}</div>
    <div class="row">
      <span class="dots">
        <span v-for="s in day.steps.filter(x => x.state !== 'empty')" :key="s.id" class="dot" :class="{ 'dot--done': s.state === 'done' }" />
      </span>
      <b class="grow">{{ day.next ? t('daily.progress', { n: day.done, total: day.total }) : t('daily.allDone') }}</b>
      <UiButton v-if="day.next" variant="filled" @click="router.push({ name: 'daily' })">
        {{ day.done ? t('daily.continue') : t('daily.start') }}
      </UiButton>
      <AppIcon v-else name="daily-done" size="1.75rem" />
    </div>
  </section>
</template>

<style scoped>
.daily { background: var(--primary-c); color: var(--on-primary-c); }
.daily--done { background: var(--success-c); color: var(--on-success-c); }
.daily .tile-label { color: inherit; opacity: 0.75; }

.row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--font-title);
}
.dots { display: flex; gap: 0.25rem; }
.dot {
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1.5px currentColor;
  opacity: 0.6;
}
.dot--done { background: currentColor; opacity: 1; }
</style>
