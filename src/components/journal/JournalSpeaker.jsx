import { Link } from 'react-router-dom';
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { Accent, ArrowIcon, InnerSection, MaskLine, PostImage, ProductImage, Reveal, Rise, postUrl, shortName } from '../inner/innerParts';

const BAR_HEIGHTS = [38, 62, 84, 50, 96, 70, 44, 80, 58, 90, 36, 66, 52, 78, 42, 60];

// "5 min read" → "05:00" for the tracklist duration column.
const duration = (readTime) => `${String(parseInt(readTime, 10) || 0).padStart(2, '0')}:00`;

/** Home-speaker journal — a playlist: "now playing" feature + tracklist. */
export default function JournalSpeaker({ demo, posts }) {
  const [playing] = posts;

  return (
    <InnerSection>
      <div className="max-w-6xl mx-auto px-6">
        <header className="text-center">
          <Rise>
            <div aria-hidden="true" className="flex justify-center items-center gap-[3px] h-10">
              {BAR_HEIGHTS.map((h, i) => (
                <span
                  key={i}
                  className="eq-bar block w-[3px] rounded-full bg-[var(--accent-gold)]"
                  style={{ height: `${h}%`, animationDelay: `${(i % 5) * 0.12}s`, opacity: 0.5 + (h / 200) }}
                />
              ))}
            </div>
          </Rise>
          <Rise delay={0.05}>
            <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-[var(--accent-gold)]">{shortName(demo)} · Listening notes</p>
          </Rise>
          <h1 className="mt-5 font-display font-semibold tracking-[-0.03em] leading-[1] text-[clamp(2.6rem,6vw,5.25rem)]">
            <MaskLine delay={0.1}>The {demo.journalAccent}</MaskLine>
            <MaskLine delay={0.2}>
              <Accent>playlist.</Accent>
            </MaskLine>
          </h1>
        </header>

        {/* Now playing */}
        {playing && (
          <Rise
            as="article"
            delay={0.3}
            className="group relative mt-14 rounded-[2.5rem] overflow-hidden text-white grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-8 p-6 sm:p-10"
            style={{
              background:
                'radial-gradient(circle at 25% 50%, color-mix(in srgb, var(--accent-on-dark) 30%, transparent), transparent 55%), linear-gradient(140deg, #1b1714, #09090b)',
            }}
          >
            <div className="relative mx-auto w-full max-w-[340px] aspect-square">
              <span aria-hidden="true" className="absolute inset-0 rounded-full border border-white/10" />
              <span aria-hidden="true" className="absolute inset-[9%] rounded-full border border-white/10" />
              <span aria-hidden="true" className="absolute inset-[18%] rounded-full bg-white/[0.04] border border-white/10" />
              <ProductImage src={playing.image} backdrop={false} hover eager pad="p-0" className="absolute inset-[12%]" />
            </div>

            <div className="relative space-y-5">
              <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[var(--accent-on-dark)]">
                <span aria-hidden="true" className="flex items-end gap-[2px] h-3">
                  {[60, 100, 40].map((h, i) => (
                    <span key={i} className="eq-bar w-[2px] bg-current" style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }} />
                  ))}
                </span>
                Now playing · {playing.category}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight tracking-tight">
                <Link to={postUrl(demo, playing)} className="after:absolute after:inset-0">
                  {playing.title}
                </Link>
              </h2>
              <p className="text-white/65 leading-relaxed max-w-lg">{playing.excerpt}</p>

              <div aria-hidden="true" className="pt-2 max-w-md">
                <div className="h-1 rounded-full bg-white/15 overflow-hidden">
                  <div className="track-progress h-full w-full bg-[var(--accent-on-dark)]" />
                </div>
                <div className="mt-2 flex justify-between text-[11px] tabular-nums text-white/50">
                  <span>{playing.date}</span>
                  <span>{duration(playing.readTime)}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="flex items-center gap-3 text-white/60">
                  <SkipBack className="w-4 h-4" />
                  <span className="w-12 h-12 rounded-full bg-[var(--accent-on-dark)] text-zinc-950 grid place-items-center">
                    <Pause className="w-4 h-4" fill="currentColor" />
                  </span>
                  <SkipForward className="w-4 h-4" />
                </span>
                <span className="ml-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-on-dark)]">
                  Read the essay <ArrowIcon />
                </span>
              </div>
            </div>
          </Rise>
        )}

        {/* Tracklist */}
        <div className="mt-16">
          <h2 className="mb-6 font-display text-2xl sm:text-3xl font-semibold tracking-tight">
            Full <Accent>tracklist</Accent>
          </h2>
          <div className="grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_1fr_10rem_5rem] gap-4 px-4 pb-4 text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)] border-b border-[var(--border-strong)]">
            <span>#</span>
            <span>Title</span>
            <span className="hidden sm:block">Released</span>
            <span className="text-right">Length</span>
          </div>
          <ol>
            {posts.map((post, i) => {
              const current = i === 0;
              return (
                <Reveal
                  as="li"
                  key={post.slug}
                  delay={i * 0.06}
                  y={12}
                  className={`group relative grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_1fr_10rem_5rem] gap-4 items-center px-4 py-4 rounded-2xl transition-colors hover:bg-[var(--bg-card)] ${
                    current ? 'bg-[var(--accent-gold-soft)]' : ''
                  }`}
                >
                  <span className="relative w-6 h-6 grid place-items-center text-sm tabular-nums text-[var(--text-secondary)]">
                    <span className={`group-hover:opacity-0 transition-opacity ${current ? 'text-[var(--accent-gold)]' : ''}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <Play
                      aria-hidden="true"
                      className="absolute w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[var(--accent-gold)]"
                      fill="currentColor"
                    />
                  </span>
                  <div className="flex items-center gap-4 min-w-0">
                    <PostImage post={post} pad="p-1" className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl shrink-0" />
                    <div className="min-w-0">
                      <h3 className={`font-display font-semibold leading-snug line-clamp-2 sm:line-clamp-1 ${current ? 'text-[var(--accent-gold)]' : ''}`}>
                        <Link to={postUrl(demo, post)} className="after:absolute after:inset-0">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] truncate">{post.category}</p>
                    </div>
                  </div>
                  <span className="hidden sm:block text-sm text-[var(--text-secondary)]">{post.date}</span>
                  <span className="text-sm tabular-nums text-[var(--text-secondary)] text-right">{duration(post.readTime)}</span>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </InnerSection>
  );
}
