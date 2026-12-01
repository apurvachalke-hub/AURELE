import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FinishPicker } from '../heroes/heroParts';
import { useCart } from '../../context/CartContext';
import {
  Accent,
  ArrowIcon,
  BackLink,
  InnerSection,
  InTheBox,
  MaskLine,
  Reveal,
  Rise,
  btnPrimary,
} from '../inner/innerParts';
import { FinishImage, View3DLink, useSpecsState } from './specParts';

/** Reads "US 6 – 13" from the Sizes spec; falls back to 6–13. */
function sizeRange(specs) {
  const m = specs.find((s) => /size/i.test(s.label))?.value.match(/(\d+)\D+(\d+)/);
  const [from, to] = m ? [Number(m[1]), Number(m[2])] : [6, 13];
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

function SpecColumn({ items, align, delay }) {
  return (
    <dl className={`space-y-8 ${align === 'right' ? 'lg:text-right' : ''}`}>
      {items.map((spec, i) => (
        <Reveal key={spec.label} delay={delay + i * 0.08}>
          <dt className="text-[10px] uppercase tracking-[0.26em] text-[var(--accent-gold)]">{spec.label}</dt>
          <dd className="mt-2 font-serif-accent text-2xl leading-snug">{spec.value}</dd>
        </Reveal>
      ))}
    </dl>
  );
}

/** Smart ring — "Jewellery card": arched frame centre stage, specs either side, size selector. */
export default function SpecsRing({ demo }) {
  const { finish, setFinish, specs, figures } = useSpecsState(demo);
  const { addToCart } = useCart();
  const sizes = sizeRange(specs);
  const [size, setSize] = useState(sizes[Math.floor(sizes.length / 2) - 1] ?? sizes[0]);
  const half = Math.ceil(specs.length / 2);

  const reserve = () =>
    addToCart({
      id: `${demo.id}-${size}`,
      name: demo.productName,
      finish: `${finish.name} · US ${size}`,
      price: finish.price,
      image: finish.image,
    });

  return (
    <InnerSection>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-24 w-[900px] h-[900px] rounded-full opacity-40"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent 70%)' }}
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex justify-center mb-10">
          <BackLink to={demo.slug}>{demo.productName}</BackLink>
        </div>

        <header className="text-center max-w-3xl mx-auto">
          <Rise>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[var(--accent-gold)]">The details · Certificate of make</p>
          </Rise>
          <h1 className="mt-5 font-display font-semibold tracking-[-0.03em] leading-[1] text-[clamp(2.5rem,6vw,5rem)]">
            <MaskLine delay={0.05}>
              {demo.specsTitle}, <Accent>in detail.</Accent>
            </MaskLine>
          </h1>
          <Rise delay={0.25} as="p" className="mt-5 text-[var(--text-secondary)] leading-relaxed">
            {demo.specsIntro}
          </Rise>
        </header>

        {/* Arched showcase with specs either side */}
        <div className="mt-16 grid lg:grid-cols-[1fr_minmax(0,26rem)_1fr] gap-12 lg:gap-14 items-center">
          <div className="order-2 lg:order-1">
            <SpecColumn items={specs.slice(0, half)} align="right" delay={0.3} />
          </div>

          <Rise delay={0.15} y={30} className="order-1 lg:order-2 flex flex-col items-center">
            <div className="relative w-full max-w-[26rem] aspect-[3/4] rounded-t-full rounded-b-[2rem] border border-[var(--border-subtle)] studio-backdrop overflow-hidden shadow-[0_40px_90px_-40px_var(--glow)]">
              <div aria-hidden="true" className="absolute inset-3 rounded-t-full rounded-b-[1.6rem] border border-[var(--accent-gold)]/30" />
              <FinishImage demo={demo} finish={finish} className="absolute inset-x-6 top-[14%] bottom-[16%]" pad="p-2" />
              <div className="absolute bottom-6 inset-x-0 text-center">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[var(--text-secondary)]">{finish.subtitle}</p>
                <p className="font-display text-lg font-semibold mt-1">{finish.name}</p>
              </div>
            </div>
            <div className="mt-6">
              <FinishPicker finishes={demo.finishes} value={finish} onChange={setFinish} delay={0.5} />
            </div>
          </Rise>

          <div className="order-3">
            <SpecColumn items={specs.slice(half)} align="left" delay={0.4} />
          </div>
        </div>

        {/* Size + reserve */}
        <Reveal className="mt-20 max-w-4xl mx-auto rounded-[2rem] gradient-border p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                Choose your <Accent>size.</Accent>
              </h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Unsure? Every order ships with a free sizing kit before your ring is milled.
              </p>
            </div>
            <p className="font-display text-3xl font-semibold">${finish.price.toLocaleString()}</p>
          </div>

          <div role="group" aria-label="Ring size (US)" className="mt-8 flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={s === size}
                onClick={() => setSize(s)}
                className={`w-12 h-12 rounded-full font-display text-sm transition-colors cursor-pointer ${
                  s === size
                    ? 'bg-[var(--accent-gold)] text-[var(--accent-ink)]'
                    : 'border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={reserve} className={btnPrimary}>
              Reserve US {size} · {finish.name}
              <ArrowIcon />
            </button>
            <View3DLink demo={demo} />
          </div>
        </Reveal>

        {/* Figures + box */}
        <div className="mt-20 grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          <Reveal>
            <h2 className="text-[11px] uppercase tracking-[0.26em] text-[var(--text-secondary)] mb-6">At a glance</h2>
            <dl className="grid grid-cols-2 gap-4">
              {figures.map((f) => (
                <div key={f.title} className="aspect-square rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/60 flex flex-col items-center justify-center text-center p-4">
                  <dd className="font-display text-2xl sm:text-3xl font-semibold text-gradient-gold">{f.metric}</dd>
                  <dt className="mt-1 text-[11px] text-[var(--text-secondary)] leading-snug max-w-[8rem]">{f.title}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-[11px] uppercase tracking-[0.26em] text-[var(--text-secondary)] mb-6">
              In the box · {demo.editions[0]?.name}
            </h2>
            <InTheBox demo={demo} columns="grid-cols-1" />
            <Link
              to={`${demo.slug}#editions`}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium border-b border-[var(--border-strong)] pt-2 pb-1 hover:border-[var(--accent-gold)] transition-colors"
            >
              Compare all editions <ArrowIcon />
            </Link>
          </Reveal>
        </div>
      </div>
    </InnerSection>
  );
}
