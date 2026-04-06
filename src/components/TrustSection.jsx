import { Reveal } from './Reveal'
import { BUSINESS } from '../constants'

const badges = [
  { label: 'Locally Owned', sub: 'McKinney roots' },
  { label: 'Honest Pricing', sub: 'No surprises' },
  { label: 'Fast Turnaround', sub: 'Respect your time' },
]

export function TrustSection() {
  return (
    <section className="border-b border-secondary/10 bg-white py-14 sm:py-16" aria-labelledby="trust-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 id="trust-heading" className="font-display text-2xl font-bold text-primary sm:text-3xl">
                Built on trust — not upsells
              </h2>
              <p className="mt-2 max-w-xl text-secondary/90">
                Real ratings from neighbors who needed their cars fixed right the first time.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 rounded-xl bg-surface px-6 py-5 shadow-soft ring-1 ring-secondary/5">
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center gap-1 text-amber-500 sm:justify-start" aria-label="5 out of 5 stars">
                  {'★★★★★'.split('').map((s, i) => (
                    <span key={i} className="text-xl">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="mt-1 font-display text-3xl font-bold text-primary">{BUSINESS.rating}</p>
                <p className="text-sm font-medium text-secondary">{BUSINESS.reviewCount}+ Happy Customers</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <ul className="grid gap-4 sm:grid-cols-3">
            {badges.map((b) => (
              <li
                key={b.label}
                className="group rounded-xl border border-secondary/10 bg-surface px-5 py-4 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:border-accent/25 hover:shadow-soft"
              >
                <p className="font-display font-bold text-primary">{b.label}</p>
                <p className="mt-1 text-sm text-secondary/80">{b.sub}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
