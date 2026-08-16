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
    icon: Briefcase,
    title: 'Corporate Events & Conferences',
    text: 'Summits, all-hands, and multi-day conferences run with agenda-level precision.',
  },
  {
    icon: Rocket,
    title: 'Product Launches',
    text: 'High-impact reveals engineered to get your product the room it deserves.',
  },
  {
    icon: Heart,
    title: 'Weddings & Private Celebrations',
    text: 'Milestone celebrations planned around what matters most to you and your guests.',
  },
  {
    icon: Store,
    title: 'Exhibitions & Trade Shows',
    text: 'Booth design through floor logistics, managed for maximum footfall.',
  },
  {
    icon: Music,
    title: 'Concerts & Festivals',
    text: 'Stage production, vendor coordination, and crowd flow for large audiences.',
  },
  {
    icon: Video,
    title: 'Virtual & Hybrid Events',
    text: 'Broadcast-quality streaming layered on top of in-room production.',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-ink-50/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            What We Do
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
            Services Built Around Your Event
          </h2>
          <p className="mt-4 text-lg text-ink-500">
            Whichever sector your event falls into, we bring a dedicated
            playbook and production team to run it.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.title}
              delay={(i % 3) * 100}
              className="group relative overflow-hidden rounded-2xl border border-ink-100 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <service.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-ink-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{service.text}</p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 opacity-0 transition-opacity group-hover:opacity-100"
              >
                Enquire
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
