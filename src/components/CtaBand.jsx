import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

export default function CtaBand() {
  return (
    <section className="bg-ink-950 py-20">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
          Have a date in mind? Let's build the plan around it.
        </h2>
        <p className="max-w-xl text-ink-300">
          Tell us what you're planning and we'll come back with a scope,
          timeline, and budget range within two business days.
        </p>
        <a
          href="#contact"
          className="group mt-2 inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-ink-950 transition-all hover:bg-brand-400"
        >
          Talk to Our Team
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </Reveal>
    </section>
  )
}
