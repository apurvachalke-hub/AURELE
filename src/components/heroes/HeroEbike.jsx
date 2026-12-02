import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import Product3D from '../three/Product3D';
import { FadeUp, FinishPicker, HeroActions, RevealLine } from './heroParts';
import { heroEase } from './heroMotion';

function useHeroState(demo) {
  const [finish, setFinish] = useState(demo.finishes[0]);
  const { addToCart } = useCart();
  const reserve = () =>
    addToCart({
      id: demo.id,
      name: demo.productName,
      finish: finish.name,
      price: finish.price,
      image: finish.image,
    });
  return { finish, setFinish, reserve };
}

function Headline({ demo, className = '' }) {
  return (
    <h1 className={`font-display font-semibold tracking-[-0.03em] leading-[0.95] ${className}`}>
      <RevealLine delay={0.1}>
        {demo.headlinePrefix}{' '}
        <span className="font-serif-accent italic font-normal tracking-normal text-gradient-gold pr-2">
          {demo.headlineAccent}
        </span>
      </RevealLine>
      <RevealLine delay={0.2}>{demo.headlineSuffix}</RevealLine>
    </h1>
  );
}

function Eyebrow({ children }) {
  return (
    <FadeUp className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[var(--accent-gold)]">
      <span className="w-8 h-px bg-[var(--accent-gold)]" />
      {children}
    </FadeUp>
  );
}

function StageIn({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60, filter: 'blur(12px)' }}
      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      transition={{ duration: 1.3, delay: 0.2, ease: heroEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Cinematic road hero                                                  */
/* ------------------------------------------------------------------ */
const STREAKS = [
  { top: '50%', width: 220, delay: 0 },
  { top: '58%', width: 140, delay: 0.5 },
  { top: '66%', width: 260, delay: 1.1 },
  { top: '72%', width: 120, delay: 0.8 },
  { top: '54%', width: 180, delay: 1.4 },
];

function HeroRoad({ demo }) {
  const { finish, setFinish, reserve } = useHeroState(demo);
  const shortName = demo.productName.replace('AURELE ', '');
  const stats = demo.bentoFeatures.slice(0, 3);

  return (
    <section className="relative min-h-[100svh] pt-24 lg:pt-28 pb-6 flex flex-col overflow-hidden">
      {/* Perspective road */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[52%] [perspective:700px] overflow-hidden">
        <div className="road-surface absolute left-1/2 -translate-x-1/2 bottom-[-10%] w-[140%] h-[160%] origin-bottom [transform:rotateX(72deg)]" />
      </div>
      {/* Speed streaks */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        {STREAKS.map((s) => (
          <span
            key={s.top}
            className="speed-streak absolute right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent"
            style={{ top: s.top, width: s.width, animationDelay: `${s.delay}s` }}
          />
        ))}
      </div>
      {/* Giant outline wordmark */}
      <p
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2 top-[38%] font-display font-bold uppercase tracking-[-0.04em] leading-none text-outline select-none whitespace-nowrap text-[clamp(6rem,20vw,22rem)]"
      >
        {shortName}
      </p>

      <div className="relative z-10 flex-1 flex flex-col max-w-7xl w-full mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{demo.badgeText}</Eyebrow>
            <Headline demo={demo} className="mt-5 text-[clamp(2.5rem,4.6vw,4.75rem)]" />
          </div>
          <FadeUp delay={0.4} as="p" className="lg:col-span-5 text-base text-[var(--text-secondary)] leading-relaxed lg:text-right">
            {demo.description}
          </FadeUp>
        </div>

        <StageIn className="relative flex-1 min-h-[340px] lg:min-h-[400px]">
          <div className="absolute inset-0">
            <Product3D demo={demo} finish={finish} className="w-full h-full" />
          </div>
        </StageIn>

        <FadeUp delay={0.8} className="glass rounded-3xl p-4 lg:pl-8 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
          <dl className="flex flex-wrap gap-x-8 gap-y-4">
            {stats.map((s) => (
              <div key={s.title}>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">{s.eyebrow}</dt>
                <dd className="font-display text-xl font-semibold mt-1 whitespace-nowrap">{s.metric}</dd>
              </div>
            ))}
          </dl>
          <div className="lg:ml-auto flex flex-col sm:flex-row sm:items-center gap-4">
            <FinishPicker finishes={demo.finishes} value={finish} onChange={setFinish} delay={0} />
            <HeroActions label={`Pre-order · $${finish.price.toLocaleString()}`} onPrimary={reserve} secondaryLabel="Explore" />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

export default function HeroEbike({ demo }) {
  return <HeroRoad demo={demo} />;
}
