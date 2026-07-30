import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <span className="font-display text-xl font-medium text-ink">ORELLE</span>
            <p className="mt-3 max-w-[26ch] font-body text-sm leading-relaxed text-stone">
              Considered clothing, cut for everyday wear and built to outlast the season.
            </p>
          </div>

          <div>
            <h3 className="font-body text-xs uppercase tracking-[0.15em] text-ink">Shop</h3>
            <ul className="mt-4 space-y-2 font-body text-sm text-stone">
              <li><Link to="/products" className="hover:text-sage">All Products</Link></li>
              <li><Link to="/products" className="hover:text-sage">New Arrivals</Link></li>
              <li><Link to="/products" className="hover:text-sage">Outerwear</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-body text-xs uppercase tracking-[0.15em] text-ink">Studio</h3>
            <ul className="mt-4 space-y-2 font-body text-sm text-stone">
              <li><Link to="/about" className="hover:text-sage">About</Link></li>
              <li><Link to="/contact" className="hover:text-sage">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-body text-xs uppercase tracking-[0.15em] text-ink">Newsletter</h3>
            <p className="mt-4 font-body text-sm text-stone">First look at new drops, none of the noise.</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-3 flex border-b border-ink/30 pb-2"
            >
              <input
                type="email"
                placeholder="you@example.com"
                aria-label="Email address"
                className="w-full bg-transparent font-body text-sm text-ink placeholder:text-stone focus:outline-none"
              />
              <button type="submit" className="font-body text-xs uppercase tracking-[0.1em] text-sage">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ink/10 pt-6 font-body text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Orelle Clothing Co. All rights reserved.</p>
          <p>Built with React, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
