import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Home() {
  const featured = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <>
      <Hero />

      {/* Editorial strip */}
      <section className="border-y border-ink/10 bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-6 text-center sm:px-8 md:grid-cols-4">
          {[
            ["Natural Fibres", "Wool, cotton, linen"],
            ["Small Batches", "No overproduction"],
            ["Made to Last", "Repair, not replace"],
            ["Free Returns", "30-day window"],
          ].map(([title, sub]) => (
            <div key={title}>
              <p className="font-body text-xs uppercase tracking-[0.12em] text-ink">
                {title}
              </p>
              <p className="mt-1 font-body text-xs text-stone">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="flex items-end justify-between">
          <div>
            <span className="font-body text-xs uppercase tracking-[0.25em] text-sage">
              Just In
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium text-ink sm:text-4xl">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/products"
            className="hidden font-body text-sm uppercase tracking-[0.1em] text-ink underline decoration-stone underline-offset-4 hover:text-sage sm:inline"
          >
            View All
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <Link
          to="/products"
          className="mt-10 block text-center font-body text-sm uppercase tracking-[0.1em] text-ink underline decoration-stone underline-offset-4 hover:text-sage sm:hidden"
        >
          View All Products
        </Link>
      </section>

      {/* Story banner */}
      <section className="bg-ink">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src="https://t4.ftcdn.net/jpg/04/77/91/07/360_F_477910771_V79eDAiLQxW4igi1jRTyt77F4Lz3CanP.jpg"
              alt="Fabric detail from the Orelle workshop"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <span className="font-body text-xs uppercase tracking-[0.25em] text-brass">
              Our Approach
            </span>
            <h2 className="mt-3 font-display text-3xl font-medium text-linen sm:text-4xl">
              Fewer, better pieces.
            </h2>
            <p className="mt-4 max-w-[48ch] font-body text-sm leading-relaxed text-linen/70">
              We design in small batches, twice a year, using natural fibres
              sourced from mills we've worked with for over a decade. Everything
              is built to be worn hard, repaired when it fails, and passed on
              when it's outgrown.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-block font-body text-sm uppercase tracking-[0.1em] text-linen underline decoration-brass underline-offset-4 hover:text-brass"
            >
              Read Our Story
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
