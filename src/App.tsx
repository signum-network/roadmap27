import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, type MotionStyle } from 'framer-motion'
import { EVENTS, type Kind, type RoadmapEvent } from './data/events'
import { FORK_SIPS, OUTLOOK, STAGES, type OutlookItem } from './data/outlook'
import { AREAS, LANGS, UI, detectLang, type Area, type Lang } from './i18n'
import { THEMES, type ThemeId } from './themes'
import { sfx, useAudio } from './audio'
import { Finale, Toasts } from './game/Celebration'
import { Dock } from './game/Dock'
import { SPRINGS } from './motion/tokens'
import { StoryDisk, type StoryTick } from './game/StoryDisk'
import { BLOCKS, PAST } from './game/game'
import { GAME_UI } from './game/strings'
import { useGame } from './game/useGame'
import { EXPLORE, STORY } from './music/tracks'
import { useMusic } from './music/useMusic'
import { ChainMap, statusColor } from './components/ChainMap'
import { Card, Logomark, Segments, SourceLink, Tag } from './components/ui'
import { Vision } from './components/Vision'

const KIND_COLOR: Record<Kind, string> = { achievement: 'var(--green)', challenge: 'var(--mag)' }

function load<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem(key) as T
    return allowed.includes(v) ? v : fallback
  } catch { return fallback }
}
function save(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* storage may be blocked */ }
}

const hashId = () => decodeURIComponent(location.hash.slice(1))

function formatDate(e: RoadmapEvent, lang: Lang) {
  const opts: Intl.DateTimeFormatOptions =
    e.precision === 'year' ? { year: 'numeric' }
    : e.precision === 'month' ? { month: 'long', year: 'numeric' }
    : { day: 'numeric', month: 'long', year: 'numeric' }
  return new Intl.DateTimeFormat(lang, { ...opts, timeZone: 'UTC' }).format(new Date(e.date))
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => load('signum-roadmap-lang', LANGS.map((l) => l.id), detectLang()))
  const [theme, setTheme] = useState<ThemeId>(() => load('signum-roadmap-theme', THEMES.map((t) => t.id), 'nexus'))
  const [kind, setKind] = useState<Kind | 'all'>('all')
  const [area, setArea] = useState<Area | 'all'>('all')
  const [selected, setSelected] = useState<string | null>(() => hashId() || null)
  const [story, setStory] = useState(false)
  const [tick, setTick] = useState<StoryTick | null>(null)
  const t = UI[lang]
  const g = GAME_UI[lang]
  const { play } = useAudio()
  const game = useGame()
  const music = useMusic()
  const forged = game.progress.blocks

  useEffect(() => { document.documentElement.dataset.skin = theme; save('signum-roadmap-theme', theme) }, [theme])
  useEffect(() => { document.documentElement.lang = lang; save('signum-roadmap-lang', lang) }, [lang])

  /** Jump to an entry; opens up the filters when they would hide it. */
  const jump = (id: string) => {
    const e = EVENTS.find((x) => x.id === id)
    if (e) {
      if (kind !== 'all' && kind !== e.kind) setKind('all')
      if (area !== 'all' && area !== e.area) setArea('all')
    } else if (area !== 'all') setArea('all')
    setSelected(id)
    game.collect(id)
    history.replaceState(null, '', `#${id}`)
  }

  useEffect(() => {
    if (!selected) return
    const frame = requestAnimationFrame(() => document.getElementById(selected)?.scrollIntoView({ block: 'center' }))
    return () => cancelAnimationFrame(frame)
  }, [selected])

  /** The next block not forged yet. */
  const nextBlock = () => BLOCKS.find((id) => !forged.includes(id))
  const forge = () => { const id = nextBlock(); if (id) jump(id) }

  // The story: open a block, leave time to read it, open the next one.
  const jumpRef = useRef(jump)
  jumpRef.current = jump
  const cursor = useRef(0)
  useEffect(() => {
    if (!story) return
    let timer = 0
    const step = () => {
      const id = BLOCKS[cursor.current]
      if (!id) { setStory(false); return }
      cursor.current++
      jumpRef.current(id)
      const text = (EVENTS.find((e) => e.id === id) ?? OUTLOOK.find((o) => o.id === id))!.text[lang]
      const ms = 2500 + text.length * 45
      setTick({ id, start: performance.now(), ms })
      timer = window.setTimeout(step, ms)
    }
    // A short pause first, so switching the language does not skip a block.
    timer = window.setTimeout(step, 300)
    const pause = () => { if (document.hidden) setStory(false) }
    document.addEventListener('visibilitychange', pause)
    return () => { clearTimeout(timer); setTick(null); document.removeEventListener('visibilitychange', pause) }
  }, [story, lang])

  const toggleStory = () => {
    if (story) { setStory(false); play(sfx.tick); return }
    const next = nextBlock()
    cursor.current = next ? BLOCKS.indexOf(next) : 0
    setStory(true)
    if (!music.playing) { game.heardMusic(); music.select(STORY) }
  }

  // The driving song belongs to the story and the finale, the calm one to everything else.
  const song = story || game.finale ? STORY : EXPLORE
  useEffect(() => { music.cue(song) }, [song])

  const restart = useCallback(() => {
    game.reset()
    setStory(false)
    setSelected(null)
    history.replaceState(null, '', location.pathname + location.search)
    scrollTo({ top: 0 })
  }, [game.reset])

  useEffect(() => {
    const onHash = () => setSelected(hashId() || null)
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  const events = useMemo(() => PAST.filter((e) =>
    (kind === 'all' || e.kind === kind) && (area === 'all' || e.area === area),
  ), [kind, area])
  const outlook = useMemo(() => OUTLOOK.filter((o) => area === 'all' || o.area === area), [area])

  return (
    <div id="top" className="relative min-h-screen" style={{ background: 'var(--bg)' }}>
      <div className="pointer-events-none fixed inset-0" style={{
        backgroundImage: 'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />
      <div className="relative">
        <header className="z-20 md:sticky md:top-0" style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
          <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-1 py-2">
            <a href="#top" className="flex items-center gap-3 no-underline">
              <Logomark />
              <span className="display text-[18px] font-black leading-none" style={{ color: 'var(--text)', letterSpacing: 2 }}>
                Signum<span className="mt-1 block text-[13px] font-medium" style={{ color: 'var(--blue2)', letterSpacing: 1 }}>Roadmap</span>
              </span>
            </a>
            <nav className="themed-scroll order-last flex w-full gap-5 overflow-x-auto md:order-none md:w-auto">
              {([['review', t.navReview], ['outlook', t.navOutlook], ['fork', t.navFork], ['vision', t.navVision]] as const).map(([id, label]) => (
                <a key={id} href={`#${id}`} className="flex min-h-[44px] flex-none items-center text-[15px] font-semibold no-underline" style={{ color: 'var(--dim)' }}>{label}</a>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-2">
              <select id="theme" aria-label={t.theme} value={theme} onChange={(e) => { setTheme(e.target.value as ThemeId); play(sfx.themeChange); game.sawTheme(theme); game.sawTheme(e.target.value) }}
                className="min-h-[44px] px-2 text-[16px]" style={{ background: 'var(--bg2)', color: 'var(--text)', border: '1px solid var(--border2)' }}>
                {THEMES.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
              </select>
              <select id="language" aria-label={t.language} value={lang} onChange={(e) => setLang(e.target.value as Lang)}
                className="min-h-[44px] px-2 text-[16px]" style={{ background: 'var(--bg2)', color: 'var(--text)', border: '1px solid var(--border2)' }}>
                {LANGS.map((l) => <option key={l.id} value={l.id} lang={l.id}>{l.label}</option>)}
              </select>
            </div>
          </div>
        </header>

        <main className="wrap pb-16 pt-6">
          <section style={{ border: '1px solid var(--border2)', background: 'radial-gradient(ellipse at 25% 20%, var(--bloom), transparent 60%), var(--surface-tint)' }}>
            <div className="grid gap-6 p-5 md:p-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-end">
              <div>
                <h1 className="display m-0 text-[clamp(25px,3.6vw,38px)] font-black leading-[1.15]" style={{ textWrap: 'balance' }}>{t.heroTitle}</h1>
                <p className="mb-0 mt-3 max-w-[52ch] text-[17px]" style={{ color: 'var(--dim)' }}>{t.heroText} {g.heroCta}</p>
              </div>
              <dl className="m-0 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">
                {([['8', t.kpiReleases, t.kpiReleasesSub, 'var(--blue2)'], ['2×', t.kpiSync, t.kpiSyncSub, 'var(--green)'],
                  ['10', t.kpiSips, t.kpiSipsSub, 'var(--gold)'], ['3', t.kpiTools, t.kpiToolsSub, 'var(--blue3)']] as const).map(([n, label, sub, c]) => (
                  <div key={label} className="flex flex-col">
                    <dd className="display order-first m-0 text-[30px] font-bold leading-none" style={{ color: c }}>{n}</dd>
                    <dt className="mt-2 text-[15px] font-semibold leading-tight">{label}</dt>
                    <dd className="m-0 mt-1 text-[13px] leading-snug" style={{ color: 'var(--dim)' }}>{sub}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div style={{ borderTop: '1px solid var(--border)' }}>
              <ChainMap events={events} outlook={outlook} lang={lang} t={t} forged={forged} selected={selected} onSelect={jump} />
            </div>
          </section>

          <section id="review" className="pt-12">
            <h2 className="display m-0 text-[clamp(22px,3vw,30px)] font-bold">{t.navReview}</h2>
            <div className="my-6 flex flex-wrap gap-x-6 gap-y-3">
              <Segments label={t.kind} value={kind} onChange={setKind} options={[
                { id: 'all', label: t.all },
                { id: 'achievement', label: t.achievements, color: 'var(--green)' },
                { id: 'challenge', label: t.challenges, color: 'var(--mag)' },
              ]} />
              <select id="area" aria-label={t.area} value={area} onChange={(e) => setArea(e.target.value as Area | 'all')}
                className="min-h-[44px] px-2 text-[16px]" style={{ background: 'var(--bg2)', color: 'var(--text)', border: '1px solid var(--border)' }}>
                <option value="all">{t.area}: {t.all}</option>
                {(Object.keys(AREAS) as Area[]).map((a) => <option key={a} value={a}>{AREAS[a][lang]}</option>)}
              </select>
            </div>
            {events.length === 0 ? (
              <p style={{ color: 'var(--dim)' }}>
                {t.noHits}{' '}
                <button type="button" className="min-h-[44px] underline" style={{ color: 'var(--blue2)' }} onClick={() => { setKind('all'); setArea('all') }}>{t.reset}</button>
              </p>
            ) : (
              <Timeline events={events} lang={lang} forged={forged} selected={selected} tick={story ? tick : null} onJump={jump} />
            )}
          </section>

          <section id="outlook" className="pt-16">
            <h2 className="display m-0 text-[clamp(22px,3vw,30px)] font-bold">{t.outlookTitle}</h2>
            <p className="mt-3 max-w-[68ch]" style={{ color: 'var(--dim)' }}>{t.outlookText}</p>
            <ul className="m-0 mb-6 mt-4 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[14px]" style={{ color: 'var(--dim)' }}>
              {(['building', 'planned', 'early'] as const).map((s) => (
                <li key={s} className="flex items-center gap-2"><Tag color={statusColor[s]}>{t[s]}</Tag>{t[`${s}Sub`]}</li>
              ))}
            </ul>
            <div className="grid gap-x-4 gap-y-8 md:grid-cols-3">
              {STAGES.map((s) => {
                const items = outlook.filter((o) => o.stage === s.id)
                return items.length > 0 && (
                  <div key={s.id} className="flex min-w-0 flex-col gap-3">
                    <div className="pb-2.5" style={{ borderBottom: '2px dashed var(--border2)' }}>
                      <h3 className="display m-0 text-[20px] font-bold" style={{ color: 'var(--blue3)' }}>{s.title[lang]}</h3>
                      <p className="m-0 mt-1 text-[15px]" style={{ color: 'var(--dim)' }}>{s.text[lang]}</p>
                    </div>
                    {items.map((o) => <OutlookCard key={o.id} item={o} lang={lang} forged={forged.includes(o.id)} selected={selected === o.id} tick={story && tick?.id === o.id ? tick : null} onJump={jump} />)}
                  </div>
                )
              })}
            </div>
          </section>

          <ForkPackage lang={lang} onOpen={game.sawSip} />
          <Vision lang={lang} onJump={jump} />
        </main>

        <footer style={{ borderTop: '1px solid var(--border)' }}>
          <div className="wrap flex flex-wrap items-center justify-between gap-3 py-5 text-[14px]" style={{ color: 'var(--dim)' }}>
            <span className="max-w-[80ch]">{t.footer}</span>
            <a href="#top" className="flex min-h-[44px] items-center" style={{ color: 'var(--blue2)' }}>{t.backTop}</a>
          </div>
        </footer>
        <div className="h-[84px]" />
      </div>
      <Toasts lang={lang} game={game} />
      <Dock lang={lang} game={game} music={music} story={story} onStory={toggleStory} onForge={() => { setStory(false); forge() }} onReset={restart} />
      <Finale lang={lang} game={game} onReset={restart} />
    </div>
  )
}

/** Month like 2026-05, or 'year' for entries without a known month. */
const groupOf = (e: RoadmapEvent) => (e.precision === 'year' ? 'year' : e.date.slice(0, 7))

function Timeline({ events, lang, forged, selected, tick, onJump }: {
  events: RoadmapEvent[]; forged: string[]; lang: Lang; selected: string | null; tick: StoryTick | null; onJump: (id: string) => void
}) {
  const t = UI[lang]
  const monthName = new Intl.DateTimeFormat(lang, { month: 'long', timeZone: 'UTC' })
  const months = [...new Set(events.map(groupOf))]

  const row = (e: RoadmapEvent, order: number) => {
    const color = KIND_COLOR[e.kind]
    const on = selected === e.id
    const got = forged.includes(e.id)
    const beaten = got && !e.open && !!e.answeredBy?.every((id) => forged.includes(id))
    return (
          <motion.article key={e.id} id={e.id} className="tl-row" data-kind={e.kind} style={{ '--c': color, order } as MotionStyle}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
            <span className="tl-dot" style={got ? { background: color } : undefined} />
            <Card className={`p-4 md:p-5 ${got && on ? 'just-forged' : ''}`} accent={color} style={on ? { border: `1px solid ${color}`, boxShadow: `0 0 22px color-mix(in srgb, ${color} 30%, transparent)` } : undefined}>
              <div className="mb-2 flex flex-wrap items-center gap-2 text-[14px]" style={{ color: 'var(--dim)' }}>
                <Tag color={color}>{t[e.kind]}</Tag>
                <time dateTime={e.date}>{formatDate(e, lang)}</time>
                <span>{AREAS[e.area][lang]}</span>
                {e.planned && <Tag color="var(--amber)">{t.planned}</Tag>}
                {beaten && <Tag color="var(--gold)">{GAME_UI[lang].beaten}</Tag>}
                <BlockNumber id={e.id} lang={lang} got={got} onForge={onJump} />
                {tick?.id === e.id && <CardDisk tick={tick} color={color} />}
              </div>
              <h4 className="m-0 text-[19px] font-semibold leading-snug">{e.title[lang]}</h4>
              <p className="mb-0 mt-1.5 text-[16px]" style={{ color: 'var(--dim)' }}>{e.text[lang]}</p>
              {(e.answeredBy || e.open) && (
                <div className="mb-0 mt-3 text-[14px]">
                  {e.open && <><Tag color="var(--amber)">{t.open}</Tag>{' '}</>}
                  {e.answeredBy && <JumpLinks label={t.answeredBy} ids={e.answeredBy} lang={lang} onJump={onJump} />}
                </div>
              )}
              {e.source && <p className="mb-0 mt-2"><SourceLink href={e.source.url}>{e.source.label}</SourceLink></p>}
            </Card>
          </motion.article>
    )
  }

  // Two independent columns per month; on phones CSS merges them back by `order`.
  return (
    <div className="tl">
      {months.map((m) => {
        const items = events.filter((e) => groupOf(e) === m)
        const column = (kind: Kind) => (
          <div className="tl-col" data-kind={kind}>{items.map((e, i) => (e.kind === kind ? row(e, i) : null))}</div>
        )
        return (
          <section key={m} className="tl-group">
            <h3 className="tl-month display m-0 text-[17px] font-bold" style={{ color: 'var(--blue3)' }}>
              <span className="px-3 py-1">{m === 'year' ? t.duringYear : monthName.format(new Date(`${m}-01`))}</span>
            </h3>
            {column('achievement')}
            {column('challenge')}
          </section>
        )
      })}
    </div>
  )
}

/** The entry's number on the chain, and the button that forges just this one. */
/** The story's countdown, in the card it has open. Negative margins keep the meta row from growing. */
function CardDisk({ tick, color }: { tick: StoryTick; color: string }) {
  return (
    <motion.span key={tick.id} className="-my-2 flex" style={{ color }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={SPRINGS.snap}>
      <StoryDisk tick={tick} />
    </motion.span>
  )
}

function BlockNumber({ id, lang, got, onForge }: { id: string; lang: Lang; got: boolean; onForge: (id: string) => void }) {
  const g = GAME_UI[lang]
  const label = `${g.block} ${BLOCKS.indexOf(id) + 1}`
  return got
    ? <span className="ml-auto font-semibold" style={{ color: 'var(--green)' }}>{label} ✓</span>
    : (
      <button type="button" aria-label={`${label}: ${g.forge}`} onClick={() => onForge(id)} className="-my-2 ml-auto min-h-[40px] text-[14px] font-semibold underline underline-offset-4" style={{ color: 'var(--dim)', background: 'transparent', border: 0 }}>{label}</button>
    )
}

function JumpLinks({ label, ids, lang, onJump }: { label: string; ids: string[]; lang: Lang; onJump: (id: string) => void }) {
  return (
    <span className="flex flex-wrap items-center gap-x-3">
      <span style={{ color: 'var(--dim)' }}>{label}:</span>
      {ids.map((id) => {
        const e = EVENTS.find((x) => x.id === id)
        return e && (
          <button key={id} type="button" onClick={() => onJump(id)} className="min-h-[36px] text-left text-[14px] font-semibold underline underline-offset-4"
            style={{ color: KIND_COLOR[e.kind] }}>{e.title[lang]}</button>
        )
      })}
    </span>
  )
}

function OutlookCard({ item, lang, forged, selected, tick, onJump }: { item: OutlookItem; forged: boolean; lang: Lang; selected: boolean; tick: StoryTick | null; onJump: (id: string) => void }) {
  const t = UI[lang]
  const color = statusColor[item.status]
  return (
    <article id={item.id}>
      <Card className={`p-4 ${forged && selected ? 'just-forged' : ''}`} accent={color} style={{
        border: `1px ${item.status === 'early' ? 'dashed' : 'solid'} ${selected ? color : 'var(--border)'}`,
        boxShadow: selected ? `0 0 22px color-mix(in srgb, ${color} 30%, transparent)` : undefined,
      }}>
        <div className="mb-2 flex flex-wrap items-center gap-2 text-[14px]" style={{ color: 'var(--dim)' }}>
          <Tag color={color}>{t[item.status]}</Tag>
          {item.version && <Tag color="var(--blue3)">{item.version}</Tag>}
          {item.when && <span className="font-semibold" style={{ color: 'var(--text)' }}>{item.when[lang]}</span>}
          <span>{AREAS[item.area][lang]}</span>
          <BlockNumber id={item.id} lang={lang} got={forged} onForge={onJump} />
          {tick && <CardDisk tick={tick} color={color} />}
        </div>
        <h4 className="m-0 text-[17px] font-semibold leading-snug">{item.title[lang]}</h4>
        <p className="mb-0 mt-1.5 text-[15px]" style={{ color: 'var(--dim)' }}>{item.text[lang]}</p>
        {item.addresses && <div className="mt-3 text-[14px]"><JumpLinks label={t.addresses} ids={item.addresses} lang={lang} onJump={onJump} /></div>}
        {item.source && <p className="mb-0 mt-2"><SourceLink href={item.source.url}>{item.source.label}</SourceLink></p>}
      </Card>
    </article>
  )
}

function ForkPackage({ lang, onOpen }: { lang: Lang; onOpen: (n: number) => void }) {
  const t = UI[lang]
  const [n, setN] = useState(FORK_SIPS[0].n)
  const sip = FORK_SIPS.find((s) => s.n === n)!
  return (
    <section id="fork" className="pt-16">
      <h2 className="display m-0 text-[clamp(22px,3vw,30px)] font-bold">{t.forkTitle}</h2>
      <p className="mb-6 mt-3" style={{ color: 'var(--dim)' }}>{t.forkText}</p>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {FORK_SIPS.map((s) => {
            const on = s.n === n
            return (
              <button key={s.n} type="button" aria-pressed={on} onClick={() => { setN(s.n); onOpen(s.n) }} className="flex min-h-[44px] items-baseline gap-3 p-3 text-left sm:min-h-[92px] sm:flex-col sm:gap-1"
                style={{ background: on ? 'color-mix(in srgb, var(--gold) 12%, var(--bg))' : 'var(--panel)', border: `1px solid ${on ? 'var(--gold)' : 'var(--border)'}`, color: 'var(--text)' }}>
                <span className="display text-[15px] font-bold" style={{ color: 'var(--gold)' }}>{s.n}</span>
                <span className="text-[15px] font-semibold leading-snug">{s.title[lang]}</span>
              </button>
            )
          })}
        </div>
        <Card className="order-first p-5 md:p-6 lg:order-none" accent="var(--gold)">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={n} aria-live="polite" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <div className="flex items-center justify-between gap-3">
                <span className="display text-[26px] font-black" style={{ color: 'var(--gold)' }}>SIP-{sip.n}</span>
                <Tag color="var(--gold)">{t.draft}</Tag>
              </div>
              <h3 className="mb-0 mt-3 text-[20px] font-semibold">{sip.title[lang]}</h3>
              <p className="mt-2" style={{ color: 'var(--dim)' }}>{sip.text[lang]}</p>
              <SourceLink href={sip.url}>{t.readMore}</SourceLink>
            </motion.div>
          </AnimatePresence>
        </Card>
      </div>
    </section>
  )
}
