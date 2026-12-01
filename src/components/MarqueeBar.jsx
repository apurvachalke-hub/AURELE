export default function MarqueeBar({ demo }) {
  const logos = demo?.pressLogos ?? [];
  if (!logos.length) return null;
  const repeated = [...logos, ...logos];

  return (
    <div className="relative py-10">
      <p className="text-center text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)] mb-6">
        As featured in
      </p>
      <div className="overflow-hidden mask-fade-x">
        <div className="animate-marquee items-center gap-16">
          {repeated.map((logo, idx) => (
            <span
              key={idx}
              aria-hidden={idx >= logos.length ? 'true' : undefined}
              className="flex items-center gap-16 font-display text-sm sm:text-base tracking-[0.28em] uppercase text-[var(--text-secondary)]/70 hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              {logo}
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]/60" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
