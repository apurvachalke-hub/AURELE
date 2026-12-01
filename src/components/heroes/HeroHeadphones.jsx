import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Move3d, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Product3D from '../three/Product3D';

const ease = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.1 * i, ease } }),
};

/** Spec callout with a hairline that "points" toward the product. */
function Callout({ feature, side, index }) {
  const alignRight = side === 'left';
  return (
    <motion.div
      initial={{ opacity: 0, x: alignRight ? -24 : 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 + index * 0.12, ease }}
      className={`flex items-center gap-4 ${alignRight ? 'lg:flex-row-reverse lg:text-right' : ''}`}
    >
      <span
        aria-hidden="true"
        className={`hidden lg:block h-px w-14 xl:w-20 shrink-0 ${
          alignRight
            ? 'bg-gradient-to-r from-[var(--accent-gold)] to-transparent'
            : 'bg-gradient-to-l from-[var(--accent-gold)] to-transparent'
        }`}
      />
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
          {feature.eyebrow}
        </p>
        <p className="font-display text-3xl xl:text-4xl font-semibold text-gradient-gold leading-tight mt-1">
          {feature.metric}
        </p>
        <p className="text-sm text-[var(--text-primary)]/80 mt-0.5">{feature.title}</p>
      </div>
    </motion.div>
  );
}

export default function HeroHeadphones({ demo }) {
  const [finish, setFinish] = useState(demo.finishes[0]);
  const { addToCart } = useCart();
  const [f1, f2, f3, f4] = demo.bentoFeatures;
  const left = [f1, f3].filter(Boolean);
  const right = [f2, f4].filter(Boolean);

  return (
    <section className="relative min-h-[100svh] pt-24 lg:pt-[104px] pb-6 overflow-hidden flex flex-col">
      {/* Backdrop: spotlight + centred grid fade */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-50"
        style={{
          maskImage: 'radial-gradient(ellipse 60% 55% at 50% 55%, #000 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 55% at 50% 55%, #000 30%, transparent 75%)',
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[620px] rounded-full blur-[150px] opacity-25"
        style={{ background: 'var(--accent-gold)' }}
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 flex-1 flex flex-col">
        {/* Headline */}
        <motion.div initial="hidden" animate="show" className="text-center flex flex-col items-center">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
            <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              {demo.badgeText}
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            custom={1}
            className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-semibold tracking-tight leading-[0.98]"
          >
            {demo.headlinePrefix}{' '}
            <span className="font-serif-accent italic font-normal text-gradient-gold pr-2">
              {demo.headlineAccent}
            </span>
            <br className="sm:hidden" />
            {demo.headlineSuffix}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl lg:max-w-3xl leading-relaxed"
          >
            {demo.description}
          </motion.p>
        </motion.div>

        {/* Stage with callouts */}
        <div className="relative flex-1 grid lg:grid-cols-12 items-center gap-6 mt-2">
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-16">
            {left.map((f, i) => (
              <Callout key={f.title} feature={f} side="left" index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease }}
            className="lg:col-span-6 relative h-[360px] sm:h-[420px] xl:h-[440px]"
          >
            {/* Sound-wave rings */}
            <div aria-hidden="true" className="absolute inset-0">
              {[0, 2, 4].map((delay) => (
                <span
                  key={delay}
                  className="sound-wave w-[80%] aspect-square"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[58%] aspect-square rounded-full border border-[var(--border-subtle)]" />
            </div>
            <div className="absolute inset-x-[18%] bottom-[2%] h-[22%] stage-floor rounded-full" />
            <Product3D demo={demo} finish={finish} className="absolute inset-0 w-full h-full" />
          </motion.div>

          <div className="hidden lg:flex lg:col-span-3 flex-col gap-16">
            {right.map((f, i) => (
              <Callout key={f.title} feature={f} side="right" index={i + 2} />
            ))}
          </div>

          {/* Mobile / tablet specs */}
          <div className="lg:hidden grid grid-cols-2 gap-x-6 gap-y-5">
            {demo.bentoFeatures.slice(0, 4).map((f, i) => (
              <Callout key={f.title} feature={f} side="right" index={i} />
            ))}
          </div>
        </div>

        {/* Configuration dock */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease }}
          className="relative z-10 mt-6 lg:-mt-10 mx-auto w-full max-w-4xl glass rounded-3xl md:rounded-full p-3 md:pl-6 shadow-2xl shadow-black/20 flex flex-col md:flex-row md:items-center gap-4 md:gap-6"
        >
          <div className="flex items-center gap-4 px-2 md:px-0">
            <div className="flex items-center gap-2">
              {demo.finishes.map((item) => {
                const active = item.id === finish.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFinish(item)}
                    aria-label={`Select ${item.name}`}
                    aria-pressed={active}
                    title={item.name}
                    className={`w-8 h-8 rounded-full p-0.5 transition-all cursor-pointer ${
                      active
                        ? 'ring-2 ring-[var(--accent-gold)] ring-offset-2 ring-offset-[var(--bg-card)]'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <span
                      className="block w-full h-full rounded-full border border-white/25"
                      style={{ background: `radial-gradient(circle at 30% 30%, #ffffff55, transparent 45%), ${item.swatch}` }}
                    />
                  </button>
                );
              })}
            </div>
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold truncate">{finish.name}</p>
              <p className="text-[11px] text-[var(--text-secondary)] truncate">{finish.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 md:ml-auto">
            <div className="px-2 md:px-0 md:text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">{finish.badge}</p>
              <p className="font-display text-xl font-semibold leading-none mt-1">
                ${finish.price.toLocaleString()}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                addToCart({
                  id: demo.id,
                  name: demo.productName,
                  finish: finish.name,
                  price: finish.price,
                  image: finish.image,
                })
              }
              className="group ml-auto md:ml-2 px-6 py-3.5 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] font-semibold text-xs uppercase tracking-[0.16em] flex items-center gap-2 hover:shadow-[0_0_40px_var(--glow)] transition-shadow cursor-pointer whitespace-nowrap"
            >
              Pre-Order
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>

        <p className="mt-3 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
          <Move3d className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
          Drag to rotate · <a href="#engineering" className="inline-block py-2 hover:text-[var(--text-primary)] underline-offset-4 hover:underline">Explore in 3D</a>
        </p>
      </div>
    </section>
  );
}
