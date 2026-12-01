import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ScanLine } from 'lucide-react';
import { DEMOS } from '../data/demosData';
import Product3D from './three/Product3D';
import SectionHeading from './SectionHeading';

const AUTO_ADVANCE_MS = 6000;

export default function InteractiveShowcase({ demo = DEMOS.headphones }) {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const reduce = useReducedMotion();
  const spots = demo.hotspots;
  const spot = spots[active];

  useEffect(() => {
    if (!autoPlay || reduce || spots.length < 2) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % spots.length), AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [autoPlay, reduce, spots.length]);

  const select = (index) => {
    setAutoPlay(false);
    setActive((index + spots.length) % spots.length);
  };

  return (
    <section id="engineering" className="py-24 lg:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          index="01"
          eyebrow="Engineering in 3D"
          prefix={demo.showcaseTitlePrefix}
          accent={demo.showcaseTitleAccent}
          suffix={demo.showcaseTitleSuffix}
          aside="Select a component and the model turns to show it. Drag anytime to explore freely."
        />

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D inspector */}
          <div className="lg:col-span-7 relative rounded-[2rem] border border-[var(--border-subtle)] bg-gradient-to-b from-[var(--bg-card)] to-[var(--bg-secondary)] overflow-hidden h-[420px] sm:h-[540px]">
            <div className="absolute inset-0 bg-grid-pattern opacity-40 mask-fade-b" />
            <div className="absolute inset-x-[15%] bottom-[8%] h-[28%] stage-floor rounded-full" />
            <Product3D
              demo={demo}
              finish={demo.finishes[0]}
              focusIndex={active}
              className="absolute inset-0 w-full h-full"
            />

            {/* HUD */}
            <div className="absolute top-5 left-5 right-5 flex items-start justify-between pointer-events-none">
              <div className="glass rounded-2xl px-4 py-3">
                <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                  <ScanLine className="w-3.5 h-3.5" /> Inspecting
                </p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={spot.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="font-display text-sm font-semibold mt-1"
                  >
                    {spot.label}
                  </motion.p>
                </AnimatePresence>
              </div>
              <p className="font-display text-sm text-[var(--text-secondary)] glass rounded-full px-3 py-1.5">
                0{active + 1} <span className="opacity-50">/ 0{spots.length}</span>
              </p>
            </div>

            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
              <div className="flex">
                {spots.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => select(i)}
                    aria-label={`Inspect ${s.label}`}
                    className="h-6 px-2 flex items-center cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all ${
                        i === active ? 'w-8 bg-[var(--accent-gold)]' : 'w-3 bg-[var(--border-strong)]'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => select(active - 1)}
                  aria-label="Previous component"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:border-[var(--accent-gold)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => select(active + 1)}
                  aria-label="Next component"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:border-[var(--accent-gold)] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Component list */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {spots.map((item, index) => {
              const isActive = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => select(index)}
                  aria-pressed={isActive}
                  className={`group relative text-left p-6 rounded-3xl transition-all cursor-pointer flex-1 ${
                    isActive
                      ? 'gradient-border shadow-2xl shadow-black/10'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)]/50 hover:bg-[var(--bg-card)]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-display text-sm w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-gold)] text-[var(--accent-ink)]'
                          : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-lg font-semibold">{item.label}</h3>
                  </div>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden text-sm text-[var(--text-secondary)] leading-relaxed pl-14"
                      >
                        <span className="block pt-3">{item.detail}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                  {isActive && autoPlay && !reduce && (
                    <motion.span
                      key={`progress-${active}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                      className="absolute left-6 right-6 bottom-3 h-px origin-left bg-[var(--accent-gold)]/60"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
