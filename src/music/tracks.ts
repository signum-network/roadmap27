import type { L } from '../i18n'

/** The songs, as files in `public/music/`. To swap one, replace the file or change its line here. */
export interface Track { title: L; use: L; src: string }

export const TRACKS: Track[] = [
  { title: { de: 'Signum Roadmap', en: 'Signum Roadmap', 'pt-BR': 'Signum Roadmap', ru: 'Signum Roadmap', uk: 'Signum Roadmap', fr: 'Signum Roadmap', es: 'Signum Roadmap' }, use: { de: 'Zum Erkunden', en: 'For exploring', 'pt-BR': 'Para explorar', ru: 'Для исследования', uk: 'Для дослідження', fr: 'Pour explorer', es: 'Para explorar' }, src: './music/signum-roadmap.mp3' },
  { title: { de: 'Signum Roadmap 2', en: 'Signum Roadmap 2', 'pt-BR': 'Signum Roadmap 2', ru: 'Signum Roadmap 2', uk: 'Signum Roadmap 2', fr: 'Signum Roadmap 2', es: 'Signum Roadmap 2' }, use: { de: 'Story und Finale', en: 'Story and finale', 'pt-BR': 'História e final', ru: 'История и финал', uk: 'Історія і фінал', fr: 'Histoire et finale', es: 'Historia y final' }, src: './music/signum-roadmap-2.mp3' },
]

export const EXPLORE = 0
export const STORY = 1
