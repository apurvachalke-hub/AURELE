import { motion } from 'framer-motion';
import { DEMOS } from '../data/demosData';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';

export default function FeaturesBento({ demo = DEMOS.headphones }) {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[var(--bg-secondary)]/50 border-y border-[var(--border-subtle)]" />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 w-[520px] h-[520px] rounded-full blur-[150px] opacity-20"
        style={{ background: 'var(--accent-gold)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          index="02"
          eyebrow="Performance"
          prefix={demo.sectionCopy?.features?.prefix ?? 'Built for'}
          accent={demo.sectionCopy?.features?.accent ?? 'flagship'}
          suffix={demo.sectionCopy?.features?.suffix ?? 'precision.'}
          align="center"
        />

        <div className="grid md:grid-cols-3 gap-5" style={{ perspective: 1200 }}>
          {demo.bentoFeatures.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={feat.span}
            >
              <TiltCard className="h-full min-h-[260px] p-6 sm:p-8 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 backdrop-blur-sm flex flex-col justify-between overflow-hidden hover:border-[var(--accent-gold)]/50 transition-colors">
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -bottom-6 font-display text-[7rem] font-bold leading-none text-outline opacity-60 select-none pointer-events-none"
                >
                  0{idx + 1}
                </span>

                <div className="relative flex flex-wrap items-start justify-between gap-3">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)] px-3 py-1 rounded-full border border-[var(--border-subtle)] sm:whitespace-nowrap">
                    {feat.eyebrow}
                  </span>
                  <span className="font-display text-4xl sm:text-5xl font-semibold text-gradient-gold whitespace-nowrap">
                    {feat.metric}
                  </span>
                </div>

                <div className="relative mt-12 space-y-2 pr-16 sm:pr-24" style={{ transform: 'translateZ(30px)' }}>
                  <h3 className="font-display text-2xl font-semibold">{feat.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md">
                    {feat.description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
