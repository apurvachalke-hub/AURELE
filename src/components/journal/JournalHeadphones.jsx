import { Link } from 'react-router-dom';
import {
  Accent,
  ArrowIcon,
  Eyebrow,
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

/** Headphones journal — editorial magazine: cover story + numbered index. */
export default function JournalHeadphones({ demo, posts }) {
  const [cover] = posts;
  const issue = cover?.date?.split(' ') ?? [];

  return (
    <InnerSection>
      <div className="max-w-7xl mx-auto px-6">
        {/* Masthead */}
        <header className="grid lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[var(--border-strong)]">
          <div className="lg:col-span-8">
            <Rise>
              <Eyebrow>{shortName(demo)} journal</Eyebrow>
            </Rise>
            <h1 className="mt-5 font-display font-semibold tracking-[-0.035em] leading-[0.95] text-[clamp(2.75rem,7vw,6.5rem)]">
              <MaskLine delay={0.05}>The listening</MaskLine>
              <MaskLine delay={0.15}>
                <Accent>{demo.journalAccent}</Accent> review.
              </MaskLine>
            </h1>
          </div>
          <Rise delay={0.3} className="lg:col-span-4 lg:text-right space-y-2">
            <p className="font-display text-sm uppercase tracking-[0.24em] text-[var(--text-secondary)]">
              Issue Nº {String(posts.length * 4).padStart(2, '0')} · {issue[0]} {issue[2]}
            </p>
            <p className="text-sm text-[var(--text-secondary)] max-w-xs lg:ml-auto leading-relaxed">
              Engineering deep-dives and design decisions from the acoustics lab.
            </p>
          </Rise>
        </header>

        {/* Cover story */}
        {cover && (
          <Rise
            as="article"
            delay={0.25}
            className="group relative mt-10 rounded-[2.25rem] overflow-hidden min-h-[660px] sm:min-h-[560px] lg:min-h-[600px] flex items-end text-white"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 70% 40%, color-mix(in srgb, var(--accent-on-dark) 32%, transparent), transparent 55%), linear-gradient(160deg, #1c1a18, #08080a)',
              }}
            />
            <ProductImage
              src={cover.image}
              backdrop={false}
              hover
              eager
              pad="p-0"
              className="absolute inset-x-0 top-[7%] h-[36%] sm:h-[50%] lg:inset-x-auto lg:right-[4%] lg:top-[4%] lg:w-[52%] lg:h-[88%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent lg:bg-gradient-to-r lg:from-black/85 lg:via-black/30" />
            <span
              aria-hidden="true"
              className="absolute top-6 left-8 font-display text-[11px] uppercase tracking-[0.3em] text-white/60"
            >
              Cover story
            </span>
            <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-2xl space-y-5">
              <PostMeta post={cover} date className="!text-white/70 [&>span:first-child]:!text-[var(--accent-on-dark)]" />
              <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.04] tracking-tight">
                <Link to={postUrl(demo, cover)} className="after:absolute after:inset-0">
                  {cover.title}
                </Link>
              </h2>
              <p className="text-white/70 leading-relaxed max-w-lg">{cover.excerpt}</p>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-on-dark)]">
                Read the cover story <ArrowIcon />
              </span>
            </div>
          </Rise>
        )}

        {/* Index */}
        <div className="mt-20">
          <div className="flex items-baseline justify-between pb-5 border-b border-[var(--border-strong)]">
            <h2 className="font-display text-sm uppercase tracking-[0.24em]">In this issue</h2>
            <span className="text-xs text-[var(--text-secondary)]">{posts.length} essays</span>
          </div>
          <ol>
            {posts.map((post, i) => (
              <Reveal
                as="li"
                key={post.slug}
                delay={i * 0.06}
                className="group relative grid grid-cols-[3.5rem_1fr] sm:grid-cols-[5rem_1fr_9rem] lg:grid-cols-[7rem_1fr_14rem_10rem] gap-x-4 sm:gap-x-6 gap-y-3 items-center py-8 border-b border-[var(--border-subtle)]"
              >
                <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-none text-outline group-hover:text-[var(--accent-gold)] transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 space-y-2">
                  <PostMeta post={post} />
                  <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold leading-snug tracking-tight group-hover:text-[var(--accent-gold)] transition-colors">
                    <Link to={postUrl(demo, post)} className="after:absolute after:inset-0">
                      {post.title}
                    </Link>
                  </h3>
                </div>
                <p className="hidden lg:block text-sm text-[var(--text-secondary)] leading-relaxed">{post.excerpt}</p>
                <PostImage
                  post={post}
                  pad="p-2"
                  className="hidden sm:block h-24 lg:h-28 rounded-2xl border border-[var(--border-subtle)]"
                />
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </InnerSection>
  );
}
