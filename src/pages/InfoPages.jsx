// Inner pages built from content that already exists on the home page.
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Accordion from '../components/ui/Accordion.jsx';
import HowItWorks from '../components/home/HowItWorks.jsx';
import ConnectNow from '../components/home/ConnectNow.jsx';
import TrustSafety from '../components/home/TrustSafety.jsx';
import HonestTransparency from '../components/home/HonestTransparency.jsx';
import ProfileTransparency from '../components/home/ProfileTransparency.jsx';
import GuideTypes from '../components/home/GuideTypes.jsx';
import MeetGuides from '../components/home/MeetGuides.jsx';
import { FAQS } from '../data/content.js';

export function HowItWorksPage() {
  useDocumentMeta('How Empathy Works — Empathy', 'Choose a Guide category, browse verified profiles, and connect by chat, audio, or video — instantly or in a scheduled 45-minute session.');
  return (
    <>
      <PageHeader
        eyebrow="How It Works"
        plain="Finding the right Guide is"
        italic="simple."
        intro="Choose a Guide category, browse verified profiles, and connect your way — instantly or at a time you book."
      />
      <HowItWorks showCta />
      <ConnectNow />
      <ProfileTransparency />
    </>
  );
}

export function WhyEmpathyPage() {
  useDocumentMeta('Why Empathy — Empathy', 'Verified Guides, privacy by design, AI-powered safety and premium human guidance.');
  return (
    <>
      <PageHeader
        eyebrow="Why Empathy"
        plain="Trust is earned before"
        italic="the first conversation begins."
        intro="Choosing a Guide is a matter of trust. On Empathy, every Guide earns it before your first conversation."
      />
      <TrustSafety />
      <ProfileTransparency />
      <HonestTransparency />
    </>
  );
}

export function CompareGuidesPage() {
  useDocumentMeta('Compare all Guides — Empathy', 'Listening, Counselling and Astro Guides side by side.');
  return (
    <>
      <PageHeader
        eyebrow="Compare all guides"
        plain="Find the Guide that fits"
        italic="what you're facing."
        intro="Listening Guides, Counselling Guides and Astro Guides — side by side."
      />
      <GuideTypes />
      <section className="section-px bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1000px]">
          <Accordion items={[FAQS[2]]} />
        </div>
      </section>
      <MeetGuides />
    </>
  );
}

export function FaqPage() {
  useDocumentMeta('FAQ — Empathy', 'Answers to common questions about Empathy, its Guides, privacy, and becoming a Guide.');
  return (
    <>
      <PageHeader eyebrow="Frequently Asked Questions" plain="Questions," italic="answered honestly." />
      <section className="section-px bg-white pb-20">
        <div className="mx-auto max-w-[1000px]">
          <Accordion items={FAQS} />
        </div>
      </section>
    </>
  );
}
