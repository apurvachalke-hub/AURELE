import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Mail, MessageCircle, Phone } from 'lucide-react';
import { DEMO_LIST } from '../data/demosData';
import usePageTitle from '../hooks/usePageTitle';
import {
  Accent,
  ArrowIcon,
  btnGhost,
  btnPrimary,
  ease,
  Eyebrow,
  InnerSection,
  MaskLine,
  ProductImage,
  Rise,
  shortName,
} from '../components/inner/innerParts';

const TOPICS = ['Private demo appointment', 'Pre-order question', 'Delivery & warranty', 'Press & partnerships'];

const CHANNELS = [
  { icon: Mail, label: 'Email', value: 'concierge@aurele.audio', href: 'mailto:concierge@aurele.audio' },
  { icon: Phone, label: 'Phone', value: '+41 44 580 29 10', href: 'tel:+41445802910' },
  { icon: MessageCircle, label: 'Live chat', value: 'Daily · 08:00–22:00 CET', href: '#contact-form' },
];

/* days: 0 = Sunday … 6 = Saturday */
const SHOWROOMS = [
  {
    city: 'Zurich',
    tag: 'Flagship',
    address: 'Bahnhofstrasse 42, 8001 Zürich',
    timeZone: 'Europe/Zurich',
    days: [1, 2, 3, 4, 5, 6],
    open: 10,
    close: 19,
    hours: 'Mon–Sat · 10:00–19:00',
  },
  {
    city: 'London',
    address: '18 Mount Street, London W1K',
    timeZone: 'Europe/London',
    days: [1, 2, 3, 4, 5, 6],
    open: 10,
    close: 19,
    hours: 'Mon–Sat · 10:00–19:00',
  },
  {
    city: 'Tokyo',
    address: '5-2-1 Minami-Aoyama, Minato',
    timeZone: 'Asia/Tokyo',
    days: [0, 2, 3, 4, 5, 6],
    open: 11,
    close: 20,
    hours: 'Tue–Sun · 11:00–20:00',
  },
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Local time + open/closed status for a showroom. */
function localStatus(room, now) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: room.timeZone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  );
  const hour = Number(parts.hour);
  const isOpen = room.days.includes(WEEKDAYS.indexOf(parts.weekday)) && hour >= room.open && hour < room.close;
  return { time: `${parts.hour}:${parts.minute}`, isOpen };
}

function useNow(interval = 30000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), interval);
    return () => clearInterval(id);
  }, [interval]);
  return now;
}

const fieldClass =
  'w-full bg-transparent border-0 border-b border-[var(--border-strong)] px-0 py-3 text-base outline-none transition-[border-color,box-shadow] focus:border-[var(--accent-gold)] focus:shadow-[0_1px_0_0_var(--accent-gold)] placeholder:text-[var(--text-secondary)]/70';

function Field({ label, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
        {label}
      </label>
      {children}
    </div>
  );
}

function Step({ n, children }) {
  return (
    <p className="flex items-center gap-3 font-display text-sm font-medium">
      <span className="w-7 h-7 rounded-full border border-[var(--accent-gold)] text-[var(--accent-gold)] grid place-items-center text-[11px]">
        {n}
      </span>
      {children}
    </p>
  );
}

function ConciergePanel() {
  const now = useNow();
  return (
    <div
      className="relative rounded-[2.5rem] overflow-hidden text-white p-7 sm:p-10"
      style={{
        background:
          'radial-gradient(circle at 85% 0%, color-mix(in srgb, var(--accent-on-dark) 28%, transparent), transparent 55%), linear-gradient(165deg, #19181c 0%, #0b0b0d 100%)',
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--accent-on-dark)]">The concierge</p>
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/70">
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
            <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
          </span>
          Online now
        </span>
      </div>

      <p className="mt-8 font-display text-[clamp(3.5rem,7vw,5rem)] font-semibold leading-none tracking-[-0.04em]">
        &lt;24<span className="text-[0.45em] align-top ml-1 text-[var(--accent-on-dark)]">h</span>
      </p>
      <p className="mt-2 text-sm text-white/70 max-w-xs">
        Average reply time from a product specialist, seven days a week.
      </p>

      <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
        {CHANNELS.map(({ icon: Icon, label, value, href }) => (
          <li key={label}>
            <a href={href} className="group flex items-center gap-4 py-4">
              <span className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 grid place-items-center shrink-0 group-hover:border-[var(--accent-on-dark)] transition-colors">
                <Icon className="w-4 h-4 text-[var(--accent-on-dark)]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-white/60">{label}</span>
                <span className="block text-sm truncate group-hover:text-[var(--accent-on-dark)] transition-colors">
                  {value}
                </span>
              </span>
              <ArrowIcon className="w-4 h-4 text-white/50" />
            </a>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-[11px] uppercase tracking-[0.24em] text-[var(--accent-on-dark)]">Showrooms</h2>
      <ul className="mt-4 space-y-3">
        {SHOWROOMS.map((room) => {
          const { time, isOpen } = localStatus(room, now);
          return (
            <li key={room.city} className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-display text-lg font-semibold flex items-center gap-2">
                    {room.city}
                    {room.tag && (
                      <span className="px-2 py-0.5 rounded-full bg-[var(--accent-on-dark)] text-zinc-950 text-[10px] font-bold uppercase tracking-[0.16em]">
                        {room.tag}
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-white/70 mt-1">{room.address}</p>
                  <p className="text-xs text-white/60 mt-1">{room.hours}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-display text-xl font-medium tabular-nums">{time}</p>
                  <p
                    className={`mt-1 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] ${
                      isOpen ? 'text-emerald-300' : 'text-white/60'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-emerald-300' : 'bg-white/40'}`} />
                    {isOpen ? 'Open' : 'Closed'}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function ContactPage() {
  usePageTitle('Contact & Showrooms', 'Book a private demo, ask about a pre-order or visit an AURELE showroom in Zurich, London or Tokyo.');
  const [product, setProduct] = useState(DEMO_LIST[0].id);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [submitted, setSubmitted] = useState(false);
  const selected = DEMO_LIST.find((d) => d.id === product) ?? DEMO_LIST[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <InnerSection>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-20 w-[760px] h-[760px] rounded-full opacity-30"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Editorial header */}
        <header className="grid lg:grid-cols-12 gap-8 items-end pb-12 lg:pb-16 border-b border-[var(--border-subtle)]">
          <div className="lg:col-span-8">
            <Rise>
              <Eyebrow>Concierge &amp; showrooms</Eyebrow>
            </Rise>
            <h1 className="mt-6 font-display font-semibold tracking-[-0.04em] leading-[0.95] text-[clamp(2.75rem,7vw,6.25rem)]">
              <MaskLine delay={0.05}>Let&rsquo;s find your</MaskLine>
              <MaskLine delay={0.15}>
                <Accent>perfect</Accent> fit.
              </MaskLine>
            </h1>
          </div>
          <Rise delay={0.3} className="lg:col-span-4 space-y-6">
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Book a private demo, ask about a pre-order, or get help choosing the right edition. A real person replies
              — never a bot.
            </p>
            <dl className="grid grid-cols-3 gap-4">
              {[
                ['3', 'Showrooms'],
                ['7', 'Days a week'],
                ['12', 'Languages'],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-3xl font-semibold text-gradient-gold">{v}</dd>
                  <dd className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)] mt-1">{l}</dd>
                </div>
              ))}
            </dl>
          </Rise>
        </header>

        <div className="mt-12 lg:mt-16 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Form */}
          <Rise delay={0.2} className="lg:col-span-7 order-1" id="contact-form">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="done"
                  role="status"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease }}
                  className="rounded-[2.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden"
                >
                  <ProductImage
                    src={selected.finishes[0].image}
                    alt={selected.productName}
                    className="aspect-[16/9]"
                    pad="p-10"
                  />
                  <div className="p-8 sm:p-10">
                    <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                      <Check className="w-4 h-4" /> Request received
                    </span>
                    <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                      Thank you — we&rsquo;ll be in touch.
                    </h2>
                    <p className="mt-3 text-[var(--text-secondary)] max-w-md">
                      Our {shortName(selected)} specialist will reply about &ldquo;{topic.toLowerCase()}&rdquo; within one
                      business day.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link to={selected.slug} className={btnPrimary}>
                        Back to {shortName(selected)} <ArrowIcon />
                      </Link>
                      <button type="button" onClick={() => setSubmitted(false)} className={`${btnGhost} cursor-pointer`}>
                        Send another
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-12"
                >
                  {/* 01 — product */}
                  <fieldset className="space-y-5">
                    <legend className="mb-5">
                      <Step n="01">Which product are you interested in?</Step>
                    </legend>
                    <div className="flex flex-wrap gap-2.5">
                      {DEMO_LIST.map((d) => {
                        const active = d.id === product;
                        return (
                          <label
                            key={d.id}
                            className={`inline-flex items-center gap-3 pl-1.5 pr-5 py-1.5 rounded-full border cursor-pointer transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--accent-gold)] ${
                              active
                                ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)]'
                                : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="product"
                              value={d.id}
                              checked={active}
                              onChange={() => setProduct(d.id)}
                              className="sr-only"
                            />
                            <ProductImage src={d.finishes[0].image} className="w-10 h-10 rounded-full" pad="p-1" />
                            <span className="text-sm font-medium">{d.navLabel}</span>
                            {active && <Check className="w-3.5 h-3.5 text-[var(--accent-gold)] -ml-1" aria-hidden="true" />}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* 02 — details */}
                  <div className="space-y-6">
                    <Step n="02">Your details</Step>
                    <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
                      <Field label="Full name" htmlFor="c-name">
                        <input id="c-name" required type="text" autoComplete="name" placeholder="Alex Mercer" className={fieldClass} />
                      </Field>
                      <Field label="Email" htmlFor="c-email">
                        <input
                          id="c-email"
                          required
                          type="email"
                          autoComplete="email"
                          placeholder="alex@studio.com"
                          className={fieldClass}
                        />
                      </Field>
                      <Field label="Phone (optional)" htmlFor="c-phone">
                        <input id="c-phone" type="tel" autoComplete="tel" placeholder="+44 20 0000 0000" className={fieldClass} />
                      </Field>
                      <Field label="Topic" htmlFor="c-topic">
                        <select
                          id="c-topic"
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className={`${fieldClass} cursor-pointer`}
                        >
                          {TOPICS.map((t) => (
                            <option key={t} className="bg-[var(--bg-card)] text-[var(--text-primary)]">
                              {t}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </div>

                  {/* 03 — message */}
                  <div className="space-y-6">
                    <Step n="03">How can we help?</Step>
                    <Field label="Message" htmlFor="c-message">
                      <textarea
                        id="c-message"
                        required
                        rows={4}
                        placeholder={`Tell us about your plans for ${shortName(selected)}…`}
                        className={`${fieldClass} resize-none`}
                      />
                    </Field>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-2">
                    <p className="text-xs text-[var(--text-secondary)] max-w-xs leading-relaxed">
                      We only use your details to answer this request. No newsletters unless you ask.
                    </p>
                    <button type="submit" className={btnPrimary}>
                      Send request <ArrowIcon />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Rise>

          {/* Concierge */}
          <Rise delay={0.35} as="aside" className="lg:col-span-5 order-2 lg:sticky lg:top-28" aria-label="Concierge and showrooms">
            <ConciergePanel />
          </Rise>
        </div>
      </div>
    </InnerSection>
  );
}
