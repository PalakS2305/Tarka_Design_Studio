import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-body text-sm tracking-[0.08em] uppercase transition-colors hover:text-sage ${
      isActive ? 'text-sage' : 'text-ink'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-linen/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <NavLink to="/" className="flex items-baseline gap-1" onClick={() => setOpen(false)}>
          <span className="font-display text-2xl font-medium tracking-tight text-ink">
            ORELLE
          </span>
          <span className="hidden font-body text-[10px] uppercase tracking-[0.3em] text-stone sm:inline">
            Clothing Co.
          </span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/products"
            className="tag-shape inline-flex items-center gap-1.5 bg-ink px-4 py-2 font-body text-xs uppercase tracking-[0.1em] text-linen transition-colors hover:bg-sage-dark"
          >
            <span className="tag-hole text-linen" />
            Shop Now
          </NavLink>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`block h-px w-6 bg-ink transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
          />
          <span
            className={`block h-px w-6 bg-ink transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
          />
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav className="flex flex-col gap-1 border-t border-ink/10 bg-linen px-5 pb-6 pt-2 md:hidden">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `py-3 font-body text-base uppercase tracking-[0.06em] border-b border-ink/5 ${
                  isActive ? 'text-sage' : 'text-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
