import { getDemoPath } from '../../data/demosData';
import { BackLink, InnerSection, MaskLine, PostMeta, ProductImage, Rise } from '../inner/innerParts';
import { ArticleText, KeepReading } from './ArticleBody';

/** Headphones article — cinematic dark cover with the title set over it. */
export default function ArticleHeadphones({ demo, post, posts }) {
  return (
    <InnerSection as="article">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <BackLink to={getDemoPath(demo, 'journal')} className="mb-6 ml-2 sm:ml-0">
          Back to the journal
        </BackLink>

        <Rise
          as="header"
          className="relative rounded-[2.25rem] overflow-hidden min-h-[560px] lg:min-h-[640px] flex items-end text-white"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 68% 38%, color-mix(in srgb, var(--accent-on-dark) 34%, transparent), transparent 55%), linear-gradient(160deg, #1c1a18, #08080a)',
            }}
          />
          <ProductImage
            src={post.image}
            backdrop={false}
            eager
            pad="p-0"
            className="absolute inset-x-0 top-[4%] h-[44%] sm:h-[58%] lg:left-auto lg:right-[3%] lg:top-[6%] lg:w-[55%] lg:h-[86%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />

          <div className="relative z-10 w-full p-7 sm:p-12 lg:p-16 max-w-4xl">
            <PostMeta post={post} date className="!text-white/70 [&>span:first-child]:!text-[var(--accent-on-dark)]" />
            <h1 className="mt-5 font-display font-semibold tracking-[-0.025em] leading-[1.02] text-[clamp(2.1rem,5vw,4.5rem)]">
              <MaskLine delay={0.15}>{post.title}</MaskLine>
            </h1>
          </div>
        </Rise>
      </div>

      <div className="max-w-3xl mx-auto px-6 mt-14">
        <Rise delay={0.3}>
          <p className="font-display text-xl sm:text-2xl leading-relaxed text-[var(--text-primary)] pb-10 mb-10 border-b border-[var(--border-subtle)]">
            {post.excerpt}
          </p>
        </Rise>
      </div>

      <ArticleText demo={demo} post={post} posts={posts} />
      <KeepReading demo={demo} post={post} posts={posts} />
    </InnerSection>
  );
}
