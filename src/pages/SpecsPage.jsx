import { DEMOS } from '../data/demosData';
import usePageTitle from '../hooks/usePageTitle';
import SpecsHeadphones from '../components/specs/SpecsHeadphones';
import SpecsRing from '../components/specs/SpecsRing';
import SpecsWatch from '../components/specs/SpecsWatch';
import SpecsSpeaker from '../components/specs/SpecsSpeaker';
import SpecsEbike from '../components/specs/SpecsEbike';

/*
 * Each product has its own specs layout. To give a new demo a layout, add its
 * id here; unknown ids fall back to the headphones "blueprint" layout.
 */
const SPECS_VARIANTS = {
  headphones: SpecsHeadphones,
  'smart-ring': SpecsRing,
  smartwatch: SpecsWatch,
  speaker: SpecsSpeaker,
  ebike: SpecsEbike,
};

export default function SpecsPage({ demoKey = 'headphones' }) {
  const demo = DEMOS[demoKey] || DEMOS.headphones;
  usePageTitle(`${demo.specsTitle} Specifications`, demo.specsIntro);
  const Layout = SPECS_VARIANTS[demo.id] ?? SpecsHeadphones;
  return <Layout key={demo.id} demo={demo} />;
}
