import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
});

/* ---------- product data (from market research) ---------- */
const products = [
  {
    id: 1,
    name: "Clear Acrylic Drawer Organizers",
    tagline: "Set of 6",
    price: 29,
    category: "Home Organization",
    emoji: "🗂️",
    gradient: "from-indigo-100 to-indigo-50",
  },
  {
    id: 2,
    name: "Stackable Fridge Bins",
    tagline: "With handles",
    price: 22,
    category: "Home Organization",
    emoji: "🧊",
    gradient: "from-emerald-100 to-emerald-50",
  },
  {
    id: 3,
    name: "Rose Quartz Gua Sha Tool",
    tagline: "Sculpting massager",
    price: 22,
    category: "Facial Beauty",
    emoji: "💎",
    gradient: "from-rose-100 to-rose-50",
  },
  {
    id: 4,
    name: "Stainless Steel Ice Roller",
    tagline: "Face de-puffer",
    price: 25,
    category: "Facial Beauty",
    emoji: "🧴",
    gradient: "from-sky-100 to-sky-50",
  },
];

/* ---------- icon components ---------- */
function CurateIcon() {
  return (
    <svg
      className="h-10 w-10 text-brand-primary"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
      />
    </svg>
  );
}

function OrderIcon() {
  return (
    <svg
      className="h-10 w-10 text-brand-primary"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 003 3h4.5a3 3 0 003-3H7.5zM7.5 14.25l-1.238-4.645A1.5 1.5 0 014.87 8.25h12.36a1.5 1.5 0 011.372 1.355L17.5 14.25"
      />
    </svg>
  );
}

function DeliverIcon() {
  return (
    <svg
      className="h-10 w-10 text-brand-primary"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
      />
    </svg>
  );
}

/* ---------- newsletter component ---------- */
function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-md rounded-2xl bg-brand-primary/5 px-8 py-10 text-center">
        <div className="mb-3 text-4xl">🎉</div>
        <h3 className="font-heading text-2xl font-bold text-surface-text">
          You're in!
        </h3>
        <p className="mt-2 text-surface-muted">
          Thanks for signing up. We'll drop the latest trends straight to your inbox.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        required
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 rounded-xl border border-surface-border bg-white px-5 py-3.5 text-surface-text placeholder:text-surface-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-xl bg-brand-primary px-6 py-3.5 font-heading font-semibold text-white transition-all hover:bg-brand-dark active:scale-[0.98]"
      >
        Subscribe
      </button>
    </form>
  );
}

/* ---------- main page ---------- */
function Home() {
  return (
    <div className="min-h-dvh font-body">
      {/* ===== NAV ===== */}
      <nav className="border-b border-surface-border bg-white/80 backdrop-blur">
        <div className="container-site flex h-16 items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <img src="/assets/logo.svg" alt="TrendDrop" className="h-8 w-auto" />
          </a>
          <a
            href="#products"
            className="rounded-lg bg-brand-primary px-5 py-2 font-heading text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Shop the Drop
          </a>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-white">
        {/* subtle gradient wash */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-secondary/5" />
        {/* diagonal line pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #4F46E5 0, #4F46E5 1px, transparent 0, transparent 20px)",
          }}
        />

        <div className="container-site relative py-20 text-center sm:py-28">
          <img
            src="/assets/logo.svg"
            alt="TrendDrop"
            className="mx-auto mb-8 h-16 w-auto sm:h-20"
          />
          <h1 className="mx-auto max-w-3xl font-heading text-[2.5rem] leading-[1.1] font-extrabold tracking-tight text-surface-text sm:text-[3.5rem]">
            Curated drops.
            <br />
            <span className="text-brand-primary">Real trends.</span> Delivered.
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-surface-muted sm:text-xl">
            Discover trending home organization and beauty products — hand-picked,
            premium quality, shipped straight to your door.
          </p>
          <div className="mt-10">
            <a
              href="#products"
              className="inline-block cursor-pointer rounded-xl bg-brand-primary px-8 py-4 font-heading text-lg font-bold text-white shadow-lg shadow-brand-primary/25 transition-all hover:bg-brand-dark hover:shadow-brand-primary/40 active:scale-[0.98]"
            >
              Shop the Drop
            </a>
          </div>
        </div>
      </section>

      {/* ===== PRODUCT SHOWCASE ===== */}
      <section id="products" className="bg-surface-bg py-20 sm:py-24">
        <div className="container-site">
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full bg-brand-accent/10 px-3 py-1 font-heading text-sm font-semibold tracking-wide text-brand-accent uppercase">
              This Week's Drop
            </span>
          </div>
          <h2 className="text-center font-heading text-3xl font-bold text-surface-text sm:text-4xl">
            Trending Now
          </h2>
          <p className="mx-auto mt-3 max-w-md text-center text-surface-muted">
            Curated picks from our top categories — Home Organization & Facial Beauty
            Tools.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                {/* placeholder image */}
                <div
                  className={`flex h-52 items-center justify-center bg-gradient-to-br ${product.gradient} sm:h-56`}
                >
                  <span className="text-7xl transition-transform group-hover:scale-110">
                    {product.emoji}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <span className="font-heading text-xs font-semibold tracking-wide text-brand-primary uppercase">
                    {product.category}
                  </span>
                  <h3 className="font-heading text-lg font-bold leading-snug text-surface-text">
                    {product.name}
                  </h3>
                  <p className="text-sm text-surface-muted">{product.tagline}</p>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="font-heading text-xl font-bold text-surface-text">
                      ${product.price}
                    </span>
                    <a
                      href="#"
                      className="cursor-pointer rounded-lg bg-brand-primary px-4 py-2 font-heading text-sm font-semibold text-white transition hover:bg-brand-dark active:scale-95"
                    >
                      Buy Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <h2 className="text-center font-heading text-3xl font-bold text-surface-text sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-md text-center text-surface-muted">
            Three simple steps from trend to your doorstep.
          </p>

          <div className="mt-14 grid gap-10 sm:grid-cols-3">
            {[
              {
                icon: <CurateIcon />,
                step: "01",
                title: "We Curate",
                desc: "Our team scours social media, reviews, and trend data to find the products everyone's talking about — so you don't have to.",
              },
              {
                icon: <OrderIcon />,
                step: "02",
                title: "You Order",
                desc: "Browse our weekly drops and grab what you love. Simple checkout, secure payment, and you're done in seconds.",
              },
              {
                icon: <DeliverIcon />,
                step: "03",
                title: "We Deliver",
                desc: "Your products ship directly from our trusted suppliers. Track your order and enjoy premium goods at unbeatable prices.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-primary/10">
                  {item.icon}
                </div>
                <span className="font-heading text-xs font-bold tracking-widest text-brand-primary/50 uppercase">
                  Step {item.step}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-surface-text">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-surface-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="bg-surface-bg py-20 sm:py-24">
        <div className="container-site">
          <h2 className="text-center font-heading text-3xl font-bold text-surface-text sm:text-4xl">
            Stay in the Loop
          </h2>
          <p className="mx-auto mt-3 max-w-md text-center text-surface-muted">
            Drop your email below and we'll send you the latest trending products
            every week. No spam, just the good stuff.
          </p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-surface-border bg-white py-10">
        <div className="container-site flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-2">
            <img
              src="/assets/logo.svg"
              alt="TrendDrop"
              className="h-6 w-auto opacity-80"
            />
            <span className="text-sm text-surface-muted">
              © {new Date().getFullYear()} TrendDrop. All rights reserved.
            </span>
          </div>
          <div className="flex gap-6 text-sm text-surface-muted">
            <a href="#" className="transition hover:text-surface-text">
              Privacy Policy
            </a>
            <a href="#" className="transition hover:text-surface-text">
              Terms of Service
            </a>
            <a href="#" className="transition hover:text-surface-text">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
