import { Quote, Star } from 'lucide-react'
import Reveal from './Reveal'

const TESTIMONIALS = [
  {
    quote:
      "Sector 7 ran our 1,200-person summit without a single visible hiccup. Their production lead caught two vendor issues before we even knew they existed.",
    name: 'Amara Chen',
    role: 'Head of Marketing, Nexora Group',
    initials: 'AC',
    featured: true,
  },
  {
    quote:
      "We handed them our wedding brief and a Pinterest board and they gave us back the exact day we imagined, down to the lighting cues.",
    name: 'Daniel & Priya Osei',
    role: 'Private Clients',
    initials: 'DO',
  },
  {
    quote:
      'The hybrid setup for our all-hands was seamless — remote employees said it felt more produced than events we\'d paid agencies double for.',
    name: 'Marcus Lindqvist',
    role: 'COO, Orbit Analytics',
    initials: 'ML',
  },
]

export default function Testimonials() {
  const [featured, ...rest] = TESTIMONIALS

  return (
    <section id="testimonials" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-600">
            <span className="h-px w-6 bg-brand-500" />
            Client Feedback
          </span>
          <h2 className="mt-4 max-w-xl text-balance font-display text-3xl font-extrabold text-ink-900 sm:text-4xl lg:text-5xl">
            Trusted to Deliver, Every Time
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <Reveal className="relative overflow-hidden rounded-2xl bg-ink-900 p-9 text-white lg:col-span-3 lg:p-12">
            <Quote className="h-10 w-10 text-brand-400" strokeWidth={1.5} />
            <p className="mt-6 text-balance font-display text-xl font-medium leading-snug sm:text-2xl">
              &ldquo;{featured.quote}&rdquo;
            </p>
            <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-ink-950">
                {featured.initials}
              </span>
              <div>
                <p className="text-sm font-bold text-white">{featured.name}</p>
                <p className="text-xs text-ink-400">{featured.role}</p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-2">
            {rest.map((t, i) => (
              <Reveal
                key={t.name}
                delay={(i + 1) * 100}
                className="flex flex-1 flex-col rounded-2xl border border-ink-100 bg-ink-50/60 p-7"
              >
                <div className="flex gap-1 text-brand-500">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-600">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-ink-100 pt-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink-900">{t.name}</p>
                    <p className="text-xs text-ink-400">{t.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
