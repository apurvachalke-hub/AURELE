import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

/** Header for inner pages: eyebrow, headline with serif accent, intro and optional aside. */
export default function PageHeader({ eyebrow, prefix, accent, suffix, intro, aside, align = 'split' }) {
  const centered = align === 'center';
  return (
    <header
      className={`relative mb-14 lg:mb-16 gap-8 ${
        centered ? 'text-center flex flex-col items-center' : 'grid lg:grid-cols-12 items-end'
      }`}
    >
      <div className={centered ? 'max-w-3xl' : 'lg:col-span-8'}>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className={`flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[var(--accent-gold)] ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span className="w-8 h-px bg-[var(--accent-gold)]" />
          {eyebrow}
        </motion.p>
        <h1 className="mt-5 font-display font-semibold tracking-[-0.03em] leading-[0.98] text-[clamp(2.5rem,5.2vw,4.75rem)]">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className="block"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.05, ease }}
            >
              {prefix}{' '}
              <span className="font-serif-accent italic font-normal tracking-normal text-gradient-gold pr-2">{accent}</span>
              {suffix ? ` ${suffix}` : ''}
            </motion.span>
          </span>
        </h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className={`mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] ${
              centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'
            }`}
          >
            {intro}
          </motion.p>
        )}
      </div>
      {aside && !centered && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
          className="lg:col-span-4 lg:justify-self-end"
        >
          {aside}
        </motion.div>
      )}
    </header>
  );
}
