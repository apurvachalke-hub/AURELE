import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Product3D from '../three/Product3D';
import { FadeUp, FinishPicker, HeroActions, RevealLine } from './heroParts';
import { heroEase as ease } from './heroMotion';

export default function HeroRing({ demo }) {
  const [finish, setFinish] = useState(demo.finishes[0]);
  const { addToCart } = useCart();
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);

  // Subtle scroll choreography: product drifts up, copy fades.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const productY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, reduce ? 1 : 0]);

  const specs = demo.bentoFeatures.slice(0, 3);

  const reserve = () =>
    addToCart({
      id: demo.id,
      name: demo.productName,
      finish: finish.name,
      price: finish.price,
      image: finish.image,
    });

  return (
    <section ref={sectionRef} className="relative min-h-[100svh] flex flex-col overflow-hidden">
      {/* Atmosphere: one warm key light, nothing else */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-20%] lg:right-[-6%] top-[8%] w-[900px] h-[900px] rounded-full opacity-40"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent 70%)' }}
      />

      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-28 lg:pt-24 grid lg:grid-cols-12 gap-6 items-center">
        {/* Copy */}
        <motion.div style={{ opacity: copyOpacity }} className="lg:col-span-5 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[var(--accent-gold)]"
          >
            <span className="w-8 h-px bg-[var(--accent-gold)]" />
            {demo.productName.replace('AURELE ', '')} · New
          </motion.p>

          <h1 className="mt-6 font-display font-semibold tracking-[-0.03em] leading-[0.95] text-[clamp(3rem,6.4vw,6.25rem)]">
            <RevealLine delay={0.1}>{demo.headlinePrefix}</RevealLine>
            <RevealLine delay={0.2} className="font-serif-accent italic font-normal tracking-normal text-gradient-gold pr-3">
              {demo.headlineAccent}
            </RevealLine>
            <RevealLine delay={0.3}>{demo.headlineSuffix}</RevealLine>
          </h1>

          <FadeUp delay={0.55} as="p" className="mt-7 max-w-md text-lg leading-relaxed text-[var(--text-secondary)]">
            {demo.description}
          </FadeUp>

          <FadeUp delay={0.7} className="mt-10">
            <HeroActions label={`Pre-order · $${finish.price}`} onPrimary={reserve} />
          </FadeUp>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-5 text-xs text-[var(--text-secondary)]"
          >
            Free sizing kit ships first · No subscription · 30-day trial
          </motion.p>
        </motion.div>

        {/* Product */}
        <motion.div style={{ y: productY }} className="lg:col-span-7 relative flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(16px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.4, delay: 0.2, ease }}
            className="relative w-full h-[380px] sm:h-[480px] lg:h-[600px]"
          >
            {/* Backlit disc — studio-photography halo behind the product */}
            <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              <div className="w-[78%] max-w-[520px] aspect-square rounded-full bg-gradient-to-b from-[var(--bg-card)] to-transparent border border-[var(--border-subtle)]" />
              <div className="absolute w-[56%] max-w-[380px] aspect-square rounded-full border border-[var(--border-subtle)] opacity-60" />
            </div>
            <div className="absolute inset-0">
              <Product3D demo={demo} finish={finish} className="w-full h-full" />
            </div>
          </motion.div>

          {/* Finish picker — directly beneath the object it changes */}
          <div className="relative z-10 -mt-6">
            <FinishPicker finishes={demo.finishes} value={finish} onChange={setFinish} />
          </div>
          <p className="mt-3 text-[11px] text-[var(--text-secondary)]">Drag the ring to rotate</p>
        </motion.div>
      </div>

      {/* Proof strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="relative z-10 mt-10 border-t border-[var(--border-subtle)]"
      >
        <dl className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4">
          <div className="py-6 pr-6">
            <dt className="flex items-center gap-1 text-[var(--accent-gold)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </dt>
            <dd className="mt-2 text-sm text-[var(--text-secondary)]">
              <span className="font-display font-semibold text-[var(--text-primary)]">4.9</span> from verified owners
            </dd>
          </div>
          {specs.map((s) => (
            <div key={s.title} className="py-6 md:pl-8 md:border-l border-[var(--border-subtle)]">
              <dt className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">{s.eyebrow}</dt>
              <dd className="mt-2 font-display text-lg font-semibold">
                {s.metric} <span className="text-sm font-normal text-[var(--text-secondary)]">· {s.title}</span>
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
