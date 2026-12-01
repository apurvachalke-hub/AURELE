import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { DEMOS } from '../data/demosData';

export default function FaqSection({ demo = DEMOS.headphones }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 space-y-5">
            <p className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              <span className="font-display px-2 py-0.5 rounded-full border border-[var(--accent-gold)]/40">05</span>
              {demo.sectionCopy?.faqIntro ?? 'Questions'}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.04]">
              Frequently{' '}
              <span className="font-serif-accent italic font-normal text-gradient-gold pr-1">asked.</span>
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              Still curious about {demo.productName}? Our product specialists reply within one business day.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass text-xs uppercase tracking-[0.16em] font-medium hover:border-[var(--accent-gold)] transition-colors"
            >
              Talk to a specialist
              <ArrowUpRight className="w-4 h-4 text-[var(--accent-gold)]" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {demo.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={faq.q}
                className={`rounded-3xl border transition-colors ${
                  isOpen
                    ? 'border-[var(--accent-gold)]/50 bg-[var(--bg-card)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-card)]/40 hover:bg-[var(--bg-card)]/80'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between gap-4 text-left p-6 cursor-pointer"
                >
                  <span className="font-display text-lg font-medium">{faq.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      isOpen ? 'bg-[var(--accent-gold)] text-[var(--accent-ink)]' : 'border border-[var(--border-subtle)]'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pr-16 text-sm text-[var(--text-secondary)] leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
