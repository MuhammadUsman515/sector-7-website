import {
  ArrowUpRight,
  Briefcase,
  Heart,
  Music,
  Rocket,
  Store,
  Video,
} from 'lucide-react'
import Reveal from './Reveal'

const SERVICES = [
  {
    n: '01',
    icon: Briefcase,
    title: 'Corporate Events & Conferences',
    text: 'Summits, all-hands, and multi-day conferences run with agenda-level precision.',
  },
  {
    n: '02',
    icon: Rocket,
    title: 'Product Launches',
    text: 'High-impact reveals engineered to get your product the room it deserves.',
  },
  {
    n: '03',
    icon: Heart,
    title: 'Weddings & Private Celebrations',
    text: 'Milestone celebrations planned around what matters most to you and your guests.',
  },
  {
    n: '04',
    icon: Store,
    title: 'Exhibitions & Trade Shows',
    text: 'Booth design through floor logistics, managed for maximum footfall.',
  },
  {
    n: '05',
    icon: Music,
    title: 'Concerts & Festivals',
    text: 'Stage production, vendor coordination, and crowd flow for large audiences.',
  },
  {
    n: '06',
    icon: Video,
    title: 'Virtual & Hybrid Events',
    text: 'Broadcast-quality streaming layered on top of in-room production.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-600">
              <span className="h-px w-6 bg-brand-500" />
              Capabilities
            </span>
            <h2 className="mt-4 max-w-xl text-balance font-display text-3xl font-extrabold text-ink-900 sm:text-4xl lg:text-5xl">
              Six Sectors of Event Expertise
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-sm text-lg text-ink-500">
              Whichever sector your event falls into, a dedicated playbook and
              production team runs it.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid divide-y divide-ink-100 border-y border-ink-100 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.title}
              delay={(i % 2) * 100}
              className={`group relative overflow-hidden px-2 py-10 transition-colors hover:bg-ink-50/60 lg:px-10 ${
                i % 2 === 0 ? 'lg:pr-10' : 'lg:pl-10'
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[7rem] font-extrabold leading-none text-ink-50 transition-colors duration-500 group-hover:text-brand-50 lg:text-[8rem]"
              >
                {service.n}
              </span>

              <div className="relative flex items-start gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-white transition-colors duration-300 group-hover:bg-brand-600">
                  <service.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-ink-900 sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-500">
                    {service.text}
                  </p>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    Enquire about this sector
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
