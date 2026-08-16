import { Star } from 'lucide-react'
import Reveal from './Reveal'

const TESTIMONIALS = [
  {
    quote:
      "Sector 7 ran our 1,200-person summit without a single visible hiccup. Their production lead caught two vendor issues before we even knew they existed.",
    name: 'Amara Chen',
    role: 'Head of Marketing, Nexora Group',
    initials: 'AC',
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
  return (
    <section id="testimonials" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Client Feedback
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
            Trusted to Deliver, Every Time
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 120}
              className="flex flex-col rounded-2xl border border-ink-100 bg-ink-50/60 p-8"
            >
              <div className="flex gap-1 text-brand-500">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 flex-1 text-[15px] leading-relaxed text-ink-600">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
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
    </section>
  )
}
