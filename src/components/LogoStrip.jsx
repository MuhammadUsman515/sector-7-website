const CLIENTS = [
  'Nexora Group',
  'Orbit Analytics',
  'Meridian Expo',
  'Pulsewave',
  'Lowfield Festival',
  'Halcyon Retail',
  'Vantage Systems',
  'Brightline Capital',
]

export default function LogoStrip() {
  const loop = [...CLIENTS, ...CLIENTS]

  return (
    <section className="border-b border-ink-100 bg-white py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-ink-400">
          Trusted by teams planning at every scale
        </p>
      </div>

      <div className="relative mt-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

        <div className="flex w-max animate-marquee items-center gap-16 pr-16">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="shrink-0 font-display text-xl font-extrabold tracking-tight text-ink-300 transition-colors hover:text-ink-500"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
