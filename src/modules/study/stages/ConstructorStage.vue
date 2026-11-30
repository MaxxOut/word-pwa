<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { shuffle } from '@/shared/utils/shuffle.js'
import UiButton from '@/shared/ui/UiButton.vue'
import StageHeader from './StageHeader.vue'
import StageCard from './StageCard.vue'
import { useStageQueue } from './useStageQueue.js'
import { useAutoSpeak } from './autoSpeak.js'
import { vowelGaps } from '../domain.js'

// конструктор: слово из перемешанных букв; mode 'vowels' — согласные уже стоят,
// вставить только гласные, плитки — в порядке слова (мягкое знакомство с написанием)

const props = defineProps({
  words:        { type: Array,  required: true },
  allWords:     { type: Array,  required: true },
  title:        { type: String, default: '' },
  extraLetters: { type: Number, default: 0 },
  mode:         { type: String, default: null }, // null | vowels
  session:      { type: Object, default: null }, // { counter, progress } — шапка занятия «по словам»
  restartable:  { type: Boolean, default: false },
})

const emit = defineEmits(['done', 'exit', 'restart'])

const { t } = useI18n()

const { index, current, counter, progress, markError, fail, succeed, skip, next: nextWord } =
  useStageQueue(props.words, errorIds => emit('done', errorIds))

const assembled       = ref('')    // вставленные буквы — по порядку мест gaps
const gaps            = ref([])    // места, которые заполняем (индексы букв слова)
const completed       = ref(false)
const attemptFailed   = ref(false) // ошибка в этой попытке, а не когда-то раньше
const shuffledLetters = ref([])    // { char, used, wrong }

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'

function generateLetters(word) {
  if (props.mode === 'vowels') return gaps.value.map(i => ({ char: word[i], used: false, wrong: false }))
  const letters = word.split('').map(char => ({ char, used: false, wrong: false }))
  for (let i = 0; i < props.extraLetters; i++) {
    letters.push({ char: ALPHABET[Math.floor(Math.random() * ALPHABET.length)], used: false, wrong: false })
  }
  return shuffle(letters)
}

function initWord() {
  const word = current.value.word
  gaps.value = props.mode === 'vowels' ? vowelGaps(word) : word.split('').map((_, i) => i)
  assembled.value       = ''
  completed.value       = false
  attemptFailed.value   = false
  shuffledLetters.value = generateLetters(current.value.word)
}

// буква — по касанию, а не по click: палец чуть сдвинулся — телефон считает это жестом и click не приходит.
// click без касания (detail 0) — с клавиатуры
function pressLetter(letter) {
  if (letter.used || completed.value) return

  const expected = current.value.word[gaps.value[assembled.value.length]]

  if (letter.char.toLowerCase() === expected.toLowerCase()) {
    letter.used = true
    assembled.value += letter.char
    if (assembled.value.length === gaps.value.length) onWordComplete()
  } else {
    letter.wrong = true
    attemptFailed.value = true
    markError()
    setTimeout(() => { letter.wrong = false }, 500)
  }
}

function backspace() {
  if (!assembled.value) return
  const lastChar  = assembled.value.at(-1).toLowerCase()
  assembled.value = assembled.value.slice(0, -1)
  const used = shuffledLetters.value.filter(l => l.used && l.char.toLowerCase() === lastChar).at(-1)
  if (used) used.used = false
}

function showHint() {
  const nextChar = current.value.word[gaps.value[assembled.value.length]]
  attemptFailed.value = true
  markError()

  const letter = shuffledLetters.value.find(l => !l.used && l.char.toLowerCase() === nextChar.toLowerCase())
  if (letter) letter.used = true
  assembled.value += nextChar

  if (assembled.value.length === gaps.value.length) onWordComplete()
}

const { say } = useAutoSpeak()
watch(completed, done => done && say(current.value.word))

let advance = 0

// буква места i: уже стоит (не пропуск), вставлена или пусто
function slotChar(i) {
  const k = gaps.value.indexOf(i)
  return k === -1 ? current.value.word[i] : (assembled.value[k] ?? '')
}

function restart() {
  clearTimeout(advance)
  emit('restart')
}

function skipWord() {
  clearTimeout(advance)
  if (skip()) initWord()
}

function onWordComplete() {
  completed.value = true

  // ошиблись в этой попытке — слово ещё раз в конце очереди
  if (attemptFailed.value) fail()
  else succeed()

  advance = setTimeout(() => {
    if (nextWord()) initWord()
  }, 1200)
}

initWord()
</script>

<template>
  <StageHeader
      :title="title"
      sound
      :counter="session?.counter ?? counter"
      :progress="session?.progress ?? progress"
      @exit="$emit('exit')"
  />

  <StageCard :key="index" :had-errors="current.has_error">
    <div class="muted">{{ current.translation?.join(', ') }}</div>
    <!-- места под буквы -->
    <div class="slots" :class="{ 'slots--done': completed }" aria-live="polite">
      <span
          v-for="(_, i) in current.word.split('')"
          :key="i"
          class="slot"
          :class="{ 'slot--given': !gaps.includes(i) }"
      >{{ slotChar(i) }}</span>
    </div>
  </StageCard>

  <div class="skip">
    <UiButton v-if="restartable" variant="text" icon="repeat" @click="restart">{{ t('study.stages.restartWord') }}</UiButton>
    <UiButton variant="text" icon="skip" :disabled="completed" @click="skipWord">{{ t('study.stages.skipWord') }}</UiButton>
  </div>

  <div class="letters">
    <button
        v-for="(letter, i) in shuffledLetters"
        :key="i"
        v-ripple
        type="button"
        class="letter"
        :class="{ 'letter--used': letter.used, 'letter--wrong': letter.wrong }"
        :disabled="letter.used || completed"
        @pointerdown="pressLetter(letter)"
        @click="$event.detail === 0 && pressLetter(letter)"
    >
      <!-- все строчные: заглавная подсказала бы первую букву -->
      {{ letter.char.toLowerCase() }}
    </button>
  </div>

  <div class="stage-footer">
    <UiButton variant="outlined" icon="backspace" :disabled="!assembled || completed" @click="backspace">
      {{ t('study.stages.erase') }}
    </UiButton>
    <UiButton variant="outlined" icon="hint" :disabled="completed" @click="showHint">
      {{ t('study.stages.hint') }}
    </UiButton>
  </div>
</template>

<style scoped>
.skip { display: flex; justify-content: flex-end; margin: -0.5rem 0 0.5rem; }

.slots {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.375rem;
}
.slot {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2.5rem;
  border-bottom: 2px solid var(--outline);
  font-family: var(--font-title);
  font-size: 1.375rem;
  font-weight: 700;
  transition: color 0.2s, border-color 0.2s;
}
.slot--given { border-color: transparent; }
.slots--done .slot { color: var(--success); border-color: var(--success); }

.letters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
}

.letter {
  width: 3rem;
  height: 3rem;
  border: 0;
  border-radius: 0.75rem;
  background: var(--primary-c);
  color: var(--on-primary-c);
  font-family: var(--font-title);
  font-size: 1.25rem;
  font-weight: 700;
  user-select: none;
  touch-action: manipulation;
  transition: opacity 0.2s, background-color 0.2s;
}
.letter--used { opacity: 0.2; }
.letter:disabled { cursor: default; }
.letter--wrong {
  background: var(--error-c);
  color: var(--on-error-c);
  animation: shake 0.3s;
}

@keyframes shake {
  25% { transform: translateX(-0.25rem); }
  75% { transform: translateX(0.25rem); }
}
</style>
