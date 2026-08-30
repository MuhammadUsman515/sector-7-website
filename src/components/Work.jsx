import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import SectorMark from './SectorMark'

const PROJECTS = [
  {
    title: 'Nexora Summit 2026',
    category: 'Corporate Conference',
    guests: '1,200 guests · Austin Convention Center',
    gradient: 'from-brand-500 via-brand-600 to-brand-800',
    span: 'lg:col-span-4 lg:row-span-2',
    big: true,
  },
  {
    title: 'Pulsewave Product Reveal',
    category: 'Product Launch',
    guests: '400 guests',
    gradient: 'from-ink-800 via-ink-900 to-black',
    span: 'lg:col-span-2',
  },
  {
    title: 'Alden & Rhea Wedding',
    category: 'Private Celebration',
    guests: '180 guests',
    gradient: 'from-brand-700 via-ink-900 to-ink-950',
    span: 'lg:col-span-2',
  },
  {
    title: 'Meridian Trade Expo',
    category: 'Exhibition',
    guests: '3,000+ attendees',
    gradient: 'from-ink-900 via-brand-900 to-brand-700',
    span: 'lg:col-span-3',
  },
  {
    title: 'Lowfield Music Festival',
    category: 'Festival',
    guests: '6,000 attendees',
    gradient: 'from-brand-600 via-brand-800 to-ink-950',
    span: 'lg:col-span-3',
  },
]

export default function Work() {
  return (
    <section id="work" className="bg-ink-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-400">
              <span className="h-px w-6 bg-brand-500" />
              Selected Work
            </span>
            <h2 className="mt-4 max-w-lg text-balance font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              A Sample of Recent Productions
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-sm text-sm leading-relaxed text-ink-400">
              Six sectors, one standard. Every production below was planned,
              staffed, and run end-to-end by our in-house team.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          {PROJECTS.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 3) * 100}
              className={`group relative isolate overflow-hidden rounded-2xl border border-white/10 ${p.span || 'lg:col-span-2'} ${
                p.big ? 'aspect-square lg:aspect-auto' : 'aspect-[4/3]'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} transition-transform duration-700 group-hover:scale-105`} />

              <SectorMark className="absolute -right-16 -top-16 h-64 w-64 text-white/10 transition-all duration-700 group-hover:rotate-6 group-hover:text-white/15 lg:h-80 lg:w-80" />

              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
              <div className="absolute inset-0 opacity-0 ring-1 ring-inset ring-brand-400/40 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="absolute inset-0 flex flex-col justify-between p-6 lg:p-7">
                <div className="flex items-start justify-between">
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                    {p.category}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/0 text-white opacity-0 transition-all duration-300 group-hover:bg-white group-hover:text-ink-900 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div>
                  <h3
                    className={`font-display font-bold text-white ${p.big ? 'text-2xl lg:text-3xl' : 'text-lg lg:text-xl'}`}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/60">{p.guests}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
