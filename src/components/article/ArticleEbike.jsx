import { getDemoPath } from '../../data/demosData';
import { BackLink, InnerSection, MaskLine, PostImage, Rise } from '../inner/innerParts';
import { ArticleText, KeepReading } from './ArticleBody';

/** E-bike article — bold uppercase headline, wide image, sticky meta rail. */
export default function ArticleEbike({ demo, post, posts }) {
  const stage = String(Math.max(0, posts.indexOf(post)) + 1).padStart(2, '0');
  const rail = [
    ['Stage', stage],
    ['Category', post.category],
    ['Published', post.date],
    ['Reading time', post.readTime],
    ['Featured', demo.productName],
  ];

  return (
    <InnerSection as="article">
      <div className="max-w-7xl mx-auto px-6">
        <Rise>
          <BackLink to={getDemoPath(demo, 'journal')}>All stages</BackLink>
        </Rise>

        <header className="mt-8">
          <Rise delay={0.05}>
            <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--accent-gold)]">
              <span className="px-2.5 py-1 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)]">Stage {stage}</span>
              {post.category}
            </p>
          </Rise>
          <h1 className="mt-6 max-w-6xl font-display font-bold uppercase tracking-[-0.035em] leading-[0.92] text-[clamp(2.3rem,6.4vw,6rem)] break-words">
            <MaskLine delay={0.1}>{post.title}</MaskLine>
          </h1>
        </header>

        <Rise delay={0.25} className="relative mt-10">
          <PostImage post={post} eager pad="p-8" className="rounded-[2rem] border border-[var(--border-subtle)] aspect-[16/10] md:aspect-[21/9]" />
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 -bottom-[3px] h-[6px] rounded-full"
            style={{ background: 'repeating-linear-gradient(to right, var(--accent-gold) 0 40px, transparent 40px 70px)' }}
          />
        </Rise>

        <div className="mt-16 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Meta rail */}
          <aside className="lg:col-span-3 lg:sticky lg:top-28">
            <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-px rounded-[1.5rem] overflow-hidden border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
              {rail.map(([label, value]) => (
                <div key={label} className="bg-[var(--bg-card)] p-5">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--text-secondary)]">{label}</dt>
                  <dd className="mt-1.5 font-display font-semibold leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="lg:col-span-9">
            <p className="font-display text-xl sm:text-2xl font-medium leading-relaxed text-[var(--text-primary)] max-w-3xl mb-10">
              {post.excerpt}
            </p>
            <ArticleText demo={demo} post={post} posts={posts} className="max-w-3xl" />
          </div>
        </div>

        <KeepReading demo={demo} post={post} posts={posts} variant="cards" className="mt-24" />
      </div>
    </InnerSection>
  );
}
