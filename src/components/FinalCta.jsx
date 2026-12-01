import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { DEMOS, isCutoutImage } from '../data/demosData';
import { useCart } from '../context/CartContext';

export default function FinalCta({ demo = DEMOS.headphones }) {
  const { addToCart } = useCart();
  const finish = demo.finishes[0];
  const shortName = demo.productName.replace('AURELE ', '');
  const cutout = isCutoutImage(finish.image);

  return (
    <section className="px-4 sm:px-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-7xl mx-auto rounded-[2.5rem] overflow-hidden border border-[var(--border-subtle)] min-h-[460px] flex items-end"
      >
        {cutout ? (
          <>
            {/* Transparent product render on a dark studio backdrop */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 75% 45%, color-mix(in srgb, var(--accent-on-dark) 35%, transparent), transparent 50%), linear-gradient(150deg, #1a1816, #0a0a0b)',
              }}
            />
            <img
              width={1000}
              height={1000}
              src={finish.image}
              alt={`${demo.productName} in ${finish.name}`}
              loading="lazy"
              className="absolute right-0 lg:right-[4%] top-0 lg:top-[5%] h-full lg:h-[66%] w-full lg:w-[40%] object-contain object-center opacity-30 lg:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
          </>
        ) : (
          <>
            <img
              width={1000}
              height={1000}
              src={finish.image}
              alt={`${demo.productName} studio photograph`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
          </>
        )}

        <div className="relative z-10 w-full p-8 sm:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8 text-white">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent-on-dark)]">{demo.badgeText}</p>
            <h2 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.02]">
              Reserve your{' '}
              <span className="font-serif-accent italic font-normal text-[var(--accent-on-dark)]">{shortName}</span>
              <br />
              before the batch closes.
            </h2>
            <p className="text-sm sm:text-base text-white/70 max-w-lg">
              Fully refundable reservation. Delivered insured, with a 30-day home trial.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                addToCart({
                  id: demo.id,
                  name: demo.productName,
                  finish: finish.name,
                  price: finish.price,
                  image: finish.image,
                })
              }
              className="group px-7 py-4 rounded-full bg-[var(--accent-on-dark)] text-zinc-950 font-semibold text-xs uppercase tracking-[0.16em] flex items-center gap-2 hover:brightness-110 transition-colors cursor-pointer"
            >
              Reserve — ${finish.price.toLocaleString()}
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <a
              href="#editions"
              className="px-7 py-4 rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-xs uppercase tracking-[0.16em] font-medium hover:bg-white/20 transition-colors"
            >
              Compare editions
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
