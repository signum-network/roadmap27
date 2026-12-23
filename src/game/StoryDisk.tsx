import { useEffect, useRef } from 'react'
import { useMotion } from '../motion/MotionProvider'

/** One story step: which block is open, when it opened, and how long it stays. */
export interface StoryTick { id: string; start: number; ms: number }

const CX = 13, CY = 14, R = 10
/** With animations off, the platter empties in this many steps instead of smoothly. */
const STEPS = 12

/** A pie slice of the platter, clockwise from twelve o'clock, covering `share` of the circle. */
function sector(share: number): string {
  if (share <= 0) return ''
  if (share >= 0.9999) return `M${CX} ${CY - R}A${R} ${R} 0 1 1 ${CX - 0.001} ${CY - R}Z`
  const a = share * 2 * Math.PI
  const x = CX + R * Math.sin(a), y = CY - R * Math.cos(a)
  return `M${CX} ${CY}L${CX} ${CY - R}A${R} ${R} 0 ${share > 0.5 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}Z`
}

/**
 * The story's timer, drawn as a hard disk: the lit part of the platter is the time
 * left on the current block, and the read arm travels inward as it runs out.
 * Driven by requestAnimationFrame rather than CSS, because "animations off" stops
 * every CSS animation and the countdown is information, not decoration.
 */
export function StoryDisk({ tick }: { tick: StoryTick }) {
  const { enabled } = useMotion()
  const slice = useRef<SVGPathElement>(null)
  const arm = useRef<SVGGElement>(null)

  useEffect(() => {
    let frame = 0
    const draw = () => {
      const left = Math.max(0, 1 - (performance.now() - tick.start) / tick.ms)
      const shown = enabled ? left : Math.ceil(left * STEPS) / STEPS
      slice.current?.setAttribute('d', sector(shown))
      // Head rests on the outer track when the block opens and reaches the hub at zero.
      arm.current?.setAttribute('transform', `rotate(${(-28 * shown).toFixed(2)} 26 26)`)
      if (left > 0) frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [tick, enabled])

  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" className="flex-none">
      {/* Case, with its four screws and the activity light */}
      <rect x="0.75" y="0.75" width="28.5" height="28.5" rx="3" fill="var(--bg)" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.5" />
      {[[3.5, 3.5], [26.5, 3.5], [3.5, 26.5]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="0.9" fill="currentColor" fillOpacity=".5" />)}
      <circle cx="26.5" cy="18" r="1.1" fill="var(--green)" className={enabled ? 'disk-led' : undefined} />
      {/* Platter: dim when empty, lit where time is left */}
      <circle cx={CX} cy={CY} r={R} fill="currentColor" fillOpacity=".14" />
      <path ref={slice} fill="currentColor" fillOpacity=".75" />
      <circle cx={CX} cy={CY} r={R * 0.62} fill="none" stroke="var(--bg)" strokeOpacity=".5" strokeWidth=".6" />
      <circle cx={CX} cy={CY} r="2.4" fill="var(--bg)" stroke="currentColor" strokeWidth="1" />
      {/* Read arm, pivoting in the bottom right corner */}
      <g ref={arm}>
        <path d="M26 26 L14.5 21.5" stroke="var(--text)" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="12.6" y="20.2" width="2.8" height="2.2" rx=".5" fill="var(--text)" transform="rotate(22 14 21.3)" />
      </g>
      <circle cx="26" cy="26" r="2" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.2" />
    </svg>
  )
}
