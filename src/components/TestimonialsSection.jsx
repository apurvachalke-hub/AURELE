import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { DEMOS } from '../data/demosData';
import SectionHeading from './SectionHeading';

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
}

function Stars({ count }) {
  return (
    <div className="flex gap-1 text-[var(--accent-gold)]" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-current" />
      ))}
    </div>
  );
}

function Author({ item }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-11 h-11 rounded-full bg-[var(--accent-on-dark)] text-zinc-950 font-display font-semibold text-sm flex items-center justify-center">
        {initials(item.author)}
      </span>
      <div>
        <p className="font-display font-semibold text-sm">{item.author}</p>
        <p className="text-xs text-[var(--text-secondary)] mt-0.5">{item.role}</p>
      </div>
    </div>
  );
}

export default function TestimonialsSection({ demo = DEMOS.headphones }) {
  const [featured, ...rest] = demo.testimonials;
  if (!featured) return null;

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[var(--bg-secondary)]/50 border-y border-[var(--border-subtle)]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          index="04"
          eyebrow="Owners"
          prefix={demo.sectionCopy?.owners?.prefix ?? 'Trusted by'}
          accent={demo.sectionCopy?.owners?.accent ?? 'discerning'}
          suffix={demo.sectionCopy?.owners?.suffix ?? 'owners.'}
          aside="4.96 / 5 average rating across verified AURELE owners."
        />

        <div className="grid lg:grid-cols-5 gap-5">
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 relative p-8 sm:p-12 rounded-[2rem] gradient-border flex flex-col justify-between gap-10 overflow-hidden"
          >
            <Quote aria-hidden="true" className="absolute right-8 bottom-8 w-28 h-28 text-[var(--accent-gold)] opacity-10" />
            <div className="space-y-6">
              <Stars count={featured.rating} />
              <blockquote className="font-serif-accent text-3xl sm:text-4xl leading-[1.2]">
                “{featured.quote}”
              </blockquote>
            </div>
            <figcaption>
              <Author item={featured} />
            </figcaption>
          </motion.figure>

          <div className="lg:col-span-2 grid gap-5">
            {rest.map((item, idx) => (
              <motion.figure
                key={item.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: 0.1 * (idx + 1) }}
                className="p-7 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <Stars count={item.rating} />
                  <blockquote className="text-base leading-relaxed">“{item.quote}”</blockquote>
                </div>
                <figcaption>
                  <Author item={item} />
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
