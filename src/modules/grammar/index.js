// Грамматика: времена, разделы правил (теория и тренировка), справочник неправильных глаголов
import grammarIcon from '@material-symbols/svg-400/rounded/spellcheck.svg?raw'
import grammarFill from '@material-symbols/svg-400/rounded/spellcheck-fill.svg?raw'
import verbs from '@material-symbols/svg-400/rounded/history.svg?raw'
import tenses from '@material-symbols/svg-400/rounded/schedule.svg?raw'
import train from '@material-symbols/svg-400/rounded/exercise.svg?raw'
// значки разделов правил
import s_everyday from '@material-symbols/svg-400/rounded/event.svg?raw'
import s_verbs_use from '@material-symbols/svg-400/rounded/directions_run.svg?raw'
import s_nouns from '@material-symbols/svg-400/rounded/category.svg?raw'
import s_adjectives from '@material-symbols/svg-400/rounded/compare_arrows.svg?raw'
import s_modals from '@material-symbols/svg-400/rounded/tune.svg?raw'
import s_conditionals from '@material-symbols/svg-400/rounded/call_split.svg?raw'
import s_passive from '@material-symbols/svg-400/rounded/swap_vert.svg?raw'
import s_reported from '@material-symbols/svg-400/rounded/forum.svg?raw'
import s_patterns from '@material-symbols/svg-400/rounded/link.svg?raw'
import s_sentence from '@material-symbols/svg-400/rounded/short_text.svg?raw'
import s_prepositions from '@material-symbols/svg-400/rounded/signpost.svg?raw'
import s_order from '@material-symbols/svg-400/rounded/sort.svg?raw'
import s_negation from '@material-symbols/svg-400/rounded/block.svg?raw'
import s_cases from '@material-symbols/svg-400/rounded/alt_route.svg?raw'
import s_pronouns from '@material-symbols/svg-400/rounded/person.svg?raw'
import s_past from '@material-symbols/svg-400/rounded/undo.svg?raw'
import GrammarView from './GrammarView.vue'
import VerbsView from './VerbsView.vue'
import TensesView from './TensesView.vue'
import TenseView from './TenseView.vue'
import TrainView from './TrainView.vue'
import SectionView from './SectionView.vue'
import RuleView from './RuleView.vue'
import GrammarTile from './GrammarTile.vue'
import GrammarSettings from './GrammarSettings.vue'
import { verbReferences } from './verbs.js'
import { grammarRepo } from './repo.js'

export default {
  routes: [
    { path: '/grammar', name: 'grammar', component: GrammarView },
    { path: '/grammar/verbs', name: 'grammar-verbs', component: VerbsView },
    { path: '/grammar/tenses', name: 'grammar-tenses', component: TensesView },
    { path: '/grammar/tenses/:id', name: 'grammar-tense', component: TenseView, props: true },
    // тренировка — во весь экран, без нижнего меню
    { path: '/grammar/tenses/:id/train', name: 'grammar-train', component: TrainView, props: true, meta: { immersive: true } },
    { path: '/grammar/sections/:id', name: 'grammar-section', component: SectionView, props: true },
    { path: '/grammar/rules/:id', name: 'grammar-rule', component: RuleView, props: true },
    { path: '/grammar/rules/:id/train', name: 'grammar-rule-train', component: TrainView, props: r => ({ id: r.params.id, kind: 'rule' }), meta: { immersive: true } },
  ],
  nav:          [{ route: 'grammar', icon: 'grammar', label: 'grammar.title', order: 30 }],
  home:         [{ component: GrammarTile, order: 35 }],
  // этаж «грамматика» в «Активности» на главной
  activity:     [{ id: 'grammar', label: 'grammar.activity', color: 'teal', days: id => grammarRepo.days(id) }],
  // «Занятие дня»: корень грамматики — сверху «что на очереди», ниже разделы (можно выбрать другое)
  daily:        [{ id: 'grammar', order: 30, icon: 'grammar', label: 'grammar.daily.label', hint: 'grammar.daily.hint', to: { name: 'grammar' } }],
  settingsTabs: [{ id: 'grammar', icon: 'grammar', label: 'grammar.title', order: 20 }],
  settings:     [{ tab: 'grammar', component: GrammarSettings, order: 10 }],
  // поиск по справочнику в «Словах», книге и карточке слова — через ядро
  references:   [{ id: 'verbs', label: 'grammar.verbs', search: verbReferences }],
  icons:        {
    grammar: grammarIcon, 'grammar-fill': grammarFill, verbs, tenses, train,
    'grammar-everyday': s_everyday, 'grammar-verbs-use': s_verbs_use, 'grammar-nouns': s_nouns, 'grammar-adjectives': s_adjectives, 'grammar-modals': s_modals, 'grammar-conditionals': s_conditionals, 'grammar-passive': s_passive, 'grammar-reported': s_reported, 'grammar-patterns': s_patterns, 'grammar-sentence': s_sentence, 'grammar-prepositions': s_prepositions, 'grammar-order': s_order, 'grammar-negation': s_negation, 'grammar-cases': s_cases, 'grammar-pronouns': s_pronouns, 'grammar-past': s_past,
  },
}
