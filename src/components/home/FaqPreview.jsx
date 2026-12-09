import { Link } from '../../router.jsx';
import Accordion from '../ui/Accordion.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { FAQS } from '../../data/content.js';

/** "Questions, answered honestly." */
export default function FaqPreview() {
  return (
    <section id="faq" className="section-px scroll-mt-24 bg-white py-16 lg:py-24">
      <div className="container-x flex flex-col items-center gap-10 lg:gap-12">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          plain="Questions, answered honestly."
          intro="A few things people ask before their first conversation. For everything else, visit our full FAQ."
        />
        <Accordion items={FAQS} />
        <Link to="/faq/" className="btn-outline">
          <span className="text-grad">View all FAQs</span>
        </Link>
      </div>
    </section>
  );
}
