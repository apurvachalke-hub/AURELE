import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { DEMO_LIST, getDemoFromPath, getDemoPath } from '../data/demosData';

const getExtraLinks = (demo) => [
  { label: 'Specs', to: getDemoPath(demo, 'specs') },
  { label: 'Journal', to: getDemoPath(demo, 'journal') },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { totalCount, setIsOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [demosOpen, setDemosOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus when the route changes (React's "reset state on prop change" pattern:
  // adjusting state during render avoids an extra render pass from an effect).
  const [prevLocationKey, setPrevLocationKey] = useState(location.key);
  if (location.key !== prevLocationKey) {
    setPrevLocationKey(location.key);
    setMobileOpen(false);
    setDemosOpen(false);
  }

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDemosOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const currentDemo = getDemoFromPath(location.pathname);
  const EXTRA_LINKS = getExtraLinks(currentDemo);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg-primary)]/85 backdrop-blur-xl border-b border-[var(--border-subtle)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link
          to="/"
          className="font-display text-xl tracking-[0.26em] font-semibold uppercase flex items-center gap-2.5"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--accent-gold)]" />
          AURELE
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-6 xl:gap-8">
          {/* 5 Product Demos Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDemosOpen((prev) => !prev)}
              aria-expanded={demosOpen}
              aria-haspopup="true"
              className="flex items-center gap-1.5 whitespace-nowrap text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
            >
              <span>{currentDemo.navLabel}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-semibold">
                5
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  demosOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {demosOpen && (
              <div className="absolute top-full left-0 mt-3 w-64 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 backdrop-blur-xl shadow-2xl p-2 z-50">
                <p className="px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  Product Home Pages
                </p>
                {DEMO_LIST.map((item) => {
                  const active = currentDemo.id === item.id;
                  return (
                    <Link
                      key={item.id}
                      to={item.slug}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-colors ${
                        active
                          ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-semibold'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                      }`}
                    >
                      <span>{item.navLabel}</span>
                      <span className="text-[10px] text-[var(--text-secondary)]">
                        {item.productName.replace('AURELE ', '')}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            to={`${currentDemo.slug}#engineering`}
            className="whitespace-nowrap text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            Engineering
          </Link>
          <Link
            to={`${currentDemo.slug}#editions`}
            className="whitespace-nowrap text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            Editions
          </Link>

          {EXTRA_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="whitespace-nowrap text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="w-10 h-10 rounded-full border border-[var(--border-subtle)] flex items-center justify-center hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[var(--accent-gold)]" />
            ) : (
              <Moon className="w-4 h-4 text-[var(--text-primary)]" />
            )}
          </button>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open shopping bag"
            className="relative h-10 px-4 rounded-full border border-[var(--border-subtle)] flex items-center gap-2 text-xs uppercase tracking-wider hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            {totalCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)]">
                {totalCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 rounded-full border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden max-h-[calc(100svh-5rem)] overflow-y-auto bg-[var(--bg-primary)] border-b border-[var(--border-subtle)] px-6 py-6 flex flex-col gap-3">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
            Product Home Pages
          </p>
          {DEMO_LIST.map((item) => (
            <Link
              key={item.id}
              to={item.slug}
              className={`text-sm uppercase tracking-[0.14em] py-1 ${
                currentDemo.id === item.id
                  ? 'text-[var(--accent-gold)] font-semibold'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {item.navLabel} — {item.productName.replace('AURELE ', '')}
            </Link>
          ))}
          <div className="border-t border-[var(--border-subtle)] my-2 pt-3 flex flex-col gap-3">
            {[
              { label: 'Engineering', to: `${currentDemo.slug}#engineering` },
              { label: 'Editions', to: `${currentDemo.slug}#editions` },
              ...EXTRA_LINKS,
            ].map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] py-1"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
