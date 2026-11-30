<script setup>
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import StageHeader from './StageHeader.vue'
import StageCard from './StageCard.vue'
import { useStageQueue } from './useStageQueue.js'
import { useAutoSpeak } from './autoSpeak.js'
import UiButton from '@/shared/ui/UiButton.vue'
import { canSpeak, speak } from '@/shared/utils/browser.js'
import { useLibraryStore } from '@/core/library/store.js'

// знакомство: слово с переводом и звуком; смотрим сколько нужно, дальше — кнопкой. Ошибок здесь нет
const props = defineProps({
  words:   { type: Array,  required: true },
  title:   { type: String, default: '' },
  session: { type: Object, default: null }, // { counter, progress } — шапка занятия «по словам»
})

const emit = defineEmits(['done', 'exit'])

const { t } = useI18n()

const { index, current, counter, progress, succeed, next: nextWord } =
  useStageQueue(props.words, errorIds => emit('done', errorIds))

function next() {
  succeed()
  nextWord()
}

const { say } = useAutoSpeak()
watch(index, () => say(current.value.word), { immediate: true })

const library = useLibraryStore()
const play    = () => speak(current.value.word, library.current?.lang_code)
</script>

<template>
  <StageHeader
      :title="title"
      sound
      :counter="session?.counter ?? counter"
      :progress="session?.progress ?? progress"
      @exit="$emit('exit')"
  />

  <StageCard :key="index">
    <div class="word">{{ current.word }}</div>
    <div v-if="current.transcription" class="muted">[{{ current.transcription }}]</div>
    <div class="translation">{{ current.translation?.join(', ') }}</div>
  </StageCard>

  <div class="stage-footer">
    <UiButton v-if="canSpeak()" variant="outlined" icon="speak" @click="play">{{ t('study.stages.listenAgain') }}</UiButton>
    <UiButton variant="filled" @click="next">{{ t('study.stages.next') }}</UiButton>
  </div>
</template>

<style scoped>
.word {
  font-family: var(--font-title);
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.translation { font-size: 1.125rem; }
</style>
