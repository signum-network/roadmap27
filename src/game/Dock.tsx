import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { sfx, useAudio } from '../audio'
import type { Lang } from '../i18n'
import { SPRINGS } from '../motion/tokens'
import { useMotion } from '../motion/MotionProvider'
import { TRACKS } from '../music/tracks'
import type { Music } from '../music/useMusic'
import { BADGES, BLOCKS, levelOf } from './game'
import { GAME_UI } from './strings'
import type { Game } from './useGame'

interface Props {
  lang: Lang; game: Game; music: Music
  story: boolean; onStory: () => void; onForge: () => void; onReset: () => void
}

/** The control desk at the bottom: forge, play the story, progress, music. */
export function Dock({ lang, game, music, story, onStory, onForge, onReset }: Props) {
  const g = GAME_UI[lang]
  const { play } = useAudio()
  const [panel, setPanel] = useState<'progress' | 'music' | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const { progress } = game
  const count = progress.blocks.length
  const level = levelOf(progress)
  const full = count === BLOCKS.length

  useEffect(() => {
    if (!panel) return
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setPanel(null) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setPanel(null) }
    addEventListener('pointerdown', away)
    addEventListener('keydown', key)
    return () => { removeEventListener('pointerdown', away); removeEventListener('keydown', key) }
  }, [panel])

  const open = (p: 'progress' | 'music') => { play(sfx.swish); setPanel(panel === p ? null : p) }
  const toggleMusic = () => { if (!music.playing) game.heardMusic(); music.toggle() }

  return (
    <div ref={root} className="fixed inset-x-0 bottom-0 z-30" style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border2)' }}>
      <div className="h-[3px]" style={{ background: 'var(--border)' }}>
        <motion.div className="h-full" style={{ background: 'linear-gradient(90deg, var(--blue2), var(--green))' }}
          initial={false} animate={{ width: `${(count / BLOCKS.length) * 100}%` }} transition={SPRINGS.panel} />
      </div>
      <AnimatePresence>
        {panel && (
          <motion.div key={panel} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.16 }}
            className="absolute bottom-full right-0 w-full sm:right-4 sm:mb-3 sm:w-[430px] md:right-8">
            <div className="themed-scroll max-h-[70vh] overflow-y-auto p-5" style={{ background: 'var(--bg2)', border: '1px solid var(--border2)', boxShadow: '0 16px 48px rgba(0,0,0,.4)' }}>
              {panel === 'progress'
                ? <ProgressPanel lang={lang} game={game} onReset={() => { onReset(); setPanel(null) }} />
                : <MusicPanel lang={lang} music={music} onHeard={game.heardMusic} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="wrap flex items-center gap-1.5 py-2.5 sm:gap-2">
        <motion.button type="button" onClick={onForge} disabled={full} whileTap={{ scale: 0.94 }} transition={SPRINGS.snap}
          className="display min-h-[46px] flex-none px-2.5 text-[13px] font-bold sm:px-5 sm:text-[14px]"
          style={full
            ? { color: 'var(--green)', border: '1px solid var(--green)', background: 'transparent', cursor: 'default' }
            : { color: 'var(--bg)', border: '1px solid var(--green)', background: 'var(--green)', boxShadow: 'var(--glow-g)' }}>
          {full ? g.done : g.forge}
        </motion.button>
        <IconButton label={story ? g.storyStop : g.story} active={story} onClick={onStory} text={story ? g.storyStop : g.story}>
          {story ? <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" /> : <path d="M4 2.5v11l9-5.5z" fill="currentColor" />}
        </IconButton>
        <button type="button" onClick={() => open('progress')} aria-expanded={panel === 'progress'} aria-label={g.progress}
          className="ml-auto flex min-h-[46px] flex-none items-center gap-3 px-1.5 sm:px-2.5 text-left" style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text)' }}>
          <span className="hidden min-w-0 md:block">
            <span className="block text-[13px] leading-tight" style={{ color: 'var(--dim)' }}>{g.level} {level.number}</span>
            <span className="block text-[14px] font-semibold leading-tight">{level.name[lang]}</span>
          </span>
          <span className="display whitespace-nowrap text-[13px] font-bold sm:text-[14px]" style={{ color: 'var(--green)' }}>{count}/{BLOCKS.length}</span>
        </button>
        <div className="flex flex-none">
          <IconButton label={music.playing ? g.musicOff : g.musicOn} active={music.playing} onClick={toggleMusic}>
            {music.playing ? <Equalizer /> : <path d="M6 12.2V3.4l7-1.4v8.6M6 12.2a2 2 0 1 1-1.2-1.8M13 10.6a2 2 0 1 1-1.2-1.8" fill="none" stroke="currentColor" strokeWidth="1.5" />}
          </IconButton>
          <button type="button" aria-label={g.musicPanel} aria-expanded={panel === 'music'} onClick={() => open('music')}
            className="flex min-h-[46px] min-w-[34px] items-center justify-center gap-2 px-2 text-[14px]" style={{ color: 'var(--dim)', background: 'transparent', border: '1px solid var(--border)', borderLeft: 0 }}>
            <span className="hidden max-w-[130px] truncate lg:inline">{TRACKS[music.index].title[lang]}</span>
            <svg width="10" height="10" viewBox="0 0 8 8" aria-hidden="true"><path d="M1.5 5.5 4 3l2.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </div>
      </div>
    </div>
  )
}

function IconButton({ label, text, active, onClick, children }: { label: string; text?: string; active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <motion.button type="button" aria-label={label} title={label} aria-pressed={active} onClick={onClick} whileTap={{ scale: 0.92 }} transition={SPRINGS.snap}
      className="flex min-h-[46px] min-w-[46px] flex-none items-center justify-center gap-2 px-3 text-[14px] font-semibold"
      style={{ color: active ? 'var(--blue2)' : 'var(--text)', background: 'transparent', border: `1px solid ${active ? 'var(--blue2)' : 'var(--border)'}` }}>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">{children}</svg>
      {text && <span className="hidden lg:inline">{text}</span>}
    </motion.button>
  )
}

function Equalizer() {
  return <>{[1, 6, 11].map((x, i) => <rect key={x} className="eq-bar" x={x} y={2} width={3.5} height={12} fill="currentColor" style={{ animationDelay: `${i * -0.35}s` }} />)}</>
}

function ProgressPanel({ lang, game, onReset }: { lang: Lang; game: Game; onReset: () => void }) {
  const g = GAME_UI[lang]
  const level = levelOf(game.progress)
  return (
    <>
      <h2 className="display m-0 text-[18px] font-bold">{g.level} {level.number}: {level.name[lang]}</h2>
      <p className="mb-4 mt-1 text-[15px]" style={{ color: 'var(--dim)' }}>{game.progress.blocks.length} / {BLOCKS.length} {g.blocks}</p>
      <ul className="m-0 grid list-none gap-3 p-0">
        {BADGES.map((b) => {
          const done = b.done(game.progress)
          return (
            <li key={b.id} className="flex items-center gap-3">
              <BadgeMark done={done} />
              <span>
                <span className="block text-[15px] font-semibold leading-tight" style={{ color: done ? 'var(--gold)' : 'var(--text)' }}>{b.title[lang]}</span>
                <span className="block text-[14px] leading-snug" style={{ color: 'var(--dim)' }}>{b.hint[lang]}</span>
              </span>
            </li>
          )
        })}
      </ul>
      <button type="button" onClick={onReset} className="mt-5 min-h-[44px] px-4 text-[14px] font-semibold" style={{ color: 'var(--text)', background: 'transparent', border: '1px solid var(--border2)' }}>{g.restart}</button>
      <p className="mb-0 mt-2 text-[13px]" style={{ color: 'var(--dim)' }}>{g.restartNote}</p>
    </>
  )
}

export function BadgeMark({ done }: { done: boolean }) {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" className="flex-none">
      <path d="M17 2 30 9.5v15L17 32 4 24.5v-15z" fill={done ? 'color-mix(in srgb, var(--gold) 22%, transparent)' : 'transparent'} stroke={done ? 'var(--gold)' : 'var(--muted)'} strokeWidth="2" strokeDasharray={done ? undefined : '3 3'} />
      {done && <path d="m11 17.5 4.2 4.2L23.5 13" fill="none" stroke="var(--gold)" strokeWidth="2.5" />}
    </svg>
  )
}

function MusicPanel({ lang, music, onHeard }: { lang: Lang; music: Music; onHeard: () => void }) {
  const g = GAME_UI[lang]
  const { muted, setMuted, play } = useAudio()
  const { enabled, setEnabled } = useMotion()
  return (
    <>
      <h2 className="display m-0 text-[18px] font-bold">{g.music}</h2>
      <ul className="m-0 mt-3 grid list-none gap-2 p-0">
        {TRACKS.map((track, i) => {
          const on = i === music.index && music.playing
          return (
            <li key={i}>
              <button type="button" aria-pressed={on} onClick={() => { onHeard(); if (on) music.toggle(); else music.select(i) }}
                className="flex min-h-[52px] w-full items-center gap-3 px-3 text-left"
                style={{ color: on ? 'var(--blue2)' : 'var(--text)', background: 'transparent', border: `1px solid ${on ? 'var(--blue2)' : 'var(--border)'}` }}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="flex-none">{on ? <Equalizer /> : <path d="M4 2.5v11l9-5.5z" fill="currentColor" />}</svg>
                <span>
                  <span className="block text-[15px] font-semibold leading-tight">{track.title[lang]}</span>
                  <span className="block text-[13px]" style={{ color: 'var(--dim)' }}>{track.use[lang]}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      {music.failed && <p className="mb-0 mt-3 text-[14px]" role="alert" style={{ color: 'var(--amber)' }}>{g.failed}</p>}
      <label className="mt-4 block text-[14px]" htmlFor="music-volume" style={{ color: 'var(--dim)' }}>{g.volume}</label>
      <input id="music-volume" type="range" min={0} max={1} step={0.01} value={music.volume} onChange={(e) => music.setVolume(Number(e.target.value))}
        className="h-[44px] w-full" style={{ accentColor: 'var(--blue2)' }} />
      <div className="mt-1 grid gap-2">
        <Switch label={g.sounds} on={!muted} lang={lang} onChange={(on) => { setMuted(!on); if (on) setTimeout(() => play(sfx.confirm), 30) }} />
        <Switch label={g.motion} on={enabled} lang={lang} onChange={(on) => { play(on ? sfx.confirm : sfx.tick); setEnabled(on) }} />
      </div>
    </>
  )
}

function Switch({ label, on, lang, onChange }: { label: string; on: boolean; lang: Lang; onChange: (on: boolean) => void }) {
  const g = GAME_UI[lang]
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex min-h-[44px] w-full items-center justify-between px-3 text-[15px]"
      style={{ color: 'var(--text)', background: 'transparent', border: '1px solid var(--border)' }}>
      {label}<span className="font-semibold" style={{ color: on ? 'var(--green)' : 'var(--dim)' }}>{on ? g.on : g.off}</span>
    </button>
  )
}
