import { ArrowRight, CalendarCheck2, Sparkles, Users } from 'lucide-react'
import Reveal from './Reveal'
import SectorMark from './SectorMark'

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-grain relative overflow-hidden bg-ink-950 pt-32 pb-28 lg:pt-40 lg:pb-36"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <SectorMark className="pointer-events-none absolute -right-24 -top-24 h-[38rem] w-[38rem] text-white/[0.04] lg:-right-32 lg:-top-32" />
      <div className="pointer-events-none absolute -top-40 right-0 h-[32rem] w-[32rem] rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-brand-700/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
              <Sparkles className="h-3.5 w-3.5" />
              Full-Service Event Management
            </span>

            <h1 className="mt-6 text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              We Engineer Events That{' '}
              <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
                Perform Flawlessly
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">
              Sector 7 plans, produces, and delivers corporate conferences, product
              launches, weddings, and large-scale experiences — handling every
              moving part so your event lands exactly as envisioned.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-lg shadow-brand-500/20 transition-all hover:-translate-y-0.5 hover:bg-brand-400 hover:shadow-xl hover:shadow-brand-500/30"
              >
                Start Planning
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                See Our Work
              </a>
            </div>

            <div className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="font-display text-2xl font-extrabold text-white">12+</p>
                <p className="mt-1 text-xs text-ink-400">Years running</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-white">850+</p>
                <p className="mt-1 text-xs text-ink-400">Events delivered</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-white">98%</p>
                <p className="mt-1 text-xs text-ink-400">Client retention</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="relative hidden lg:block">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 via-brand-700 to-ink-900 p-1 shadow-2xl shadow-brand-950/50">
              <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] bg-ink-900/40 p-8 backdrop-blur-sm">
                <SectorMark className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 text-white/10" />
                <div className="relative flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-white/70">
                    Live Production
                  </span>
                  <span className="flex h-2.5 w-2.5 animate-pulse rounded-full bg-brand-300" />
                </div>
                <div className="relative">
                  <p className="font-display text-2xl font-bold text-white">
                    Nexora Summit 2026
                  </p>
                  <p className="mt-1 text-sm text-white/60">Main Hall &middot; 1,200 guests</p>
                </div>
              </div>
            </div>

            <div className="absolute -left-8 top-10 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <CalendarCheck2 className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink-900">On Schedule</p>
                <p className="text-xs text-ink-400">Every milestone tracked</p>
              </div>
            </div>

            <div className="absolute -right-6 bottom-14 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink-900">40-Person Crew</p>
                <p className="text-xs text-ink-400">On-site coordination</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
