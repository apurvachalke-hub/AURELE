import { motion } from 'framer-motion';
import { ArrowUpRight, Check, ShieldCheck, Truck, Undo2 } from 'lucide-react';
import { DEMOS, isCutoutImage } from '../data/demosData';
import { useCart } from '../context/CartContext';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';

const PERKS = [
  { icon: Undo2, label: '30-day home trial' },
  { icon: Truck, label: 'Insured express delivery' },
  { icon: ShieldCheck, label: 'Concierge warranty' },
];

export default function PricingSection({ demo = DEMOS.headphones }) {
  const { addToCart } = useCart();
  const defaultFinish = demo.finishes[0];

  return (
    <section id="editions" className="py-24 lg:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          index="03"
          eyebrow="Editions"
          prefix="Choose your"
          accent={demo.productName.replace('AURELE ', '')}
          suffix={demo.sectionCopy?.editionsSuffix ?? 'configuration.'}
          align="center"
        />

        <div className="grid lg:grid-cols-3 gap-6 items-stretch lg:pt-4">
          {demo.editions.map((edition, idx) => {
            const thumb = demo.finishes[idx % demo.finishes.length].image;
            return (
              <motion.div
                key={edition.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={edition.highlighted ? 'lg:-mt-4 lg:mb-4' : ''}
              >
                <TiltCard
                  max={5}
                  className={`h-full rounded-[2rem] p-8 flex flex-col justify-between ${
                    edition.highlighted
                      ? 'gradient-border shadow-[0_30px_80px_-30px_var(--glow)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)]/70'
                  }`}
                >
                  {edition.badge && (
                    <span className="absolute -top-3.5 left-8 px-3.5 py-1 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-[10px] font-bold uppercase tracking-[0.18em]">
                      {edition.badge}
                    </span>
                  )}

                  <div>
                    <div className="flex items-center gap-4">
                      <img
                        width={1000}
                        height={1000}
                        src={thumb}
                        alt=""
                        loading="lazy"
                        className={`w-14 h-14 rounded-2xl border border-[var(--border-subtle)] ${
                          isCutoutImage(thumb) ? 'object-contain p-1 studio-backdrop' : 'object-cover'
                        }`}
                      />
                      <div>
                        <h3 className="font-display text-xl font-semibold leading-tight">{edition.name}</h3>
                        <p className="text-xs text-[var(--text-secondary)] mt-1">{edition.tagline}</p>
                      </div>
                    </div>

                    <div className="my-7 pb-7 border-b border-[var(--border-subtle)] flex items-baseline gap-2">
                      <span className="font-display text-5xl font-semibold tracking-tight">
                        ${edition.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-[var(--text-secondary)]">USD</span>
                    </div>

                    <ul className="space-y-3.5 mb-8">
                      {edition.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                          <span className="w-5 h-5 rounded-full bg-[var(--accent-gold-soft)] flex items-center justify-center shrink-0 mt-px">
                            <Check className="w-3 h-3 text-[var(--accent-gold)]" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        id: edition.id,
                        name: edition.name,
                        finish: defaultFinish.name,
                        price: edition.price,
                        image: defaultFinish.image,
                      })
                    }
                    className={`group w-full py-4 rounded-full text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      edition.highlighted
                        ? 'bg-[var(--accent-gold)] text-[var(--accent-ink)] hover:shadow-[0_0_40px_var(--glow)]'
                        : 'border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]'
                    }`}
                  >
                    Reserve Edition
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {PERKS.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs text-[var(--text-secondary)]"
            >
              <Icon className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
