import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Move3d } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Product3D from '../three/Product3D';
import { FadeUp, FinishPicker, HeroActions, RevealLine } from './heroParts';
import { isGoldTone } from '../../data/colorUtils';
import { heroEase } from './heroMotion';

/*
 * Split colour block: a bold gold panel on the left, copy on the right,
 * and the 3D watch straddling the split so it bridges both halves.
 * The panel is a brand surface, so it keeps its colours in both themes.
 */
// Dark espresso panel used while a gold finish is selected, so the gold case stands out.
const DARK_PANEL_BG =
  'radial-gradient(circle at 72% 38%, rgba(226,184,87,0.22), transparent 48%), linear-gradient(150deg, #2b2621 0%, #171411 55%, #0b0a09 100%)';

const PANEL_BG =
  'radial-gradient(circle at 72% 38%, rgba(255,255,255,0.38), transparent 46%), linear-gradient(150deg, #ecc977 0%, #c99a3e 55%, #8f6a22 100%)';

export default function HeroWatch({ demo }) {
  const [finish, setFinish] = useState(demo.finishes[0]);
  const dark = isGoldTone(finish.swatch);
  const muted = dark ? 'text-white/60' : 'text-black/60';
  const { addToCart } = useCart();
  const shortName = demo.productName.replace('AURELE ', '');
  const specs = demo.bentoFeatures.slice(0, 3);
  const [suffixFirst, ...suffixRest] = demo.headlineSuffix.split(' ');

  const reserve = () =>
    addToCart({
      id: demo.id,
      name: demo.productName,
      finish: finish.name,
      price: finish.price,
      image: finish.image,
    });

  return (
    <section className="relative min-h-[100svh] pt-24 pb-6 px-4 sm:px-6 flex">
      <div className="relative flex-1 w-full max-w-[1520px] mx-auto grid lg:grid-cols-2 gap-8 lg:gap-0">
        {/* Colour panel */}
        <motion.div
          initial={{ clipPath: 'inset(0 100% 0 0 round 2.5rem)' }}
          // clip-path is removed after the reveal: it creates a stacking context that
          // would trap the finish picker underneath the 3D watch layer.
          animate={{ clipPath: 'inset(0 0% 0 0 round 2.5rem)', transitionEnd: { clipPath: 'none' } }}
          transition={{ duration: 1.1, ease: heroEase }}
          className={`relative rounded-[2.5rem] overflow-hidden min-h-[480px] sm:min-h-[560px] lg:min-h-0 transition-colors duration-700 ${dark ? 'text-white' : 'text-zinc-950'}`}
          style={{ background: PANEL_BG }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-700"
            style={{ background: DARK_PANEL_BG, opacity: dark ? 1 : 0 }}
          />

          {/* Oversized wordmark — the watch floats in front of it */}
          <p
            aria-hidden="true"
            className={`absolute inset-x-0 top-1/2 -translate-y-1/2 text-center lg:text-left lg:left-8 font-display font-bold uppercase leading-none tracking-[-0.04em] ${dark ? 'text-white/[0.06]' : 'text-black/[0.07]'} select-none whitespace-nowrap text-[clamp(5rem,13vw,13rem)]`}
          >
            {shortName}
          </p>

          {/* Product name + live price (left column stays clear of the watch) */}
          <div className="absolute top-6 left-6 right-6 sm:top-8 sm:left-8 flex items-start justify-between lg:block">
            <div>
              <p className={`text-[10px] uppercase tracking-[0.24em] transition-colors duration-700 ${muted}`}>{demo.navLabel}</p>
              <p className="font-display text-lg font-semibold mt-1">{shortName}</p>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={finish.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="text-right lg:text-left lg:mt-8"
              >
                <p className={`text-[10px] uppercase tracking-[0.24em] ${muted}`}>{finish.badge} edition</p>
                <p className="font-display text-3xl lg:text-5xl font-semibold mt-1 tracking-tight">${finish.price}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Finish selection */}
          <div className="absolute z-20 bottom-6 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-8 lg:bottom-8 flex flex-col items-center lg:items-start gap-3">
            <p className={`hidden lg:block text-xs max-w-[240px] leading-snug transition-colors duration-700 ${muted}`}>{finish.subtitle}</p>
            <FinishPicker finishes={demo.finishes} value={finish} onChange={setFinish} delay={0.9} tone={dark ? 'onDark' : 'onColor'} />
            <p className={`hidden lg:flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] transition-colors duration-700 ${dark ? 'text-white/50' : 'text-black/50'}`}>
              <Move3d className="w-3.5 h-3.5" /> Drag the watch to rotate
            </p>
          </div>
        </motion.div>

        {/* Copy */}
        <div className="flex items-center lg:pl-[34%] lg:pr-4 xl:pr-8 pb-6 lg:pb-0">
          <div className="w-full">
            <FadeUp delay={0.3} className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[var(--accent-gold)]">
              <span className="w-8 h-px bg-[var(--accent-gold)]" />
              {demo.badgeText}
            </FadeUp>

            <h1 className="mt-6 font-display font-semibold tracking-[-0.03em] leading-[0.95] text-[clamp(2.75rem,4.2vw,4.5rem)]">
              <RevealLine delay={0.4}>{demo.headlinePrefix}</RevealLine>
              <RevealLine delay={0.5}>
                <span className="font-serif-accent italic font-normal tracking-normal text-gradient-gold pr-3">
                  {demo.headlineAccent}
                </span>
                {suffixFirst}
              </RevealLine>
              <RevealLine delay={0.6}>{suffixRest.join(' ')}</RevealLine>
            </h1>

            <FadeUp delay={0.75} as="p" className="mt-6 text-base lg:text-lg leading-relaxed text-[var(--text-secondary)]">
              {demo.description}
            </FadeUp>

            <FadeUp delay={0.9} className="mt-9">
              <HeroActions label={`Pre-order · $${finish.price}`} onPrimary={reserve} />
            </FadeUp>

            <FadeUp delay={1.05} className="mt-10 pt-6 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-4">
              {specs.map((s) => (
                <div key={s.title}>
                  <p className="font-display text-xl xl:text-2xl font-semibold">{s.metric}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)] leading-snug">
                    {s.eyebrow}
                  </p>
                </div>
              ))}
            </FadeUp>
          </div>
        </div>

        {/* Product — straddles the split on desktop, sits inside the panel on mobile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, filter: 'blur(14px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.3, delay: 0.5, ease: heroEase }}
          className="absolute top-20 left-0 right-0 h-[380px] sm:h-[440px] lg:top-0 lg:h-full lg:left-[29%] lg:right-auto lg:w-[42%] z-10"
        >
          <Product3D demo={demo} finish={finish} className="w-full h-full" />
        </motion.div>
      </div>
    </section>
  );
}
