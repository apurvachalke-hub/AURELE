import { Link } from 'react-router-dom';
import { FinishPicker } from '../heroes/heroParts';
import {
  Accent,
  ArrowIcon,
  BackLink,
  InnerSection,
  MaskLine,
  Reveal,
  Rise,
  btnPrimary,
} from '../inner/innerParts';
import { FinishImage, View3DLink, splitValue, useSpecsState } from './specParts';

// Fixed (decorative) meter shapes so each channel strip looks different.
const METERS = [
  [40, 70, 95, 60, 30],
  [55, 85, 65, 90, 45],
  [30, 60, 80, 100, 70],
  [70, 50, 90, 40, 60],
  [45, 95, 55, 75, 35],
  [80, 60, 40, 70, 90],
  [35, 55, 85, 65, 50],
  [60, 90, 70, 45, 80],
];

function Meter({ levels }) {
  return (
    <span aria-hidden="true" className="flex items-end gap-1 h-10">
      {levels.map((h, i) => (
        <span
          key={i}
          className="w-1.5 rounded-full bg-gradient-to-t from-[var(--accent-gold)] to-[var(--accent-gold-hi)] opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-y-110 origin-bottom"
          style={{ height: `${h}%` }}
        />
      ))}
    </span>
  );
}

function Figure({ f, align }) {
  return (
    <div className={align === 'right' ? 'lg:text-left' : 'lg:text-right'}>
      <p className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-gradient-gold">{f.metric}</p>
      <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">{f.title}</p>
    </div>
  );
}

/** Home speaker — "Sound console": orbiting stage with big figures, specs as mixing-desk channel strips. */
export default function SpecsSpeaker({ demo }) {
  const { finish, setFinish, reserve, specs, figures } = useSpecsState(demo);
  const [left, right] = [figures.slice(0, 2), figures.slice(2, 4)];


  return (
    <InnerSection>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-center mb-10">
          <BackLink to={demo.slug}>{demo.productName}</BackLink>
        </div>

        <header className="text-center">
          <Rise>
            <p className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[var(--accent-gold)]">
              <span className="w-8 h-px bg-[var(--accent-gold)]" /> Signal path <span className="w-8 h-px bg-[var(--accent-gold)]" />
            </p>
          </Rise>
          <h1 className="mt-5 font-display font-semibold tracking-[-0.03em] leading-[1] text-[clamp(2.5rem,6vw,5.25rem)]">
            <MaskLine delay={0.05}>
              {demo.specsTitle}, <Accent>by the numbers.</Accent>
            </MaskLine>
          </h1>
          <Rise delay={0.25} as="p" className="mt-5 max-w-2xl mx-auto text-[var(--text-secondary)] leading-relaxed">
            {demo.specsIntro}
          </Rise>
        </header>

        {/* Orbit stage */}
        <div className="mt-14 grid lg:grid-cols-[1fr_auto_1fr] gap-10 items-center">
          <Rise delay={0.4} className="order-2 lg:order-1 grid grid-cols-2 lg:grid-cols-1 gap-8 text-center lg:text-right">
            {left.map((f) => (
              <Figure key={f.title} f={f} align="left" />
            ))}
          </Rise>

          <Rise delay={0.15} y={30} className="order-1 lg:order-2 relative mx-auto w-[min(80vw,26rem)] aspect-square">
            {[0, 1.5, 3].map((d) => (
              <span key={d} aria-hidden="true" className="sound-wave w-[88%] aspect-square" style={{ animationDelay: `${d}s` }} />
            ))}
            <div className="absolute inset-0 rounded-full border border-[var(--border-subtle)]" />
            <div className="absolute inset-[8%] rounded-full studio-backdrop border border-[var(--border-subtle)] overflow-hidden">
              <FinishImage demo={demo} finish={finish} className="absolute inset-[10%]" pad="p-1" />
            </div>
            {/* orbit dot */}
            <span aria-hidden="true" className="absolute inset-0 animate-[spin_14s_linear_infinite] motion-reduce:animate-none">
              <span className="absolute left-1/2 -top-1.5 w-3 h-3 -translate-x-1/2 rounded-full bg-[var(--accent-gold)] shadow-[0_0_20px_var(--glow)]" />
            </span>
          </Rise>

          <Rise delay={0.5} className="order-3 grid grid-cols-2 lg:grid-cols-1 gap-8 text-center lg:text-left">
            {right.map((f) => (
              <Figure key={f.title} f={f} align="right" />
            ))}
          </Rise>
        </div>

        <Rise delay={0.6} className="mt-10 flex flex-wrap justify-center items-center gap-3">
          <FinishPicker finishes={demo.finishes} value={finish} onChange={setFinish} delay={0.6} />
          <View3DLink demo={demo} />
        </Rise>

        {/* Channel strips */}
        <div className="mt-24">
          <Reveal className="flex items-end justify-between gap-6 mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              The <Accent>channels.</Accent>
            </h2>
            <p className="hidden sm:block text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
              {specs.length} channels · full specification
            </p>
          </Reveal>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {specs.map((spec, i) => {
              const [lead, rest] = splitValue(spec.value);
              return (
                <Reveal
                  key={spec.label}
                  delay={(i % 4) * 0.06}
                  className="group relative p-6 rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-card)]/70 hover:border-[var(--accent-gold)]/50 transition-colors flex flex-col gap-6 min-h-[220px]"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-display text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                      Ch {String(i + 1).padStart(2, '0')}
                    </span>
                    <Meter levels={METERS[i % METERS.length]} />
                  </div>
                  <div className="mt-auto">
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">{spec.label}</dt>
                    <dd className="mt-2 font-display text-lg font-semibold leading-snug">{lead}</dd>
                    {rest && <dd className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">{rest}</dd>}
                  </div>
                </Reveal>
              );
            })}
          </dl>
        </div>

        {/* Now-playing style reserve bar */}
        <Reveal className="mt-16 rounded-[2rem] bg-zinc-950 text-white border border-white/10 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 w-80 h-80 rounded-full opacity-40"
            style={{ background: 'radial-gradient(closest-side, var(--accent-on-dark), transparent)' }}
          />
          <div className="relative lg:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[var(--accent-on-dark)]">Now configuring</p>
            <p className="font-display text-3xl font-semibold mt-2">
              {demo.specsTitle} · {finish.name}
            </p>
            <p className="text-sm text-white/70 mt-2">{finish.subtitle}</p>
          </div>
          <div className="relative lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.26em] text-white/60 mb-3">In the box</p>
            <ul className="space-y-1.5 text-sm text-white/80">
              {(demo.editions[0]?.features ?? []).map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>
          <div className="relative lg:col-span-3 flex flex-col gap-3 lg:items-end">
            <p className="font-display text-4xl font-semibold">${finish.price.toLocaleString()}</p>
            <button
              type="button"
              onClick={reserve}
              className={`${btnPrimary} !bg-[var(--accent-on-dark)] !text-zinc-950 w-full lg:w-auto`}
            >
              Reserve <ArrowIcon />
            </button>
            <Link
              to={`${demo.slug}#editions`}
              className="py-2 text-xs uppercase tracking-[0.16em] text-white/70 hover:text-white transition-colors"
            >
              Compare editions →
            </Link>
          </div>
        </Reveal>

      </div>
    </InnerSection>
  );
}
