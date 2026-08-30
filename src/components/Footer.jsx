import { Hexagon, X } from 'lucide-react'
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './icons/SocialIcons'
import SectorMark from './SectorMark'

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Our Work' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
]

const SERVICES = [
  'Corporate Events',
  'Product Launches',
  'Weddings',
  'Exhibitions',
  'Festivals',
  'Virtual & Hybrid',
]

const SOCIALS = [
  { icon: LinkedinIcon, href: '#', label: 'LinkedIn' },
  { icon: InstagramIcon, href: '#', label: 'Instagram' },
  { icon: X, href: '#', label: 'X (Twitter)' },
  { icon: FacebookIcon, href: '#', label: 'Facebook' },
]

export default function Footer() {
  return (
    <footer className="bg-grain relative overflow-hidden bg-ink-950">
      <SectorMark className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 text-white/[0.04]" />
      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#home" className="flex items-center gap-2.5 font-display text-lg font-extrabold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                <Hexagon className="h-5 w-5" strokeWidth={2.5} />
              </span>
              Sector<span className="text-brand-400">7</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">
              Full-service event management — planning, production, and
              on-site delivery for events of every scale.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-ink-300 transition-colors hover:bg-brand-600 hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-sm font-bold text-white">Navigate</p>
            <ul className="mt-4 space-y-3">
              {NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-400 transition-colors hover:text-brand-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-bold text-white">Services</p>
            <ul className="mt-4 space-y-3">
              {SERVICES.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-ink-400 transition-colors hover:text-brand-400"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-bold text-white">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-ink-400">
              <li>hello@sector7events.com</li>
              <li>+1 (555) 017-2984</li>
              <li>
                412 Foundry Street, Suite 700
                <br />
                Austin, TX 78701
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-ink-500">
            &copy; {new Date().getFullYear()} Sector 7 Events. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-ink-500">
            <a href="#" className="hover:text-brand-400">Privacy Policy</a>
            <a href="#" className="hover:text-brand-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
