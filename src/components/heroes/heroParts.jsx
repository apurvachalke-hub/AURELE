/*
 * Shared building blocks for the bespoke product heroes, so every demo
 * follows the same design language (type reveal, CTA, finish picker).
 */
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { heroEase } from './heroMotion';

/** Headline line that slides up from behind a mask. */
export function RevealLine({ children, delay = 0, className = '' }) {
  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease: heroEase }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Fade-up wrapper for supporting copy. */
export function FadeUp({ children, delay = 0, className = '', as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: heroEase }}
      className={className}
    >
      {children}
    </Tag>
  );
}

/** Primary pill CTA + secondary text link. */
export function HeroActions({ label, onPrimary, secondaryLabel = 'See how it works', secondaryHref = '#engineering' }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <button
        type="button"
        onClick={onPrimary}
        className="group inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] font-medium text-sm cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]"
      >
        {label}
        <span className="w-10 h-10 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] flex items-center justify-center transition-transform group-hover:rotate-45">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </button>
      <a href={secondaryHref} className="group inline-flex items-center gap-2 py-2 text-sm font-medium text-[var(--text-primary)]">
        <span className="border-b border-[var(--border-strong)] pb-0.5 group-hover:border-[var(--accent-gold)] transition-colors">
          {secondaryLabel}
        </span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  );
}

/**
 * Swatch radio group in a glass pill, placed beneath the product.
 * `tone="onColor"` is for bright brand surfaces (e.g. the gold panel),
 * `tone="onDark"` for always-dark panels.
 */
const PICKER_TONES = {
  default: {
    shell: 'glass',
    active: 'bg-[var(--accent-gold-soft)] ring-1 ring-[var(--accent-gold)]',
    idle: 'hover:bg-[var(--bg-secondary)]',
    divider: 'bg-[var(--border-subtle)]',
  },
  onColor: {
    shell: 'bg-white/45 border border-black/10 backdrop-blur-md text-zinc-950',
    active: 'bg-white/70 ring-1 ring-black/40',
    idle: 'hover:bg-white/50',
    divider: 'bg-black/15',
  },
  onDark: {
    shell: 'bg-white/10 border border-white/15 backdrop-blur-md text-white',
    active: 'bg-white/15 ring-1 ring-[var(--accent-on-dark)]',
    idle: 'hover:bg-white/10',
    divider: 'bg-white/20',
  },
};

export function FinishPicker({ finishes, value, onChange, delay = 1, tone = 'default' }) {
  const t = PICKER_TONES[tone] ?? PICKER_TONES.default;

  // WAI-ARIA radio group: one tab stop, arrow keys move + select.
  const handleKeyDown = (event) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    const current = finishes.findIndex((f) => f.id === value.id);
    let next;
    if (event.key in keys) next = (current + keys[event.key] + finishes.length) % finishes.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = finishes.length - 1;
    else return;
    event.preventDefault();
    onChange(finishes[next]);
    event.currentTarget.querySelectorAll('[role="radio"]')[next]?.focus();
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: heroEase }}
      className={`relative z-10 flex items-center max-w-full gap-2 min-[360px]:gap-3 sm:gap-4 pl-1.5 sm:pl-2 pr-3 min-[360px]:pr-4 sm:pr-5 py-1.5 sm:py-2 rounded-full ${t.shell}`}
    >
      <div role="radiogroup" aria-label="Finish" onKeyDown={handleKeyDown} className="flex items-center gap-1 min-[360px]:gap-1.5">
        {finishes.map((item) => {
          const active = item.id === value.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              aria-label={item.name}
              onClick={() => onChange(item)}
              className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full grid place-items-center cursor-pointer transition-colors ${active ? t.active : t.idle}`}
            >
              <span
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-white/25"
                style={{ background: `radial-gradient(circle at 30% 30%, #ffffff70, transparent 50%), ${item.swatch}` }}
              />
            </button>
          );
        })}
      </div>
      <div className={`w-px h-6 ${t.divider}`} />
      <AnimatePresence mode="wait">
        <motion.p
          key={value.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="min-w-0 truncate text-xs sm:text-sm font-medium whitespace-nowrap"
        >
          {value.name}
        </motion.p>
      </AnimatePresence>
    </motion.div>
  );
}
