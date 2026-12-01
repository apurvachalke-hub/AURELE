import { getDemoPath } from '../../data/demosData';
import { BackLink, InnerSection, MaskLine, PostMeta, ProductImage, Rise } from '../inner/innerParts';
import { ArticleText, KeepReading } from './ArticleBody';

// Static waveform used as a section divider.
const WAVE = [12, 22, 34, 18, 46, 64, 40, 78, 92, 56, 70, 100, 82, 60, 88, 48, 72, 36, 54, 28, 42, 20, 30, 14];

function Waveform({ className = '' }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-[4px] h-16 ${className}`}>
      {[...WAVE, ...WAVE.slice().reverse()].map((h, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full bg-gradient-to-b from-[var(--accent-gold-hi)] via-[var(--accent-gold)] to-[var(--accent-gold-hi)]"
          style={{ height: `${h}%`, opacity: 0.35 + h / 160 }}
        />
      ))}
    </div>
  );
}

/** Home-speaker article — centred, circular product "record" + waveform dividers. */
export default function ArticleSpeaker({ demo, post, posts }) {
  return (
    <InnerSection as="article">
      <header className="max-w-4xl mx-auto px-6 text-center">
        <Rise>
          <BackLink to={getDemoPath(demo, 'journal')}>Back to the playlist</BackLink>
        </Rise>

        <Rise delay={0.1} className="relative mx-auto mt-10 w-64 sm:w-80 aspect-square">
          {[0, 2, 4].map((delay) => (
            <span key={delay} aria-hidden="true" className="sound-wave w-[86%] aspect-square" style={{ animationDelay: `${delay}s` }} />
          ))}
          <span aria-hidden="true" className="absolute inset-0 rounded-full studio-backdrop border border-[var(--border-subtle)]" />
          <span aria-hidden="true" className="absolute inset-[7%] rounded-full border border-[var(--accent-gold)]/25" />
          <ProductImage src={post.image} backdrop={false} eager pad="p-0" className="absolute inset-[13%]" />
        </Rise>

        <Rise delay={0.2}>
          <PostMeta post={post} date className="mt-10 justify-center" />
        </Rise>
        <h1 className="mt-5 font-display font-semibold tracking-[-0.025em] leading-[1.04] text-[clamp(2.2rem,4.8vw,4rem)]">
          <MaskLine delay={0.15}>{post.title}</MaskLine>
        </h1>
        <Rise delay={0.3}>
          <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl leading-relaxed text-[var(--text-secondary)]">{post.excerpt}</p>
        </Rise>
      </header>

      <Waveform className="my-14 max-w-full overflow-hidden px-6" />

      <ArticleText demo={demo} post={post} posts={posts} />

      <Waveform className="mt-20 max-w-full overflow-hidden px-6" />
      <KeepReading demo={demo} post={post} posts={posts} variant="rows" className="max-w-5xl mx-auto px-6 mt-12" />
    </InnerSection>
  );
}
