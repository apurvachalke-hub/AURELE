import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { DEMO_LIST, getDemoFromPath, getDemoPath } from '../data/demosData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const activeDemo = getDemoFromPath(useLocation().pathname);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-[var(--border-subtle)]">
          <div className="lg:col-span-5 space-y-5">
            <Link
              to="/"
              className="font-display text-xl tracking-[0.26em] font-semibold uppercase flex items-center gap-2.5"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent-gold)]" />
              AURELE
            </Link>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              Precision consumer hardware milled from aerospace aluminum,
              titanium, and carbon. Designed in Zurich.
            </p>

            <form onSubmit={handleSubmit} className="pt-2 max-w-sm">
              <label htmlFor="footer-newsletter-email" className="block text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-3">
                Join the Atelier Dispatch
              </label>
              <div className="flex items-center gap-2 p-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] focus-within:border-[var(--accent-gold)] focus-within:ring-2 focus-within:ring-[var(--accent-gold)]/30 transition-colors">
                <input
                  id="footer-newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@studio.com"
                  className="flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-[var(--text-secondary)]/60"
                />
                <button
                  type="submit"
                  className="w-9 h-9 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-90"
                  aria-label="Subscribe"
                >
                  {subscribed ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </div>
              {subscribed && (
                <p role="status" className="text-xs text-[var(--accent-gold)] mt-2">
                  Subscribed to private batch releases.
                </p>
              )}
            </form>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                Products
              </p>
              <ul className="space-y-1 text-[var(--text-secondary)]">
                {DEMO_LIST.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.slug}
                      className="inline-block py-1 hover:text-[var(--text-primary)] transition-colors"
                    >
                      {item.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                Atelier
              </p>
              <ul className="space-y-1 text-[var(--text-secondary)]">
                <li>
                  <Link to={getDemoPath(activeDemo, 'specs')} className="inline-block py-1 hover:text-[var(--text-primary)] transition-colors">
                    Technical Specs
                  </Link>
                </li>
                <li>
                  <Link
                    to={getDemoPath(activeDemo, 'journal')}
                    className="inline-block py-1 hover:text-[var(--text-primary)] transition-colors"
                  >
                    Engineering Journal
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="inline-block py-1 hover:text-[var(--text-primary)] transition-colors"
                  >
                    Contact & Showrooms
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                Connect
              </p>
              <ul className="space-y-1 text-[var(--text-secondary)]">
                <li>Zurich • London • Tokyo</li>
                <li>concierge@aurele.audio</li>
                <li>+41 44 580 29 10</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
          <p>© {new Date().getFullYear()} AURELE Hardware AG. All rights reserved.</p>
          <p>5-Demo Luxury Hardware React ThemeForest Template</p>
        </div>
      </div>
    </footer>
  );
}
