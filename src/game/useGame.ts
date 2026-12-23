import { useCallback, useEffect, useRef, useState } from 'react'
import { sfx, useAudio } from '../audio'
import { EVENTS } from '../data/events'
import { BADGES, BLOCKS, EMPTY, loadProgress, saveProgress, type Badge, type Progress } from './game'

export function useGame() {
  const { play } = useAudio()
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [toasts, setToasts] = useState<Badge[]>([])
  const [finale, setFinale] = useState(false)
  // The ref is the truth between renders, so quick clicks never work on a stale copy.
  const now = useRef(progress)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const commit = useCallback((next: Progress) => {
    const before = now.current
    now.current = next
    setProgress(next)
    saveProgress(next)
    const fresh = BADGES.filter((b) => b.done(next) && !b.done(before))
    if (fresh.length > 0) {
      setToasts((t) => [...t, ...fresh])
      timers.current.push(
        window.setTimeout(() => play(sfx.themeChange), 350),
        window.setTimeout(() => setToasts((t) => t.filter((b) => !fresh.includes(b))), 4500),
      )
    }
    if (next.blocks.length === BLOCKS.length && before.blocks.length < BLOCKS.length) {
      timers.current.push(window.setTimeout(() => { setFinale(true); play(sfx.themeChange) }, 1400))
    }
  }, [play])

  const collect = useCallback((id: string) => {
    const p = now.current
    if (!BLOCKS.includes(id) || p.blocks.includes(id)) { play(sfx.click); return }
    const event = EVENTS.find((e) => e.id === id)
    play(!event ? sfx.chime : event.kind === 'challenge' ? sfx.warn : sfx.confirm)
    commit({ ...p, blocks: [...p.blocks, id] })
  }, [commit, play])

  const sawSip = useCallback((n: number) => {
    play(sfx.click)
    const p = now.current
    if (!p.sips.includes(n)) commit({ ...p, sips: [...p.sips, n] })
  }, [commit, play])
  const sawTheme = useCallback((id: string) => {
    const p = now.current
    if (!p.themes.includes(id)) commit({ ...p, themes: [...p.themes, id] })
  }, [commit])
  const heardMusic = useCallback(() => {
    if (!now.current.music) commit({ ...now.current, music: true })
  }, [commit])
  const reset = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    now.current = EMPTY
    setProgress(EMPTY); saveProgress(EMPTY); setToasts([]); setFinale(false)
  }, [])

  return { progress, toasts, finale, closeFinale: () => setFinale(false), collect, sawSip, sawTheme, heardMusic, reset }
}
export type Game = ReturnType<typeof useGame>
