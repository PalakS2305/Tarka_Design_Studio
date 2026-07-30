import { Link } from 'react-router-dom';
import type { Product } from '../types/product';
import PriceTag from './PriceTag';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col">
      <Link to={`/products/${product.id}`} className="relative block overflow-hidden bg-paper">
        <div className="aspect-[4/5] w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        {product.isNew && (
          <span className="absolute left-3 top-3 bg-ink px-2.5 py-1 font-body text-[10px] uppercase tracking-[0.15em] text-linen">
            New
          </span>
        )}
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <span className="font-body text-[11px] uppercase tracking-[0.15em] text-stone">
          {product.category}
        </span>
        <h3 className="mt-1 font-display text-lg font-medium text-ink">
          <Link to={`/products/${product.id}`} className="hover:text-sage">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 flex-1 font-body text-sm leading-relaxed text-ink/60">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <PriceTag price={product.price} />
          <Link
            to={`/products/${product.id}`}
            className="font-body text-xs uppercase tracking-[0.1em] text-ink underline decoration-stone underline-offset-4 hover:text-sage"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
