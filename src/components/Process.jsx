import Reveal from './Reveal'

const STEPS = [
  {
    step: '01',
    title: 'Discover',
    text: 'We map goals, budget, guest profile, and constraints in a scoping session.',
  },
  {
    step: '02',
    title: 'Design',
    text: 'Concept, venue, vendors, and run-of-show are built into a single plan.',
  },
  {
    step: '03',
    title: 'Produce',
    text: 'Contracts, logistics, and staffing are locked in the weeks before doors open.',
  },
  {
    step: '04',
    title: 'Deliver',
    text: 'Our crew runs the floor on event day while you focus on your guests.',
  },
]

export default function Process() {
  return (
    <section id="process" className="bg-ink-50/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mx-auto flex w-fit items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-600">
            <span className="h-px w-6 bg-brand-500" />
            How We Work
            <span className="h-px w-6 bg-brand-500" />
          </span>
          <h2 className="mt-4 text-balance font-display text-3xl font-extrabold text-ink-900 sm:text-4xl lg:text-5xl">
            A Four-Stage Process, Every Time
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="pointer-events-none absolute top-7 hidden h-px w-full bg-ink-200 lg:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.step} delay={i * 120} className="relative">
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-ink-900 font-display text-lg font-bold text-white shadow-sm ring-4 ring-ink-50/60 transition-colors duration-300 hover:bg-brand-600">
                {s.step}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
