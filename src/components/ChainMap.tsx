import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import type { RoadmapEvent } from '../data/events'
import { STAGES, type OutlookItem } from '../data/outlook'
import type { Lang, Strings } from '../i18n'

const H = 262
const MID = 150
const PAD = 22
const STEP = 25
const TODAY = Date.UTC(2026, 11, 22)

interface Props {
  events: RoadmapEvent[]
  outlook: OutlookItem[]
  lang: Lang
  t: Strings
  forged: string[]
  selected: string | null
  onSelect: (id: string) => void
}

export const statusColor = { building: 'var(--blue2)', planned: 'var(--gold)', early: 'var(--dim)' } as const

/** The past as a solid chain (achievements above, challenges below), 2027 as a dashed one. */
export function ChainMap({ events, outlook, lang, t, forged, selected, onSelect }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(1100)
  const [hover, setHover] = useState<string | null>(null)

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(Math.max(760, Math.floor(e.contentRect.width))))
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  const start = Date.UTC(2026, 0, 1)
  const split = Math.round(width * 0.7)
  const x = (ms: number) => PAD + ((ms - start) / (TODAY - start)) * (split - PAD)

  // Points closer than one step move away from the chain, level by level.
  const last: Record<string, number[]> = { achievement: [], challenge: [] }
  const points = events.map((e) => {
    const px = x(Math.min(Date.parse(e.date), TODAY))
    const lanes = last[e.kind]
    let level = lanes.findIndex((lx) => px - lx >= STEP - 3)
    if (level < 0) level = lanes.length
    lanes[level] = px
    const y = MID + (e.kind === 'achievement' ? -1 : 1) * (36 + level * STEP)
    return { id: e.id, x: px, y, label: e.precision === 'year' ? `${e.title[lang]} (${t.duringYear})` : e.title[lang], color: e.kind === 'achievement' ? 'var(--green)' : 'var(--mag)', kind: e.kind as string, hollow: !!e.planned }
  })

  const qw = (width - split - PAD) / STAGES.length
  const future = outlook.map((o) => {
    const i = o.early ? 0 : outlook.filter((p) => p.stage === o.stage && !p.early).indexOf(o)
    return { id: o.id, x: split + qw * (STAGES.findIndex((s) => s.id === o.stage) + (o.early ? 0 : 0.5)), y: MID - 36 - i * STEP, label: o.title[lang], color: statusColor[o.status], kind: 'future', hollow: true }
  })

  const month = new Intl.DateTimeFormat(lang, { month: 'short', timeZone: 'UTC' })
  const ticks = Array.from({ length: 12 }, (_, i) => ({ ms: Date.UTC(2026, i, 1), label: month.format(Date.UTC(2026, i, 1)) }))

  const all = [...points, ...future]
  const head = all.find((p) => p.id === selected && forged.includes(p.id)) ?? all.filter((p) => forged.includes(p.id)).at(-1)
  const headX = head?.x ?? PAD

  // On narrow screens the map scrolls sideways; keep the miner in view.
  useEffect(() => {
    const b = box.current
    if (head && b && b.scrollWidth > b.clientWidth) b.scrollTo({ left: headX - b.clientWidth / 2 })
  }, [head?.id, headX])

  const shown = all.find((p) => p.id === (hover ?? selected))

  return (
    <div>
      <div className="flex min-h-[52px] items-center px-4 pt-3 text-[15px]" aria-live="polite" style={{ color: 'var(--dim)' }}>
        {shown
          ? <span className="font-semibold" style={{ color: shown.color }}>{shown.label}</span>
          : t.mapHint}
      </div>
      <div ref={box} className="themed-scroll overflow-x-auto">
        <svg width={width} height={H} role="group" aria-label={t.mapLabel} style={{ display: 'block' }}>
          <rect x={split} y={0} width={width - split} height={H} fill="var(--surface-tint)" />
          <text x={PAD - 6} y={20} fontSize={13} fontWeight={600} fill="var(--green)">{t.achievements}</text>
          <text x={PAD - 6} y={H - 10} fontSize={13} fontWeight={600} fill="var(--mag)">{t.challenges}</text>
          <text x={width - 12} y={H - 10} fontSize={13} fontWeight={600} textAnchor="end" fill="var(--dim)">2027 ({t.proposal})</text>

          {ticks.map((k) => (
            <g key={k.label}>
              <line x1={x(k.ms)} x2={x(k.ms)} y1={MID - 6} y2={MID + 6} stroke="var(--border2)" />
              <text x={x(k.ms) + 3} y={MID + 19} fontSize={13} fill="var(--dim)">{k.label}</text>
            </g>
          ))}
          {STAGES.map((s, i) => (
            <text key={s.id} x={split + qw * (i + 0.5)} y={MID + 19} fontSize={13} textAnchor="middle" fill="var(--dim)">{s.short[lang]}</text>
          ))}

          <line x1={0} x2={split} y1={MID} y2={MID} stroke="var(--blue2)" strokeWidth={2} />
          <line x1={split} x2={width} y1={MID} y2={MID} stroke="var(--blue2)" strokeWidth={2} strokeDasharray="5 6" />
          <line x1={split} x2={split} y1={26} y2={H - 30} stroke="var(--blue3)" />
          <text x={split + 6} y={20} fontSize={13} fontWeight={700} fill="var(--blue3)">{t.today}</text>

          <motion.g initial={false} animate={{ x: headX }} transition={{ type: 'spring', stiffness: 90, damping: 18 }}>
            <circle cy={MID} r={13} fill="var(--blue2)" opacity={0.25} />
            <circle cy={MID} r={7} fill="var(--bg)" stroke="var(--blue3)" strokeWidth={3} />
          </motion.g>

          {all.map((p) => {
            const got = forged.includes(p.id)
            const on = p.id === selected || p.id === hover
            const s = on ? 8 : 6
            return (
              <g key={p.id} className="chain-node" role="button" tabIndex={0} aria-label={p.label}
                onClick={() => onSelect(p.id)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(p.id) } }}
                onMouseEnter={() => setHover(p.id)} onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(p.id)} onBlur={() => setHover(null)}>
                <line x1={p.x} x2={p.x} y1={MID} y2={p.y} stroke={p.color} opacity={on ? 0.9 : 0.28} strokeDasharray={p.kind === 'future' ? '2 3' : undefined} />
                <rect x={p.x - 12} y={p.y - 12} width={24} height={24} fill="transparent" />
                <rect className="dot" x={p.x - s} y={p.y - s} width={s * 2} height={s * 2}
                  transform={p.kind === 'challenge' ? `rotate(45 ${p.x} ${p.y})` : undefined}
                  fill={got ? p.color : 'var(--bg)'} stroke={p.color} strokeWidth={2} strokeDasharray={p.hollow && !got ? '4 2' : undefined} />
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
