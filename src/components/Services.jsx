import { Reveal } from './Reveal'

const services = [
  {
    title: 'Brake Repair',
    description: 'Pads, rotors, fluid, and thorough safety checks so you stop with confidence.',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none" aria-hidden>
        <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16 4v4M16 24v4M4 16h4M24 16h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Oil Changes',
    description: 'Quality filters and the right oil for your engine — quick service, done right.',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none" aria-hidden>
        <path
          d="M10 22c0 3 2.5 5 6 5s6-2 6-5v-8l-6-4-6 4v8z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M16 6v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Engine Diagnostics',
    description: 'Modern scan tools and hands-on expertise to pinpoint issues before they grow.',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none" aria-hidden>
        <rect x="6" y="8" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10 14h4M10 18h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M22 12v8l2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Transmission Repair',
    description: 'From fluid service to complex repairs — clear explanations and fair estimates.',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none" aria-hidden>
        <rect x="5" y="12" width="22" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="11" cy="17" r="2" fill="currentColor" />
        <circle cx="21" cy="17" r="2" fill="currentColor" />
        <path d="M8 12V9h16v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'AC Repair',
    description: 'Stay cool in Texas heat — recharge, leak checks, and full climate system care.',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none" aria-hidden>
        <path
          d="M16 6v20M10 10c2 2 2 4 0 6s-2 4 0 6M16 10c2 2 2 4 0 6s-2 4 0 6M22 10c2 2 2 4 0 6s-2 4 0 6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'General Maintenance',
    description: 'Tune-ups, belts, batteries, and preventive care to keep you on the road.',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none" aria-hidden>
        <path
          d="M8 20l4-4m0 0l6-6m-6 6l6 6m-6-6l-4-4M22 12l2-2m-2 2l2 2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="22" r="4" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
]

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-20" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 id="services-heading" className="font-display text-3xl font-bold text-primary sm:text-4xl">
              Services we stand behind
            </h2>
            <p className="mt-3 text-lg text-secondary/90">
              From daily drivers to family SUVs — we handle the repairs that matter with clear communication.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delayClass={i % 3 === 1 ? 'delay-75' : i % 3 === 2 ? 'delay-150' : ''}>
              <li className="h-full">
                <article className="group flex h-full flex-col rounded-xl border border-secondary/10 bg-white p-6 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:border-accent/20 hover:shadow-soft-lg">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] bg-primary text-white transition-colors duration-300 group-hover:bg-accent">
                    {s.icon}
                  </div>
                  <h3 className="font-display mt-4 text-xl font-bold text-primary">{s.title}</h3>
                  <p className="mt-2 flex-1 text-secondary/85">{s.description}</p>
                  <a
                    href="#quote"
                    className="mt-4 inline-flex text-sm font-semibold text-accent transition hover:text-red-600"
                  >
                    Request pricing →
                  </a>
                </article>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
