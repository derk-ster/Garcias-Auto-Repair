import { Reveal } from './Reveal'

/** Local asset (Pexels #3807277) — mechanic under-hood inspection */
const ABOUT_IMAGE = '/images/about-mechanic.jpg'

export function About() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="order-2 lg:order-1">
              <h2 id="about-heading" className="font-display text-3xl font-bold text-primary sm:text-4xl">
                McKinney locals, straight talk
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-secondary/90">
                At Garcias Auto Repair, we treat your car like it belongs to family — because around here, it
                usually does. You get honest recommendations, reliable workmanship, and a team that explains what
                your vehicle needs without the pressure. We are proud to serve McKinney and nearby neighbors with
                repairs you can trust and pricing you can understand.
              </p>
              <ul className="mt-6 space-y-2 text-secondary/90">
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-accent" aria-hidden>
                    ✓
                  </span>
                  Transparent estimates before we wrench
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-accent" aria-hidden>
                    ✓
                  </span>
                  Quality parts and careful attention to detail
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-accent" aria-hidden>
                    ✓
                  </span>
                  A local shop that answers the phone when you call
                </li>
              </ul>
            </div>
          </Reveal>
          <Reveal>
            <div className="order-1 overflow-hidden rounded-xl shadow-soft-lg ring-1 ring-secondary/10 lg:order-2">
              <img
                src={ABOUT_IMAGE}
                alt="Mechanic carefully inspecting a vehicle under the hood with a flashlight in a clean professional shop"
                className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-[1.03]"
                width={1200}
                height={900}
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
