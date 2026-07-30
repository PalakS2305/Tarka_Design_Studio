import { useState, type FormEvent } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <span className="font-body text-xs uppercase tracking-[0.25em] text-sage">
          Get In Touch
        </span>
        <h1 className="mt-2 font-display text-4xl font-medium text-ink sm:text-5xl">
          Contact
        </h1>
        <p className="mt-4 font-body text-sm leading-relaxed text-ink/60">
          Questions about an order, sizing, or wholesale? Send a note — we reply within
          two business days.
        </p>
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="font-body text-xs uppercase tracking-[0.1em] text-ink">
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              className="mt-2 w-full border border-ink/20 bg-transparent px-4 py-3 font-body text-sm text-ink placeholder:text-stone focus:border-sage focus:outline-none"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label htmlFor="email" className="font-body text-xs uppercase tracking-[0.1em] text-ink">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              className="mt-2 w-full border border-ink/20 bg-transparent px-4 py-3 font-body text-sm text-ink placeholder:text-stone focus:border-sage focus:outline-none"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="subject" className="font-body text-xs uppercase tracking-[0.1em] text-ink">
              Subject
            </label>
            <select
              id="subject"
              className="mt-2 w-full border border-ink/20 bg-transparent px-4 py-3 font-body text-sm text-ink focus:border-sage focus:outline-none"
            >
              <option>Order enquiry</option>
              <option>Sizing help</option>
              <option>Wholesale</option>
              <option>Something else</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="font-body text-xs uppercase tracking-[0.1em] text-ink">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              className="mt-2 w-full border border-ink/20 bg-transparent px-4 py-3 font-body text-sm text-ink placeholder:text-stone focus:border-sage focus:outline-none"
              placeholder="How can we help?"
            />
          </div>

          <button
            type="submit"
            className="tag-shape inline-flex items-center gap-2 bg-ink px-6 py-3 font-body text-sm uppercase tracking-[0.1em] text-linen transition-colors hover:bg-sage-dark"
          >
            <span className="tag-hole text-linen" />
            Send Message
          </button>

          {submitted && (
            <p className="font-body text-sm text-sage" role="status">
              Thanks — this is a UI-only demo, so nothing was sent, but the form works.
            </p>
          )}
        </form>

        <div>
          <dl className="space-y-6 border-t border-ink/10 pt-6 font-body text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[0.1em] text-stone">Studio</dt>
              <dd className="mt-1 text-ink">
                14 Mill Row, Fitzrovia
                <br />
                London, W1T 4JZ
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.1em] text-stone">Email</dt>
              <dd className="mt-1 text-ink">hello@orelle.co</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.1em] text-stone">Hours</dt>
              <dd className="mt-1 text-ink">Monday–Friday, 9:00–17:30 GMT</dd>
            </div>
          </dl>

          <div className="mt-8 aspect-[4/3] w-full overflow-hidden bg-paper">
            <img
              src="https://picsum.photos/seed/orelle-studio/900/675"
              alt="Orelle studio storefront"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
