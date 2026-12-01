import { getDemoPath } from '../../data/demosData';
import { BackLink, InnerSection, MaskLine, PostImage, Rise } from '../inner/innerParts';
import { ArticleText, KeepReading } from './ArticleBody';

/** Smart-ring article — centred and airy, with an arched product portrait. */
export default function ArticleRing({ demo, post, posts }) {
  return (
    <InnerSection as="article">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-24 w-[760px] max-w-[150vw] aspect-square rounded-full border border-[var(--accent-gold)]/12"
      />
      <header className="relative max-w-3xl mx-auto px-6 text-center">
        <Rise>
          <BackLink to={getDemoPath(demo, 'journal')}>Journal</BackLink>
        </Rise>
        <Rise delay={0.05}>
          <p className="mt-10 text-[11px] uppercase tracking-[0.26em] text-[var(--text-secondary)]">
            <span className="text-[var(--accent-gold)]">{post.category}</span>
            <span aria-hidden="true" className="mx-3">✦</span>
            {post.date}
            <span aria-hidden="true" className="mx-3">✦</span>
            {post.readTime}
          </p>
        </Rise>
        <h1 className="mt-6 font-display font-semibold tracking-[-0.025em] leading-[1.04] text-[clamp(2.2rem,4.8vw,4rem)]">
          <MaskLine delay={0.1}>{post.title}</MaskLine>
        </h1>
        <Rise delay={0.25}>
          <p className="mt-6 font-serif-accent italic text-xl sm:text-2xl leading-relaxed text-[var(--text-secondary)]">
            {post.excerpt}
          </p>
        </Rise>
      </header>

      <Rise delay={0.35} className="relative max-w-md mx-auto px-6 my-14">
        <div className="p-2.5 rounded-t-full rounded-b-[2.25rem] border border-[var(--accent-gold)]/30">
          <PostImage post={post} eager pad="p-12" className="aspect-[4/5] rounded-t-full rounded-b-[1.9rem]" />
        </div>
      </Rise>

      <ArticleText demo={demo} post={post} posts={posts} className="max-w-2xl mx-auto px-6" />
      <KeepReading demo={demo} post={post} posts={posts} variant="cards" className="max-w-4xl mx-auto px-6 mt-20" />
    </InnerSection>
  );
}
