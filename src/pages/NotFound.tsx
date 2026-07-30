import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
      <span className="font-display text-6xl font-medium text-sage">404</span>
      <h1 className="mt-3 font-display text-3xl font-medium text-ink">Page not found</h1>
      <p className="mt-3 font-body text-sm text-stone">
        The page you're looking for has been moved or doesn't exist.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block font-body text-sm uppercase tracking-[0.1em] text-sage underline underline-offset-4"
      >
        Back to Home
      </Link>
    </section>
  );
}
