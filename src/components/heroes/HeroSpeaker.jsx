import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Product3D from '../three/Product3D';
import { FadeUp, FinishPicker, HeroActions, RevealLine } from './heroParts';
import { heroEase } from './heroMotion';

const BAR_COUNT = 22;
// Deterministic "random" timings so bars don't move in lockstep.
const BARS = Array.from({ length: BAR_COUNT }, (_, i) => ({
  duration: 0.55 + ((i * 37) % 11) / 16,
  delay: -((i * 53) % 10) / 10,
  // Taller towards the speaker, quieter at the edges.
  envelope: 0.22 + 0.78 * (i / (BAR_COUNT - 1)) ** 1.6,
}));

/** Mirrored equalizer that "radiates" out of the speaker. */
function Equalizer({ side }) {
  return (
    <div
      aria-hidden="true"
      className={`hidden md:flex items-center gap-[5px] h-[220px] ${side === 'right' ? 'flex-row-reverse' : ''}`}
    >
      {BARS.map((bar, i) => (
        <span key={i} className="flex items-center" style={{ height: `${bar.envelope * 100}%` }}>
          <span
            className="eq-bar block w-[5px] h-full rounded-full bg-gradient-to-b from-[var(--accent-gold-hi)] via-[var(--accent-gold)] to-[var(--accent-gold-hi)]"
            style={{ animationDuration: `${bar.duration}s`, animationDelay: `${bar.delay}s`, opacity: 0.35 + bar.envelope * 0.65 }}
          />
        </span>
      ))}
    </div>
  );
}

function Readout({ feature, align = 'left' }) {
  if (!feature) return null;
  return (
    <div className={align === 'right' ? 'text-right' : ''}>
      <p className="font-display text-3xl xl:text-4xl font-semibold text-gradient-gold leading-none">{feature.metric}</p>
      <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">{feature.eyebrow}</p>
    </div>
  );
}

function NowPlaying({ playing, onToggle }) {
  return (
    <div className="flex items-center gap-3 glass rounded-full pl-1.5 pr-5 py-1.5 max-w-sm">
      <button
        type="button"
        onClick={onToggle}
        aria-label={playing ? 'Pause preview' : 'Play preview'}
        className="w-10 h-10 shrink-0 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] grid place-items-center cursor-pointer hover:scale-105 transition-transform"
      >
        {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm font-medium truncate">Nocturne Sessions</p>
          <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)] shrink-0">
            {playing ? 'Now playing' : 'Paused'}
          </p>
        </div>
        <div className="mt-1.5 h-[3px] rounded-full bg-[var(--border-subtle)] overflow-hidden">
          <span className="track-progress block h-full bg-[var(--accent-gold)]" />
        </div>
      </div>
    </div>
  );
}

export default function HeroSpeaker({ demo }) {
  const [finish, setFinish] = useState(demo.finishes[0]);
  const [playing, setPlaying] = useState(true);
  const { addToCart } = useCart();
  const [amp, bass] = demo.bentoFeatures;

  const reserve = () =>
    addToCart({
      id: demo.id,
      name: demo.productName,
      finish: finish.name,
      price: finish.price,
      image: finish.image,
    });

  return (
    <section className={`relative min-h-[100svh] pt-24 lg:pt-28 pb-6 flex flex-col overflow-hidden ${playing ? '' : 'is-paused'}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[700px] rounded-full opacity-35"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent 70%)' }}
      />

      <div className="relative z-10 flex-1 flex flex-col max-w-7xl w-full mx-auto px-6">
        {/* Header */}
        <div className="text-center flex flex-col items-center">
          <FadeUp className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[var(--accent-gold)]">
            <span className="hidden sm:block w-8 h-px bg-[var(--accent-gold)]" />
            {demo.badgeText}
            <span className="hidden sm:block w-8 h-px bg-[var(--accent-gold)]" />
          </FadeUp>
          <h1 className="mt-5 font-display font-semibold tracking-[-0.03em] leading-[0.98] text-[clamp(2.5rem,4.8vw,4.75rem)]">
            <RevealLine delay={0.1}>
              {demo.headlinePrefix}{' '}
              <span className="font-serif-accent italic font-normal tracking-normal text-gradient-gold pr-2">
                {demo.headlineAccent}
              </span>
            </RevealLine>
            <RevealLine delay={0.2}>{demo.headlineSuffix}</RevealLine>
          </h1>
          <FadeUp delay={0.4} as="p" className="mt-4 max-w-2xl text-base text-[var(--text-secondary)] leading-relaxed">
            {demo.description}
          </FadeUp>
        </div>

        {/* Stage */}
        <div className="relative flex-1 flex items-center justify-center gap-4 lg:gap-8 min-h-[360px] lg:min-h-[380px]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: heroEase }}
            className="hidden md:flex flex-col items-end gap-6"
          >
            <Readout feature={amp} align="right" />
            <Equalizer side="left" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(14px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.3, delay: 0.2, ease: heroEase }}
            className="relative w-[min(88vw,440px)] h-[340px] lg:h-[400px] shrink-0"
          >
            <div aria-hidden="true" className="absolute inset-0">
              {[0, 2, 4].map((delay) => (
                <span key={delay} className="sound-wave w-[72%] aspect-square" style={{ animationDelay: `${delay}s` }} />
              ))}
            </div>
            <div className="absolute inset-0">
              <Product3D demo={demo} finish={finish} className="w-full h-full" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: heroEase }}
            className="hidden md:flex flex-col items-start gap-6"
          >
            <Readout feature={bass} />
            <Equalizer side="right" />
          </motion.div>
        </div>

        {/* Control bar */}
        <FadeUp
          delay={0.8}
          className="mt-4 pt-5 border-t border-[var(--border-subtle)] grid gap-5 lg:grid-cols-3 items-center"
        >
          <NowPlaying playing={playing} onToggle={() => setPlaying((p) => !p)} />
          <div className="flex justify-start lg:justify-center">
            <FinishPicker finishes={demo.finishes} value={finish} onChange={setFinish} delay={0} />
          </div>
          <div className="flex lg:justify-end">
            <HeroActions
              label={`Pre-order · $${finish.price}`}
              onPrimary={reserve}
              secondaryLabel="Explore"
            />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
