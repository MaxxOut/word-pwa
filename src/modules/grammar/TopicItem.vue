<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { daysSince, whenKey } from './tenses/result.js'
import AppIcon from '@/shared/components/AppIcon.vue'

// строка списка тем (времена, правила раздела): потренированное — цветом библиотеки и когда была
// последняя тренировка, готовое без тренировки — рамкой, неготовое (нет to) — серым с «Скоро».
// Галочка у названия — теория изучена
const props = defineProps({
  to:        { type: Object, default: null },
  title:     { type: String, required: true },
  sub:       { type: String, default: '' },
  practiced: { type: String, default: null }, // когда последняя тренировка
  theory:    { type: Boolean, default: false },
})

const { t } = useI18n()
const days  = computed(() => (props.practiced ? daysSince(props.practiced) : null))
</script>

<template>
  <RouterLink v-if="to" v-ripple class="item" :class="practiced ? 'item--done' : 'item--new'" :to="to">
    <span class="item-main">
      <b class="item-title">{{ title }}<AppIcon v-if="theory" class="theory" name="check" size="1.125rem" :aria-label="t('grammar.theory.mark')" /></b>
      <span v-if="sub" class="small item-sub">{{ sub }}</span>
    </span>
    <!-- когда была последняя тренировка: «последняя / тренировка / была сегодня» -->
    <span v-if="practiced" class="last">
      <span class="last-label">{{ t('grammar.tenses.lastLine1') }}</span>
      <span class="last-label">{{ t('grammar.tenses.lastLine2') }}</span>
      <span class="last-label last-when">{{ t('grammar.tenses.was') }} {{ t(whenKey(days), { n: days }) }}</span>
    </span>
  </RouterLink>
  <div v-else class="item item--soon" aria-disabled="true">
    <span class="item-main">
      <b class="item-title">{{ title }}</b>
    </span>
    <span class="soon">{{ t('grammar.soon') }}</span>
  </div>
</template>

<style scoped>
.item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 3.75rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-m);
  color: inherit;
  text-decoration: none;
}
/* потренировано — цветом библиотеки */
.item--done {
  background: var(--primary-c);
  color: var(--on-primary-c);
}
/* готово, но ещё не тренировалось — рамкой */
.item--new { box-shadow: inset 0 0 0 1.5px var(--primary); }
/* «Скоро» — серым фоном: не путается с рамкой «готово, не тренировалось» */
.item--soon { background: var(--container-hi); color: var(--muted); }

.item-sub { opacity: 0.8; }
/* последняя тренировка — своей карточкой внутри плашки (на тон темнее, в обеих темах), не сливается с названием */
.last {
  flex-shrink: 0;
  display: grid;
  justify-items: end;
  margin: -0.25rem -0.375rem -0.25rem 0;
  padding: 0.375rem 0.625rem;
  border-radius: 0.75rem;
  background: rgb(0 0 0 / 0.1);
  text-align: right;
  line-height: 1.15;
}
.last-label { font-size: 0.75rem; }
.last-when { font-weight: 700; }

.item-main {
  flex: 1;
  min-width: 0;
  display: grid;
  gap: 0.125rem;
}
.item-title { font-size: 1.0625rem; }
.theory {
  margin-left: 0.25rem;
  vertical-align: -0.1875rem;
  color: var(--primary);
}
.item--done .theory { color: inherit; }

.soon {
  flex-shrink: 0;
  padding: 0.125rem 0.5rem;
  border-radius: 0.5rem;
  background: var(--surface);
  font-size: 0.75rem;
  font-weight: 700;
}
</style>
