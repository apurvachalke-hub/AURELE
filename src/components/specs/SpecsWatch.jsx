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
  shortName,
} from '../inner/innerParts';
import { FinishImage, View3DLink, splitValue, useSpecsState } from './specParts';
import { isGoldTone } from '../../data/colorUtils';

// Same champagne-gold panel as the smartwatch hero.
// Dark espresso panel while a gold finish is selected, so the gold case stands out.
const DARK_PANEL_BG =
  'radial-gradient(circle at 60% 32%, rgba(226,184,87,0.22), transparent 48%), linear-gradient(150deg, #2b2621 0%, #171411 55%, #0b0a09 100%)';

const PANEL_BG =
  'radial-gradient(circle at 60% 32%, rgba(255,255,255,0.38), transparent 46%), linear-gradient(150deg, #ecc977 0%, #c99a3e 55%, #8f6a22 100%)';

/** Smartwatch — "Colour panel": sticky gold product panel, specs read like dial markers. */
export default function SpecsWatch({ demo }) {
  const { finish, setFinish, reserve, specs, figures } = useSpecsState(demo);
  const dark = isGoldTone(finish.swatch);
  const muted = dark ? 'text-white/65' : 'text-zinc-900/70';

  return (
    <InnerSection>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Gold panel */}
        <Rise y={0} className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24 lg:self-start">
          <div
            className={`relative rounded-[2.5rem] overflow-hidden transition-colors duration-700 ${dark ? 'text-white' : 'text-zinc-950'} min-h-[560px] lg:min-h-[calc(100svh-8rem)] flex flex-col`}
            style={{ background: PANEL_BG }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 transition-opacity duration-700"
              style={{ background: DARK_PANEL_BG, opacity: dark ? 1 : 0 }}
            />
            <p
              aria-hidden="true"
              className={`absolute inset-x-0 top-[38%] -translate-y-1/2 text-center font-display font-bold uppercase leading-none tracking-[-0.04em] ${dark ? 'text-white/[0.06]' : 'text-black/[0.07]'} select-none text-[clamp(5rem,11vw,9rem)] whitespace-nowrap`}
            >
              {shortName(demo)}
            </p>
            <div className="relative flex items-center justify-between p-6 sm:p-8">
              <p className={`text-[10px] uppercase tracking-[0.26em] ${muted}`}>{finish.badge}</p>
              <View3DLink demo={demo} onDark={dark} className={dark ? '' : '!bg-white/45 !border-black/10'} />
            </div>
            <FinishImage demo={demo} finish={finish} className="relative flex-1 min-h-[280px]" pad="px-10 py-2" />
            <div className="relative p-6 sm:p-8 space-y-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-2xl font-semibold">{finish.name}</p>
                  <p className={`text-xs mt-1 ${muted}`}>{finish.subtitle}</p>
                </div>
                <p className="font-display text-3xl font-semibold">${finish.price.toLocaleString()}</p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 sm:items-center lg:items-stretch xl:items-center">
                <FinishPicker finishes={demo.finishes} value={finish} onChange={setFinish} delay={0.3} tone={dark ? 'onDark' : 'onColor'} />
                <button
                  type="button"
                  onClick={reserve}
                  className={`group flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${dark ? 'bg-[var(--accent-on-dark)] text-zinc-950 hover:brightness-110' : 'bg-zinc-950 text-white hover:bg-zinc-800'}`}
                >
                  Reserve <ArrowIcon />
                </button>
              </div>
            </div>
          </div>
        </Rise>

        {/* Content */}
        <div className="order-first lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:pt-6">
          <BackLink to={demo.slug} className="mb-10">
            {demo.productName}
          </BackLink>
          <Rise>
            <Eyebrow>Technical reference</Eyebrow>
          </Rise>
          <h1 className="mt-5 font-display font-semibold tracking-[-0.03em] leading-[0.98] text-[clamp(2.5rem,5.4vw,5rem)]">
            <MaskLine delay={0.05}>{demo.specsTitle}</MaskLine>
            <MaskLine delay={0.15}>
              <Accent>specifications.</Accent>
            </MaskLine>
          </h1>
          <Rise delay={0.25} as="p" className="mt-5 max-w-xl text-[var(--text-secondary)] leading-relaxed">
            {demo.specsIntro}
          </Rise>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2">
          {/* Dial-marker spec list */}
          <dl className="relative lg:-mt-4">
            <span aria-hidden="true" className="absolute left-[1.15rem] top-2 bottom-2 w-px bg-[var(--border-subtle)]" />
            {specs.map((spec, i) => {
              const [lead, rest] = splitValue(spec.value);
              const major = i % 2 === 0;
              return (
                <Reveal key={spec.label} delay={i * 0.04} y={16} className="relative grid grid-cols-[2.5rem_1fr] gap-4 py-6">
                  <span aria-hidden="true" className="relative flex items-start justify-center pt-1.5">
                    <span
                      className={`block rounded-full ${major ? 'w-3 h-3 bg-[var(--accent-gold)]' : 'w-2 h-2 bg-[var(--bg-primary)] border border-[var(--accent-gold)]'}`}
                    />
                  </span>
                  <div className="grid sm:grid-cols-[11rem_1fr] gap-x-6 gap-y-1 items-baseline border-b border-[var(--border-subtle)] pb-6 -mb-6">
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                      <span className="font-display text-[var(--accent-gold)] mr-2">{String((i + 1) * 5).padStart(2, '0')}′</span>
                      {spec.label}
                    </dt>
                    <dd>
                      <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight">{lead}</span>
                      {rest && <span className="block text-sm text-[var(--text-secondary)] mt-0.5">{rest}</span>}
                    </dd>
                  </div>
                </Reveal>
              );
            })}
          </dl>

          {/* Figures */}
          <div className="mt-16 grid sm:grid-cols-2 gap-4">
            {figures.map((f, i) => (
              <Reveal
                key={f.title}
                delay={i * 0.06}
                className="p-6 rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-card)]/60 flex items-center gap-5"
              >
                <span className="relative grid place-items-center w-16 h-16 shrink-0 rounded-full border border-[var(--accent-gold)]/40">
                  <span aria-hidden="true" className="absolute inset-1.5 rounded-full border border-dashed border-[var(--accent-gold)]/40" />
                  <span className="font-display text-xs font-semibold text-[var(--accent-gold)]">0{i + 1}</span>
                </span>
                <div>
                  <p className="font-display text-2xl font-semibold text-gradient-gold">{f.metric}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{f.title}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 pt-10 border-t border-[var(--border-subtle)]">
            <h2 className="font-display text-2xl font-semibold mb-6">
              In the <Accent>box.</Accent>
            </h2>
            <InTheBox demo={demo} />
            <Link to={`${demo.slug}#editions`} className={`${btnGhost} mt-8`}>
              Compare editions <ArrowIcon />
            </Link>
          </Reveal>
        </div>
      </div>
    </InnerSection>
  );
}
