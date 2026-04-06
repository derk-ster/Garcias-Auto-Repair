import { Reveal } from './Reveal'

const reviews = [
  {
    name: 'Marcus Chen',
    text: 'They diagnosed a noise another shop couldn’t find. Fair price and my truck runs quiet again. Highly recommend.',
  },
  {
    name: 'Rachel Ortiz',
    text: 'Oil change and brake check done same day. They showed me what was worn without pushing extras. Respectful crew.',
  },
  {
    name: 'David Nguyen',
    text: 'AC died in July — they got me cool air fast. Explained the repair clearly and stuck to the estimate.',
  },
  {
    name: 'Jennifer Walsh',
    text: 'Honest, local, and thorough. I take both our family cars here. Five stars every visit.',
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.8.8-4.2 4.1 1 5.7L10 15.9 4.8 17.4l1-5.7L1.6 7.6l5.8-.8L10 1.5z" />
        </svg>
      ))}
    </div>
  )
}

export function Reviews() {
  return (
    <section id="reviews" className="py-16 sm:py-20" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="reviews-heading" className="font-display text-3xl font-bold text-primary sm:text-4xl">
                What neighbors are saying
              </h2>
              <p className="mt-2 max-w-xl text-lg text-secondary/90">
                Real feedback from customers who needed dependable work — not a sales pitch.
              </p>
            </div>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {reviews.map((r) => (
            <Reveal key={r.name}>
              <li>
                <article className="flex h-full flex-col rounded-xl border border-secondary/10 bg-white p-6 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-soft">
                  <Stars />
                  <p className="mt-4 flex-1 text-secondary/90 leading-relaxed">&ldquo;{r.text}&rdquo;</p>
                  <p className="mt-4 font-semibold text-primary">{r.name}</p>
                  <p className="text-xs text-secondary/60">McKinney area</p>
                </article>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
