import { motion } from 'framer-motion';

/**
 * Shared section header: numbered eyebrow, split headline with a serif
 * accent word, and an optional aside paragraph.
 */
export default function SectionHeading({
  index,
  eyebrow,
  prefix,
  accent,
  suffix,
  aside,
  align = 'split',
}) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 gap-6 ${
        centered
          ? 'text-center max-w-2xl mx-auto flex flex-col items-center'
          : 'flex flex-col md:flex-row md:items-end justify-between'
      }`}
    >
      <div className="space-y-4 max-w-2xl">
        <p className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
          {index && (
            <span className="font-display px-2 py-0.5 rounded-full border border-[var(--accent-gold)]/40">
              {index}
            </span>
          )}
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.04]">
          {prefix}{' '}
          <span className="font-serif-accent italic font-normal text-gradient-gold pr-1">{accent}</span>{' '}
          {suffix}
        </h2>
      </div>
      {aside && (
        <p className={`text-sm text-[var(--text-secondary)] leading-relaxed ${centered ? 'max-w-lg' : 'max-w-sm'}`}>
          {aside}
        </p>
      )}
    </motion.div>
  );
}
