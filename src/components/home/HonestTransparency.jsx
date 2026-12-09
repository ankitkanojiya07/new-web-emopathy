import SectionHeading from '../ui/SectionHeading.jsx';

/** "What Empathy is, and what it isn't." */
export default function HonestTransparency() {
  return (
    <section className="section-px bg-white py-16 lg:py-24">
      <div className="mx-auto flex max-w-[800px] flex-col items-center gap-10 lg:gap-12">
        <SectionHeading
          eyebrow="Honest Transparency"
          plain="What Empathy is, and"
          italic="what it isn't."
          breakItalic
          intro="Empathy provides professional human guidance, not medical diagnosis, psychological intervention, or clinical therapy. Our Guides - Listening, Counselling, and Astro - are trained, verified professionals. But if a situation requires clinical intervention like hospitalization, prescribed therapies, or professional counseling you to seek the appropriate, certified clinical services."
        />
        <blockquote className="w-full rounded-[24px] border border-[#d6d6d6] bg-[rgba(255,255,255,0.7)] px-6 py-7 text-center shadow-[0px_4px_24px_0px_rgba(0,0,0,0.1)] md:px-10 md:py-8">
          <p className="serif-i text-grad mx-auto max-w-[668px] text-[22px] leading-[32px] md:text-[26px] md:leading-[38px]">
            “We provide professional guidance, not prescriptions. Trust honestly is part of why people trust us.”
          </p>
        </blockquote>
      </div>
    </section>
  );
}
