<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { findRule } from './rules/index.js'
import { grammarRepo } from './repo.js'
import { daysSince, whenKey } from './tenses/result.js'
import { useLibraryStore } from '@/core/library/store.js'
import { speak, canSpeak } from '@/shared/utils/browser.js'
import AppTopBar from '@/core/shell/AppTopBar.vue'
import UiButton from '@/shared/ui/UiButton.vue'
import UiIconButton from '@/shared/ui/UiIconButton.vue'
import AppIcon from '@/shared/components/AppIcon.vue'
import TheoryMark from './TheoryMark.vue'

// правило: смысл, теория блоками (пункты, таблица — ячейка строкой или { ru, uk }, примеры; note — выделенный), «Теория изучена»,
// внизу — тренировка. Уже тренировались — результат и «Тренировать» ещё и сверху, как у времени
const props = defineProps({
  id: { type: String, required: true },
})

const router        = useRouter()
const { t, locale } = useI18n()
const library       = useLibraryStore()

const lang = computed(() => library.current?.id)
const rule = computed(() => findRule(lang.value, props.id))

// неготовое правило или сменили библиотеку — к разделам
watch(rule, value => {
  if (!value) router.replace({ name: 'grammar' })
}, { immediate: true })

const stats = ref(null)
watch(lang, async id => {
  stats.value = id ? await grammarRepo.get(id, props.id) ?? null : null
}, { immediate: true })

const tr = x => x?.[locale.value] ?? x?.ru

function train() {
  router.push({ name: 'grammar-rule-train', params: { id: props.id } })
}
</script>

<template>
  <template v-if="rule">
    <AppTopBar :title="rule.name" :back="{ name: 'grammar-section', params: { id: rule.section } }" />

    <p class="meaning">{{ tr(rule.meaning) }}</p>

    <section v-if="stats" class="stats">
      <span class="grow">
        {{ t('grammar.tenses.times', { n: stats.count }) }}<br>
        {{ t('grammar.tenses.lastWhen', { when: t(whenKey(daysSince(stats.practiced_at)), { n: daysSince(stats.practiced_at) }) }) }}
      </span>
      <UiButton variant="filled" icon="train" @click="train">{{ t('grammar.tenses.train') }}</UiButton>
    </section>

    <section v-for="(block, i) in rule.theory" :key="i" class="block" :class="{ note: block.note }">
      <h3><AppIcon v-if="block.note" name="hint" size="1.25rem" /> {{ tr(block.title) }}</h3>

      <ul v-if="block.bullets" class="bullets">
        <li v-for="(b, k) in tr(block.bullets)" :key="k">{{ b }}</li>
      </ul>

      <div v-if="block.table" class="table" :lang="lang" :style="{ gridTemplateColumns: `auto repeat(${block.table[0].length - 1}, 1fr)` }">
        <template v-for="(row, r) in block.table" :key="r">
          <span v-for="(cell, c) in row" :key="c" :class="{ head: c === 0 && !block.plain }" :lang="typeof cell === 'string' ? lang : locale">{{ typeof cell === 'string' ? cell : tr(cell) }}</span>
        </template>
      </div>

      <template v-if="block.examples">
        <div v-for="(e, k) in block.examples" :key="k" class="example">
          <div class="example-row">
            <span class="grow" :lang="lang">{{ e[0] }}</span>
            <UiIconButton v-if="canSpeak()" icon="speak" :label="t('grammar.speak')" @click="speak(e[0], lang)" />
          </div>
          <div class="muted">{{ locale === 'uk' ? e[2] : e[1] }}</div>
        </div>
      </template>
    </section>

    <TheoryMark :topic="id" />

    <section class="block level">
      <h3><AppIcon name="train" size="1.25rem" /> {{ t('grammar.tenses.train') }}</h3>
      <div class="level-row">
        <UiButton variant="filled" @click="train">{{ t('grammar.rules.start') }}</UiButton>
        <span class="muted small">{{ t('grammar.rules.trainHint') }}</span>
      </div>
    </section>
  </template>
</template>

<style scoped>
.meaning {
  margin-bottom: 1rem;
  font-family: var(--font-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary);
}

.stats {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  padding: 0.625rem 0.625rem 0.625rem 1rem;
  border-radius: var(--radius-m);
  background: var(--primary-c);
  color: var(--on-primary-c);
}
.stats .grow { line-height: 1.45; }

.block {
  display: grid;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  padding: 0.875rem 1rem;
  border-radius: var(--radius-m);
  background: var(--container-hi);
}
.block h3 {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.9375rem;
}
.level { background: var(--surface); box-shadow: var(--shadow-card); }
.level-row { display: grid; grid-template-columns: 7.5rem 1fr; align-items: center; gap: 0.75rem; }
.note { background: var(--primary-c); color: var(--on-primary-c); }

.bullets {
  display: grid;
  gap: 0.375rem;
  padding-left: 1.125rem;
  line-height: 1.45;
}

/* таблица: первая колонка выделена (время, артикль, окончание); plain — без выделения (спряжение) */
.table {
  display: grid;
  gap: 0.375rem 0.75rem;
  line-height: 1.4;
}
.head {
  font-weight: 700;
  color: var(--primary);
}

.example { display: grid; gap: 0.125rem; }
.example + .example { padding-top: 0.5rem; border-top: 1px solid var(--outline); }
.example-row { display: flex; align-items: center; gap: 0.25rem; margin-right: -0.5rem; }
</style>
