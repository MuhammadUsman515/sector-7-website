import Reveal from './Reveal'

const PROJECTS = [
  {
    title: 'Nexora Summit 2026',
    category: 'Corporate Conference',
    guests: '1,200 guests',
    gradient: 'from-brand-500 to-brand-800',
  },
  {
    title: 'Alden & Rhea Wedding',
    category: 'Private Celebration',
    guests: '180 guests',
    gradient: 'from-ink-700 to-ink-900',
  },
  {
    title: 'Pulsewave Product Reveal',
    category: 'Product Launch',
    guests: '400 guests',
    gradient: 'from-brand-400 to-brand-700',
  },
  {
    title: 'Meridian Trade Expo',
    category: 'Exhibition',
    guests: '3,000+ attendees',
    gradient: 'from-ink-800 to-brand-900',
  },
  {
    title: 'Lowfield Music Festival',
    category: 'Festival',
    guests: '6,000 attendees',
    gradient: 'from-brand-600 to-ink-900',
  },
  {
    title: 'Orbit Analytics All-Hands',
    category: 'Hybrid Event',
    guests: '250 on-site + 900 online',
    gradient: 'from-ink-900 to-brand-700',
  },
]

export default function Work() {
  return (
    <section id="work" className="bg-ink-50/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Our Work
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
              A Sample of Recent Productions
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 3) * 100}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${p.gradient} transition-transform duration-500 group-hover:scale-105`}
              />
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {p.category}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-white/70">{p.guests}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
