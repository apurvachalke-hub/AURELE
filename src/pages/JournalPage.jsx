import { DEMOS } from '../data/demosData';
import usePageTitle from '../hooks/usePageTitle';
import JournalHeadphones from '../components/journal/JournalHeadphones';
import JournalRing from '../components/journal/JournalRing';
import JournalWatch from '../components/journal/JournalWatch';
import JournalSpeaker from '../components/journal/JournalSpeaker';
import JournalEbike from '../components/journal/JournalEbike';

// Each demo has its own journal layout (falls back to the headphones magazine).
const JOURNAL_VARIANTS = {
  headphones: JournalHeadphones,
  'smart-ring': JournalRing,
  smartwatch: JournalWatch,
  speaker: JournalSpeaker,
  ebike: JournalEbike,
};

export default function JournalPage({ demoKey = 'headphones' }) {
  const demo = DEMOS[demoKey] || DEMOS.headphones;
  usePageTitle(`${demo.productName} Journal`, `Engineering deep-dives, design decisions and stories behind ${demo.productName}.`);
  const Layout = JOURNAL_VARIANTS[demo.id] ?? JournalHeadphones;
  return <Layout key={demo.id} demo={demo} posts={demo.journalPosts ?? []} />;
}
