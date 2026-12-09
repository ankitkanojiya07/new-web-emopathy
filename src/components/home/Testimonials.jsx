import { FaStar } from 'react-icons/fa6';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { TESTIMONIALS } from '../../data/content.js';

function Stars() {
  return (
    <span role="img" aria-label="5 out of 5 stars" className="flex gap-[5px]">
      {Array.from({ length: 5 }, (_, i) => (
        <FaStar key={i} aria-hidden="true" className="size-[19px] text-[#fbbf24]" />
      ))}
    </span>
  );
}

/** "Clarity, confidence, and direction. In their words." */
export default function Testimonials() {
  return (
    <section className="section-px bg-white py-16 lg:py-24">
      <div className="container-x flex flex-col items-center gap-10 lg:gap-14">
        <SectionHeading
          eyebrow="What users say"
          plain="Clarity, confidence, and direction."
          italic="In their words."
          breakItalic
        />
        <div className="grid w-full gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure
                className={`flex h-full flex-col justify-between gap-7 rounded-[32px] border border-line px-8 py-9 lg:min-h-[297px] ${
                  t.dark ? 'card-hover-dark bg-indigo-card' : 'card-hover bg-white shadow-[0px_4px_12px_0px_rgba(58,48,105,0.04)]'
                }`}
              >
                <div className="flex flex-col gap-7">
                  <Stars />
                  <blockquote className={`serif-i text-[21px] leading-[34px] ${t.dark ? 'text-white' : 'text-night'}`}>
                    “{t.quote}”
                  </blockquote>
                </div>
                <figcaption className="flex items-center gap-3">
                  <span aria-hidden="true" className="size-12 rounded-full bg-gradient-to-b from-[#453b6f] to-[#8471d5]" />
                  <span className="flex flex-col gap-0.5">
                    <span className={`text-[16px] font-semibold leading-6 ${t.dark ? 'text-white' : 'text-night'}`}>{t.name}</span>
                    <span className={`text-[14px] leading-5 ${t.dark ? 'text-lilac' : 'text-[#73737b]'}`}>{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
