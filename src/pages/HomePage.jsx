import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import Hero from '../components/home/Hero.jsx';
import GuideTypes from '../components/home/GuideTypes.jsx';
import MeetGuides from '../components/home/MeetGuides.jsx';
import SupportAreas from '../components/home/SupportAreas.jsx';
import TrustSafety from '../components/home/TrustSafety.jsx';
import HowItWorks from '../components/home/HowItWorks.jsx';
import ProfileTransparency from '../components/home/ProfileTransparency.jsx';
import ConnectNow from '../components/home/ConnectNow.jsx';
import Languages from '../components/home/Languages.jsx';
import OurStory from '../components/home/OurStory.jsx';
import HonestTransparency from '../components/home/HonestTransparency.jsx';
import Testimonials from '../components/home/Testimonials.jsx';
import BlogPreview from '../components/home/BlogPreview.jsx';
import FaqPreview from '../components/home/FaqPreview.jsx';

export default function HomePage() {
  useDocumentMeta('Empathy — Connect with the Right Guide');
  return (
    <>
      <Hero />
      <GuideTypes />
      <MeetGuides />
      <SupportAreas />
      <TrustSafety />
      <HowItWorks />
      <ProfileTransparency />
      <ConnectNow />
      <Languages />
      <OurStory />
      <HonestTransparency />
      <Testimonials />
      <BlogPreview />
      <FaqPreview />
    </>
  );
}
