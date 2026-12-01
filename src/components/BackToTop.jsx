import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const SHOW_AFTER = 600; // px scrolled before the button appears

/** Floating "back to top" button with a ring that fills as the page scrolls. */
export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > SHOW_AFTER));

  const scrollToTop = () => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full glass shadow-[0_12px_40px_-12px_rgba(0,0,0,0.45)] grid place-items-center cursor-pointer hover:border-[var(--accent-gold)] transition-colors"
        >
          {/* Scroll-progress ring */}
          <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 w-full h-full -rotate-90">
            <circle cx="24" cy="24" r="22" fill="none" stroke="var(--border-subtle)" strokeWidth="1.5" />
            <motion.circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="var(--accent-gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp className="relative w-4 h-4 sm:w-5 sm:h-5 text-[var(--text-primary)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-gold)]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
