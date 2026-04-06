import { BUSINESS } from '../constants'

/** Local asset (Pexels #4489743) — reliable loading + accurate service-bay scene */
const HERO_IMAGE = '/images/hero-service-bay.jpg'

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-end pb-16 pt-28 md:justify-center md:pb-24 md:pt-32"
    >
      {/* Background image + overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Mechanic inspecting a raised vehicle on a hydraulic lift in a professional auto repair shop"
          className="h-full w-full object-cover"
          width={2400}
          height={1600}
          fetchPriority="high"
        />
        {/* Radial overlays: accent glow + deep navy vignette (not a flat linear wash) */}
        <div
          className="absolute inset-0 [background-image:radial-gradient(circle_at_82%_12%,rgba(239,68,68,0.22)_0%,transparent_42%),radial-gradient(circle_at_12%_35%,rgba(30,41,59,0.5)_0%,transparent_45%),radial-gradient(ellipse_120%_90%_at_50%_100%,#0F172A_0%,rgba(15,23,42,0.82)_38%,rgba(15,23,42,0.45)_72%,rgba(15,23,42,0.2)_100%)]"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white/90 ring-1 ring-white/20 backdrop-blur-sm sm:text-sm">
          <span className="text-amber-400" aria-hidden>
            ★★★★★
          </span>
          {BUSINESS.rating} · {BUSINESS.reviewCount}+ reviews · McKinney locals
        </p>
        <h1 className="font-display max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Trusted Auto Repair in McKinney, TX
        </h1>
        <p className="mt-4 max-w-xl text-lg text-white/90 sm:text-xl">
          5-Star Rated Service You Can Count On
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-3 text-white/85">
          <span className="text-sm font-medium sm:text-base">{BUSINESS.hoursShort}</span>
          <span className="hidden h-1 w-1 rounded-full bg-white/50 sm:inline" aria-hidden />
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="text-base font-bold tracking-wide text-white underline decoration-white/40 underline-offset-4 transition hover:decoration-white sm:text-lg"
          >
            {BUSINESS.phoneDisplay}
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-accent px-8 py-3.5 text-center text-base font-bold text-white shadow-soft-lg transition-all duration-300 hover:scale-[1.02] hover:bg-red-600 hover:shadow-soft-lg active:scale-[0.98]"
          >
            Call Now
          </a>
          <a
            href="#quote"
            className="inline-flex min-h-[52px] items-center justify-center rounded-[10px] border-2 border-white/40 bg-white/10 px-8 py-3.5 text-center text-base font-bold text-white backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-white hover:bg-white/15 active:scale-[0.98]"
          >
            Get a Free Quote
          </a>
        </div>
      </div>
    </section>
  )
}
