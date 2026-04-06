import { useState } from 'react'
import { Reveal } from './Reveal'
import { BUSINESS, MAP_EMBED_SRC } from '../constants'

export function LocationContact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-secondary py-16 text-white sm:py-20" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 id="contact-heading" className="font-display text-3xl font-bold sm:text-4xl">
            Visit or call — we are here to help
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-white/80">
            Same-day questions welcome. For the fastest answer on urgent issues, call the shop directly.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <div className="overflow-hidden rounded-xl shadow-soft-lg ring-1 ring-white/10">
              <iframe
                title="Garcias Auto Repair on Google Maps"
                src={MAP_EMBED_SRC}
                className="aspect-[4/3] min-h-[280px] w-full border-0 grayscale-[20%] contrast-[1.05] sm:min-h-[320px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <div className="flex flex-col gap-8">
            <Reveal>
              <address className="not-italic rounded-xl border border-white/10 bg-primary/40 p-6 backdrop-blur-sm">
                <h3 className="font-display text-lg font-bold text-white">Garcias Auto Repair</h3>
                <p className="mt-3 text-white/90">
                  {BUSINESS.addressLine}
                  <br />
                  {BUSINESS.cityStateZip}
                </p>
                <p className="mt-4 text-sm text-white/70">{BUSINESS.hoursDetail}</p>
                <p className="mt-1 text-sm font-medium text-amber-300/95">{BUSINESS.hoursShort}</p>
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="mt-4 inline-flex text-xl font-bold text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </address>
            </Reveal>

            <Reveal>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex min-h-[56px] w-full items-center justify-center rounded-[10px] bg-accent px-6 py-4 text-center text-lg font-bold text-white shadow-soft-lg transition-all duration-300 hover:scale-[1.02] hover:bg-red-600 active:scale-[0.98] sm:w-auto sm:self-start"
              >
                Call Now
              </a>
            </Reveal>

            {/* Quote request */}
            <Reveal>
              <div id="quote" className="scroll-mt-28 rounded-xl border border-white/10 bg-primary/30 p-6 backdrop-blur-sm">
                <h3 className="font-display text-lg font-bold">Get a free quote</h3>
                <p className="mt-1 text-sm text-white/75">
                  Tell us about your vehicle — we will follow up quickly. For same-day help, call{' '}
                  <a href={`tel:${BUSINESS.phoneTel}`} className="font-semibold text-white underline underline-offset-2">
                    {BUSINESS.phoneDisplay}
                  </a>
                  .
                </p>
                {submitted ? (
                  <p className="mt-6 rounded-lg bg-white/10 px-4 py-3 text-sm font-medium text-white ring-1 ring-white/15">
                    Thanks — we have your message. Please call <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a> now
                    if you need immediate assistance; our team checks requests throughout the day.
                  </p>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="quote-name" className="sr-only">
                        Name
                      </label>
                      <input
                        id="quote-name"
                        name="name"
                        required
                        placeholder="Your name"
                        autoComplete="name"
                        className="w-full rounded-[10px] border border-white/15 bg-white/95 px-4 py-3 text-ink placeholder:text-secondary/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-phone" className="sr-only">
                        Phone
                      </label>
                      <input
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="Phone number"
                        autoComplete="tel"
                        className="w-full rounded-[10px] border border-white/15 bg-white/95 px-4 py-3 text-ink placeholder:text-secondary/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-vehicle" className="sr-only">
                        Vehicle
                      </label>
                      <input
                        id="quote-vehicle"
                        name="vehicle"
                        required
                        placeholder="Year, make, model"
                        className="w-full rounded-[10px] border border-white/15 bg-white/95 px-4 py-3 text-ink placeholder:text-secondary/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-msg" className="sr-only">
                        What do you need?
                      </label>
                      <textarea
                        id="quote-msg"
                        name="message"
                        rows={3}
                        required
                        placeholder="What can we help with?"
                        className="w-full resize-y rounded-[10px] border border-white/15 bg-white/95 px-4 py-3 text-ink placeholder:text-secondary/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-[10px] border-2 border-white/30 bg-transparent py-3.5 text-base font-bold text-white transition-all duration-300 hover:scale-[1.01] hover:border-white hover:bg-white/10 active:scale-[0.99]"
                    >
                      Submit quote request
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
