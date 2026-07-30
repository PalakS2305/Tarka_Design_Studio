import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/products';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="max-w-2xl">
        <span className="font-body text-xs uppercase tracking-[0.25em] text-sage">
          Full Collection
        </span>
        <h1 className="mt-2 font-display text-4xl font-medium text-ink sm:text-5xl">
          Products
        </h1>
        <p className="mt-3 font-body text-sm leading-relaxed text-ink/60">
          {filtered.length} piece{filtered.length !== 1 ? 's' : ''} in natural fibres, designed
          to layer across the season.
        </p>
      </div>

      {/* Category filter */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-ink/10 pb-6">
        {['All', ...categories].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`font-body text-xs uppercase tracking-[0.1em] px-4 py-2 border transition-colors ${
              activeCategory === category
                ? 'border-ink bg-ink text-linen'
                : 'border-ink/20 text-ink hover:border-ink'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center font-body text-sm text-stone">
          Nothing in this category yet — check back soon.
        </p>
      )}
    </section>
  );
}
