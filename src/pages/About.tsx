export default function About() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <span className="font-body text-xs uppercase tracking-[0.25em] text-sage">
            Since 2016
          </span>
          <h1 className="mt-2 font-display text-4xl font-medium text-ink sm:text-5xl">
            Our Story
          </h1>
          <p className="mt-5 font-body text-base leading-relaxed text-ink/70">
            Orelle started as a two-person workshop making overcoats for friends who were
            tired of buying a new jacket every winter. A decade on, we're still a small
            team, still working with the same handful of mills, and still designing twice
            a year instead of twelve times.
          </p>
        </div>

        <div className="mt-12 aspect-[16/9] w-full overflow-hidden bg-paper">
          <img
            src="https://picsum.photos/seed/orelle-workshop/1600/900"
            alt="Inside the Orelle workshop"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {[
            {
              title: 'Natural Fibres',
              copy: 'Wool, cotton, linen and lambswool sourced from mills we visit in person, not just email.',
            },
            {
              title: 'Small Batches',
              copy: 'We cut what we can sell in a season and stop there — no clearance racks, no overproduction.',
            },
            {
              title: 'Repair, Not Replace',
              copy: 'Every piece comes with a standing offer: send it back and we\u2019ll mend it, free, for life.',
            },
          ].map((item) => (
            <div key={item.title} className="border-t border-ink/10 pt-5">
              <h3 className="font-display text-xl font-medium text-ink">{item.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink/60">{item.copy}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <blockquote className="max-w-3xl font-display text-2xl font-normal italic leading-snug text-linen sm:text-3xl">
            "We'd rather make forty pieces someone wears for ten years than four hundred
            someone wears for one."
          </blockquote>
          <p className="mt-4 font-body text-xs uppercase tracking-[0.15em] text-brass">
            Founders, Orelle Clothing Co.
          </p>
        </div>
      </div>
    </section>
  );
}
