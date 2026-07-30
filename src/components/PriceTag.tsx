import { formatPrice } from '../utils/format';

interface PriceTagProps {
  price: number;
  className?: string;
}

/**
 * Displays a price inside a swing-tag shape, echoing the little cardboard
 * tags stitched or tied to real garments. Used as the recurring visual
 * signature across cards, detail pages and the hero.
 */
export default function PriceTag({ price, className = '' }: PriceTagProps) {
  return (
    <span
      className={`tag-shape inline-flex items-center gap-1.5 bg-ink text-linen pl-4 pr-3 py-1 font-body text-sm tracking-wide ${className}`}
    >
      <span className="tag-hole" />
      {formatPrice(price)}
    </span>
  );
}
