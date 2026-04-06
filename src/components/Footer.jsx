import { BUSINESS } from '../constants'

const quickLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
  { href: '#quote', label: 'Free quote' },
]

export function Footer() {
  return (
    <footer className="border-t border-secondary/10 bg-primary py-12 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-xl font-bold">
              Garcias <span className="text-accent">Auto</span> Repair
            </p>
            <p className="mt-3 max-w-xs text-sm text-white/70">
              {BUSINESS.fullAddress}
            </p>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="mt-3 inline-block text-sm font-semibold text-white/95 underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </div>
          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50">Quick links</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/80 transition hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t border-white/10 pt-8 text-center text-xs text-white/45">
          © {new Date().getFullYear()} Garcias Auto Repair. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
