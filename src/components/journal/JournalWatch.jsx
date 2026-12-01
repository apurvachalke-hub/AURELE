import { Link } from 'react-router-dom';
import {
  Accent,
  ArrowIcon,
  InnerSection,
  MaskLine,
  PostImage,
  PostMeta,
  ProductImage,
  Reveal,
  Rise,
  postUrl,
  shortName,
} from '../inner/innerParts';
import { WATCH_PANEL_BG } from './watchPanel';


const splitDate = (date) => {
  const [mon, day, year] = date.replace(',', '').split(' ');
  return { day, mon, year };
};

/** Smartwatch journal — colour-panel masthead + chronological timeline. */
export default function JournalWatch({ demo, posts }) {
  return (
    <InnerSection>
      <div className="max-w-7xl mx-auto px-6">
        {/* Colour-block masthead */}
        <Rise
          as="header"
          className="relative rounded-[2.5rem] overflow-hidden text-zinc-950 grid lg:grid-cols-12 items-center min-h-[380px]"
          style={{ background: WATCH_PANEL_BG }}
        >
          <div className="relative lg:col-span-7 p-8 sm:p-12 lg:p-14">
            <p className="text-[11px] uppercase tracking-[0.28em] text-black/60">{shortName(demo)} · Field log</p>
            <h1 className="mt-5 font-display font-semibold tracking-[-0.03em] leading-[0.98] text-[clamp(2.5rem,5.5vw,4.75rem)]">
              <MaskLine delay={0.1}>Every second,</MaskLine>
              <MaskLine delay={0.2}>
                <span className="font-serif-accent italic font-normal tracking-normal">{demo.journalAccent}.</span>
              </MaskLine>
            </h1>
            <p className="mt-5 max-w-md text-black/70 leading-relaxed">
              A running record of the engineering, design and craft decisions behind {demo.productName}.
            </p>
          </div>
          <div className="relative lg:col-span-5 h-64 lg:h-full">
            <ProductImage
              src={demo.finishes[0].image}
              backdrop={false}
              eager
              pad="p-4"
              className="absolute inset-0 drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
            />
          </div>
        </Rise>

        {/* Timeline */}
        <div className="mt-20 flex items-baseline justify-between gap-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
            Latest <Accent>entries</Accent>
          </h2>
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">Newest first</span>
        </div>

        <ol className="relative mt-10">
          <span
            aria-hidden="true"
            className="absolute left-[4.75rem] sm:left-[7.5rem] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--accent-gold)] via-[var(--border-strong)] to-transparent"
          />
          {posts.map((post, i) => {
            const d = splitDate(post.date);
            return (
              <Reveal
                as="li"
                key={post.slug}
                delay={i * 0.08}
                className="group relative grid grid-cols-[4rem_1fr] sm:grid-cols-[6.5rem_1fr] gap-x-6 sm:gap-x-10 pb-12 last:pb-0"
              >
                <p className="text-right pt-3">
                  <span className="block font-display text-3xl sm:text-5xl font-semibold leading-none tabular-nums">{d.day}</span>
                  <span className="block mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                    {d.mon} {d.year}
                  </span>
                </p>
                <span
                  aria-hidden="true"
                  className={`absolute left-[4.75rem] sm:left-[7.5rem] top-5 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-[var(--accent-gold)] ${
                    i === 0 ? 'bg-[var(--accent-gold)] shadow-[0_0_0_6px_var(--accent-gold-soft)]' : 'bg-[var(--bg-primary)]'
                  }`}
                />
                <div
                  className={`relative grid gap-0 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden group-hover:border-[var(--accent-gold)]/50 transition-colors ${
                    i === 0 ? 'md:grid-cols-[1.1fr_1fr]' : 'md:grid-cols-[14rem_1fr]'
                  }`}
                >
                  <PostImage post={post} className={i === 0 ? 'aspect-[16/10] md:aspect-auto md:min-h-[300px]' : 'aspect-[16/9] md:aspect-auto'} />
                  <div className="p-6 sm:p-8 flex flex-col gap-3 justify-center">
                    {i === 0 && (
                      <span className="self-start px-3 py-1 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-[10px] font-bold uppercase tracking-[0.18em]">
                        Latest
                      </span>
                    )}
                    <PostMeta post={post} />
                    <h3 className={`font-display font-semibold leading-snug ${i === 0 ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
                      <Link to={postUrl(demo, post)} className="after:absolute after:inset-0">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-2 pt-1 text-xs font-medium uppercase tracking-[0.16em] group-hover:text-[var(--accent-gold)] transition-colors">
                      Read entry <ArrowIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </InnerSection>
  );
}
