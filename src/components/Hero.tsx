import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:py-20">
        {/* Copy */}
        <div className="order-2 md:order-1">
          <span className="font-body text-xs uppercase tracking-[0.25em] text-sage">
            Autumn / Winter Collection
          </span>
          <h1 className="mt-4 font-display text-[13vw] leading-[0.95] font-medium text-ink sm:text-6xl md:text-7xl">
            Dress for
            <br />
            <span className="italic text-sage">the long walk</span>
          </h1>
          <p className="mt-6 max-w-[42ch] font-body text-base leading-relaxed text-ink/70">
            Considered outerwear and knitwear, made from natural fibres and cut to move.
            No seasons rushed, no fabric wasted.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/products"
              className="tag-shape inline-flex items-center gap-2 bg-ink px-6 py-3 font-body text-sm uppercase tracking-[0.1em] text-linen transition-colors hover:bg-sage-dark"
            >
              <span className="tag-hole text-linen" />
              Shop the Collection
            </Link>
            <Link
              to="/about"
              className="font-body text-sm uppercase tracking-[0.1em] text-ink underline decoration-stone underline-offset-4 hover:text-sage"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="relative order-1 md:order-2">
          <div className="aspect-[4/5] w-full overflow-hidden bg-paper">
            <img
              src="https://picsum.photos/seed/orelle-hero/900/1125"
              alt="Model wearing the Field Overcoat from the Autumn/Winter collection"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>

          {/* Signature ribbon label */}
          <div className="absolute -left-3 top-8 -rotate-6 bg-clay px-5 py-2 shadow-md sm:-left-6 sm:top-10">
            <span className="font-body text-xs font-medium uppercase tracking-[0.15em] text-linen">
              New Arrival — SS26
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
