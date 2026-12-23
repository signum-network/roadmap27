import { useCallback, useEffect, useRef, useState } from 'react'
import { TRACKS } from './tracks'

const KEY = 'signum-roadmap-music-volume'

function storedVolume() {
  try {
    const v = parseFloat(localStorage.getItem(KEY) ?? '')
    return v >= 0 && v <= 1 ? v : 0.6
  } catch { return 0.6 }
}

/** A short fade, so changing songs does not cut off hard. */
function fadeOut(audio: HTMLAudioElement) {
  const from = audio.volume
  let step = 0
  const timer = setInterval(() => {
    step++
    audio.volume = Math.max(0, from * (1 - step / 10))
    if (step >= 10) { clearInterval(timer); audio.pause() }
  }, 40)
}

export interface Music {
  playing: boolean
  failed: boolean
  index: number
  volume: number
  toggle: () => void
  select: (index: number) => void
  /** Changes the song without starting music that is switched off. */
  cue: (index: number) => void
  setVolume: (v: number) => void
}

/** Starts only from a click, as browsers demand. The current song repeats until another one is chosen. */
export function useMusic(): Music {
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [index, setIndex] = useState(0)
  const [volume, setVolumeState] = useState(storedVolume)
  const file = useRef<HTMLAudioElement | null>(null)
  const level = useRef(volume)

  const stop = useCallback(() => {
    const audio = file.current
    if (!audio) return
    audio.onerror = null
    file.current = null
    fadeOut(audio)
  }, [])

  const start = useCallback((i: number) => {
    stop()
    setFailed(false)
    setIndex(i)
    setPlaying(true)
    const audio = new Audio(TRACKS[i].src)
    const fail = () => {
      if (file.current !== audio) return
      stop(); setPlaying(false); setFailed(true)
    }
    audio.volume = level.current
    audio.loop = true
    audio.onerror = fail
    file.current = audio
    audio.play().catch((e: Error) => { if (e.name !== 'AbortError') fail() })
  }, [stop])

  useEffect(() => stop, [stop])

  const cue = useCallback((i: number) => {
    if (i === index) return
    if (playing) start(i); else setIndex(i)
  }, [index, playing, start])

  const toggle = useCallback(() => {
    if (playing) { stop(); setPlaying(false) } else start(index)
  }, [playing, index, start, stop])

  const setVolume = useCallback((v: number) => {
    level.current = v
    setVolumeState(v)
    if (file.current) file.current.volume = v
    try { localStorage.setItem(KEY, String(v)) } catch { /* storage may be blocked */ }
  }, [])

  return { playing, failed, index, volume, toggle, select: start, cue, setVolume }
}
