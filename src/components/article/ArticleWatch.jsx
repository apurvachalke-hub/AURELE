import { getDemoPath } from '../../data/demosData';
import { BackLink, InnerSection, MaskLine, ProductImage, Rise, shortName } from '../inner/innerParts';
import { WATCH_PANEL_BG } from '../journal/watchPanel';
import { ArticleText, KeepReading } from './ArticleBody';

/** Smartwatch article — split layout with a sticky colour panel. */
export default function ArticleWatch({ demo, post, posts }) {
  return (
    <InnerSection as="article">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Sticky colour panel */}
        <Rise className="lg:col-span-5 lg:sticky lg:top-28">
          <div
            className="relative rounded-[2.25rem] overflow-hidden text-zinc-950 aspect-[4/5] sm:aspect-[5/4] lg:aspect-auto lg:h-[calc(100svh-9rem)] lg:min-h-[480px] flex flex-col justify-between p-7 sm:p-9"
            style={{ background: WATCH_PANEL_BG }}
          >
            <p
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display font-bold uppercase leading-none tracking-[-0.04em] text-black/[0.07] select-none whitespace-nowrap text-[clamp(3rem,6vw,5.5rem)]"
            >
              {shortName(demo)}
            </p>
            <div className="relative flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-black/65">
              <span>{post.category}</span>
              <span>{post.readTime}</span>
            </div>
            <ProductImage
              src={post.image}
              backdrop={false}
              eager
              pad="p-2"
              className="absolute inset-[16%] drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
            />
            <div className="relative flex items-end justify-between gap-4">
              <p className="font-display text-4xl sm:text-5xl font-semibold leading-none tabular-nums">
                {post.date.split(' ')[1]?.replace(',', '')}
                <span className="block mt-1 text-[11px] font-normal uppercase tracking-[0.22em] text-black/60">
                  {post.date.split(' ')[0]} {post.date.split(' ')[2]}
                </span>
              </p>
              <p className="text-right text-[11px] uppercase tracking-[0.22em] text-black/60 max-w-[10rem]">{demo.productName}</p>
            </div>
          </div>
        </Rise>

        {/* Text column */}
        <div className="lg:col-span-7 lg:pt-4">
          <BackLink to={getDemoPath(demo, 'journal')}>Back to the field log</BackLink>
          <h1 className="mt-8 font-display font-semibold tracking-[-0.025em] leading-[1.03] text-[clamp(2.2rem,4.4vw,3.9rem)]">
            <MaskLine delay={0.1}>{post.title}</MaskLine>
          </h1>
          <Rise delay={0.25}>
            <p className="mt-6 pl-5 border-l-2 border-[var(--accent-gold)] text-lg sm:text-xl leading-relaxed text-[var(--text-primary)]/80">
              {post.excerpt}
            </p>
          </Rise>
          <ArticleText demo={demo} post={post} posts={posts} className="mt-12" />
          <KeepReading demo={demo} post={post} posts={posts} variant="rows" className="mt-20" />
        </div>
      </div>
    </InnerSection>
  );
}
