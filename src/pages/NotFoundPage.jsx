import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { DEMO_LIST } from '../data/demosData';
import usePageTitle from '../hooks/usePageTitle';
import {
  Accent,
  ArrowIcon,
  btnGhost,
  btnPrimary,
  ease,
  Eyebrow,
  MaskLine,
  ProductImage,
  Reveal,
  Rise,
  shortName,
} from '../components/inner/innerParts';

/** The "0" in 404 — a studio disc that cycles through the five products. */
function ProductZero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % DEMO_LIST.length), 2600);
    return () => clearInterval(id);
  }, [reduce]);
  const demo = DEMO_LIST[index];

  return (
    <span className="relative inline-block w-[0.78em] h-[0.78em] mx-[0.04em] align-middle -translate-y-[0.04em] rounded-full studio-backdrop border border-[var(--border-subtle)] overflow-hidden shadow-[0_40px_80px_-40px_var(--glow)]">
      {/* Overlapping cross-fade (no blank frame between products) */}
      <AnimatePresence initial={false}>
        <motion.img
          key={demo.id}
          src={demo.finishes[0].image}
          alt=""
          initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 1.08, rotate: 6 }}
          transition={{ duration: 0.6, ease }}
          className="absolute inset-0 w-full h-full object-contain p-[7%]"
        />
      </AnimatePresence>
    </span>
  );
}

export default function NotFoundPage() {
  usePageTitle('Page Not Found');

  return (
    <section className="relative pt-28 sm:pt-32 pb-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 w-[1000px] h-[700px] rounded-full opacity-30"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Typographic moment */}
        <Rise
          aria-hidden="true"
          y={30}
          className="text-center font-display font-bold leading-[0.9] tracking-[-0.07em] select-none text-[clamp(7rem,30vw,22rem)]"
        >
          4<ProductZero />4
        </Rise>

        <div className="mt-6 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <Rise delay={0.15}>
              <Eyebrow>Error 404 · Page not found</Eyebrow>
            </Rise>
            <h1 className="mt-5 font-display font-semibold tracking-[-0.03em] leading-[1] text-[clamp(2.25rem,5vw,4.25rem)]">
              <MaskLine delay={0.2}>
                Lost the <Accent>signal.</Accent>
              </MaskLine>
            </h1>
          </div>
          <Rise delay={0.35} className="lg:col-span-5 space-y-6">
            <p className="text-[var(--text-secondary)] leading-relaxed">
              The link may be broken, or the page has moved. Everything we make is still one click away.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/" className={btnPrimary}>
                <ArrowLeft className="w-4 h-4" /> Back to home
              </Link>
              <Link to="/contact" className={btnGhost}>
                Contact us
              </Link>
            </div>
          </Rise>
        </div>

        {/* Product index */}
        <Reveal as="nav" aria-label="Products" className="mt-16 lg:mt-20">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--text-secondary)] mb-4">Explore the collection</p>
          <ul className="border-t border-[var(--border-subtle)]">
            {DEMO_LIST.map((d, i) => (
              <li key={d.id} className="border-b border-[var(--border-subtle)]">
                <Link
                  to={d.slug}
                  className="group grid grid-cols-[2rem_3.5rem_1fr_auto] sm:grid-cols-[3rem_4.5rem_1fr_1fr_auto] items-center gap-3 sm:gap-6 py-4 sm:py-5"
                >
                  <span className="font-display text-xs text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)] transition-colors">
                    0{i + 1}
                  </span>
                  <ProductImage
                    src={d.finishes[0].image}
                    className="w-14 h-14 sm:w-[4.5rem] sm:h-[4.5rem] rounded-2xl"
                    pad="p-1.5"
                    hover
                  />
                  <span className="min-w-0">
                    <span className="block font-display text-xl sm:text-3xl font-semibold tracking-tight truncate transition-transform duration-500 group-hover:translate-x-1">
                      {shortName(d)}
                    </span>
                    <span className="sm:hidden block text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      {d.navLabel}
                    </span>
                  </span>
                  <span className="hidden sm:block text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                    {d.navLabel}
                  </span>
                  <span className="w-10 h-10 rounded-full border border-[var(--border-subtle)] grid place-items-center group-hover:bg-[var(--accent-gold)] group-hover:border-[var(--accent-gold)] group-hover:text-[var(--accent-ink)] transition-colors">
                    <ArrowIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
