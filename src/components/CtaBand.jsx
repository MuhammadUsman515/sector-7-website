import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import SectorMark from './SectorMark'

export default function CtaBand() {
  return (
    <section className="bg-grain relative overflow-hidden bg-ink-950 py-20">
      <SectorMark className="pointer-events-none absolute -left-20 top-1/2 h-96 w-96 -translate-y-1/2 text-white/[0.04]" />
      <SectorMark className="pointer-events-none absolute -right-20 top-1/2 h-96 w-96 -translate-y-1/2 text-white/[0.04]" />

      <Reveal className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <h2 className="text-balance font-display text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
          Have a date in mind? Let's build the plan around it.
        </h2>
        <p className="max-w-xl text-ink-300">
          Tell us what you're planning and we'll come back with a scope,
          timeline, and budget range within two business days.
        </p>
        <a
          href="#contact"
          className="group mt-2 inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-lg shadow-brand-500/20 transition-all hover:-translate-y-0.5 hover:bg-brand-400 hover:shadow-xl hover:shadow-brand-500/30"
        >
          Talk to Our Team
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </Reveal>
    </section>
  )
}
