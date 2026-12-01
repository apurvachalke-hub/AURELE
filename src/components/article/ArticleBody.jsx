import { Link } from 'react-router-dom';
import { Quote } from 'lucide-react';
import { ArrowIcon, PostImage, Reveal, btnPrimary, postUrl } from '../inner/innerParts';

/*
 * Article body shared by every article layout. It is composed from the
 * product data (description, engineering hotspots, a testimonial and key
 * figures), so every post in demosData.js gets a complete article without
 * extra content files. Add `body: ['paragraph', ...]` to a post to write your own.
 *
 * Props let each layout tune the presentation:
 *   className  – width / spacing of the text column
 *   more       – 'rows' | 'cards' | 'none' presentation of "Keep reading"
 */
export function ArticleText({ demo, post, posts, className = 'max-w-3xl mx-auto px-6' }) {
  const quote = demo.testimonials[Math.max(0, posts.indexOf(post)) % demo.testimonials.length];
  const figures = demo.bentoFeatures.slice(0, 3);

  return (
    <div className={`space-y-6 text-[17px] leading-[1.8] text-[var(--text-secondary)] ${className}`}>
      {post.body ? (
        post.body.map((para) => <p key={para}>{para}</p>)
      ) : (
        <>
          <p>
            <span className="float-left mr-3 mt-1 font-serif-accent text-6xl leading-[0.8] text-[var(--accent-gold)]">
              {demo.description.charAt(0)}
            </span>
            {demo.description.slice(1)} In this essay we look at three decisions that shaped {demo.productName}, and why
            each one mattered more than any single spec on the box.
          </p>

          {demo.hotspots.map((spot, i) => (
            <section key={spot.id} className="pt-4">
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)] mb-3">
                <span className="text-[var(--accent-gold)] mr-3 text-base align-middle">0{i + 1}</span>
                {spot.label}
              </h2>
              <p>{spot.detail}</p>
              {i === 0 && quote && (
                <figure className="my-10 p-8 rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] relative">
                  <Quote className="absolute right-6 top-6 w-10 h-10 text-[var(--accent-gold)] opacity-20" aria-hidden="true" />
                  <blockquote className="pr-8 sm:pr-12 font-serif-accent text-2xl sm:text-3xl leading-snug text-[var(--text-primary)]">
                    “{quote.quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold text-[var(--text-primary)]">{quote.author}</span> · {quote.role}
                  </figcaption>
                </figure>
              )}
            </section>
          ))}

          <dl className="my-10 grid grid-cols-3 rounded-[1.5rem] border border-[var(--border-subtle)] overflow-hidden">
            {figures.map((f, i) => (
              <div key={f.title} className={`p-4 sm:p-5 bg-[var(--bg-card)]/60 ${i ? 'border-l border-[var(--border-subtle)]' : ''}`}>
                <dd className="font-display text-xl sm:text-2xl font-semibold text-gradient-gold break-words">{f.metric}</dd>
                <dt className="mt-1 text-[10px] uppercase tracking-[0.16em] leading-snug">{f.title}</dt>
              </div>
            ))}
          </dl>

          <p>
            None of these choices is visible at first glance — which is exactly the point. Good hardware disappears into the
            everyday, and the details only reveal themselves after months of use.
          </p>
        </>
      )}

      {/* Product CTA */}
      <div className="!mt-14 p-6 sm:p-8 rounded-[1.5rem] gradient-border flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent-gold)]">Featured in this story</p>
          <p className="font-display text-xl font-semibold text-[var(--text-primary)] mt-1">{demo.productName}</p>
        </div>
        <Link to={demo.slug} className={`${btnPrimary} !px-6 !py-3.5 whitespace-nowrap`}>
          Explore the product
          <ArrowIcon />
        </Link>
      </div>
    </div>
  );
}

/** "Keep reading" block with the other posts of the same product. */
export function KeepReading({ demo, post, posts, variant = 'rows', className = 'max-w-5xl mx-auto px-6 mt-20' }) {
  const more = posts.filter((p) => p.slug !== post.slug);
  if (!more.length || variant === 'none') return null;

  return (
    <Reveal className={className}>
      <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent-gold)] mb-6">Keep reading</p>
      {variant === 'cards' ? (
        <div className="grid sm:grid-cols-2 gap-6">
          {more.map((p) => (
            <Link
              key={p.slug}
              to={postUrl(demo, p)}
              className="group block rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden hover:border-[var(--accent-gold)]/50 transition-colors"
            >
              <PostImage post={p} className="aspect-[16/9]" />
              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">{p.category}</p>
                <p className="font-display text-lg font-semibold leading-snug mt-2">{p.title}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-6">
          {more.map((p) => (
            <Link
              key={p.slug}
              to={postUrl(demo, p)}
              className="group flex gap-5 items-center p-4 rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-gold)]/50 transition-colors"
            >
              <PostImage post={p} pad="p-1" className="w-24 h-20 sm:w-28 sm:h-24 shrink-0 rounded-2xl" />
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">{p.category}</p>
                <p className="font-display font-semibold leading-snug mt-1">{p.title}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Reveal>
  );
}
