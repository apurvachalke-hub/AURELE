import { Link } from 'react-router-dom';
import { Flag, MapPin } from 'lucide-react';
import { Accent, ArrowIcon, InnerSection, MaskLine, PostImage, PostMeta, Reveal, Rise, postUrl, shortName } from '../inner/innerParts';

// Fictional route distances shown on each stage marker.
const STAGE_KM = [0, 18, 42, 67, 90];

/** E-bike journal — a route: bold uppercase masthead + numbered stages. */
export default function JournalEbike({ demo, posts }) {
  const [lead, ...stages] = posts;

  return (
    <InnerSection>
      {/* Road stripe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-28 h-[440px] w-[6px] opacity-60 hidden lg:block"
        style={{
          background: 'repeating-linear-gradient(to bottom, var(--accent-gold) 0 46px, transparent 46px 92px)',
          maskImage: 'linear-gradient(to bottom, #000 30%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 30%, transparent)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <header className="max-w-4xl">
          <Rise>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--accent-gold)]">
              <MapPin className="w-3.5 h-3.5" /> {shortName(demo)} · Route notes
            </p>
          </Rise>
          <h1 className="mt-5 font-display font-bold uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(3rem,8.5vw,7.5rem)]">
            <MaskLine delay={0.05}>Stories</MaskLine>
            <MaskLine delay={0.15}>
              from the <Accent className="normal-case">road.</Accent>
            </MaskLine>
          </h1>
          <Rise delay={0.3}>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Engineering, design and the stories from the road — one stage at a time.
            </p>
          </Rise>
        </header>

        {/* Stage 01 — lead story */}
        {lead && (
          <Rise
            as="article"
            delay={0.3}
            className="group relative mt-14 grid lg:grid-cols-12 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden hover:border-[var(--accent-gold)]/60 transition-colors"
          >
            <PostImage post={lead} eager className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[440px]" />
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-[10px] font-bold uppercase tracking-[0.2em]">
                    Stage 01
                  </span>
                  <span className="font-display text-sm tabular-nums text-[var(--text-secondary)]">KM {STAGE_KM[0]}</span>
                </div>
                <PostMeta post={lead} date />
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[-0.02em] leading-[1.02]">
                  <Link to={postUrl(demo, lead)} className="after:absolute after:inset-0">
                    {lead.title}
                  </Link>
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">{lead.excerpt}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] group-hover:text-[var(--accent-gold)] transition-colors">
                Start the ride <ArrowIcon />
              </span>
            </div>
          </Rise>
        )}

        {/* Route line + following stages */}
        {stages.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center gap-4 mb-10">
              <h2 className="font-display text-sm font-semibold uppercase tracking-[0.26em] shrink-0">Next stages</h2>
              <span aria-hidden="true" className="flex-1 border-t-2 border-dashed border-[var(--border-strong)]" />
              <Flag aria-hidden="true" className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {stages.map((post, i) => (
                <Reveal
                  as="article"
                  key={post.slug}
                  delay={i * 0.1}
                  className="group relative flex flex-col rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden hover:border-[var(--accent-gold)]/60 transition-colors"
                >
                  <div className="relative">
                    <PostImage post={post} className="aspect-[16/9]" />
                    <span className="absolute left-5 top-5 font-display font-bold text-6xl leading-none text-outline">
                      {String(i + 2).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="p-7 flex flex-col flex-1 gap-4">
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em]">
                      <span className="text-[var(--accent-gold)]">Stage {String(i + 2).padStart(2, '0')}</span>
                      <span className="tabular-nums text-[var(--text-secondary)]">KM {STAGE_KM[i + 1] ?? (i + 1) * 20}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.01em] leading-tight">
                      <Link to={postUrl(demo, post)} className="after:absolute after:inset-0">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed flex-1">{post.excerpt}</p>
                    <PostMeta post={post} date />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </InnerSection>
  );
}
