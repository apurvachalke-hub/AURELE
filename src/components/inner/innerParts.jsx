import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react';
import { getDemoPath, isCutoutImage } from '../../data/demosData';
import { useCart } from '../../context/CartContext';

/*
 * Shared building blocks for the per-product inner pages
 * (src/components/specs, src/components/journal, src/components/article).
 */

export const ease = [0.22, 1, 0.36, 1];

/** Fade + rise on mount. */
export function Rise({ as = 'div', delay = 0, y = 20, className = '', children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Fade + rise when scrolled into view. */
export function Reveal({ as = 'div', delay = 0, y = 24, className = '', children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Headline line that slides up from a mask. */
export function MaskLine({ delay = 0, className = '', children }) {
  return (
    <span className={`block overflow-hidden pb-[0.1em] -mb-[0.1em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Serif italic accent word used in headlines. */
export function Accent({ children, className = '' }) {
  return (
    <span className={`font-serif-accent italic font-normal tracking-normal text-gradient-gold pr-[0.08em] ${className}`}>
      {children}
    </span>
  );
}

export function Eyebrow({ children, className = '', line = true }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[var(--accent-gold)] ${className}`}>
      {line && <span className="w-8 h-px bg-[var(--accent-gold)]" />}
      {children}
    </p>
  );
}

export function BackLink({ to, children, className = '' }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 py-2 text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors ${className}`}
    >
      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" /> {children}
    </Link>
  );
}

export const btnPrimary =
  'group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] font-semibold text-xs uppercase tracking-[0.16em] hover:shadow-[0_0_40px_var(--glow)] transition-shadow cursor-pointer';

export const btnGhost =
  'group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-[var(--border-strong)] text-xs font-medium uppercase tracking-[0.16em] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors';

export function ArrowIcon({ className = 'w-4 h-4' }) {
  return (
    <ArrowUpRight className={`${className} transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5`} />
  );
}

/** Returns a function that adds the demo in the given finish to the bag. */
export function useReserve(demo, finish) {
  const { addToCart } = useCart();
  return () =>
    addToCart({
      id: demo.id,
      name: demo.productName,
      finish: finish.name,
      price: finish.price,
      image: finish.image,
    });
}

/** Product render or photo; cut-out renders sit on the studio backdrop. */
export function ProductImage({ src, alt = '', className = '', pad = 'p-6', backdrop = true, hover = false, eager = false }) {
  const cutout = isCutoutImage(src);
  return (
    <div className={`overflow-hidden ${cutout && backdrop ? 'studio-backdrop' : ''} ${className}`}>
      <img
        width={1000}
        height={1000}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        className={`w-full h-full ${hover ? 'transition-transform duration-700 group-hover:scale-105' : ''} ${
          cutout ? `object-contain ${pad}` : 'object-cover'
        }`}
      />
    </div>
  );
}

export function PostImage({ post, ...rest }) {
  return <ProductImage src={post.image} hover {...rest} />;
}

export function PostMeta({ post, date = false, className = '' }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] ${className}`}
    >
      <span className="text-[var(--accent-gold)]">{post.category}</span>
      <span className="w-1 h-1 rounded-full bg-[var(--border-strong)]" />
      {date && (
        <>
          <span>{post.date}</span>
          <span className="w-1 h-1 rounded-full bg-[var(--border-strong)]" />
        </>
      )}
      <span className="inline-flex items-center gap-1.5">
        <Clock className="w-3 h-3" /> {post.readTime}
      </span>
    </div>
  );
}

export const postUrl = (demo, post) => getDemoPath(demo, `journal/${post.slug}`);

export const shortName = (demo) => demo.productName.replace('AURELE ', '');

/** Inner-page wrapper with top padding for the fixed navbar. */
export function InnerSection({ as = 'section', className = '', children }) {
  const Tag = as;
  return <Tag className={`relative pt-28 sm:pt-32 pb-24 overflow-hidden ${className}`}>{children}</Tag>;
}

/** "In the box" list from the first edition. */
export function InTheBox({ demo, columns = 'sm:grid-cols-2', className = '' }) {
  const items = demo.editions[0]?.features ?? [];
  if (!items.length) return null;
  return (
    <ul className={`grid ${columns} gap-x-6 gap-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)] shrink-0 mt-2" />
          {item}
        </li>
      ))}
    </ul>
  );
}
