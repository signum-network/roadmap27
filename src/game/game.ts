import { EVENTS } from '../data/events'
import { FORK_SIPS, OUTLOOK } from '../data/outlook'
import { THEMES } from '../themes'
import type { L } from '../i18n'

/** Every entry of the roadmap is one block, in the order the story is told. */
export const PAST = [...EVENTS].sort((a, b) => a.date.localeCompare(b.date))
export const BLOCKS: string[] = [...PAST.map((e) => e.id), ...OUTLOOK.map((o) => o.id)]

export interface Progress { blocks: string[]; sips: number[]; themes: string[]; music: boolean }
export const EMPTY: Progress = { blocks: [], sips: [], themes: [], music: false }

const KEY = 'signum-roadmap-progress'

export function loadProgress(): Progress {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Progress>
    const list = <T,>(v: unknown, ok: (x: T) => boolean) => (Array.isArray(v) ? [...new Set(v as T[])].filter(ok) : [])
    return {
      blocks: list<string>(p.blocks, (id) => BLOCKS.includes(id)),
      sips: list<number>(p.sips, (n) => FORK_SIPS.some((s) => s.n === n)),
      themes: list<string>(p.themes, (id) => THEMES.some((t) => t.id === id)),
      music: p.music === true,
    }
  } catch { return EMPTY }
}
export function saveProgress(p: Progress) {
  try { localStorage.setItem(KEY, JSON.stringify(p)) } catch { /* storage may be blocked */ }
}

const LEVELS: { share: number; name: L }[] = [
  { share: 0, name: { de: 'Besucher', en: 'Visitor', 'pt-BR': 'Visitante', ru: 'Гость', uk: 'Гість', fr: 'Visiteur', es: 'Visitante' } },
  { share: 0.01, name: { de: 'Plotter', en: 'Plotter', 'pt-BR': 'Plotter', ru: 'Plotter', uk: 'Plotter', fr: 'Plotter', es: 'Plotter' } },
  { share: 0.3, name: { de: 'Miner', en: 'Miner', 'pt-BR': 'Minerador', ru: 'Майнер', uk: 'Майнер', fr: 'Mineur', es: 'Minero' } },
  { share: 0.6, name: { de: 'Node-Betreiber', en: 'Node operator', 'pt-BR': 'Operador de node', ru: 'Оператор ноды', uk: 'Оператор ноди', fr: 'Opérateur de nœud', es: 'Operador de nodo' } },
  { share: 1, name: { de: 'Chain-Legende', en: 'Chain legend', 'pt-BR': 'Lenda da chain', ru: 'Легенда цепочки', uk: 'Легенда ланцюжка', fr: 'Légende de la chaîne', es: 'Leyenda de la cadena' } },
]
export function levelOf(p: Progress) {
  const share = p.blocks.length / BLOCKS.length
  const i = LEVELS.reduce((best, l, n) => (share >= l.share ? n : best), 0)
  return { number: i + 1, name: LEVELS[i].name }
}

export interface Badge { id: string; title: L; hint: L; done: (p: Progress) => boolean }
const has = (p: Progress, ids: string[]) => ids.every((id) => p.blocks.includes(id))

export const BADGES: Badge[] = [
  { id: 'genesis', title: { de: 'Genesis', en: 'Genesis', 'pt-BR': 'Gênese', ru: 'Генезис', uk: 'Генезис', fr: 'Genèse', es: 'Génesis' }, hint: { de: 'Forge deinen ersten Block', en: 'Forge your first block', 'pt-BR': 'Forje seu primeiro bloco', ru: 'Выкуйте свой первый блок', uk: 'Викуйте свій перший блок', fr: 'Forgez votre premier bloc', es: 'Forja tu primer bloque' }, done: (p) => p.blocks.length > 0 },
  { id: 'incident', title: { de: 'Incident überstanden', en: 'Incident survived', 'pt-BR': 'Incidente superado', ru: 'Инцидент пережит', uk: 'Інцидент подолано', fr: 'Incident surmonté', es: 'Incidente superado' }, hint: { de: 'Forge den Exploit und beide Antworten darauf', en: 'Forge the exploit and both answers to it', 'pt-BR': 'Forje o exploit e as duas respostas a ele', ru: 'Выкуйте эксплойт и оба ответа на него', uk: 'Викуйте експлойт і обидві відповіді на нього', fr: 'Forgez l’exploit et ses deux réponses', es: 'Forja el exploit y sus dos respuestas' }, done: (p) => has(p, ['overflow', 'node-399', 'node-3911']) },
  { id: 'year', title: { de: 'Jahrgang 2026', en: 'Class of 2026', 'pt-BR': 'Turma de 2026', ru: 'Выпуск 2026', uk: 'Випуск 2026', fr: 'Promo 2026', es: 'Promoción 2026' }, hint: { de: 'Forge alle Blöcke aus 2026', en: 'Forge every block of 2026', 'pt-BR': 'Forje todos os blocos de 2026', ru: 'Выкуйте все блоки 2026 года', uk: 'Викуйте всі блоки 2026 року', fr: 'Forgez tous les blocs de 2026', es: 'Forja todos los bloques de 2026' }, done: (p) => has(p, PAST.map((e) => e.id)) },
  { id: 'future', title: { de: 'Blick nach vorn', en: 'Looking ahead', 'pt-BR': 'Olhando à frente', ru: 'Взгляд вперёд', uk: 'Погляд уперед', fr: 'Regard vers l’avenir', es: 'Mirando adelante' }, hint: { de: 'Forge alle Blöcke aus 2027', en: 'Forge every block of 2027', 'pt-BR': 'Forje todos os blocos de 2027', ru: 'Выкуйте все блоки 2027 года', uk: 'Викуйте всі блоки 2027 року', fr: 'Forgez tous les blocs de 2027', es: 'Forja todos los bloques de 2027' }, done: (p) => has(p, OUTLOOK.map((o) => o.id)) },
  { id: 'sips', title: { de: 'SIP-Sammler', en: 'SIP collector', 'pt-BR': 'Colecionador de SIPs', ru: 'Коллекционер SIP', uk: 'Колекціонер SIP', fr: 'Collectionneur de SIP', es: 'Coleccionista de SIP' }, hint: { de: 'Öffne alle neun SIPs der neuen Engine', en: 'Open all nine SIPs of the new engine', 'pt-BR': 'Abra os nove SIPs do novo motor', ru: 'Откройте все девять SIP нового движка', uk: 'Відкрийте всі дев’ять SIP нового рушія', fr: 'Ouvrez les neuf SIP du nouveau moteur', es: 'Abre los nueve SIP del nuevo motor' }, done: (p) => p.sips.length === FORK_SIPS.length },
  { id: 'themes', title: { de: 'Stilwechsel', en: 'Shapeshifter', 'pt-BR': 'Camaleão', ru: 'Хамелеон', uk: 'Хамелеон', fr: 'Caméléon', es: 'Camaleón' }, hint: { de: 'Probiere alle fünf Themes aus', en: 'Try all five themes', 'pt-BR': 'Experimente os cinco temas', ru: 'Попробуйте все пять тем', uk: 'Спробуйте всі п’ять тем', fr: 'Essayez les cinq thèmes', es: 'Prueba los cinco temas' }, done: (p) => p.themes.length === THEMES.length },
  { id: 'music', title: { de: 'Soundtrack', en: 'Soundtrack', 'pt-BR': 'Trilha sonora', ru: 'Саундтрек', uk: 'Саундтрек', fr: 'Bande-son', es: 'Banda sonora' }, hint: { de: 'Schalte die Musik ein', en: 'Switch the music on', 'pt-BR': 'Ligue a música', ru: 'Включите музыку', uk: 'Увімкніть музику', fr: 'Activez la musique', es: 'Activa la música' }, done: (p) => p.music },
]
