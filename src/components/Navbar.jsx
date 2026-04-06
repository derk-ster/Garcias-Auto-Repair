import { useEffect, useState } from 'react'
import { BUSINESS } from '../constants'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkOnLight = 'text-sm font-medium text-primary/80 hover:text-accent transition-colors duration-300'
  const linkOnDark =
    'text-sm font-medium text-white/85 hover:text-white transition-colors duration-300'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-surface/90 shadow-soft backdrop-blur-md py-3' : 'bg-transparent py-4 md:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className={`font-display text-lg font-bold tracking-tight transition-transform duration-300 hover:scale-[1.02] ${
            scrolled ? 'text-primary' : 'text-white drop-shadow-sm'
          }`}
        >
          Garcias <span className="text-accent">Auto</span> Repair
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <a href="#services" className={scrolled ? linkOnLight : linkOnDark}>
            Services
          </a>
          <a href="#about" className={scrolled ? linkOnLight : linkOnDark}>
            About
          </a>
          <a href="#reviews" className={scrolled ? linkOnLight : linkOnDark}>
            Reviews
          </a>
          <a href="#contact" className={scrolled ? linkOnLight : linkOnDark}>
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#quote"
            className={`hidden rounded-lg border px-3 py-2 text-sm font-semibold shadow-sm transition-all duration-300 sm:inline-flex ${
              scrolled
                ? 'border-secondary/20 bg-white/80 text-primary hover:border-accent/30 hover:shadow-soft'
                : 'border-white/35 bg-white/15 text-white backdrop-blur-sm hover:border-white/55 hover:bg-white/20'
            }`}
          >
            Free quote
          </a>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="inline-flex items-center justify-center rounded-[10px] bg-accent px-4 py-2.5 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:scale-[1.03] hover:bg-red-600 hover:shadow-soft-lg active:scale-[0.98]"
          >
            Call now
          </a>
        </div>
      </div>
    </header>
  )
}
