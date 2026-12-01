// день для текущей библиотеки: слова (для счётчиков шагов) + отметки core/daily.js
import { ref, watch } from 'vue'
import { dailySteps } from '@/core/modules.js'
import { dailyDone } from '@/core/daily.js'
import { wordsRepo } from '@/core/words/repo.js'
import { useLibraryStore } from '@/core/library/store.js'
import { useSettingsStore } from '@/core/settings/store.js'
import { buildDay } from './plan.js'

// words — уже загруженные слова (плитка главной), иначе загрузим сами
export function useDay(words = null) {
  const library  = useLibraryStore()
  const settings = useSettingsStore()
  const day      = ref(null)

  watch([() => library.current?.id, () => words?.value], async ([id, list]) => {
    if (!id) return (day.value = null)
    const all = list ?? await wordsRepo.all(id).catch(() => [])
    day.value = buildDay(dailySteps, { words: all, settings: settings.settings }, dailyDone(id))
  }, { immediate: true })

  return day
}
