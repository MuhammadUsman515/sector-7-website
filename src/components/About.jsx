import { Award, Globe2, Target, Zap } from 'lucide-react'
import Reveal from './Reveal'

const POINTS = [
  {
    icon: Target,
    title: 'Precision Planning',
    text: 'Every timeline, vendor, and contingency mapped weeks before doors open.',
  },
  {
    icon: Zap,
    title: 'On-Site Execution',
    text: 'A dedicated production crew runs the floor so you can work the room.',
  },
  {
    icon: Globe2,
    title: 'Any Scale, Anywhere',
    text: 'From 50-guest launches to 5,000-seat conferences across 40+ cities.',
  },
  {
    icon: Award,
    title: 'Proven Track Record',
    text: '12 years and 850+ events delivered without a missed opening.',
  },
]

export default function About() {
  return (
    <section id="about" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-600">
              <span className="h-px w-6 bg-brand-500" />
              About Sector 7
            </span>
            <h2 className="mt-4 text-balance font-display text-3xl font-extrabold text-ink-900 sm:text-4xl lg:text-5xl">
              One Team, Every Discipline an Event Needs
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-500">
              Sector 7 was founded in 2014 on a simple premise: clients shouldn't
              have to stitch together a dozen vendors to pull off one great event.
              We brought venue sourcing, production, logistics, and on-site
              management under a single roof — so our clients get one point of
              contact and a team that's accountable end-to-end.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink-500">
              Today we run a permanent team of planners, producers, and technical
              crew, backed by a vetted network of venues and suppliers across the
              region, ready to deploy on any scale of event.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ink-100 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-display text-3xl font-extrabold text-ink-900">2014</p>
                <p className="mt-1 text-sm text-ink-400">Founded</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-ink-900">36</p>
                <p className="mt-1 text-sm text-ink-400">Full-time crew</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-ink-900">120+</p>
                <p className="mt-1 text-sm text-ink-400">Venue partners</p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {POINTS.map((point, i) => (
              <Reveal
                key={point.title}
                delay={i * 100}
                className="rounded-2xl border border-ink-100 bg-ink-50/60 p-6 transition-colors hover:border-brand-200 hover:bg-brand-50/50"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
                  <point.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink-900">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{point.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
