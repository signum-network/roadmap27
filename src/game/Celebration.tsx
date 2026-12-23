import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Lang } from '../i18n'
import { SPRINGS } from '../motion/tokens'
import { BadgeMark } from './Dock'
import { BADGES } from './game'
import { GAME_UI } from './strings'
import type { Game } from './useGame'

export function Toasts({ lang, game }: { lang: Lang; game: Game }) {
  return (
    <div className="pointer-events-none fixed left-1/2 top-[76px] z-40 grid w-[min(92vw,360px)] -translate-x-1/2 gap-2" aria-live="polite">
      <AnimatePresence>
        {game.toasts.map((b) => (
          <motion.div key={b.id} initial={{ opacity: 0, y: -16, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} transition={SPRINGS.panel}
            className="flex items-center gap-3 p-3.5" style={{ background: 'var(--bg2)', border: '1px solid var(--gold)', boxShadow: 'var(--glow-gold)' }}>
            <BadgeMark done />
            <span>
              <span className="block text-[13px]" style={{ color: 'var(--dim)' }}>{GAME_UI[lang].unlocked}</span>
              <span className="block text-[16px] font-semibold leading-tight" style={{ color: 'var(--gold)' }}>{b.title[lang]}</span>
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

const COLORS = ['var(--green)', 'var(--blue2)', 'var(--gold)', 'var(--mag)']
const SPARKS = Array.from({ length: 36 }, (_, i) => {
  const angle = (i / 36) * Math.PI * 2
  const far = 170 + (i % 4) * 55
  return { x: Math.cos(angle) * far, y: Math.sin(angle) * far * 0.8, color: COLORS[i % 4], size: 7 + (i % 3) * 4 }
})

/** Plays once, when the last block is forged. The one loud moment on the page. */
export function Finale({ lang, game, onReset }: { lang: Lang; game: Game; onReset: () => void }) {
  const g = GAME_UI[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = dialog.current
    if (game.finale && d && !d.open) d.showModal()
    if (!game.finale && d?.open) d.close()
  }, [game.finale])
  const badges = BADGES.filter((b) => b.done(game.progress)).length

  return (
    <dialog ref={dialog} className="finale" onClose={game.closeFinale} aria-labelledby="finale-title">
      {game.finale && (
        <motion.div className="relative p-7 text-center sm:p-10" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={SPRINGS.lift}
          style={{ background: 'var(--bg2)', border: '1px solid var(--green)', boxShadow: 'var(--glow-g)' }}>
          <div className="pointer-events-none absolute left-1/2 top-1/3" aria-hidden="true">
            {SPARKS.map((s, i) => (
              <motion.span key={i} className="absolute block" style={{ width: s.size, height: s.size, background: s.color }}
                initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }} animate={{ x: s.x, y: s.y, opacity: 0, rotate: 200 }} transition={{ duration: 1.5, ease: 'easeOut', delay: 0.15 }} />
            ))}
          </div>
          <div className="relative">
          <h2 id="finale-title" className="display m-0 text-[clamp(24px,6vw,36px)] font-black" style={{ color: 'var(--green)' }}>{g.finaleTitle}</h2>
          <p className="mx-auto mb-0 mt-3 max-w-[36ch] text-[17px]">{g.finaleText}</p>
          <p className="display mb-0 mt-5 text-[18px] font-bold" style={{ color: 'var(--gold)' }}>{badges}/{BADGES.length} {g.finaleBadges}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" autoFocus onClick={game.closeFinale} className="min-h-[46px] px-5 text-[15px] font-bold" style={{ color: 'var(--bg)', background: 'var(--green)', border: 0 }}>{g.keepExploring}</button>
            <button type="button" onClick={onReset} className="min-h-[46px] px-5 text-[15px] font-semibold" style={{ color: 'var(--text)', background: 'transparent', border: '1px solid var(--border2)' }}>{g.restart}</button>
          </div>
          </div>
        </motion.div>
      )}
    </dialog>
  )
}
