import { Link } from 'react-router-dom';
import { Accent, ArrowIcon, InnerSection, MaskLine, PostImage, Reveal, Rise, postUrl, shortName } from '../inner/innerParts';

/** Smart-ring journal — soft, centred, jewellery-like arched cards. */
export default function JournalRing({ demo, posts }) {
  const quote = demo.testimonials[0];

  return (
    <InnerSection>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-24 w-[560px] max-w-[130vw] aspect-square rounded-full border border-[var(--accent-gold)]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-[380px] max-w-[100vw] aspect-square rounded-full border border-[var(--accent-gold)]/10"
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <header className="text-center max-w-3xl mx-auto">
          <Rise>
            <p className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[var(--accent-gold)]/30 text-[11px] uppercase tracking-[0.28em] text-[var(--accent-gold)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]" />
              {shortName(demo)} journal
            </p>
          </Rise>
          <h1 className="mt-7 font-display font-semibold tracking-[-0.03em] leading-[1] text-[clamp(2.6rem,6vw,5.25rem)]">
            <MaskLine delay={0.05}>Quiet notes on</MaskLine>
            <MaskLine delay={0.15}>
              <Accent>{demo.journalAccent}</Accent> &amp; craft.
            </MaskLine>
          </h1>
          <Rise delay={0.3}>
            <p className="mt-6 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Research, materials and rituals — the small details behind something you wear every day.
            </p>
          </Rise>
        </header>

        <div className="mt-16 lg:mt-20 grid md:grid-cols-3 gap-8 lg:gap-10 items-start">
          {posts.map((post, i) => (
            <Reveal
              as="article"
              key={post.slug}
              delay={i * 0.1}
              className={`group relative text-center ${i === 1 ? 'md:mt-16' : ''}`}
            >
              <div className="relative p-2 rounded-t-full rounded-b-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)]/60 group-hover:border-[var(--accent-gold)]/50 transition-colors">
                <PostImage post={post} pad="p-10" className="aspect-[4/5] rounded-t-full rounded-b-[1.6rem]" />
                <span className="absolute left-1/2 -translate-x-1/2 -bottom-4 px-4 py-1.5 rounded-full bg-[var(--bg-primary)] border border-[var(--border-subtle)] font-serif-accent italic text-sm text-[var(--accent-gold)]">
                  Nº {i + 1}
                </span>
              </div>
              <div className="mt-9 px-2 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  {post.category} · {post.readTime}
                </p>
                <h2 className="font-display text-xl lg:text-2xl font-semibold leading-snug">
                  <Link to={postUrl(demo, post)} className="after:absolute after:inset-0">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{post.excerpt}</p>
                <span className="inline-flex items-center gap-2 pt-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                  Read <ArrowIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        {quote && (
          <Reveal className="mt-24 max-w-3xl mx-auto text-center">
            <span aria-hidden="true" className="block mx-auto w-px h-14 bg-gradient-to-b from-transparent to-[var(--accent-gold)]" />
            <blockquote className="mt-8 font-serif-accent text-2xl sm:text-4xl leading-snug">“{quote.quote}”</blockquote>
            <p className="mt-5 text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)]">
              {quote.author} · {quote.role}
            </p>
          </Reveal>
        )}
      </div>
    </InnerSection>
  );
}
