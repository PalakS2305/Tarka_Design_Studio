import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PriceTag from '../components/PriceTag';
import ProductCard from '../components/ProductCard';
import { getProductById, products } from '../data/products';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(
    product?.colors[0]?.name ?? null,
  );
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  if (!product) {
    return (
      <section className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
        <h1 className="font-display text-3xl font-medium text-ink">Product not found</h1>
        <p className="mt-3 font-body text-sm text-stone">
          The piece you're looking for isn't in this season's collection.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-block font-body text-sm uppercase tracking-[0.1em] text-sage underline underline-offset-4"
        >
          Back to Products
        </Link>
      </section>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      {/* Breadcrumb */}
      <nav className="mb-8 font-body text-xs uppercase tracking-[0.1em] text-stone">
        <Link to="/" className="hover:text-sage">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-sage">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        {/* Gallery */}
        <div>
          <div className="aspect-[4/5] w-full overflow-hidden bg-paper">
            <img
              src={product.images[activeImage]}
              alt={`${product.name} — view ${activeImage + 1}`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`Show image ${index + 1}`}
                className={`aspect-[4/5] overflow-hidden bg-paper transition-opacity ${
                  activeImage === index ? 'ring-2 ring-sage' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <img src={image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <span className="font-body text-xs uppercase tracking-[0.15em] text-stone">
            {product.category}
          </span>
          <h1 className="mt-1 font-display text-3xl font-medium text-ink sm:text-4xl">
            {product.name}
          </h1>
          <div className="mt-4">
            <PriceTag price={product.price} />
          </div>
          <p className="mt-6 max-w-[55ch] font-body text-sm leading-relaxed text-ink/70">
            {product.description}
          </p>

          {/* Color selection */}
          <div className="mt-8">
            <h2 className="font-body text-xs uppercase tracking-[0.12em] text-ink">
              Colour{selectedColor ? ` — ${selectedColor}` : ''}
            </h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  aria-label={color.name}
                  aria-pressed={selectedColor === color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`h-9 w-9 rounded-full border transition-shadow ${
                    selectedColor === color.name
                      ? 'ring-2 ring-offset-2 ring-sage ring-offset-linen'
                      : 'border-ink/15'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size selection — styled like a fabric swatch row */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <h2 className="font-body text-xs uppercase tracking-[0.12em] text-ink">Size</h2>
              <button type="button" className="font-body text-xs text-stone underline underline-offset-4 hover:text-sage">
                Size Guide
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={selectedSize === size}
                  onClick={() => {
                    setSelectedSize(size);
                    setSizeError(false);
                  }}
                  className={`min-w-[3rem] border px-3 py-2 font-body text-sm transition-colors ${
                    selectedSize === size
                      ? 'border-ink bg-ink text-linen'
                      : 'border-ink/20 text-ink hover:border-ink'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {sizeError && (
              <p className="mt-2 font-body text-xs text-clay">Pick a size to continue.</p>
            )}
          </div>

          {/* Add to cart */}
          <div className="mt-10">
            <button
              type="button"
              onClick={handleAddToCart}
              className="tag-shape flex w-full items-center justify-center gap-2 bg-ink px-6 py-4 font-body text-sm uppercase tracking-[0.12em] text-linen transition-colors hover:bg-sage-dark sm:w-auto sm:min-w-[280px]"
            >
              <span className="tag-hole text-linen" />
              {added ? 'Added to Bag' : 'Add to Cart'}
            </button>
            <p className="mt-3 font-body text-xs text-stone">
              UI only — checkout isn't wired up in this build.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-ink/10 pt-6 font-body text-xs text-stone">
            <div>
              <dt className="uppercase tracking-[0.1em] text-ink">Shipping</dt>
              <dd className="mt-1">Dispatched in 2–4 business days</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.1em] text-ink">Returns</dt>
              <dd className="mt-1">Free within 30 days</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-20 border-t border-ink/10 pt-12">
          <h2 className="font-display text-2xl font-medium text-ink">You Might Also Like</h2>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
