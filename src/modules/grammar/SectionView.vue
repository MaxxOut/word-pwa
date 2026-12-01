<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { findSection } from './rules/index.js'
import { grammarRepo } from './repo.js'
import { useLibraryStore } from '@/core/library/store.js'
import AppTopBar from '@/core/shell/AppTopBar.vue'
import TopicItem from './TopicItem.vue'

// раздел правил: по порядку, готовые — открываются, остальные — «Скоро» (видно, что будет дальше)
const props = defineProps({
  id: { type: String, required: true },
})

const router        = useRouter()
const { t, locale } = useI18n()
const library       = useLibraryStore()

const section = computed(() => findSection(library.current?.id, props.id))

// сменили библиотеку, а там такого раздела нет — к разделам
watch(section, value => {
  if (!value) router.replace({ name: 'grammar' })
}, { immediate: true })

const stats  = ref(new Map())
const theory = ref({})
watch(() => library.current?.id, async id => {
  stats.value  = id ? await grammarRepo.all(id) : new Map()
  theory.value = id ? await grammarRepo.theory(id) : {}
}, { immediate: true })
</script>

<template>
  <template v-if="section">
    <AppTopBar :title="t(`grammar.sections.${section.id}`)" :back="{ name: 'grammar' }" />

    <ul class="list">
      <li v-for="rule in section.rules" :key="rule.id">
        <TopicItem
            :to="rule.active ? { name: 'grammar-rule', params: { id: rule.id } } : null"
            :title="rule.name"
            :sub="rule.meaning?.[locale]"
            :practiced="stats.get(rule.id)?.practiced_at"
            :theory="!!theory[rule.id]"
        />
      </li>
    </ul>
  </template>
</template>

<style scoped>
.list {
  display: grid;
  gap: 0.375rem;
  list-style: none;
}
</style>
