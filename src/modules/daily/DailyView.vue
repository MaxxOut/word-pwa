<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { stepRoute } from './plan.js'
import { useDay } from './useDay.js'
import AppTopBar from '@/core/shell/AppTopBar.vue'
import AppIcon from '@/shared/components/AppIcon.vue'
import UiButton from '@/shared/ui/UiButton.vue'
import UiProgress from '@/shared/ui/UiProgress.vue'
import UiSpinner from '@/shared/ui/UiSpinner.vue'

// «Занятие дня»: шаги из модулей по порядку. Сам ничего не тренирует — открывает обычные экраны
// (с ?daily: после тренировки — сюда), шаг отмечает модуль, когда тренировка закончена.
// Новый день — всё сначала. Любой шаг можно открыть, «Дальше» — первый непройденный
const router = useRouter()
const { t }  = useI18n()
const day    = useDay()

const open = step => router.push(stepRoute(step))
</script>

<template>
  <AppTopBar :title="t('daily.title')" :back="{ name: 'home' }" />

  <UiSpinner v-if="!day" />

  <template v-else>
    <section class="head" :class="{ 'head--done': !day.next }">
      <div class="head-row">
        <span class="grow">{{ day.next ? t('daily.progress', { n: day.done, total: day.total }) : t('daily.allDone') }}</span>
        <UiButton v-if="day.next" variant="filled" @click="open(day.next)">
          {{ day.done ? t('daily.next') : t('daily.start') }}
        </UiButton>
        <AppIcon v-else name="daily-done" size="2rem" />
      </div>
      <UiProgress :value="day.total ? (day.done / day.total) * 100 : 0" />
    </section>

    <ul class="steps">
      <li v-for="(step, i) in day.steps" :key="step.id">
        <button
            v-ripple
            type="button"
            class="step"
            :class="`step--${step.state}`"
            :disabled="step.state === 'empty'"
            @click="open(step)"
        >
          <span class="step-num num">
            <AppIcon v-if="step.state === 'done'" name="check" size="1.25rem" />
            <template v-else>{{ i + 1 }}</template>
          </span>
          <span class="step-main">
            <b>{{ t(step.label) }}</b>
            <span class="small step-hint">{{ step.state === 'empty' ? t('daily.empty') : t(step.hint) }}</span>
          </span>
          <span v-if="step.count" class="num step-count">{{ step.count }}</span>
          <AppIcon :name="step.icon" class="step-icon" />
        </button>
      </li>
    </ul>

    <p class="muted small note">{{ t('daily.note') }}</p>
  </template>
</template>

<style scoped>
.head {
  display: grid;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding: 1rem;
  border-radius: var(--radius-l);
  background: var(--primary-c);
  color: var(--on-primary-c);
}
.head--done { background: var(--success-c); color: var(--on-success-c); }
.head-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--font-title);
  font-size: 1.125rem;
  font-weight: 700;
}

.steps {
  display: grid;
  gap: 0.5rem;
  list-style: none;
}
.step {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  min-height: 4rem;
  padding: 0.75rem 1rem;
  border: 0;
  border-radius: var(--radius-m);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  color: inherit;
  font: inherit;
  text-align: left;
}
.step--done { background: var(--container-hi); box-shadow: none; }
.step--empty { background: var(--container-hi); box-shadow: none; color: var(--muted); }

.step-num {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: var(--primary);
  color: var(--on-primary);
  font-weight: 700;
}
.step--done .step-num { background: var(--success); }
.step--empty .step-num { background: var(--outline); }

.step-main {
  flex: 1;
  min-width: 0;
  display: grid;
  gap: 0.125rem;
}
.step-hint { color: var(--muted); }
.step-count {
  padding: 0.125rem 0.5rem;
  border-radius: 0.5rem;
  background: var(--container-hi);
  font-size: 0.875rem;
}
.step-icon { flex-shrink: 0; color: var(--muted); }

.note { margin-top: 1rem; line-height: 1.4; }
</style>
