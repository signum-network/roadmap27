import type { Lang } from '../i18n'
import {
  CLOSING_TEXT, CLOSING_TITLE, FEATURES, LEVER_TEXT, LEVER_TITLE, MARKET_NOTE, PROBLEMS, PROBLEMS_TITLE,
  SHOWCASES, SHOWCASES_TITLE, STRENGTH_TEXT, STRENGTH_TITLE, TO_ENTRY, TOOLS, VISION_LEAD, VISION_TITLE,
} from '../data/vision'
import { Card, SourceLink, Tag } from './ui'

function Sub({ children, color }: { children: string; color: string }) {
  return (
    <h3 className="display m-0 mb-4 mt-10 flex items-center gap-3 text-[20px] font-bold" style={{ color }}>
      <span aria-hidden="true" className="h-[2px] w-6 flex-none" style={{ background: color }} />
      {children}
    </h3>
  )
}

function JumpLink({ id, label, onJump }: { id: string; label: string; onJump: (id: string) => void }) {
  return (
    <a href={`#${id}`} onClick={(e) => { e.preventDefault(); onJump(id) }}
      className="mt-3 inline-flex min-h-[44px] items-center text-[14px] underline underline-offset-4" style={{ color: 'var(--blue2)' }}>
      {label} →
    </a>
  )
}

export function Vision({ lang, onJump }: { lang: Lang; onJump: (id: string) => void }) {
  return (
    <section id="vision" className="pt-16">
      <h2 className="display m-0 text-[clamp(22px,3vw,30px)] font-bold">{VISION_TITLE[lang]}</h2>
      <p className="mb-0 mt-3 max-w-[68ch] text-[17px]" style={{ color: 'var(--dim)' }}>{VISION_LEAD[lang]}</p>

      <Sub color="var(--mag)">{PROBLEMS_TITLE[lang]}</Sub>
      <div className="grid gap-4 md:grid-cols-3">
        {[...PROBLEMS.filter((p) => !p.ref), ...PROBLEMS.filter((p) => p.ref)].map((p) => (
          <Card key={p.id} accent="var(--mag)" className={`flex flex-col p-5 ${p.ref ? 'md:col-span-3 md:p-6' : ''}`}>
            <h4 className="m-0 text-[18px] font-semibold" style={{ color: 'var(--mag)' }}>{p.title[lang]}</h4>
            <p className={`mb-0 mt-2 ${p.ref ? 'max-w-[90ch]' : ''}`} style={{ color: 'var(--dim)' }}>{p.text[lang]}</p>
            {p.ref && <JumpLink id={p.ref} label={p.refLabel?.[lang] ?? TO_ENTRY[lang]} onJump={onJump} />}
          </Card>
        ))}
      </div>
      <p className="mb-0 mt-2 text-[13px]" style={{ color: 'var(--dim)' }}>{MARKET_NOTE[lang]}</p>

      <Sub color="var(--green)">{STRENGTH_TITLE[lang]}</Sub>
      <p className="m-0 max-w-[68ch]" style={{ color: 'var(--dim)' }}>{STRENGTH_TEXT[lang]}</p>
      <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
        {FEATURES.map((f) => <li key={f.en}><Tag color="var(--green)">{f[lang]}</Tag></li>)}
      </ul>

      <Sub color="var(--blue3)">{LEVER_TITLE[lang]}</Sub>
      <p className="m-0 max-w-[68ch]" style={{ color: 'var(--dim)' }}>{LEVER_TEXT[lang]}</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {TOOLS.map((tool) => (
          <Card key={tool.id} accent="var(--blue3)" className="flex flex-col p-5">
            <h4 className="display m-0 text-[17px] font-bold" style={{ color: 'var(--blue3)' }}>{tool.title[lang]}</h4>
            <p className="mb-0 mt-2 flex-1" style={{ color: 'var(--dim)' }}>{tool.text[lang]}</p>
            <JumpLink id={tool.ref} label={TO_ENTRY[lang]} onJump={onJump} />
          </Card>
        ))}
      </div>

      <Sub color="var(--gold)">{SHOWCASES_TITLE[lang]}</Sub>
      <div className="grid gap-4 md:grid-cols-2">
        {SHOWCASES.map((s) => (
          <Card key={s.id} accent="var(--gold)" className="flex flex-col p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="m-0 text-[19px] font-semibold">{s.title[lang]}</h4>
              <Tag color="var(--gold)">{s.status[lang]}</Tag>
            </div>
            <p className="mb-0 mt-2 flex-1" style={{ color: 'var(--dim)' }}>{s.text[lang]}</p>
            {s.url && <div className="mt-2"><SourceLink href={s.url}>{new URL(s.url).hostname.replace(/^www\./, '')}</SourceLink></div>}
          </Card>
        ))}
      </div>

      <div className="mt-10 p-5 md:p-7" style={{ border: '1px solid var(--border2)', background: 'radial-gradient(ellipse at 80% 0%, var(--bloom), transparent 65%), var(--surface-tint)' }}>
        <h3 className="display m-0 text-[clamp(20px,2.6vw,26px)] font-black" style={{ textWrap: 'balance' }}>{CLOSING_TITLE[lang]}</h3>
        <p className="mb-0 mt-3 max-w-[68ch] text-[17px]">{CLOSING_TEXT[lang]}</p>
      </div>
    </section>
  )
}
