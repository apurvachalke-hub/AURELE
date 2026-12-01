import { Fragment } from 'react';
import { DEMOS } from '../data/demosData';
import usePageTitle from '../hooks/usePageTitle';
import HeroHeadphones from '../components/heroes/HeroHeadphones';
import HeroRing from '../components/heroes/HeroRing';
import HeroWatch from '../components/heroes/HeroWatch';
import HeroSpeaker from '../components/heroes/HeroSpeaker';
import HeroEbike from '../components/heroes/HeroEbike';
import MarqueeBar from '../components/MarqueeBar';
import InteractiveShowcase from '../components/InteractiveShowcase';
import FeaturesBento from '../components/FeaturesBento';
import PricingSection from '../components/PricingSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqSection from '../components/FaqSection';
import FinalCta from '../components/FinalCta';

// Each demo has its own hero (falls back to the headphones layout).
const HERO_VARIANTS = {
  headphones: HeroHeadphones,
  'smart-ring': HeroRing,
  smartwatch: HeroWatch,
  speaker: HeroSpeaker,
  ebike: HeroEbike,
};

export default function ProductDemoPage({ demoKey = 'headphones' }) {
  const demo = DEMOS[demoKey] || DEMOS.headphones;
  const DemoHero = HERO_VARIANTS[demo.id] ?? HeroHeadphones;

  usePageTitle(`${demo.productName} — ${demo.navLabel}`, demo.description);

  // Keyed by demo so every section (and its local state) resets per product.
  return (
    <Fragment key={demo.id}>
      <DemoHero demo={demo} />
      <MarqueeBar demo={demo} />
      <InteractiveShowcase demo={demo} />
      <FeaturesBento demo={demo} />
      <PricingSection demo={demo} />
      <TestimonialsSection demo={demo} />
      <FaqSection demo={demo} />
      <FinalCta demo={demo} />
    </Fragment>
  );
}
