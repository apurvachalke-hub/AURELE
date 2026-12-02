import { Link } from 'react-router-dom';
import { FinishPicker } from '../heroes/heroParts';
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
import { FinishImage, View3DLink, splitValue, useSpecsState } from './specParts';

/** Horizontal dimension line with end ticks and a centred label. */
function DimensionLine({ label, className = '' }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)] ${className}`}>
      <span className="w-px h-3 bg-[var(--accent-gold)]" />
      <span className="flex-1 h-px bg-[var(--accent-gold)]/60" />
      <span className="text-center sm:whitespace-nowrap">{label}</span>
      <span className="flex-1 h-px bg-[var(--accent-gold)]/60" />
      <span className="w-px h-3 bg-[var(--accent-gold)]" />
    </div>
  );
}

/** E-bike — "Road sheet": oversized uppercase title, wide product plate with dimension lines, spec tile grid. */
export default function SpecsEbike({ demo }) {
  const { finish, setFinish, reserve, specs, figures } = useSpecsState(demo);
  const weight = specs.find((s) => /weight/i.test(s.label));
  const range = specs.find((s) => /range/i.test(s.label));

  return (
    <InnerSection>
      <div className="max-w-7xl mx-auto px-6">
        <BackLink to={demo.slug} className="mb-10">
          {demo.productName}
        </BackLink>

        <header className="grid lg:grid-cols-12 gap-8 items-end">
          <h1 className="lg:col-span-8 font-display font-bold uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(3rem,9vw,8.5rem)]">
            <MaskLine delay={0.05}>{demo.specsTitle}</MaskLine>
            <MaskLine delay={0.15} className="normal-case">
              <Accent className="font-normal">spec sheet.</Accent>
            </MaskLine>
          </h1>
          <Rise delay={0.3} className="lg:col-span-4 space-y-5">
            <p className="text-[var(--text-secondary)] leading-relaxed">{demo.specsIntro}</p>
            <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.2em]">
              <span className="px-3 py-1.5 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] font-semibold">
                Model year 2026
              </span>
              <span className="text-[var(--text-secondary)]">{finish.badge}</span>
            </div>
          </Rise>
        </header>

        {/* Product plate */}
        <Rise
          delay={0.2}
          y={30}
          className="relative mt-12 rounded-[2rem] border border-[var(--border-subtle)] studio-backdrop overflow-hidden"
        >
          {/* road lane markings */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-[18%] h-px border-t-2 border-dashed border-[var(--accent-gold)]/40" />
          <p
            aria-hidden="true"
            className="absolute right-6 top-4 font-display font-bold uppercase text-[clamp(3rem,10vw,9rem)] leading-none tracking-[-0.05em] text-outline opacity-50 select-none"
          >
            {demo.specsTitle}
          </p>

          <div className="relative px-4 sm:px-10 pt-10">
            {range && <DimensionLine label={`Range · ${splitValue(range.value)[0]}`} className="max-w-3xl mx-auto" />}
          </div>
          <FinishImage demo={demo} finish={finish} className="relative h-[260px] sm:h-[400px] lg:h-[480px]" pad="px-4 sm:px-16 py-4" />
          <div className="relative px-4 sm:px-10 pb-8">
            {weight && <DimensionLine label={`Weight · ${splitValue(weight.value)[0]}`} className="max-w-xl mx-auto" />}
          </div>

          <div className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 backdrop-blur-md px-4 sm:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <FinishPicker finishes={demo.finishes} value={finish} onChange={setFinish} delay={0.4} />
            <div className="flex flex-wrap items-center gap-3">
              <View3DLink demo={demo} />
              <button type="button" onClick={reserve} className={btnPrimary}>
                Reserve · ${finish.price.toLocaleString()}
                <ArrowIcon />
              </button>
            </div>
          </div>
        </Rise>

        {/* Key figures strip */}
        <dl className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {figures.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06} className="p-6 rounded-[1.5rem] bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
              <dd className="font-display text-3xl sm:text-4xl font-bold tracking-tight">{f.metric}</dd>
              <dt className="mt-2 text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">{f.title}</dt>
            </Reveal>
          ))}
        </dl>

        {/* Spec tiles */}
        <div className="mt-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-8">
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.03em]">
              Build <Accent className="normal-case font-normal">sheet.</Accent>
            </h2>
            <Link
              to={`${demo.slug}#editions`}
              className="group inline-flex items-center gap-2 text-sm font-medium border-b border-[var(--border-strong)] pt-2 pb-1 hover:border-[var(--accent-gold)] transition-colors"
            >
              Compare editions <ArrowIcon />
            </Link>
          </Reveal>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-[2rem] overflow-hidden border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
            {specs.map((spec, i) => {
              const [lead, rest] = splitValue(spec.value);
              return (
                <Reveal
                  key={spec.label}
                  delay={(i % 4) * 0.05}
                  y={12}
                  className="group relative p-6 sm:p-7 bg-[var(--bg-primary)] min-h-[200px] flex flex-col hover:bg-[var(--bg-card)] transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-1 w-0 bg-[var(--accent-gold)] group-hover:w-full transition-all duration-500"
                  />
                  <span className="font-display text-sm font-bold text-[var(--accent-gold)]">{String(i + 1).padStart(2, '0')}</span>
                  <dt className="mt-auto text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">{spec.label}</dt>
                  <dd className="mt-2 font-display text-xl font-semibold leading-snug">{lead}</dd>
                  {rest && <dd className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">{rest}</dd>}
                </Reveal>
              );
            })}
          </dl>
        </div>

        {/* Box */}
        <Reveal className="mt-16 grid lg:grid-cols-12 gap-8 items-start p-6 sm:p-10 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)]/60">
          <h2 className="lg:col-span-4 font-display text-2xl font-bold uppercase tracking-tight">
            Delivered <Accent className="normal-case font-normal">ready to ride.</Accent>
          </h2>
          <div className="lg:col-span-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)] mb-4">
              In the box · {demo.editions[0]?.name}
            </p>
            <InTheBox demo={demo} />
          </div>
        </Reveal>
      </div>
    </InnerSection>
  );
}
