import { Link } from 'react-router-dom';
import { FinishPicker } from '../heroes/heroParts';
import {
  Accent,
  ArrowIcon,
  BackLink,
  Eyebrow,
  InnerSection,
  InTheBox,
  MaskLine,
  Reveal,
  Rise,
  btnGhost,
  btnPrimary,
} from '../inner/innerParts';
import { FinishImage, View3DLink, useSpecsState } from './specParts';

// Callout anchor points (percent of the stage) for the three engineering hotspots.
const CALLOUTS = [
  { side: 'left', top: '22%' },
  { side: 'left', top: '68%' },
  { side: 'right', top: '45%' },
];

/** Headphones — "Blueprint": product on a drafting grid with callout lines, then a data-sheet table. */
export default function SpecsHeadphones({ demo }) {
  const { finish, setFinish, reserve, specs, figures } = useSpecsState(demo);

  return (
    <InnerSection>
      <div className="max-w-7xl mx-auto px-6">
        <BackLink to={demo.slug} className="mb-10">
          {demo.productName}
        </BackLink>

        {/* Header */}
        <header className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-8">
            <Rise>
              <Eyebrow>Technical reference · Rev. 2026</Eyebrow>
            </Rise>
            <h1 className="mt-5 font-display font-semibold tracking-[-0.03em] leading-[0.98] text-[clamp(2.5rem,6vw,5.5rem)]">
              <MaskLine delay={0.05}>{demo.specsTitle}</MaskLine>
              <MaskLine delay={0.15}>
                <Accent>specifications.</Accent>
              </MaskLine>
            </h1>
          </div>
          <Rise delay={0.3} className="lg:col-span-4 text-[var(--text-secondary)] leading-relaxed">
            {demo.specsIntro}
          </Rise>
        </header>

        {/* Blueprint stage */}
        <Rise
          delay={0.2}
          y={30}
          className="relative rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)]/60 overflow-hidden"
        >
          <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-60" />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: 'radial-gradient(circle at 50% 50%, var(--glow), transparent 55%)' }}
          />
          {/* Corner registration marks */}
          {['top-4 left-4 border-l border-t', 'top-4 right-4 border-r border-t', 'bottom-4 left-4 border-l border-b', 'bottom-4 right-4 border-r border-b'].map(
            (c) => (
              <span key={c} aria-hidden="true" className={`absolute w-5 h-5 border-[var(--accent-gold)] ${c}`} />
            )
          )}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)] whitespace-nowrap">
            Fig. 01 — {finish.name}
          </div>

          <div className="relative h-[340px] sm:h-[460px] lg:h-[540px]">
            <FinishImage demo={demo} finish={finish} className="absolute inset-x-[12%] lg:inset-x-[30%] inset-y-[10%]" pad="p-2" />

            {/* Callouts (desktop) */}
            {demo.hotspots.slice(0, 3).map((spot, i) => {
              const c = CALLOUTS[i];
              const left = c.side === 'left';
              return (
                <Rise
                  key={spot.id}
                  delay={0.6 + i * 0.15}
                  y={0}
                  className={`hidden lg:flex absolute items-center gap-4 w-[34%] ${left ? 'left-8 flex-row' : 'right-8 flex-row-reverse text-right'}`}
                  style={{ top: c.top }}
                >
                  <div className="max-w-[15rem]">
                    <p className="font-display text-xs text-[var(--accent-gold)]">0{i + 1}</p>
                    <p className="font-display font-semibold mt-1">{spot.label}</p>
                    <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed line-clamp-2">{spot.detail}</p>
                  </div>
                  <span className="flex-1 h-px bg-[var(--accent-gold)]/50 min-w-8" />
                  <span className="w-2.5 h-2.5 rounded-full border-2 border-[var(--accent-gold)] bg-[var(--bg-card)] shrink-0" />
                </Rise>
              );
            })}
          </div>

          {/* Stage footer: finish + actions */}
          <div className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/70 backdrop-blur-sm px-4 sm:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-5">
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

        {/* Callouts (mobile / tablet) */}
        <ol className="lg:hidden mt-6 grid sm:grid-cols-3 gap-4">
          {demo.hotspots.slice(0, 3).map((spot, i) => (
            <li key={spot.id} className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/60">
              <p className="font-display text-xs text-[var(--accent-gold)]">0{i + 1}</p>
              <p className="font-display font-semibold mt-1">{spot.label}</p>
              <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">{spot.detail}</p>
            </li>
          ))}
        </ol>

        {/* Data sheet */}
        <div className="mt-20 grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
              Data <Accent>sheet.</Accent>
            </h2>
            <dl className="mt-8 grid grid-cols-2 gap-px rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
              {figures.map((f) => (
                <div key={f.title} className="p-5 bg-[var(--bg-primary)]">
                  <dd className="font-display text-2xl font-semibold text-gradient-gold">{f.metric}</dd>
                  <dt className="mt-1 text-[11px] text-[var(--text-secondary)] leading-snug">{f.title}</dt>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <table className="w-full text-left border-t border-[var(--text-primary)]">
              <caption className="sr-only">{demo.specsTitle} technical specifications</caption>
              <tbody>
                {specs.map((spec, i) => (
                  <tr key={spec.label} className="group border-b border-[var(--border-subtle)]">
                    <td className="py-5 pr-4 w-10 align-top font-display text-xs text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)] transition-colors">
                      {String(i + 1).padStart(2, '0')}
                    </td>
                    <th scope="row" className="py-5 pr-6 align-top text-[11px] font-normal uppercase tracking-[0.16em] text-[var(--text-secondary)] w-[38%]">
                      {spec.label}
                    </th>
                    <td className="py-5 align-top font-display text-sm sm:text-base font-medium">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-10 grid sm:grid-cols-2 gap-8 items-start">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)] mb-4">
                  In the box · {demo.editions[0]?.name}
                </p>
                <InTheBox demo={demo} columns="grid-cols-1" />
              </div>
              <div className="sm:justify-self-end flex flex-col gap-3 sm:items-end">
                <Link to={`${demo.slug}#editions`} className={btnGhost}>
                  Compare editions <ArrowIcon />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </InnerSection>
  );
}
